import { useRouter } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function NouvelleScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ajouter une ville</Text>
      {/* --- Bouton de fermeture -------*/}
      <Pressable style={styles.button} onPress={() => router.back()}>
        <Text style={styles.buttonText}>Plus tard</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff7f0",
    padding: 25,
    paddingTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ff7300",
    marginBottom: 16,
  },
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
  },
});
