import { useEffect, useState } from "react";

export default function Forecast({ city }) {
  const [forecast, setForecast] = useState([]);

  useEffect(() => {
    if (!city) return;

    const fetchForecast = async () => {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=metric&appid=${apiKey}`
      );
      if (!res.ok) return;
      const json = await res.json();

      // API gives data every 3 hours — pick one entry per day (around midday)
      const daily = json.list.filter((item) =>
        item.dt_txt.includes("12:00:00")
      );
      setForecast(daily);
    };

    fetchForecast();
  }, [city]);

  if (forecast.length === 0) return null;

  return (
    <div className="forecast">
      {forecast.map((day) => (
        <div key={day.dt} className="forecast-day">
          <p>{new Date(day.dt_txt).toLocaleDateString("en-US", { weekday: "short" })}</p>
          <img
            src={`https://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
            alt={day.weather[0].description}
          />
          <p>{Math.round(day.main.temp)}°C</p>
        </div>
      ))}
    </div>
  );
}