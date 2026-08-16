import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ToastProvider } from './contexts/ToastContext';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import AppLayout from './layouts/AppLayout';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import TransfersPage from './pages/TransfersPage';
import TransferDetailsPage from './pages/TransferDetailsPage';
import NewTransferPage from './pages/NewTransferPage';
import MyTransfersPage from './pages/MyTransfersPage';
import InventoryPage from './pages/InventoryPage';
import WarehousesPage from './pages/WarehousesPage';
import WarehouseDetailsPage from './pages/WarehouseDetailsPage';
import ReportsPage from './pages/ReportsPage';
import AuditLogsPage from './pages/AuditLogsPage';
import NotificationsPage from './pages/NotificationsPage';
import UsersPage from './pages/UsersPage';
import NotFoundPage from './pages/NotFoundPage';
import './styles/global.css';

export default function App() {
  return (
    <BrowserRouter>
      <ThemeProvider>
        <AuthProvider>
          <ToastProvider>
            <Routes>
              {/* Public routes */}
              <Route path="/login" element={<LoginPage />} />

              {/* Protected routes — AppLayout enforces authentication */}
              <Route path="/" element={<AppLayout />}>
                <Route index element={<Navigate to="/dashboard" replace />} />
                <Route path="dashboard"      element={<DashboardPage />} />
                <Route path="transfers"      element={<TransfersPage />} />
                <Route path="transfers/new"  element={<NewTransferPage />} />
                <Route path="transfers/:id"  element={<TransferDetailsPage />} />
                <Route path="my-transfers"   element={<MyTransfersPage />} />
                <Route path="inventory"      element={<InventoryPage />} />
                <Route path="warehouses"     element={<WarehousesPage />} />
                <Route path="warehouses/:id" element={<WarehouseDetailsPage />} />
                <Route path="reports"        element={<ReportsPage />} />
                <Route path="audit-logs"     element={<AuditLogsPage />} />
                <Route path="notifications"  element={<NotificationsPage />} />
                <Route path="users"          element={<UsersPage />} />
                <Route path="*"              element={<NotFoundPage />} />
              </Route>
            </Routes>
          </ToastProvider>
        </AuthProvider>
      </ThemeProvider>
    </BrowserRouter>
  );
}
