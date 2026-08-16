import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';

const NAV_ALL = [
  { path: '/dashboard',     label: 'Dashboard',        icon: 'dashboard',      roles: ['ADMIN', 'INVENTORY_MANAGER', 'WAREHOUSE_STAFF'] },
  { path: '/transfers',     label: 'All Transfers',    icon: 'swap_horiz',     roles: ['ADMIN', 'INVENTORY_MANAGER'] },
  { path: '/my-transfers',  label: 'My Transfers',     icon: 'assignment',     roles: ['WAREHOUSE_STAFF'] },
  { path: '/transfers/new', label: 'Create Transfer',  icon: 'add_circle',     roles: ['ADMIN', 'INVENTORY_MANAGER'] },
  { path: '/inventory',     label: 'Inventory',        icon: 'inventory_2',    roles: ['ADMIN', 'INVENTORY_MANAGER', 'WAREHOUSE_STAFF'] },
  { path: '/warehouses',    label: 'Warehouses',       icon: 'warehouse',      roles: ['ADMIN', 'INVENTORY_MANAGER'] },
  { path: '/reports',       label: 'Reports',          icon: 'bar_chart',      roles: ['ADMIN', 'INVENTORY_MANAGER'] },
  { path: '/audit-logs',    label: 'Audit Logs',       icon: 'history',        roles: ['ADMIN'] },
  { path: '/notifications', label: 'Notifications',    icon: 'notifications',  roles: ['ADMIN', 'INVENTORY_MANAGER', 'WAREHOUSE_STAFF'] },
  { path: '/users',         label: 'Users',            icon: 'manage_accounts',roles: ['ADMIN'] },
];

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const visibleNav = NAV_ALL.filter(item =>
    !user || item.roles.includes(user.role)
  );

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile overlay */}
      <div className={`sidebar-overlay ${isOpen ? 'visible' : ''}`} onClick={onClose} />

      <nav className={`sidebar ${isOpen ? 'open' : ''}`}>
        {/* Brand */}
        <div className="sidebar-brand">
          <div className="sidebar-brand-icon">IT</div>
          <div className="sidebar-brand-text">
            <h1>Inventory Transfer</h1>
            <p>Management System</p>
          </div>
        </div>

        {/* User info */}
        {user && (
          <div style={{ padding: '12px 16px', borderBottom: '1px solid rgba(196,197,213,0.4)', fontSize: '12px' }}>
            <div style={{ fontWeight: 600, color: 'var(--color-text, #0b1c30)' }}>{user.fullName}</div>
            <div style={{ color: 'var(--color-text-muted, #444653)', marginTop: '2px', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              {user.role?.replace('_', ' ')}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="sidebar-nav">
          {visibleNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
              onClick={onClose}
            >
              <span className="icon">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </div>

        {/* Footer */}
        <div className="sidebar-footer">
          {isAuthenticated && (
            <button
              className="sidebar-link"
              style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}
              onClick={handleLogout}
            >
              <span className="icon">logout</span>
              Logout
            </button>
          )}
        </div>
      </nav>
    </>
  );
}
