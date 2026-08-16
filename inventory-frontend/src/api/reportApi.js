import api from './axiosInstance';

export async function getDashboardStats() {
  const res = await api.get('/reports/dashboard');
  return res.data.data;
}

export async function getTransfersByStatus() {
  const res = await api.get('/reports/transfers/by-status');
  return res.data.data;
}

export async function getTransfersByDate() {
  const res = await api.get('/reports/transfers/by-date');
  return res.data.data;
}
