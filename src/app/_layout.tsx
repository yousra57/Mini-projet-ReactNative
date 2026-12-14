import { Stack } from "expo-router";
import { VillesProvider } from "../context/villes";

export default function RootLayout() {
  return (
    <VillesProvider>
      // Ecran 1: Accueil et navigation entre les écrans
      <Stack // écran parent de toutes les pages
        screenOptions={{
          headerShown: false,
          headerBackButtonDisplayMode: "minimal", // bouton flèche retour pour tous les écrans
        }}
      >
        <Stack.Screen
          name="villes" // Ecran 2 : Liste des villes
          options={{
            title: "Villes",
            headerShown: true,
            headerBackButtonDisplayMode: "minimal",
          }}
        />
        <Stack.Screen
          name="nouvelle" // Ecran 3 : formulaire d'ajout de ville
          options={{
            // title: "Nouvelle",
            presentation: "modal",
            headerShown: false,
            // headerBackButtonDisplayMode: "minimal",
          }}
        />
      </Stack>
    </VillesProvider>
  );
}
