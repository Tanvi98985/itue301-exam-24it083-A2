// Soft-tinted status pill colour mapping (blue, orange, purple, green, grey)
const STATUS_STYLES = {
  booked: { backgroundColor: '#dbeafe', color: '#1e40af' },
  'in-transit': { backgroundColor: '#ffedd5', color: '#c2410c' },
  'out-for-delivery': { backgroundColor: '#f3e8ff', color: '#6b21a8' },
  delivered: { backgroundColor: '#dcfce7', color: '#15803d' },
  cancelled: { backgroundColor: '#f1f5f9', color: '#475569' },
};

// Purely presentational parcel card (never calls the API)
export default function ParcelCard({
  trackingId,
  destinationCity,
  weightKg,
  serviceType,
  status,
  charge,
  onCancel,
}) {
  const pillStyle = STATUS_STYLES[status] || STATUS_STYLES.cancelled;

  return (
    <article className="parcel-card">
      <div className="parcel-top">
        <div>
          <span className="tracking-label">TRACKING ID</span>
          <span className="tracking-value">{trackingId}</span>
        </div>
        <span className="status-pill" style={pillStyle}>
          {status}
        </span>
      </div>

      <dl className="parcel-dl">
        <div>
          <dt className="parcel-dt">Destination</dt>
          <dd className="parcel-dd">{destinationCity}</dd>
        </div>
        <div>
          <dt className="parcel-dt">Weight</dt>
          <dd className="parcel-dd">{weightKg} kg</dd>
        </div>
        <div>
          <dt className="parcel-dt">Service</dt>
          <dd className="parcel-dd" style={{ textTransform: 'capitalize' }}>
            <span>{serviceType}</span>
            {serviceType === 'express' && <span className="express-tag">EXPRESS</span>}
          </dd>
        </div>
        <div>
          <dt className="parcel-dt">Charge</dt>
          <dd className="parcel-dd parcel-charge">₹{charge}</dd>
        </div>
      </dl>

      {status === 'booked' && (
        <div className="parcel-footer">
          <button
            type="button"
            className="btn btn-danger-outline"
            onClick={() => onCancel(trackingId)}
          >
            Cancel
          </button>
        </div>
      )}
    </article>
  );
}
