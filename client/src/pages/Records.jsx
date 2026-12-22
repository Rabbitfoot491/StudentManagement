import { useMemo, useState } from 'react';
import { definitions } from '../forms';
import { useResource } from '../hooks/useResource';
import { Feedback } from '../components/Feedback';
import { RecordTable } from '../components/RecordTable';
import { RecordActions } from '../components/RecordActions';
import { RecordForm } from '../components/RecordForm';
import { ConfirmDelete } from '../components/ConfirmDelete';
import { Icon } from '../components/Icon';
import { Pagination } from '../components/Pagination';
export function Records({ resource }) {
  const definition = definitions[resource];
  const { data, loading, error, refresh } = useResource(resource);
  const [query, setQuery] = useState('');
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);
  const [notice, setNotice] = useState('');
  const filtered = useMemo(() => (data || []).filter(record => searchable(record).includes(query.trim().toLowerCase())), [data, query]);
  const size = 10;
  const current = Math.min(page, Math.max(1, Math.ceil(filtered.length / size)));
  function saved() { setEditing(null); setNotice('Record saved successfully.'); refresh(); }
  function deleted() { setDeleting(null); setNotice('Record deleted.'); refresh(); }
  const actions = record => <RecordActions record={record} onEdit={setEditing} onDelete={setDeleting} />;
  return <section className="records-page">
    <div className="page-intro"><div><div className="eyebrow muted">ACADEMIC RECORDS</div><h2>{definition.title}</h2><p>{definition.description}</p></div>
      <button className="primary" onClick={() => { setNotice(''); setEditing({}); }}><Icon name="plus" size={18} /> Add {definition.singular}</button>
    </div>
    {notice && <div className="notice" role="status">{notice}<button className="icon-button" aria-label="Dismiss" onClick={() => setNotice('')}><Icon name="close" size={16} /></button></div>}
    <div className="panel">
      <div className="toolbar"><label className="search-box"><Icon name="search" size={19} /><input placeholder={'Search ' + definition.title.toLowerCase()} value={query} onChange={event => { setQuery(event.target.value); setPage(1); }} /></label>
        <span className="record-count">{filtered.length} records</span></div>
      <Feedback loading={loading} error={error} onRetry={refresh} empty={!loading && !error && !filtered.length} />
      {!loading && !error && filtered.length > 0 && <>
        <RecordTable resource={resource} records={filtered.slice((current - 1) * size, current * size)} actions={actions} />
        <Pagination page={current} total={filtered.length} size={size} onPage={setPage} />
      </>}
    </div>
    {editing && <RecordForm resource={resource} definition={definition} record={editing._id ? editing : null} onClose={() => setEditing(null)} onSaved={saved} />}
    {deleting && <ConfirmDelete resource={resource} singular={definition.singular} record={deleting} onClose={() => setDeleting(null)} onDeleted={deleted} />}
  </section>;
}
function searchable(record) {
  return JSON.stringify(record, (key, value) => key.startsWith('_') || ['createdAt', 'updatedAt'].includes(key) ? undefined : value).toLowerCase();
}
