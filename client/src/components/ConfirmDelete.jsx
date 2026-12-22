import { useState } from 'react';
import { deleteRecord } from '../api';
export function ConfirmDelete({ resource, singular, record, onClose, onDeleted }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  async function confirm() {
    setBusy(true);
    try { await deleteRecord(resource, record._id); onDeleted(); }
    catch (err) { setError(err.message); setBusy(false); }
  }
  return <div className="modal-backdrop"><section className="modal compact" role="dialog" aria-modal="true" aria-labelledby="delete-title">
    <h2 id="delete-title">Delete {singular}?</h2>
    <p>This permanently removes the selected record. Linked records must be removed first.</p>
    {error && <p role="alert" className="form-error">{error}</p>}
    <div className="modal-actions"><button className="secondary" onClick={onClose} disabled={busy}>Cancel</button>
      <button className="danger" onClick={confirm} disabled={busy}>{busy ? 'Deleting…' : 'Delete record'}</button></div>
  </section></div>;
}
