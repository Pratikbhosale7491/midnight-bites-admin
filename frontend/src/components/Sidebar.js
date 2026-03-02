import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const navItems = [
  { path: '/', icon: '📊', label: 'Dashboard' },
  { path: '/orders', icon: '🛒', label: 'Orders' },
  { path: '/users', icon: '👥', label: 'Users' },
  { path: '/menu', icon: '🍽️', label: 'Menu' },
];

const Sidebar = () => {
  const { pathname } = useLocation();
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div style={styles.sidebar}>
      <div style={styles.logo}>🌙 MB Admin</div>
      <nav style={styles.nav}>
        {navItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            style={pathname === item.path ? styles.activeLink : styles.link}
          >
            <span style={styles.icon}>{item.icon}</span>
            {item.label}
          </Link>
        ))}
      </nav>
      <button onClick={handleLogout} style={styles.logoutBtn}>
        🚪 Logout
      </button>
    </div>
  );
};

const styles = {
  sidebar: {
    width: '220px',
    background: '#1a1a2e',
    borderRight: '1px solid #2d2d4e',
    display: 'flex',
    flexDirection: 'column',
    padding: '24px 0',
    minHeight: '100vh',
    position: 'fixed',
    left: 0,
    top: 0,
  },
  logo: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#ff6b35',
    padding: '0 24px 24px',
    borderBottom: '1px solid #2d2d4e',
    marginBottom: '16px',
  },
  nav: { flex: 1, display: 'flex', flexDirection: 'column', gap: '4px', padding: '0 12px' },
  link: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '8px',
    color: '#888',
    textDecoration: 'none',
    fontSize: '15px',
  },
  activeLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    padding: '12px 16px',
    borderRadius: '8px',
    color: '#fff',
    textDecoration: 'none',
    fontSize: '15px',
    background: 'rgba(255,107,53,0.15)',
    borderLeft: '3px solid #ff6b35',
  },
  icon: { fontSize: '18px' },
  logoutBtn: {
    margin: '16px 12px 0',
    background: 'transparent',
    border: '1px solid #2d2d4e',
    color: '#888',
    padding: '12px',
    borderRadius: '8px',
    cursor: 'pointer',
    fontSize: '14px',
  },
};

export default Sidebar;