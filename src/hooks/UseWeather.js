import { useState } from "react";

export function useWeather() {
  const [data, setData] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchWeather = async (city, unit = "metric") => {
    setLoading(true);
    setError(null);
    try {
      const apiKey = import.meta.env.VITE_WEATHER_API_KEY;

      const weatherRes = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${apiKey}`
      );
      const weatherJson = await weatherRes.json();
      if (!weatherRes.ok) throw new Error(weatherJson.message || "City not found");

      const forecastRes = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${apiKey}`
      );
      const forecastJson = await forecastRes.json();
      if (!forecastRes.ok) throw new Error(forecastJson.message || "Forecast not found");

      setData(weatherJson);
      setForecast(forecastJson.list);
      return weatherJson;
    } catch (err) {
      setError(err.message);
      setData(null);
      setForecast([]);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { data, forecast, loading, error, fetchWeather };
}