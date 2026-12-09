// -------------------- écran d'accueil de l'app --------

import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>App Metéo 🌤️</Text>

      <Text style={styles.city}>Strasbourg</Text>

      <Text style={styles.temperature}>14°</Text>

      <Pressable style={styles.button} onPress={() => router.push("/villes")}>
        <Text style={styles.buttonText}>Villes 🏡</Text>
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
    backgroundColor: "#fff7f0",
    padding: 25,
    paddingTop: 80,
  },

  logo: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff7300",
    marginBottom: 60,
  },

  city: {
    fontSize: 25,
    fontWeight: "600",
    color: "#202A3A",
  },

  temperature: {
    fontSize: 100,
    textAlign: "center",
    fontWeight: "600",
    color: "#202A3A",
    marginTop: 22,
  },

  // Entypo name="cloud" size={24} color="black" />
  button: {
    backgroundColor: "#b472ff",
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
  },

  buttonText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16,
  },

  addButton: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#ca9cff",
    marginTop: 15,
  },

  addButtonText: {
    color: "#ff7300",
    textAlign: "center",
    fontWeight: "600",
  },
});
