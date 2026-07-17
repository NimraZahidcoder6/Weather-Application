import { getWeatherEmoji } from "../utils/weatherIcons";

export default function TodayForecast({ forecast, unit }) {
  if (!forecast || forecast.length === 0) return null;
  const unitLabel = unit === "imperial" ? "°F" : "°C";

  const todaySlots = forecast.slice(0, 6);

  return (
    <div className="today-forecast">
      <p className="section-title">Today's Forecast</p>
      <div className="hourly-row">
        {todaySlots.map((item) => {
          const time = new Date(item.dt_txt).toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
          });
          const isNight = item.weather[0].icon.includes("n");
          const emoji = getWeatherEmoji(item.weather[0].main, isNight);

          return (
            <div key={item.dt} className="hourly-item">
              <p className="hour-label">{time}</p>
              <p className="hour-icon">{emoji}</p>
             <p className="hour-temp">{Math.round(item.main.temp)}{unitLabel}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}