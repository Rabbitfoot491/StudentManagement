export function Pagination({ page, total, size, onPage }) {
  const pages = Math.max(1, Math.ceil(total / size));
  return <div className="pagination"><span>Page {page} of {pages}</span><div>
    <button className="secondary" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
    <button className="secondary" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next</button>
  </div></div>;
}
