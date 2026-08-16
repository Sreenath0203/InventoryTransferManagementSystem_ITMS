import axios from 'axios';

// Vite dev server proxies /api/* → http://localhost:8080/api/*
const BASE = '/api/transfers';

function handleError(error) {
  if (error.response) {
    const { status, data } = error.response;
    const message =
      data?.message ||
      (status === 400 ? 'Invalid data provided.' :
       status === 404 ? 'Record not found.' :
       status === 500 ? 'Server error. Please try again later.' :
       `Request failed (${status}).`);
    return Promise.reject(new Error(message));
  } else if (error.request) {
    return Promise.reject(
      new Error('Cannot connect to server. Make sure the backend is running on port 8080.')
    );
  }
  return Promise.reject(error);
}

/**
 * GET /api/transfers
 * Returns all inventory transfers.
 */
export async function getAllTransfers() {
  try {
    const response = await axios.get(BASE);
    return response.data;
  } catch (e) { return handleError(e); }
}

/**
 * GET /api/transfers/:id
 * Returns a single transfer by ID.
 */
export async function getTransferById(id) {
  try {
    const response = await axios.get(`${BASE}/${id}`);
    return response.data;
  } catch (e) { return handleError(e); }
}

/**
 * POST /api/transfers
 * Creates a new transfer.
 */
export async function createTransfer(data) {
  try {
    const response = await axios.post(BASE, data, {
      headers: { 'Content-Type': 'application/json' },
    });
    return response.data;
  } catch (e) { return handleError(e); }
}

/**
 * PUT /api/transfers/:id/status?status=STATUS
 * Updates the status of a transfer.
 */
export async function updateTransferStatus(id, status) {
  try {
    const response = await axios.put(`${BASE}/${id}/status`, null, {
      params: { status },
    });
    return response.data;
  } catch (e) { return handleError(e); }
}

/**
 * DELETE /api/transfers/:id
 * Deletes a transfer (only FAILED transfers can be deleted).
 */
export async function deleteTransfer(id) {
  try {
    const response = await axios.delete(`${BASE}/${id}`);
    return response.data;
  } catch (e) { return handleError(e); }
}
