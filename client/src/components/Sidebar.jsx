import { Icon } from './Icon';
import { navigation } from '../navigation';
export function Sidebar({ page }) {
  return <aside className="sidebar">
    <div className="brand"><span className="brand-mark"><Icon name="cap" size={27} /></span><div><strong>Student Hub</strong><small>Academic workspace</small></div></div>
    <div className="nav-caption">WORKSPACE</div>
    <nav aria-label="Workspace">{navigation.map(item =>
      <a key={item.id} href={'#' + item.id} className={page === item.id ? 'nav-link active' : 'nav-link'} aria-current={page === item.id ? 'page' : undefined}>
        <Icon name={item.icon} /><span>{item.label}</span>
      </a>)}</nav>
    <div className="sidebar-footer"><span className="footer-dot" /> Academic administration</div>
  </aside>;
}
