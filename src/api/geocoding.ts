export type Ville = {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
};

export async function chercherVilles(nom: string): Promise<Ville[]> {
  //encodeURIComponent protège  les espaces et les accents dans l'URL pour qu'elle soit valide : Aix en Provence
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(nom)}&count=5&language=fr`;
  const response = await fetch(url);
  // fetch ne plante pas sur une erreur 404 ou 500 donc on met reponse.ok pour lever l'erreur
  if (!response.ok) {
    throw new Error("Erreur HTTP " + response.status);
  }
  const json = await response.json();
  return json.results ?? []; // ?? [] renvoie une liste vide quand la ville n'existe pas
}
