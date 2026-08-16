/**
 * Returns the CSS class name and display text for a given transfer status.
 */
export function getStatusInfo(status) {
  if (!status) return { cls: 'unknown', label: 'Unknown' };
  const s = status.toUpperCase();
  switch (s) {
    case 'REQUESTED':
      return { cls: 'requested', label: 'Requested' };
    case 'PENDING':
      return { cls: 'pending', label: 'Pending' };
    case 'APPROVED':
      return { cls: 'approved', label: 'Approved' };
    case 'IN_TRANSIT':
      return { cls: 'in-transit', label: 'In Transit' };
    case 'RECEIVED':
      return { cls: 'received', label: 'Received' };
    case 'COMPLETED':
      return { cls: 'completed', label: 'Completed' };
    case 'CANCELLED':
      return { cls: 'cancelled', label: 'Cancelled' };
    case 'REJECTED':
      return { cls: 'rejected', label: 'Rejected' };
    case 'FAILED':
      return { cls: 'failed', label: 'Failed' };
    default:
      return { cls: 'unknown', label: status };
  }
}

/**
 * Format a date string for display.
 */
export function formatDate(dateStr) {
  if (!dateStr) return '-';
  try {
    const d = new Date(dateStr + (dateStr.length === 10 ? 'T00:00:00' : ''));
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  } catch {
    return dateStr;
  }
}

/**
 * Format a datetime string for display.
 */
export function formatDateTime(dateStr) {
  if (!dateStr) return '-';
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  } catch {
    return dateStr;
  }
}

/**
 * All valid statuses ordered by workflow
 */
export const ALL_STATUSES = ['REQUESTED', 'PENDING', 'APPROVED', 'IN_TRANSIT', 'RECEIVED', 'COMPLETED', 'CANCELLED', 'REJECTED', 'FAILED'];

/**
 * Legacy export for backward-compat
 */
export const STATUSES = ALL_STATUSES;

/**
 * Valid transitions per status.
 * Returns which statuses can be transitioned TO from the given current status.
 */
export function getValidTransitions(currentStatus, role) {
  const transitions = {
    REQUESTED:  { next: ['APPROVED', 'REJECTED', 'CANCELLED'], roles: ['ADMIN', 'INVENTORY_MANAGER'] },
    PENDING:    { next: ['APPROVED', 'REJECTED', 'CANCELLED'], roles: ['ADMIN', 'INVENTORY_MANAGER'] },
    APPROVED:   { next: ['IN_TRANSIT', 'CANCELLED'],           roles: ['ADMIN', 'INVENTORY_MANAGER', 'WAREHOUSE_STAFF'] },
    IN_TRANSIT: { next: ['RECEIVED'],                          roles: ['ADMIN', 'INVENTORY_MANAGER', 'WAREHOUSE_STAFF'] },
    RECEIVED:   { next: ['COMPLETED'],                         roles: ['ADMIN', 'INVENTORY_MANAGER', 'WAREHOUSE_STAFF'] },
    COMPLETED:  { next: [],                                    roles: [] },
    CANCELLED:  { next: [],                                    roles: [] },
    REJECTED:   { next: [],                                    roles: [] },
    FAILED:     { next: [],                                    roles: [] },
  };

  const entry = transitions[currentStatus?.toUpperCase()];
  if (!entry) return [];

  if (!role || !entry.roles.includes(role)) return [];
  return entry.next;
}

/**
 * Determine if the current user role can delete a transfer.
 * Only ADMIN can delete FAILED transfers.
 */
export function canDelete(status, role) {
  return status === 'FAILED' && role === 'ADMIN';
}

/**
 * Get stock status label and class from a stock status string.
 */
export function getStockStatusInfo(stockStatus) {
  switch (stockStatus) {
    case 'IN_STOCK':    return { cls: 'in-stock',    label: 'In Stock' };
    case 'LOW_STOCK':   return { cls: 'low-stock',   label: 'Low Stock' };
    case 'CRITICAL':    return { cls: 'critical',    label: 'Critical' };
    case 'OUT_OF_STOCK':return { cls: 'out-of-stock',label: 'Out of Stock' };
    default:            return { cls: 'unknown',     label: stockStatus || 'Unknown' };
  }
}

/**
 * Get priority badge class
 */
export function getPriorityInfo(priority) {
  switch (priority?.toUpperCase()) {
    case 'LOW':      return { cls: 'priority-low',      label: 'Low' };
    case 'MEDIUM':   return { cls: 'priority-medium',   label: 'Medium' };
    case 'HIGH':     return { cls: 'priority-high',     label: 'High' };
    case 'CRITICAL': return { cls: 'priority-critical', label: 'Critical' };
    default:         return { cls: 'priority-medium',   label: priority || 'Medium' };
  }
}
