import React, { useEffect, useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { getUnreadCount } from '../api/notificationApi';
import { useNavigate } from 'react-router-dom';

export default function Header({ title, onMenuClick }) {
  const { isDark, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const fetchUnread = async () => {
      try {
        const count = await getUnreadCount();
        if (!cancelled) setUnreadCount(count);
      } catch {
        // silent
      }
    };
    fetchUnread();
    const interval = setInterval(fetchUnread, 30000);
    return () => { cancelled = true; clearInterval(interval); };
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const initials = user?.fullName
    ? user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : 'U';

  return (
    <header className="header">
      <div className="header-left">
        <button
          className="mobile-menu-btn"
          onClick={onMenuClick}
          aria-label="Open menu"
          id="mobile-menu-btn"
          style={{ display: 'none' }}
        >
          <span className="icon">menu</span>
        </button>
        <style>{`@media (max-width: 768px) { #mobile-menu-btn { display: flex !important; } }`}</style>
        {title && <span className="header-title">{title}</span>}
      </div>

      <div className="header-right">
        {/* Dark mode toggle */}
        <button
          className="header-btn"
          aria-label="Toggle dark mode"
          onClick={toggleTheme}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          <span className="icon">{isDark ? 'light_mode' : 'dark_mode'}</span>
        </button>

        {/* Notifications */}
        <button
          className="header-btn"
          aria-label="Notifications"
          style={{ position: 'relative' }}
          onClick={() => navigate('/notifications')}
        >
          <span className="icon">notifications</span>
          {unreadCount > 0 && (
            <span style={{
              position: 'absolute',
              top: '4px',
              right: '4px',
              width: '16px',
              height: '16px',
              borderRadius: '50%',
              background: '#ba1a1a',
              color: '#fff',
              fontSize: '9px',
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              lineHeight: 1,
            }}>
              {unreadCount > 9 ? '9+' : unreadCount}
            </span>
          )}
        </button>

        <div className="header-divider" />

        {/* User avatar + name */}
        <div className="header-avatar" onClick={handleLogout} title="Click to logout">
          <div className="avatar-circle">{initials}</div>
          <span className="avatar-name" id="avatar-name-text">{user?.fullName || 'User'}</span>
          <style>{`@media (min-width: 768px) { #avatar-name-text { display: inline !important; } }`}</style>
        </div>
      </div>
    </header>
  );
}
