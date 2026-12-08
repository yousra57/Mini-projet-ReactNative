import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    // navigation entre les écrans
    <Stack // écran parent de toutes les pages
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen
        name="nouvelle"
        options={{
          // formulaire d'ajout de ville
          presentation: "modal",
          headerShown: false,
        }}
      />
    </Stack>
  );
}
