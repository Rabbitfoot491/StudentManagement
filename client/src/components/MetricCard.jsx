import { Icon } from './Icon';
export function MetricCard({ icon, label, value, detail, tone }) {
  return <article className="metric-card">
    <div className={'metric-icon ' + tone}><Icon name={icon} size={23} /></div>
    <span className="metric-label">{label}</span>
    <strong className="metric-value">{value ?? '—'}</strong>
    <small>{detail}</small>
  </article>;
}
