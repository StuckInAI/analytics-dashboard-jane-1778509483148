import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Bell, Search, RefreshCw } from 'lucide-react';
import styles from '@/components/layout/Header.module.css';

const pageTitles: Record<string, { title: string; subtitle: string }> = {
  '/overview': { title: 'Overview', subtitle: 'Welcome back, John' },
  '/analytics': { title: 'Analytics', subtitle: 'Detailed performance metrics' },
  '/users': { title: 'Users', subtitle: 'Manage your team members' },
  '/reports': { title: 'Reports', subtitle: 'Download and view reports' },
  '/settings': { title: 'Settings', subtitle: 'Configure your preferences' },
};

export default function Header() {
  const location = useLocation();
  const [searchValue, setSearchValue] = useState('');
  const pageInfo = pageTitles[location.pathname] || { title: 'Dashboard', subtitle: '' };

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <div>
          <h1 className={styles.title}>{pageInfo.title}</h1>
          {pageInfo.subtitle && <p className={styles.subtitle}>{pageInfo.subtitle}</p>}
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.searchBox}>
          <Search size={15} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search..."
            value={searchValue}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchValue(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <button className={styles.iconBtn} title="Refresh">
          <RefreshCw size={16} />
        </button>
        <button className={styles.iconBtn} title="Notifications">
          <Bell size={16} />
          <span className={styles.badge}>3</span>
        </button>
      </div>
    </header>
  );
}
