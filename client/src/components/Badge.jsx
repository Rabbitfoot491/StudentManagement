export function Badge({ children }) {
  const tone = ['Active', 'Present', 'A'].includes(children) ? 'positive'
    : ['Absent', 'Inactive', 'F'].includes(children) ? 'negative' : 'neutral';
  return <span className={'badge ' + tone}>{children}</span>;
}
export function Avatar({ name }) {
  const initials = (name || '?').split(' ').filter(Boolean).slice(0, 2).map(part => part[0]).join('').toUpperCase();
  const tone = (name || '').split('').reduce((sum, char) => sum + char.charCodeAt(0), 0) % 4;
  return <span className={'avatar tone-' + tone} aria-hidden="true">{initials}</span>;
}
