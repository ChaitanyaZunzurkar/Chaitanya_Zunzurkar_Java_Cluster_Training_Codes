import { useState } from 'react';
import { flightApi } from '../api/flightApi';
import { showToast } from './toastStore';

const SEARCH_TYPES = [
  { id: 'code', label: 'Code' },
  { id: 'carrier', label: 'Carrier' },
  { id: 'source', label: 'Source' },
  { id: 'destination', label: 'Destination' },
  { id: 'route', label: 'Route' },
  { id: 'cost', label: 'Cost Range' },
];

const PLACEHOLDERS = {
  code: 'Enter flight code',
  carrier: 'Enter carrier',
  source: 'Enter source city',
  destination: 'Enter destination city',
};

export default function Search() {
  const [searchType, setSearchType] = useState('code');
  const [query, setQuery] = useState('');
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [minCost, setMinCost] = useState('');
  const [maxCost, setMaxCost] = useState('');
  const [results, setResults] = useState(null);
  const [searching, setSearching] = useState(false);

  const resetResults = (type) => {
    setSearchType(type);
    setResults(null);
  };

  const searchFlights = async () => {
    if (searchType === 'route' && (!source.trim() || !destination.trim())) {
      showToast('Enter both source and destination', 'error');
      return;
    }

    if (searchType === 'cost' && (!minCost || !maxCost)) {
      showToast('Enter min and max cost', 'error');
      return;
    }

    if (!['route', 'cost'].includes(searchType) && !query.trim()) {
      showToast('Enter a search value', 'error');
      return;
    }

    setSearching(true);

    try {
      let data = [];

      if (searchType === 'code') {
        const flight = await flightApi.findByCode(query);
        data = flight ? [flight] : [];
      } else if (searchType === 'carrier') {
        data = await flightApi.findByCarrier(query);
      } else if (searchType === 'source') {
        data = await flightApi.findBySource(query);
      } else if (searchType === 'destination') {
        data = await flightApi.findByDestination(query);
      } else if (searchType === 'route') {
        data = await flightApi.findByRoute(source, destination);
      } else {
        data = await flightApi.findByCostRange(Number(minCost), Number(maxCost));
      }

      const list = Array.isArray(data) ? data : [];
      setResults(list);
      showToast(list.length ? `Found ${list.length} flight(s)` : 'No flights found', list.length ? 'success' : 'error');
    } catch (err) {
      setResults([]);
      showToast(err.message || 'Search failed', 'error');
    } finally {
      setSearching(false);
    }
  };

  const onEnter = (e) => {
    if (e.key === 'Enter') searchFlights();
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Search Flights</h1>
          <p>Find flights by code, carrier, route or cost</p>
        </div>
      </div>

      <div className="panel search-panel">
        <div className="tabs">
          {SEARCH_TYPES.map((type) => (
            <button
              key={type.id}
              className={`tab-btn ${searchType === type.id ? 'active' : ''}`}
              onClick={() => resetResults(type.id)}
              id={`tab-${type.id}`}
            >
              {type.label}
            </button>
          ))}
        </div>

        <div className="search-row">
          {searchType === 'route' && (
            <>
              <input
                type="text"
                className="input"
                placeholder="Source"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                onKeyDown={onEnter}
              />
              <input
                type="text"
                className="input"
                placeholder="Destination"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                onKeyDown={onEnter}
              />
            </>
          )}

          {searchType === 'cost' && (
            <>
              <input
                type="number"
                className="input"
                placeholder="Min cost"
                min="0"
                value={minCost}
                onChange={(e) => setMinCost(e.target.value)}
                onKeyDown={onEnter}
              />
              <input
                type="number"
                className="input"
                placeholder="Max cost"
                min="0"
                value={maxCost}
                onChange={(e) => setMaxCost(e.target.value)}
                onKeyDown={onEnter}
              />
            </>
          )}

          {!['route', 'cost'].includes(searchType) && (
            <input
              type="text"
              className="input"
              placeholder={PLACEHOLDERS[searchType]}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={onEnter}
              id="search-input"
            />
          )}

          <button className="btn btn-primary" onClick={searchFlights} disabled={searching} id="btn-search">
            {searching ? 'Searching...' : 'Search'}
          </button>
        </div>
      </div>

      {results !== null && (
        <div className="panel">
          <div className="panel-header">
            <h2>Results ({results.length})</h2>
          </div>

          {results.length === 0 ? (
            <div className="empty-box">No flights matched your search.</div>
          ) : (
            <div className="result-list">
              {results.map((flight) => (
                <div className="flight-card" key={flight.code}>
                  <div>
                    <strong>{flight.code}</strong>
                    <p>{flight.carrier}</p>
                  </div>
                  <div>
                    <span>{flight.source} to {flight.destination}</span>
                    <strong>Rs. {Number(flight.cost).toFixed(2)}</strong>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
