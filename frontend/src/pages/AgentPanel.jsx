export default function AgentPanel() {
  return (
    <div className="page-container">
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 className="page-title">Agent Panel</h1>
        <p className="page-subtitle">Manage hub operations and parcel status transitions.</p>
      </div>

      <div className="surface-card">
        <div className="agent-placeholder">Parcel status updates will appear here</div>
      </div>
    </div>
  );
}
