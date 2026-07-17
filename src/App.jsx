import { useState } from "react";
import Sidebar from "./components/Sidebar";
import SearchBar from "./components/Searchbar";
import SearchHistory from "./components/SearchHistory";
import MainWeather from "./components/MainWeather";
import TodayForecast from "./components/TodayForecast";
import AirConditions from "./components/AirConditions";
import WeeklyForecast from "./components/WeeklyForecast";
import CitiesView from "./components/CitiesView";
import MapView from "./components/MapView";
import SettingsView from "./components/SettingsView";
import { useWeather } from "./hooks/UseWeather";

import sunnyBg from "./assets/sunny.jpg";
import rainyBg from "./assets/rainy.jpg";
import cloudyBg from "./assets/cloudy.jpg";
import snowBg from "./assets/snow.jpg";
import nightBg from "./assets/night.jpg";
import defaultVideo from "./assets/default-bg.mp4";

import "./App.css";

function getBackground(data) {
  if (!data) return null;
  const main = data.weather[0].main.toLowerCase();
  const isNight = data.weather[0].icon.includes("n");

  if (isNight) return nightBg;
  if (main.includes("rain") || main.includes("drizzle")) return rainyBg;
  if (main.includes("snow")) return snowBg;
  if (main.includes("cloud")) return cloudyBg;
  if (main.includes("clear")) return sunnyBg;
  return null;
}

function App() {
  const { data, forecast, loading, error, fetchWeather } = useWeather();
  const [history, setHistory] = useState([]);
  const [activeTab, setActiveTab] = useState("Weather");
  const [unit, setUnit] = useState("metric");
  const background = getBackground(data);

  const handleSearch = async (city) => {
    const result = await fetchWeather(city, unit);
    if (result) {
      setHistory((prev) => {
        const filtered = prev.filter(
          (c) => c.toLowerCase() !== city.toLowerCase()
        );
        return [city, ...filtered].slice(0, 5);
      });
    }
  };

  const handleUnitChange = (newUnit) => {
    setUnit(newUnit);
    if (data) {
      fetchWeather(data.name, newUnit); // re-fetch current city in new unit
    }
  };

  const handleCitySelect = (city) => {
    setActiveTab("Weather");
    handleSearch(city);
  };

  return (
    <div className="page">
      {!background && (
        <video className="bg-video" autoPlay loop muted playsInline src={defaultVideo} />
      )}
      {background && (
        <div className="bg-image" style={{ backgroundImage: `url(${background})` }} />
      )}

      <div className="dashboard">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />

        <div className="main-content">
          {activeTab === "Weather" && (
            <>
              <SearchBar onSearch={handleSearch} />
              <SearchHistory history={history} onSelect={handleSearch} />

              {loading && <p className="status">Loading...</p>}
              {error && <p className="status error">{error}</p>}

              {!loading && !error && data && (
                <div className="content-grid">
                  <div className="left-column">
                    <MainWeather data={data} forecast={forecast} unit={unit} />
                    <TodayForecast forecast={forecast} unit={unit} />
                    <AirConditions data={data} forecast={forecast} unit={unit} />
                  </div>
                  <div className="right-column">
                    <WeeklyForecast forecast={forecast} unit={unit} />
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "Cities" && (
            <CitiesView history={history} onSelect={handleCitySelect} />
          )}

          {activeTab === "Map" && <MapView data={data} />}

          {activeTab === "Settings" && (
            <SettingsView unit={unit} onUnitChange={handleUnitChange} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;