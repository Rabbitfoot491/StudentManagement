import { useEffect, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './pages/Dashboard';
import { Records } from './pages/Records';
import { currentPage, navigation } from './navigation';
export function App() {
  const [page, setPage] = useState(currentPage);
  useEffect(() => {
    const change = () => setPage(currentPage());
    window.addEventListener('hashchange', change);
    return () => window.removeEventListener('hashchange', change);
  }, []);
  const title = navigation.find(item => item.id === page)?.label || 'Dashboard';
  return <div className="app-shell"><Sidebar page={page} />
    <main className="main"><header className="topbar"><div><span>Workspace</span><span className="crumb-separator">/</span><strong>{title}</strong></div>
      <span className="workspace-label"><i /> College workspace</span></header>
      <div className="content">{page === 'dashboard' ? <Dashboard /> : <Records key={page} resource={page} />}</div>
    </main>
  </div>;
}
