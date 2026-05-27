export default function DeleteModal({ flight, onConfirm, onCancel }) {
  if (!flight) return null;

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-icon modal-icon-danger">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
            <line x1="10" y1="11" x2="10" y2="17"></line>
            <line x1="14" y1="11" x2="14" y2="17"></line>
          </svg>
        </div>
        <h3>Delete Flight</h3>
        <p>
          Are you sure you want to delete <strong>{flight.code}</strong>? This action cannot be undone.
        </p>
        <div className="modal-actions">
          <button className="btn btn-ghost" onClick={onCancel} id="btn-cancel-delete">
            Cancel
          </button>
          <button className="btn btn-danger" onClick={onConfirm} id="btn-confirm-delete">
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
