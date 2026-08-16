import api from './axiosInstance';

export async function getAllInventoryItems() {
  const res = await api.get('/inventory');
  return res.data.data ?? [];
}

export async function getInventoryItemById(id) {
  const res = await api.get(`/inventory/${id}`);
  return res.data.data;
}

export async function getInventoryByWarehouse(warehouseId) {
  const res = await api.get(`/inventory/warehouse/${warehouseId}`);
  return res.data.data ?? [];
}

export async function getInventoryStats() {
  const res = await api.get('/inventory/stats');
  return res.data.data;
}
