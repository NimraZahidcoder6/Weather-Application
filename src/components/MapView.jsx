export default function MapView({ data }) {
  return (
    <div className="map-view">
      <p className="section-title">Map</p>
      {data ? (
        <div className="map-placeholder">
          <p className="map-icon">🗺️</p>
          <p>
            {data.name}, {data.sys.country}
          </p>
          <p className="map-coords">
            Lat: {data.coord.lat}, Lon: {data.coord.lon}
          </p>
          <p className="map-note">
            Full interactive map coming soon — this would use a mapping library
            like Leaflet with these coordinates.
          </p>
        </div>
      ) : (
        <p className="empty-text">Search a city first to see its location.</p>
      )}
    </div>
  );
}
