const API_BASE = 'http://localhost:8085/flight';

export const flightApi = {
  async getAll() {
    const res = await fetch(`${API_BASE}/all`);
    if (!res.ok) {
      throw new Error('Failed to fetch flights');
    }

    return res.json();
  },

  async save(flight) {
    const res = await fetch(`${API_BASE}/save`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(flight),
    });

    if (!res.ok) {
      throw new Error('Failed to save flight');
    }

    return res.json();
  },

  async findByCode(code) {
    const res = await fetch(`${API_BASE}/code/${encodeURIComponent(code)}`);
    if (!res.ok) {
      throw new Error('Flight not found');
    }

    return res.json();
  },

  async findByCarrier(carrier) {
    const res = await fetch(`${API_BASE}/carrier/${encodeURIComponent(carrier)}`);
    if (!res.ok) { 
      throw new Error('No flights found');
    }

    return res.json();
  },

  async findBySource(source) {
    const res = await fetch(`${API_BASE}/source/${encodeURIComponent(source)}`);
    if (!res.ok) {
      throw new Error('No flights found');
    }

    return res.json();
  },

  async findByDestination(destination) {
    const res = await fetch(`${API_BASE}/destination/${encodeURIComponent(destination)}`);
    if (!res.ok) {
      throw new Error('No flights found'); 
    }

    return res.json();
  },

  async findByRoute(source, destination) {
    const res = await fetch(
      `${API_BASE}/route/${encodeURIComponent(source)}/${encodeURIComponent(destination)}`
    );
    if (!res.ok) {
      throw new Error('No flights found');
    }
    
    return res.json();
  },

  async findByCostRange(min, max) {
    const res = await fetch(`${API_BASE}/cost/${min}/${max}`);
    if (!res.ok){
      throw new Error('No flights found');
    } 

    return res.json();
  },

  async deleteByCode(code) {
    const res = await fetch(`${API_BASE}/delete/${encodeURIComponent(code)}`, {
      method: 'DELETE',
    });

    if (!res.ok) {
      throw new Error('Failed to delete flight');
    }

    return res.text();
  },

  async checkHealth() {
    try {
      const res = await fetch(`${API_BASE}/all`, { method: 'GET' });
      return res.ok;
    } catch {
      return false;
    }
  },
};
