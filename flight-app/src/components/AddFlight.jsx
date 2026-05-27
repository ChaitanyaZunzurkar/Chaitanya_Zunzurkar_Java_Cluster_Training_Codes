import { useState } from 'react';
import { flightApi } from '../api/flightApi';
import { showToast } from './toastStore';

const emptyFlight = {
  code: '',
  carrier: '',
  source: '',
  destination: '',
  cost: '',
};

export default function AddFlight({ onFlightAdded }) {
  const [form, setForm] = useState(emptyFlight);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);

    try {
      await flightApi.save({
        ...form,
        cost: Number(form.cost),
      });
      showToast(`${form.code} has been added.`, 'success');
      setForm(emptyFlight);
      onFlightAdded();
    } catch (err) {
      showToast(err.message || 'Failed to save flight', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="page">
      <div className="page-header">
        <div>
          <h1>Add Flight</h1>
          <p>Enter flight details</p>
        </div>
      </div>

      <div className="panel">
        <form onSubmit={handleSubmit} id="add-flight-form">
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="flight-code" className="form-label">Flight Code</label>
              <input
                type="text"
                id="flight-code"
                name="code"
                className="input"
                placeholder="AI 202"
                value={form.code}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="flight-carrier" className="form-label">Carrier</label>
              <input
                type="text"
                id="flight-carrier"
                name="carrier"
                className="input"
                placeholder="Air India"
                value={form.carrier}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="flight-source" className="form-label">Source</label>
              <input
                type="text"
                id="flight-source"
                name="source"
                className="input"
                placeholder="Mumbai"
                value={form.source}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="flight-destination" className="form-label">Destination</label>
              <input
                type="text"
                id="flight-destination"
                name="destination"
                className="input"
                placeholder="Delhi"
                value={form.destination}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="flight-cost" className="form-label">Cost</label>
              <input
                type="number"
                id="flight-cost"
                name="cost"
                className="input"
                placeholder="4500"
                min="0"
                step="0.01"
                value={form.cost}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setForm(emptyFlight)}
              id="btn-reset-form"
            >
              Clear
            </button>
            <button type="submit" className="btn btn-primary" disabled={saving} id="btn-save-flight">
              {saving ? 'Saving...' : 'Save Flight'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
