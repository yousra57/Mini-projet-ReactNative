// Création de la fonction API météo

export async function fetchMeteo(latitude: number, longitude: number) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,weather_code`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error("Erreur HTTP " + response.status);
  }
  const json = await response.json();
  return {
    temperature: json.current.temperature_2m,
    code: json.current.weather_code,
  };
}
