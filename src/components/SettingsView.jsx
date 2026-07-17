export default function SettingsView({ unit, onUnitChange }) {
  return (
    <div className="settings-view">
      <p className="section-title">Settings</p>
      <div className="setting-row">
        <span>Temperature Unit</span>
        <div className="unit-toggle">
          <button
            className={unit === "metric" ? "active" : ""}
            onClick={() => onUnitChange("metric")}
          >
            °C
          </button>
          <button
            className={unit === "imperial" ? "active" : ""}
            onClick={() => onUnitChange("imperial")}
          >
            °F
          </button>
        </div>
      </div>
    </div>
  );
}