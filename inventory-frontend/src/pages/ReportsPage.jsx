import React, { useEffect, useState } from 'react';
import { getDashboardStats, getTransfersByStatus, getTransfersByDate } from '../api/reportApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

function BarChart({ data, colorMap }) {
  const entries = Object.entries(data).filter(([, v]) => v > 0);
  const max = Math.max(...entries.map(([, v]) => v), 1);
  return (
    <div style={{ display: 'flex', alignItems: 'flex-end', gap: '12px', height: '180px', padding: '0 8px' }}>
      {entries.map(([label, value]) => {
        const pct = (value / max) * 100;
        const color = colorMap[label] || '#3b82f6';
        return (
          <div key={label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', height: '100%', justifyContent: 'flex-end' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: '#0b1c30' }}>{value}</span>
            <div style={{ width: '100%', height: `${Math.max(pct, 4)}%`, background: color, borderRadius: '4px 4px 0 0', transition: 'height 0.5s ease' }} />
            <span style={{ fontSize: '10px', color: '#444653', textAlign: 'center', lineHeight: 1.2 }}>
              {label.replace('_', ' ')}
            </span>
          </div>
        );
      })}
    </div>
  );
}

const STATUS_COLORS = {
  REQUESTED: '#0369a1', PENDING: '#eab308', APPROVED: '#1d4ed8',
  IN_TRANSIT: '#3b82f6', RECEIVED: '#065f46', COMPLETED: '#22c55e',
  CANCELLED: '#6b7280', REJECTED: '#991b1b', FAILED: '#ba1a1a',
};

export default function ReportsPage() {
  const [stats, setStats] = useState(null);
  const [byStatus, setByStatus] = useState({});
  const [byDate, setByDate] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [s, status, date] = await Promise.all([
        getDashboardStats(),
        getTransfersByStatus(),
        getTransfersByDate(),
      ]);
      setStats(s);
      setByStatus(status || {});
      setByDate(date || {});
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  if (loading) return <LoadingSpinner message="Loading reports..." />;
  if (error) return <ErrorMessage message={error} onRetry={load} />;

  return (
    <div>
      <div className="page-header">
        <h2>Reports & Analytics</h2>
        <p>System-wide analytics and transfer performance metrics.</p>
      </div>

      {/* KPI row */}
      {stats && (
        <div className="stats-grid" style={{ marginBottom: '28px' }}>
          {[
            { label: 'Total Transfers', value: stats.totalTransfers, icon: 'swap_horiz', color: '#00288e' },
            { label: 'Completed', value: stats.completedTransfers, icon: 'check_circle', color: '#22c55e' },
            { label: 'In Transit', value: stats.inTransitTransfers, icon: 'local_shipping', color: '#3b82f6' },
            { label: 'Pending/Requested', value: stats.pendingTransfers + stats.requestedTransfers, icon: 'schedule', color: '#eab308' },
            { label: 'Failed/Rejected', value: stats.failedTransfers + stats.rejectedTransfers, icon: 'error', color: '#ba1a1a' },
          ].map(card => (
            <div key={card.label} className="stat-card">
              <div className="stat-card-header">
                <div>
                  <div className="stat-label">{card.label}</div>
                  <div className="stat-value">{card.value}</div>
                </div>
                <div className="stat-icon" style={{ background: `${card.color}15`, color: card.color }}>{card.icon}</div>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="charts-grid">
        {/* By Status chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Transfers by Status</h3>
          </div>
          <div className="chart-container">
            {Object.keys(byStatus).length > 0
              ? <BarChart data={byStatus} colorMap={STATUS_COLORS} />
              : <div style={{ padding: '40px', textAlign: 'center', color: '#444653', fontSize: '13px' }}>No data available.</div>
            }
          </div>
        </div>

        {/* By Date chart */}
        <div className="chart-card">
          <div className="chart-card-header">
            <h3>Transfer Volume by Date</h3>
          </div>
          <div className="chart-container">
            {Object.keys(byDate).length > 0
              ? <BarChart data={byDate} colorMap={{}} />
              : <div style={{ padding: '40px', textAlign: 'center', color: '#444653', fontSize: '13px' }}>No data available.</div>
            }
          </div>
        </div>
      </div>

      {/* Inventory stats */}
      {stats && (
        <div className="table-card" style={{ marginTop: '24px' }}>
          <div className="table-card-header"><h3>Inventory Summary</h3></div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0', padding: '0' }}>
            {[
              { label: 'Total Inventory Items', value: stats.totalItems },
              { label: 'Total Warehouses', value: stats.totalWarehouses },
              { label: 'Low Stock Items', value: stats.lowStockItems },
              { label: 'Out of Stock Items', value: stats.outOfStockItems },
            ].map((row, i) => (
              <div key={i} style={{ padding: '20px 24px', borderRight: i < 3 ? '1px solid #e5eeff' : 'none' }}>
                <div style={{ fontSize: '12px', fontWeight: 600, color: '#444653', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '6px' }}>{row.label}</div>
                <div style={{ fontSize: '28px', fontWeight: 700, color: '#0b1c30' }}>{row.value}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
