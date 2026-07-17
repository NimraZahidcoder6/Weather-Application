import { getWeatherEmoji } from "../utils/weatherIcons";

export default function WeeklyForecast({ forecast, unit }) {
  if (!forecast || forecast.length === 0) return null;
  const unitLabel = unit === "imperial" ? "°F" : "°C";

  const daily = forecast.filter((item) => item.dt_txt.includes("12:00:00"));

  return (
    <div className="weekly-forecast">
      <p className="section-title">5-Day Forecast</p>
      {daily.map((day, index) => {
        const dayName =
          index === 0
            ? "Today"
            : new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" });
        const isNight = day.weather[0].icon.includes("n");
        const emoji = getWeatherEmoji(day.weather[0].main, isNight);

        return (
          <div key={day.dt} className="weekly-row">
            <span className="weekly-day">{dayName}</span>
            <span className="weekly-icon">{emoji}</span>
            <span className="weekly-desc">{day.weather[0].main}</span>
          <span className="weekly-temp">
              {Math.round(day.main.temp_max)}{unitLabel}/{Math.round(day.main.temp_min)}{unitLabel}
            </span>
          </div>
        );
      })}
    </div>
  );
}