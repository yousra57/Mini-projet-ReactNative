// -------------------- écran d'accueil de l'app --------

import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>App Météo 🌤️</Text>

      <View style={styles.ligne}>
        <Text style={styles.ville}>Strasbourg</Text>
        <Text style={styles.emoji}>🌤️</Text>
      </View>

      <Text style={styles.temperature}> 14°</Text>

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
});
