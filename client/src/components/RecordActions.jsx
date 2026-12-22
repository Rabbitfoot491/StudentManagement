import { Icon } from './Icon';
export function RecordActions({ record, onEdit, onDelete }) {
  return <div className="row-actions">
    <button className="icon-button" title="Edit record" aria-label="Edit record" onClick={() => onEdit(record)}><Icon name="edit" size={17} /></button>
    <button className="icon-button delete" title="Delete record" aria-label="Delete record" onClick={() => onDelete(record)}><Icon name="trash" size={17} /></button>
  </div>;
}
