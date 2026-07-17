export default function WeatherCard({ data }) {
  if (!data) return null;

  const { name, main, weather, wind, sys } = data;
  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <h2>{name}, {sys.country}</h2>
      <img src={iconUrl} alt={weather[0].description} />
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p className="desc">{weather[0].description}</p>

      <div className="details">
        <div>
          <span>Feels like</span>
          <strong>{Math.round(main.feels_like)}°C</strong>
        </div>
        <div>
          <span>Humidity</span>
          <strong>{main.humidity}%</strong>
        </div>
        <div>
          <span>Wind</span>
          <strong>{wind.speed} m/s</strong>
        </div>
      </div>
    </div>
  );
}