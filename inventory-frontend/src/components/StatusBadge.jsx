import React from 'react';
import { getStatusInfo } from '../utils/transferUtils';

export default function StatusBadge({ status }) {
  const { cls, label } = getStatusInfo(status);
  return (
    <span className={`status-badge ${cls}`}>{label}</span>
  );
}
