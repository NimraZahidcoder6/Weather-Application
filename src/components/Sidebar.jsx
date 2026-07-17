export default function Sidebar({ activeTab, onTabChange }) {
  const items = [
    { name: "Weather", icon: "⛅" },
    { name: "Cities", icon: "🏙️" },
    { name: "Map", icon: "🗺️" },
    { name: "Settings", icon: "⚙️" },
  ];

  return (
    <div className="sidebar">
      <div className="logo">🌬️</div>
      {items.map((item) => (
        <div
          key={item.name}
          className={`sidebar-item ${activeTab === item.name ? "active" : ""}`}
          onClick={() => onTabChange(item.name)}
        >
          <span className="icon">{item.icon}</span>
          <span>{item.name}</span>
        </div>
      ))}
    </div>
  );
}