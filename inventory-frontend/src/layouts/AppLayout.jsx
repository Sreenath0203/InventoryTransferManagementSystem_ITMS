import React, { useState } from 'react';
import { Outlet, useLocation, Navigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Header from '../components/Header';
import { useAuth } from '../contexts/AuthContext';

const pageTitles = {
  '/dashboard':     'Dashboard',
  '/transfers':     'All Transfers',
  '/transfers/new': 'Create Transfer',
  '/my-transfers':  'My Transfers',
  '/inventory':     'Inventory',
  '/warehouses':    'Warehouses',
  '/reports':       'Reports',
  '/audit-logs':    'Audit Logs',
  '/notifications': 'Notifications',
  '/users':         'Users',
};

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const title = Object.entries(pageTitles).find(([path]) =>
    location.pathname === path || location.pathname.startsWith(path + '/')
  )?.[1] || 'Inventory Transfer Management';

  return (
    <div className="app-layout">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="main-wrapper">
        <Header title={title} onMenuClick={() => setSidebarOpen(true)} />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
