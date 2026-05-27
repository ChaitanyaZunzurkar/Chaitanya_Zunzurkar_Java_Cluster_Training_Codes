export default function Sidebar({ activeSection, onNavigate, isOnline }) {
  const navItems = [
    { id: 'dashboard', label: 'Flights' },
    { id: 'add-flight', label: 'New Flight' },
    { id: 'search', label: 'Search' },
  ];

  return (
    <header className="topbar">
      <div className="brand-block">
        <span className="brand-mark">FA</span>
        <div>
          <strong>FlightAtlas</strong>
          <span>route manager</span>
        </div>
      </div>

      <nav className="topnav">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
            onClick={() => onNavigate(item.id)}
            id={`nav-${item.id}`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="connection-status">
        <span className={`status-dot ${!isOnline ? 'offline' : ''}`}></span>
        <span>{isOnline ? 'Live API' : 'API Offline'}</span>
      </div>
    </header>
  );
}
