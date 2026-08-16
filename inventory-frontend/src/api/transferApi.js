import api from './axiosInstance';

export async function getAllTransfers() {
  const res = await api.get('/transfers');
  return res.data.data ?? [];
}

export async function getTransferById(id) {
  const res = await api.get(`/transfers/${id}`);
  return res.data.data;
}

export async function createTransfer(transfer) {
  const res = await api.post('/transfers', transfer);
  return res.data;
}

export async function updateTransferStatus(id, status) {
  const res = await api.put(`/transfers/${id}/status`, null, { params: { status } });
  return res.data;
}

export async function deleteTransfer(id) {
  const res = await api.delete(`/transfers/${id}`);
  return res.data;
}
