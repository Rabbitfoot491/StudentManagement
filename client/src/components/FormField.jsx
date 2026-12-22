import { optionLabel } from '../format';
export function FormField({ field, value, onChange, options }) {
  const shared = { id: 'field-' + field.key, name: field.key, value, required: !field.optional,
    onChange: event => onChange(field.key, event.target.value) };
  return <label className="form-field" htmlFor={shared.id}>
    <span>{field.label}{field.optional && <small> (optional)</small>}</span>
    {field.source ? <select {...shared}>
      <option value="">Select {field.label.toLowerCase()}</option>
      {(options || []).map(item => <option key={item._id} value={item._id}>{optionLabel(field.source, item)}</option>)}
    </select> : field.options ? <select {...shared}>
      {field.options.map(item => <option key={item} value={item}>{item}</option>)}
    </select> : <input {...shared} type={field.type || 'text'} min={field.min} max={field.max} step={field.type === 'number' ? 'any' : undefined} />}
  </label>;
}
