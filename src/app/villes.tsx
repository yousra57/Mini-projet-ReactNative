// une liste de villes en dur pour l'instant (Strasbourg, Paris, Lyon...)

import { useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useVilles } from "../context/villes";

// Les villes en dur, pour l'instant
// Chacune a un id unique
// const VILLES = [
//   { id: "1", nom: "Strasbourg" },
//   { id: "2", nom: "Paris" },
//   { id: "3", nom: "Lyon" },
//   { id: "4", nom: "Marseille" },
//   { id: "5", nom: "Rabat" },
// ];

export default function VillesScreen() {
  const router = useRouter();
  const { villes, villeActive, choisir } = useVilles();

  return (
    <View style={styles.container}>
      <FlatList
        data={villes}
        keyExtractor={(item) => String(item.id)}
        // Si la liste est vide : msg pour informer l'utilisateur qu'il n'a enregistrer aucune ville
        ListEmptyComponent={
          <Text style={styles.vide}>Aucune ville enregistrée</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            style={[
              styles.carte,
              item.id === villeActive?.id && styles.carteActive,
            ]}
            onPress={() => {
              // retour sur la page d'acceuil
              choisir(item);
              router.back();
            }}
          >
            {/* Item = la ville de la ligne en cours */}
            <Text style={styles.ville}>
              {item.name}, {item.country}
            </Text>
          </Pressable>
        )}
      />
    </View>
  );
}

// ----------- Style---------------------s
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#202A3A",
    padding: 20,
  },
  ville: {
    fontSize: 20,
    color: "#fff7f0",
  },

  carte: {
    backgroundColor: "#1B4560",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "transparent",
  },

  carteActive: {
    borderColor: "#ff9100",
  },

  vide: {
    fontSize: 18,
    color: "#fff7f0",
    textAlign: "center",
    marginTop: 40,
  },
});
