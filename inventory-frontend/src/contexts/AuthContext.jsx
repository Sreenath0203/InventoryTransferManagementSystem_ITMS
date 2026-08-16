import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { login as apiLogin } from '../api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('itms_user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [token, setToken] = useState(() => localStorage.getItem('itms_token') || null);

  const login = useCallback(async (username, password) => {
    const data = await apiLogin(username, password);
    // data = { token, userId, username, fullName, role }
    localStorage.setItem('itms_token', data.token);
    localStorage.setItem('itms_user', JSON.stringify({
      userId: data.userId,
      username: data.username,
      fullName: data.fullName,
      role: data.role,
    }));
    setToken(data.token);
    setUser({ userId: data.userId, username: data.username, fullName: data.fullName, role: data.role });
    return data;
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('itms_token');
    localStorage.removeItem('itms_user');
    setToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = !!token && !!user;

  // Role helpers
  const isAdmin = user?.role === 'ADMIN';
  const isManager = user?.role === 'INVENTORY_MANAGER';
  const isStaff = user?.role === 'WAREHOUSE_STAFF';
  const isAdminOrManager = isAdmin || isManager;

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated, isAdmin, isManager, isStaff, isAdminOrManager }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
