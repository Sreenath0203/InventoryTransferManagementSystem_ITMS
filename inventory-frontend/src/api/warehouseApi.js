import api from './axiosInstance';

export async function getAllWarehouses() {
  const res = await api.get('/warehouses');
  return res.data.data ?? [];
}

export async function getWarehouseById(id) {
  const res = await api.get(`/warehouses/${id}`);
  return res.data.data;
}

export async function createWarehouse(warehouse) {
  const res = await api.post('/warehouses', warehouse);
  return res.data;
}

export async function updateWarehouse(id, warehouse) {
  const res = await api.put(`/warehouses/${id}`, warehouse);
  return res.data;
}
