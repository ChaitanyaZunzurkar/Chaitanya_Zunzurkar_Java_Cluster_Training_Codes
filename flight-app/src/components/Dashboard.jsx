import { useMemo, useState } from 'react';

export default function Dashboard({ flights, loading, onRefresh, onDelete, onNavigateToAdd }) {
  const [filter, setFilter] = useState('');

  const stats = useMemo(() => {
    const total = flights.length;
    const carriers = new Set(flights.map((flight) => flight.carrier)).size;
    const routes = new Set(flights.map((flight) => `${flight.source}-${flight.destination}`)).size;
    const avgCost = total
      ? (flights.reduce((sum, flight) => sum + Number(flight.cost || 0), 0) / total).toFixed(2)
      : '0.00';

    return { total, carriers, routes, avgCost };
  }, [flights]);

  const filteredFlights = useMemo(() => {
    const value = filter.trim().toLowerCase();
    if (!value) return flights;

    return flights.filter((flight) =>
      flight.code.toLowerCase().includes(value) ||
      flight.carrier.toLowerCase().includes(value) ||
      flight.source.toLowerCase().includes(value) ||
      flight.destination.toLowerCase().includes(value)
    );
  }, [flights, filter]);

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Flights</h1>
          <p>Manage all flight records</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={onRefresh} id="btn-refresh">
            Refresh
          </button>
          <button className="btn btn-primary" onClick={onNavigateToAdd}>
            Add Flight
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-box">
          <span>Total Flights</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="stat-box">
          <span>Carriers</span>
          <strong>{stats.carriers}</strong>
        </div>
        <div className="stat-box">
          <span>Routes</span>
          <strong>{stats.routes}</strong>
        </div>
        <div className="stat-box">
          <span>Average Cost</span>
          <strong>Rs. {stats.avgCost}</strong>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Flight List</h2>
          <input
            type="text"
            className="input search-input"
            placeholder="Search flights"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            id="table-search"
          />
        </div>

        {loading ? (
          <div className="empty-box">Loading flights...</div>
        ) : filteredFlights.length === 0 ? (
          <div className="empty-box">
            <h3>{filter ? 'No flights found' : 'No flights added'}</h3>
            <p>{filter ? 'Try another search term.' : 'Add a flight to begin.'}</p>
            {!filter && (
              <button className="btn btn-primary" onClick={onNavigateToAdd}>
                Add Flight
              </button>
            )}
          </div>
        ) : (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Carrier</th>
                  <th>Source</th>
                  <th>Destination</th>
                  <th>Cost</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredFlights.map((flight) => (
                  <tr key={flight.code}>
                    <td>{flight.code}</td>
                    <td>{flight.carrier}</td>
                    <td>{flight.source}</td>
                    <td>{flight.destination}</td>
                    <td>Rs. {Number(flight.cost).toFixed(2)}</td>
                    <td>
                      <button
                        className="link-danger"
                        onClick={() => onDelete(flight)}
                        aria-label={`Delete ${flight.code}`}
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
