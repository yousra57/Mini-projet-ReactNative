// -------------------- écran d'accueil de l'app --------

import { useRouter } from "expo-router";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
// Ajout des imports pour l'API: ActivityIndicator = animation de chargement
import { useEffect, useState } from "react";
import { fetchMeteo } from "../api/meteo";

export default function HomeScreen() {
  const router = useRouter();
  // les 3 états/state
  const [meteo, setMeteo] = useState<{
    temperature: number;
    code: number;
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  // fonction de chargement
  async function charger() {
    setLoading(true);
    setError(false);
    try {
      const data = await fetchMeteo(48.57, 7.75);
      setMeteo(data); // si l'appel à l'api réussit, on range data dans meteo
    } catch {
      setError(true); // si l'appel échoue, on met error en true pour pouvoir lever une erreur
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    charger();
  }, []);

  // 2 cas : CHARGEMENT et GESTION DE L'ERREUR
  // si ça charge, afficher un spinner circulaire orange : montrer que l'appel à l'API est actif
  if (loading) {
    return (
      <View style={styles.centre}>
        <ActivityIndicator size="large" color="#ff9100" />
      </View>
    );
  }
  // s'il y a erreur ou si les données météo sont absentes, affichage du message d'erreur
  if (error || !meteo) {
    return (
      <View style={styles.centre}>
        <Text style={styles.texte}>Impossible de charger la météo ⚠️</Text>
        <Pressable onPress={charger}>
          <Text style={styles.texte}>Réessayer</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>App Météo 🌤️</Text>

      <View style={styles.ligne}>
        <Text style={styles.ville}>Strasbourg</Text>
        <Text style={styles.emoji}>🌤️</Text>
      </View>
      {/* import de la réelle valeur météo */}
      <Text style={styles.temperature}>{Math.round(meteo.temperature)}°</Text>

      <Pressable style={styles.button} onPress={() => router.push("/villes")}>
        <Text style={styles.buttonText}>Villes 🏙️</Text>
      </Pressable>

      <Pressable
        style={styles.addButton}
        onPress={() => router.push("/nouvelle")}
      >
        <Text style={styles.addButtonText}>+ Ajouter une ville</Text>
      </Pressable>
    </View>
  );
}

// -------- STYLE -------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F2A3D",
    padding: 25,
    paddingTop: 80,
  },

  logo: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ff9100",
    marginBottom: 60,
  },

  ville: {
    fontSize: 30,
    fontWeight: "600",
    color: "#FAF6F0",
  },

  ligne: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  emoji: {
    fontSize: 60,
    // marginLeft: 100,       // inutile
  },

  // icon: {
  //   color: "#e6d3fc",
  // },

  temperature: {
    fontSize: 115,
    textAlign: "center",
    fontWeight: "500",
    color: "#FAF6F0",
    // marginTop: -22,              // inutile
  },

  button: {
    backgroundColor: "#ff9100",
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
  },

  buttonText: {
    color: "#FAF6F0",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  addButton: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ff9100",
    marginTop: 15,
  },

  addButtonText: {
    color: "#FAF6F0",
    textAlign: "center",
    fontWeight: "600",
  },

  centre: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0F2A3D",
  },

  texte: {
    color: "#FAF6F0",
    fontSize: 18,
  },
});
