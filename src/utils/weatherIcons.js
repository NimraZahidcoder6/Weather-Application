export function getWeatherEmoji(main, isNight) {
  const m = main.toLowerCase();
  if (isNight) return "🌙";
  if (m.includes("clear")) return "☀️";
  if (m.includes("cloud")) return "☁️";
  if (m.includes("rain") || m.includes("drizzle")) return "🌧️";
  if (m.includes("thunderstorm")) return "⛈️";
  if (m.includes("snow")) return "❄️";
  if (m.includes("mist") || m.includes("fog") || m.includes("haze")) return "🌫️";
  return "🌤️";
}