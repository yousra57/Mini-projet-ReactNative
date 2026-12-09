// une liste de villes en dur pour l'instant (Strasbourg, Paris, Lyon...)
import { FlatList, StyleSheet, Text, View } from "react-native";

// Les villes en dur, pour l'instant
// Chacune a un id unique
const VILLES = [
  { id: "1", nom: "Strasbourg" },
  { id: "2", nom: "Paris" },
  { id: "3", nom: "Lyon" },
  { id: "4", nom: "Marseille" },
  { id: "5", nom: "Rabat" },
];

export default function VillesScreen() {
  return (
    <View style={styles.container}>
      <FlatList
        data={VILLES} // le tableau à afficher
        keyExtractor={(ville) => ville.id} // l'identifiant unique de chaque ligne
        renderItem={({ item }) => (
          // item = la ville de la ligne en cours
          <Text style={styles.ville}>{item.nom}</Text>
        )}
      />
      <View style={styles.card}>Bordeaux</View>
    </View>
  );
}

// ----------- Style---------------------s
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff7f0",
    padding: 20,
  },
  ville: {
    fontSize: 20,
    color: "#202A3A",
    marginBottom: 12,
  },
  card: {
    color: "#cbd2de",
    padding: 16,
    borderRadius: 12,
    marginTop: 25,
  },
});
