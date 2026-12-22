export function Feedback({ loading, error, empty, onRetry }) {
  if (loading) return <div className="feedback" role="status">Loading records…</div>;
  if (error) return <div className="feedback error" role="alert">{error} {onRetry && <button onClick={onRetry}>Try again</button>}</div>;
  if (empty) return <div className="feedback">No records yet. Add a record to get started.</div>;
  return null;
}
