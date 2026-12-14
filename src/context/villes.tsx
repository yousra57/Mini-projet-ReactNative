// Pour que 3 écrans partagent la même liste de villes et la ville active, on utilise un Context comme pour les favoris du TP.
// Les données sont stockées avec AsyncStorage.

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
    createContext,
    ReactNode,
    useContext,
    useEffect,
    useState,
} from "react";
import { Ville } from "../api/geocoding";

const CLE = "villes";

type VillesContextType = {
  villes: Ville[];
  villeActive: Ville | null;
  pret: boolean;
  ajouter: (ville: Ville) => void;
  choisir: (ville: Ville) => void;
};

const VillesContext = createContext<VillesContextType | null>(null);

export function VillesProvider({ children }: { children: ReactNode }) {
  const [villes, setVilles] = useState<Ville[]>([]);
  const [villeActive, setVilleActive] = useState<Ville | null>(null);
  const [pret, setPret] = useState(false); // true quand la lecture du stockage est terminée

  // au démarrage : on relit ce qui a été sauvegardé
  useEffect(() => {
    async function lire() {
      try {
        const texte = await AsyncStorage.getItem(CLE);
        if (texte !== null) {
          const data = JSON.parse(texte);
          setVilles(data.villes);
          setVilleActive(data.villeActive);
        }
      } finally {
        setPret(true);
      }
    }
    lire();
  }, []);

  // AsyncStorage ne stocke que du texte : JSON.stringify transforme l'objet en texte
  async function sauvegarder(v: Ville[], active: Ville | null) {
    await AsyncStorage.setItem(
      CLE,
      JSON.stringify({ villes: v, villeActive: active }),
    );
  }

  function ajouter(ville: Ville) {
    if (villes.some((v) => v.id === ville.id)) return; // déjà dans la liste
    const nouvelles = [...villes, ville];
    const active = villeActive ?? ville; // la 1re ville ajoutée devient la ville affichée
    setVilles(nouvelles);
    setVilleActive(active);
    sauvegarder(nouvelles, active);
  }

  function choisir(ville: Ville) {
    setVilleActive(ville);
    sauvegarder(villes, ville);
  }

  return (
    <VillesContext.Provider
      value={{ villes, villeActive, pret, ajouter, choisir }}
    >
      {children}
    </VillesContext.Provider>
  );
}

export function useVilles() {
  const ctx = useContext(VillesContext);
  if (!ctx) throw new Error("useVilles doit être utilisé dans VillesProvider");
  return ctx;
}
