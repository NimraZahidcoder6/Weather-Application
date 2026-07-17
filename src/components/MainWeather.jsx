import { getWeatherEmoji } from "../utils/weatherIcons";

export default function MainWeather({ data, forecast, unit }) {
  if (!data) return null;
  const unitLabel = unit === "imperial" ? "°F" : "°C";

  const { name, main, weather } = data;
  const isNight = weather[0].icon.includes("n");
  const emoji = getWeatherEmoji(weather[0].main, isNight);

  const nextForecast = forecast[0];
  const chanceOfRain = nextForecast ? Math.round(nextForecast.pop * 100) : 0;

  return (
    <div className="main-weather">
      <div className="main-weather-info">
        <h2>{name}</h2>
        <p className="rain-chance">Chance of rain: {chanceOfRain}%</p>
     <p className="big-temp">{Math.round(main.temp)}{unitLabel}</p>
      </div>
      <div className="main-weather-icon">{emoji}</div>
    </div>
  );
}