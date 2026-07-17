export default function SearchHistory({ history, onSelect }) {
  if (history.length === 0) return null;

  return (
    <div className="search-history">
      <p>Recent searches:</p>
      <div className="history-chips">
        {history.map((city, index) => (
          <button key={index} onClick={() => onSelect(city)}>
            {city}
          </button>
        ))}
      </div>
    </div>
  );
}