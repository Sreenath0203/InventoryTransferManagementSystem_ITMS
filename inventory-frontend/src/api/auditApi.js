import api from './axiosInstance';

export async function getAuditLogs(page = 1, pageSize = 20) {
  const res = await api.get('/audit-logs', { params: { page, pageSize } });
  return res.data.data;
}

export async function getLogsByEntity(entityType, entityId) {
  const res = await api.get('/audit-logs/entity', { params: { entityType, entityId } });
  return res.data.data ?? [];
}
