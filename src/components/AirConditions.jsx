export default function AirConditions({ data, forecast }) {
  if (!data) return null;

  const { main, wind } = data;
  const nextForecast = forecast[0];
  const chanceOfRain = nextForecast ? Math.round(nextForecast.pop * 100) : 0;

  return (
    <div className="air-conditions">
      <p className="section-title">Air Conditions</p>
      <div className="air-grid">
        <div className="air-item">
          <span className="air-label">Real Feel</span>
          <span className="air-value">{Math.round(main.feels_like)}°</span>
        </div>
        <div className="air-item">
          <span className="air-label">Wind</span>
          <span className="air-value">{wind.speed} km/h</span>
        </div>
        <div className="air-item">
          <span className="air-label">Chance of rain</span>
          <span className="air-value">{chanceOfRain}%</span>
        </div>
        <div className="air-item">
          <span className="air-label">Humidity</span>
          <span className="air-value">{main.humidity}%</span>
        </div>
      </div>
    </div>
  );
}