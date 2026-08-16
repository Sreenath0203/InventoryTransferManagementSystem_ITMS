import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getWarehouseById } from '../api/warehouseApi';
import { getInventoryByWarehouse } from '../api/inventoryApi';
import { getAllTransfers } from '../api/transferApi';
import StockBadge from '../components/StockBadge';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { formatDate } from '../utils/transferUtils';

export default function WarehouseDetailsPage() {
  const { id } = useParams();
  const [warehouse, setWarehouse] = useState(null);
  const [items, setItems] = useState([]);
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState('inventory');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [wh, inv, allTransfers] = await Promise.all([
        getWarehouseById(id),
        getInventoryByWarehouse(id),
        getAllTransfers(),
      ]);
      setWarehouse(wh);
      setItems(Array.isArray(inv) ? inv : []);
      const whName = wh?.name;
      setTransfers(allTransfers.filter(t =>
        t.sourceLocation === whName || t.destinationLocation === whName
      ).slice(0, 20));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, [id]);

  if (loading) return <LoadingSpinner message="Loading warehouse details..." />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;
  if (!warehouse) return null;

  return (
    <div>
      <div className="breadcrumb" style={{ marginBottom: '8px' }}>
        <Link to="/warehouses">Warehouses</Link>
        <span className="icon">chevron_right</span>
        <span>{warehouse.name}</span>
      </div>

      <div className="details-header">
        <div className="details-header-row">
          <div className="details-title-row">
            <h2 className="details-title">{warehouse.name}</h2>
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: '16px', marginBottom: '24px' }}>
        {[
          { label: 'Items', value: items.length, icon: 'inventory_2', color: '#00288e' },
          { label: 'Incoming', value: warehouse.incomingTransfers ?? 0, icon: 'input', color: '#22c55e' },
          { label: 'Outgoing', value: warehouse.outgoingTransfers ?? 0, icon: 'output', color: '#eab308' },
          { label: 'Location', value: warehouse.location, icon: 'location_on', color: '#444653', small: true },
        ].map(s => (
          <div key={s.label} className="stat-card">
            <div className="stat-card-header">
              <div>
                <div className="stat-label">{s.label}</div>
                <div className={s.small ? '' : 'stat-value'} style={s.small ? { fontSize: '12px', color: '#444653', marginTop: '4px' } : {}}>{s.value}</div>
              </div>
              <div className="stat-icon" style={{ background: `${s.color}15`, color: s.color }}>{s.icon}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Tab selector */}
      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', borderBottom: '1px solid #c4c5d5' }}>
        {['inventory', 'transfers'].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            padding: '10px 20px', border: 'none', background: 'none', cursor: 'pointer',
            fontSize: '14px', fontWeight: tab === t ? 600 : 400,
            color: tab === t ? '#00288e' : '#444653',
            borderBottom: tab === t ? '2px solid #00288e' : '2px solid transparent',
            marginBottom: '-1px',
          }}>
            {t.charAt(0).toUpperCase() + t.slice(1)}
          </button>
        ))}
      </div>

      {/* Inventory tab */}
      {tab === 'inventory' && (
        <div className="table-card">
          <div className="table-card-header"><h3>Inventory at {warehouse.name}</h3></div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>SKU</th><th>Item Name</th><th>Category</th>
                  <th className="text-right">Qty</th><th>Status</th>
                </tr>
              </thead>
              <tbody>
                {items.length === 0 ? (
                  <tr><td colSpan={5}><div className="table-empty"><span className="empty-icon">inventory_2</span><p>No inventory at this warehouse.</p></div></td></tr>
                ) : (
                  items.map(item => (
                    <tr key={item.itemId}>
                      <td className="font-mono" style={{ fontSize: '12px' }}>{item.sku}</td>
                      <td style={{ fontWeight: 500 }}>{item.itemName}</td>
                      <td className="text-muted">{item.category}</td>
                      <td className="text-right" style={{ fontWeight: 600 }}>{item.warehouseQuantity ?? item.totalQuantity ?? 0}</td>
                      <td><StockBadge stockStatus={item.stockStatus} /></td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Transfers tab */}
      {tab === 'transfers' && (
        <div className="table-card">
          <div className="table-card-header"><h3>Recent Transfers</h3></div>
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>ID</th><th>Item</th><th>Direction</th><th>Status</th><th>Date</th></tr>
              </thead>
              <tbody>
                {transfers.length === 0 ? (
                  <tr><td colSpan={5}><div className="table-empty"><p>No transfers for this warehouse.</p></div></td></tr>
                ) : (
                  transfers.map(t => (
                    <tr key={t.transferId}>
                      <td className="font-mono">#{t.transferId}</td>
                      <td style={{ fontWeight: 500 }}>{t.itemName}</td>
                      <td style={{ fontSize: '13px', color: '#444653' }}>
                        {t.destinationLocation === warehouse.name ? (
                          <span style={{ color: '#166534' }}>↓ Incoming from {t.sourceLocation}</span>
                        ) : (
                          <span style={{ color: '#854d0e' }}>↑ Outgoing to {t.destinationLocation}</span>
                        )}
                      </td>
                      <td><StatusBadge status={t.status} /></td>
                      <td className="text-muted" style={{ fontSize: '12px' }}>{formatDate(t.transferDate)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
