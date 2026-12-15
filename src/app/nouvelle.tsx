import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
// nouveau import pour récup la fonction geocoding
import { useState } from "react";
import { chercherVilles, Ville } from "../api/geocoding";
import { useVilles } from "../context/villes";

export default function NouvelleScreen() {
  const router = useRouter();

  // les states
  const [texte, setTexte] = useState("");
  const [resultats, setResultats] = useState<Ville[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [erreurSaisie, setErreurSaisie] = useState(""); // validation du champs de saisie
  const [dejaCherche, setDejaCherche] = useState(false); // // une recherche a eu lieu : « Aucune ville trouvée » peut s'afficher
  const { ajouter } = useVilles();

  //--- Gestion de la recherche
  async function chercher() {
    if (texte.trim().length < 2) {
      setErreurSaisie("Tape au moins 2 lettres");
      return;
    }
    setErreurSaisie("");
    setLoading(true);
    setError(false);
    try {
      const villes = await chercherVilles(texte.trim());
      setResultats(villes); // réussite de la recherche de la ville
      setDejaCherche(true); // la recherche a eu lieu
    } catch {
      setError(true); // si la recherche échoue : true = on lève une erreur
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      {/* Titre de la modal */}
      <Text style={styles.titre}>Ajouter une ville</Text>

      {/* Texte de la saisie  */}
      <TextInput
        style={styles.input}
        value={texte}
        onChangeText={setTexte}
        placeholder="Nom de la ville"
        placeholderTextColor="#a8b4bd"
        returnKeyType="search"
        onSubmitEditing={chercher}
      />
      {/* Erreur de saisie : "TAPE AU MOINS 2 LETTRES" */}
      {erreurSaisie !== "" && <Text style={styles.erreur}>{erreurSaisie}</Text>}

      {/* Bouton "RECHERCHE" */}
      <Pressable style={styles.bouton} onPress={chercher}>
        <Text style={styles.boutonTexte}>Rechercher</Text>
      </Pressable>

      {/* En cas d'echec de téléchargement : MODE AVION */}
      {loading && <ActivityIndicator size="large" color="#ff9100" />}
      {error && (
        <Text style={styles.erreur}>
          Impossible de chercher la ville ⚠️ Veuillez vérifier votre connexion !
        </Text>
      )}
      {/* En cas de saisie qui ne correspond pas à un nom de ville */}
      {dejaCherche &&
        !loading &&
        !error &&
        resultats.length === 0 && ( // vide détecté
          <Text style={styles.texte}>Aucune ville trouvée...❌</Text>
        )}

      {/* Résultats affichés si saisie correcte : liste des villes correspondantes à la recherche effectuée*/}
      <FlatList
        data={resultats}
        keyExtractor={(item) => String(item.id)}
        keyboardShouldPersistTaps="handled"
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              ajouter(item);
              router.back();
            }}
          >
            <Text style={styles.texte}>
              {item.name}, {item.country}
            </Text>
          </Pressable>
        )}
      />
      {/* Bouton : pouce retour */}
      <Pressable onPress={() => router.back()}>
        <Text style={styles.boutonRetour}>👈</Text>
      </Pressable>
    </View>
  );

  // return (
  //   <View style={styles.container}>
  //     <Text style={styles.title}>Ajouter une ville</Text>
  //     {/* --- Bouton de fermeture -------*/}
  //     <Pressable style={styles.button} onPress={() => router.back()}>
  //       <Text style={styles.buttonText}>Plus tard</Text>
  //     </Pressable>
  //   </View>
  // );
}

// -------- STYLE -------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F2A3D",
    padding: 25,
    paddingTop: 40,
  },
  titre: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff9100",
    marginBottom: 16,
  },
  input: {
    backgroundColor: "#1B4560",
    color: "#FAF6F0",
    padding: 14,
    borderRadius: 12,
    fontSize: 16,
  },
  erreur: {
    color: "#ff6b6b",
    marginTop: 8,
  },
  bouton: {
    backgroundColor: "#ff9100",
    padding: 16,
    borderRadius: 12,
    marginVertical: 16,
  },
  boutonTexte: {
    color: "#FAF6F0",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 18,
  },
  texte: {
    color: "#FAF6F0",
    fontSize: 18,
    paddingVertical: 20,
  },
  boutonRetour: {
    fontSize: 32,
    paddingVertical: 20,
  },
});
