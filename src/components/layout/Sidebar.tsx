import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  BarChart3,
  Users,
  FileText,
  Settings,
  Zap,
  ChevronRight,
} from 'lucide-react';
import styles from '@/components/layout/Sidebar.module.css';

type NavItem = {
  label: string;
  path: string;
  icon: React.ReactNode;
};

const navItems: NavItem[] = [
  { label: 'Overview', path: '/overview', icon: <LayoutDashboard size={18} /> },
  { label: 'Analytics', path: '/analytics', icon: <BarChart3 size={18} /> },
  { label: 'Users', path: '/users', icon: <Users size={18} /> },
  { label: 'Reports', path: '/reports', icon: <FileText size={18} /> },
  { label: 'Settings', path: '/settings', icon: <Settings size={18} /> },
];

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <div className={styles.logoIcon}>
          <Zap size={20} fill="currentColor" />
        </div>
        <span className={styles.logoText}>Nexus</span>
      </div>

      <nav className={styles.nav}>
        <p className={styles.navLabel}>Main Menu</p>
        <ul className={styles.navList}>
          {navItems.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                className={({ isActive }) =>
                  [styles.navLink, isActive ? styles.navLinkActive : ''].join(' ')
                }
              >
                <span className={styles.navIcon}>{item.icon}</span>
                <span className={styles.navLinkLabel}>{item.label}</span>
                <ChevronRight size={14} className={styles.navArrow} />
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>

      <div className={styles.footer}>
        <div className={styles.userCard}>
          <div className={styles.avatar}>JD</div>
          <div className={styles.userInfo}>
            <p className={styles.userName}>John Doe</p>
            <p className={styles.userRole}>Administrator</p>
          </div>
        </div>
      </div>
    </aside>
  );
}
