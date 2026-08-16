import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getDashboardStats } from '../api/reportApi';
import { getAllTransfers } from '../api/transferApi';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { formatDate } from '../utils/transferUtils';
import { useAuth } from '../contexts/AuthContext';

// SVG bar chart
function StatusBarChart({ data }) {
  const entries = Object.entries(data).filter(([, v]) => v > 0);
  const max = Math.max(...entries.map(([, v]) => v), 1);
  const colors = {
    REQUESTED: '#0369a1', PENDING: '#eab308', APPROVED: '#1d4ed8',
    IN_TRANSIT: '#3b82f6', RECEIVED: '#065f46', COMPLETED: '#22c55e',
    CANCELLED: '#6b7280', REJECTED: '#991b1b', FAILED: '#ba1a1a',
  };
  return (
    <div style={{ height: '220px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: '8px', height: '160px', padding: '0 8px' }}>
        {entries.map(([label, value]) => {
          const pct = (value / max) * 100;
          return (
            <div key={label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px', height: '100%', justifyContent: 'flex-end' }}>
              <span style={{ fontSize: '10px', fontWeight: 600, color: '#0b1c30' }}>{value}</span>
              <div style={{ width: '100%', height: `${Math.max(pct, value > 0 ? 4 : 0)}%`, background: colors[label] || '#3b82f6', borderRadius: '4px 4px 0 0', transition: 'height 0.5s ease', minHeight: value > 0 ? '4px' : '0' }} />
            </div>
          );
        })}
      </div>
      <div style={{ display: 'flex', gap: '8px', padding: '8px 8px 0', borderTop: '1px solid #e5eeff', flexWrap: 'wrap' }}>
        {entries.map(([label]) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '2px', background: colors[label] || '#3b82f6', flexShrink: 0 }} />
            <span style={{ fontSize: '9px', color: '#444653', fontWeight: 500 }}>{label.replace('_', ' ')}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const { user, isAdmin, isManager, isStaff } = useAuth();

  const [stats, setStats] = useState(null);
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const [statsData, transfersData] = await Promise.all([
        getDashboardStats(),
        getAllTransfers(),
      ]);
      setStats(statsData);
      setTransfers(Array.isArray(transfersData) ? transfersData : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const recent = [...transfers].reverse().slice(0, 5);

  // Build KPI cards based on role
  const buildCards = () => {
    if (!stats) return [];
    if (isAdmin) {
      return [
        { label: 'Total Transfers', value: stats.totalTransfers, icon: 'sync_alt', color: '#00288e' },
        { label: 'Pending/Requested', value: stats.pendingTransfers + stats.requestedTransfers, icon: 'schedule', color: '#eab308' },
        { label: 'In Transit', value: stats.inTransitTransfers, icon: 'local_shipping', color: '#3b82f6' },
        { label: 'Completed', value: stats.completedTransfers, icon: 'check_circle', color: '#22c55e' },
        { label: 'Failed/Rejected', value: stats.failedTransfers + stats.rejectedTransfers, icon: 'error', color: '#ba1a1a' },
        { label: 'Total Inventory', value: stats.totalItems, icon: 'inventory_2', color: '#7c3aed' },
        { label: 'Low Stock', value: stats.lowStockItems, icon: 'warning', color: '#f59e0b' },
        { label: 'Warehouses', value: stats.totalWarehouses, icon: 'warehouse', color: '#0891b2' },
      ];
    } else if (isManager) {
      return [
        { label: 'Total Transfers', value: stats.totalTransfers, icon: 'sync_alt', color: '#00288e' },
        { label: 'Requested', value: stats.requestedTransfers, icon: 'add_circle', color: '#0369a1' },
        { label: 'Approved', value: stats.approvedTransfers, icon: 'thumb_up', color: '#1d4ed8' },
        { label: 'In Transit', value: stats.inTransitTransfers, icon: 'local_shipping', color: '#3b82f6' },
        { label: 'Completed', value: stats.completedTransfers, icon: 'check_circle', color: '#22c55e' },
      ];
    } else {
      // Staff
      return [
        { label: 'Approved', value: stats.approvedTransfers, icon: 'thumb_up', color: '#1d4ed8' },
        { label: 'In Transit', value: stats.inTransitTransfers, icon: 'local_shipping', color: '#3b82f6' },
        { label: 'Received', value: stats.receivedTransfers, icon: 'inbox', color: '#065f46' },
        { label: 'Completed', value: stats.completedTransfers, icon: 'check_circle', color: '#22c55e' },
      ];
    }
  };

  const kpiCards = buildCards();

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2>Welcome, {user?.fullName?.split(' ')[0] || 'User'}</h2>
            <p>Real-time metrics for inventory movements and transfer statuses.</p>
          </div>
          {!isStaff && (
            <button className="btn btn-primary" onClick={() => navigate('/transfers/new')}>
              <span className="icon">add</span>
              Create Transfer
            </button>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      {loading ? (
        <LoadingSpinner message="Loading dashboard..." />
      ) : error ? (
        <ErrorMessage message={error} onRetry={load} />
      ) : (
        <>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(kpiCards.length, 5)}, 1fr)`, gap: '16px', marginBottom: '28px' }}>
            {kpiCards.map(card => (
              <div key={card.label} className="stat-card">
                <div className="stat-card-header">
                  <div>
                    <div className="stat-label">{card.label}</div>
                    <div className="stat-value">{card.value}</div>
                  </div>
                  <div className="stat-icon" style={{ background: `${card.color}15`, color: card.color }}>
                    {card.icon}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Charts row */}
          {stats && (
            <div className="charts-grid" style={{ marginBottom: '28px' }}>
              <div className="chart-card">
                <div className="chart-card-header"><h3>Transfer Status Distribution</h3></div>
                <div className="chart-container">
                  <StatusBarChart data={{
                    REQUESTED: stats.requestedTransfers,
                    PENDING: stats.pendingTransfers,
                    APPROVED: stats.approvedTransfers,
                    IN_TRANSIT: stats.inTransitTransfers,
                    RECEIVED: stats.receivedTransfers,
                    COMPLETED: stats.completedTransfers,
                    CANCELLED: stats.cancelledTransfers,
                    REJECTED: stats.rejectedTransfers,
                    FAILED: stats.failedTransfers,
                  }} />
                </div>
              </div>
              <div className="chart-card">
                <div className="chart-card-header"><h3>System Overview</h3></div>
                <div style={{ padding: '8px 0' }}>
                  {[
                    { label: 'Total Transfers', value: stats.totalTransfers, bar: '#00288e' },
                    { label: 'Completed', value: stats.completedTransfers, bar: '#22c55e' },
                    { label: 'In Progress', value: stats.inTransitTransfers + stats.approvedTransfers + stats.receivedTransfers, bar: '#3b82f6' },
                    { label: 'Issues', value: stats.failedTransfers + stats.rejectedTransfers + stats.cancelledTransfers, bar: '#ba1a1a' },
                  ].map((row) => (
                    <div key={row.label} style={{ padding: '12px 0', borderBottom: '1px solid #f1f5f9' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
                        <span style={{ fontSize: '12px', color: '#444653', fontWeight: 500 }}>{row.label}</span>
                        <span style={{ fontSize: '13px', fontWeight: 700, color: '#0b1c30' }}>{row.value}</span>
                      </div>
                      <div style={{ height: '4px', background: '#f1f5f9', borderRadius: '2px' }}>
                        <div style={{ height: '4px', background: row.bar, borderRadius: '2px', width: stats.totalTransfers > 0 ? `${(row.value / stats.totalTransfers) * 100}%` : '0%', transition: 'width 0.5s ease' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Recent Transfers Table */}
          <div className="table-card">
            <div className="table-card-header">
              <h3>Recent Transfers</h3>
              <a href="#" className="view-all-link" onClick={e => { e.preventDefault(); navigate('/transfers'); }}>
                View All <span className="icon">arrow_forward</span>
              </a>
            </div>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Transfer ID</th><th>Item</th><th>Route</th>
                    <th>Status</th><th className="text-right">Date</th><th></th>
                  </tr>
                </thead>
                <tbody>
                  {recent.length === 0 ? (
                    <tr>
                      <td colSpan={6}>
                        <div className="table-empty">
                          <span className="empty-icon">inventory_2</span>
                          <p>No transfers yet.</p>
                          {!isStaff && (
                            <button className="btn btn-primary btn-sm" onClick={() => navigate('/transfers/new')}>
                              <span className="icon">add</span>Create Transfer
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    recent.map(t => (
                      <tr key={t.transferId} style={{ cursor: 'pointer' }} onClick={() => navigate(`/transfers/${t.transferId}`)}>
                        <td className="font-mono" style={{ fontWeight: 500 }}>#{t.transferId}</td>
                        <td style={{ fontWeight: 500 }}>{t.itemName}</td>
                        <td>
                          <div className="route-display">
                            <span>{t.sourceLocation}</span>
                            <span className="route-icon">arrow_right_alt</span>
                            <span>{t.destinationLocation}</span>
                          </div>
                        </td>
                        <td><StatusBadge status={t.status} /></td>
                        <td className="text-right text-muted" style={{ fontSize: '12px' }}>{formatDate(t.transferDate)}</td>
                        <td className="text-right">
                          <button className="tbl-action-btn" onClick={e => { e.stopPropagation(); navigate(`/transfers/${t.transferId}`); }}>
                            <span className="icon">arrow_forward</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
