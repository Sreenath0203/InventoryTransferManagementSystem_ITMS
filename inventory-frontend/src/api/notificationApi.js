import api from './axiosInstance';

export async function getNotifications(page = 1, pageSize = 20) {
  const res = await api.get('/notifications', { params: { page, pageSize } });
  return res.data.data;
}

export async function getUnreadCount() {
  const res = await api.get('/notifications/unread-count');
  return res.data.data ?? 0;
}

export async function markAsRead(id) {
  const res = await api.put(`/notifications/${id}/read`);
  return res.data;
}

export async function markAllAsRead() {
  const res = await api.put('/notifications/read-all');
  return res.data;
}
