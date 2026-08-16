import React from 'react';
import { getStockStatusInfo } from '../utils/transferUtils';

export default function StockBadge({ stockStatus }) {
  const { cls, label } = getStockStatusInfo(stockStatus);
  return (
    <span className={`stock-badge ${cls}`}>{label}</span>
  );
}
