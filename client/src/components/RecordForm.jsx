import { useEffect, useState } from 'react';
import { createRecord, updateRecord, request } from '../api';
import { formValues, formPayload } from '../format';
import { FormField } from './FormField';
import { Icon } from './Icon';
export function RecordForm({ resource, definition, record, onClose, onSaved }) {
  const [values, setValues] = useState(() => formValues(definition.fields, record));
  const [options, setOptions] = useState({});
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    let active = true;
    const sources = [...new Set(definition.fields.map(field => field.source).filter(Boolean))];
    Promise.all(sources.map(async source => [source, await request(source)]))
      .then(entries => { if (active) { setOptions(Object.fromEntries(entries)); setReady(true); } })
      .catch(err => { if (active) setError(err.message); });
    return () => { active = false; };
  }, [definition]);
  function change(key, value) { setValues(previous => ({ ...previous, [key]: value })); }
  async function submit(event) {
    event.preventDefault();
    setBusy(true); setError('');
    try {
      const payload = formPayload(definition.fields, values);
      if (record) await updateRecord(resource, record._id, payload);
      else await createRecord(resource, payload);
      onSaved();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget && !busy) onClose(); }}>
    <section className="modal" role="dialog" aria-modal="true" aria-labelledby="form-title">
      <div className="modal-heading"><h2 id="form-title">{record ? 'Edit' : 'Add'} {definition.singular}</h2>
        <button className="icon-button" aria-label="Close form" onClick={onClose} disabled={busy}><Icon name="close" /></button>
      </div>
      <form onSubmit={submit}>
        <div className="form-grid">{definition.fields.map(field => <FormField key={field.key} field={field} value={values[field.key]} onChange={change} options={options[field.source]} />)}</div>
        {error && <p className="form-error" role="alert">{error}</p>}
        <div className="modal-actions"><button type="button" className="secondary" onClick={onClose} disabled={busy}>Cancel</button>
          <button className="primary" disabled={busy || !ready}>{busy ? 'Saving…' : 'Save record'}</button></div>
      </form>
    </section>
  </div>;
}
