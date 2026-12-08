import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export default function BookParcelPage() {
  const { token } = useContext(AuthContext);

  const [hubs, setHubs] = useState([]);
  const [originHubId, setOriginHubId] = useState('');
  const [destinationCity, setDestinationCity] = useState('');
  const [weightKg, setWeightKg] = useState('');
  const [serviceType, setServiceType] = useState('standard');

  const [error, setError] = useState('');
  const [trackingId, setTrackingId] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Fetch hubs from backend API for the origin hub dropdown
  useEffect(() => {
    const fetchHubs = async () => {
      try {
        const res = await fetch(`${API_URL}/api/v1/hubs`);
        const data = await res.json();
        if (res.ok && Array.isArray(data.hubs)) {
          setHubs(data.hubs);
        }
      } catch {
        setError('Failed to load hubs from server.');
      }
    };
    fetchHubs();
  }, []);

  // Derive estimated charge directly during render (not stored in useState)
  const parsedWeight = parseFloat(weightKg);
  const estimate =
    !Number.isNaN(parsedWeight) && parsedWeight > 0
      ? Math.round((50 + 20 * parsedWeight) * (serviceType === 'express' ? 1.5 : 1))
      : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setTrackingId('');

    if (!originHubId || !destinationCity.trim() || Number.isNaN(parsedWeight)) {
      setError('Please fill in all parcel details.');
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/api/v1/parcels`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          originHubId,
          destinationCity: destinationCity.trim(),
          weightKg: parsedWeight,
          serviceType,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        setError(
          Array.isArray(data.message) ? data.message.join(', ') : data.message || 'Booking failed.'
        );
        return;
      }

      setTrackingId(data.parcel.trackingId);
      setDestinationCity('');
      setWeightKg('');
      setServiceType('standard');
    } catch {
      setError('Unable to book parcel. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="page-container">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 className="page-title">Book Parcel</h1>
        <p className="page-subtitle">Create a new courier shipment from an operational hub.</p>
      </div>

      <div className="surface-card" style={{ maxWidth: '720px' }}>
        {error && <div className="error-banner">{error}</div>}
        {trackingId && (
          <div className="success-banner">
            <div>Parcel booked successfully</div>
            <span className="tracking-pill">{trackingId}</span>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="originHub">Origin Hub</label>
              <select
                id="originHub"
                value={originHubId}
                onChange={(e) => setOriginHubId(e.target.value)}
                required
              >
                <option value="">Select an origin hub</option>
                {hubs.map((hub) => (
                  <option key={hub._id} value={hub._id} disabled={!hub.isOperational}>
                    {hub.name} ({hub.city}){!hub.isOperational ? ' - Unavailable' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="destinationCity">Destination City</label>
              <input
                id="destinationCity"
                type="text"
                value={destinationCity}
                onChange={(e) => setDestinationCity(e.target.value)}
                placeholder="e.g. Pune"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="weightKg">Weight (kg)</label>
              <input
                id="weightKg"
                type="number"
                step="0.1"
                min="0.1"
                max="30"
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                placeholder="0.1 - 30"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="serviceType">Service Type</label>
              <select
                id="serviceType"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value)}
              >
                <option value="standard">Standard</option>
                <option value="express">Express</option>
              </select>
            </div>
          </div>

          <div className="summary-panel">
            <div>
              <div className="summary-label">Estimated charge: ₹{estimate}</div>
              <div className="summary-rule">₹50 + ₹20/kg, x1.5 express</div>
            </div>
            <div className="summary-amount">₹{estimate}</div>
          </div>

          <button type="submit" className="btn btn-primary" disabled={submitting}>
            {submitting ? 'Booking...' : 'Book Parcel'}
          </button>
        </form>
      </div>
    </div>
  );
}
