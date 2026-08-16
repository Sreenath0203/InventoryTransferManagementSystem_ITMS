import api from './axiosInstance';

export async function login(username, password) {
  const res = await api.post('/auth/login', { username, password });
  return res.data.data; // LoginResponse: { token, userId, username, fullName, role }
}

export async function getAllUsers() {
  const res = await api.get('/auth/users');
  return res.data.data;
}

export async function createUser(userData) {
  const res = await api.post('/auth/users', userData);
  return res.data;
}

export async function updateUser(id, userData) {
  const res = await api.put(`/auth/users/${id}`, userData);
  return res.data;
}

export async function deactivateUser(id) {
  const res = await api.delete(`/auth/users/${id}`);
  return res.data;
}
