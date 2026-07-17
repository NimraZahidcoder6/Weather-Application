export default function CitiesView({ history, onSelect }) {
  return (
    <div className="cities-view">
      <p className="section-title">Your Searched Cities</p>
      {history.length === 0 ? (
        <p className="empty-text">No cities searched yet. Try searching one from the Weather tab.</p>
      ) : (
        <div className="cities-list">
          {history.map((city, index) => (
            <div
              key={index}
              className="city-row"
              onClick={() => onSelect(city)}
            >
              <span className="city-icon">📍</span>
              <span>{city}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}