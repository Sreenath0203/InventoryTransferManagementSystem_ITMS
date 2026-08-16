import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllTransfers } from '../api/transferApi';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { formatDate } from '../utils/transferUtils';
import { useAuth } from '../contexts/AuthContext';

// Warehouse staff view: shows transfers assigned to their location
// In absence of user-warehouse assignment, shows approved/in-transit/received
export default function MyTransfersPage() {
  const navigate = useNavigate();
  const { user } = useAuth();

  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState('active');

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllTransfers();
      setTransfers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const filtered = transfers.filter(t => {
    if (filter === 'active') return ['APPROVED', 'IN_TRANSIT', 'RECEIVED'].includes(t.status);
    if (filter === 'completed') return ['COMPLETED'].includes(t.status);
    return true;
  });

  return (
    <div>
      <div className="page-header">
        <h2>My Transfers</h2>
        <p>View and process transfers assigned to your warehouse.</p>
      </div>

      <div style={{ display: 'flex', gap: '8px', marginBottom: '20px' }}>
        {[
          { id: 'active', label: 'Active' },
          { id: 'completed', label: 'Completed' },
          { id: 'all', label: 'All' },
        ].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)}
            style={{
              padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: 600,
              border: filter === f.id ? '1px solid #00288e' : '1px solid #c4c5d5',
              background: filter === f.id ? '#00288e' : '#ffffff',
              color: filter === f.id ? '#ffffff' : '#444653', cursor: 'pointer',
            }}>{f.label}</button>
        ))}
      </div>

      <div className="table-card">
        {loading && <LoadingSpinner message="Loading transfers..." />}
        {error && <ErrorMessage message={error} onRetry={load} />}

        {!loading && !error && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>ID</th><th>Item</th><th>Qty</th>
                  <th>From</th><th>To</th>
                  <th>Status</th><th className="text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr><td colSpan={7}><div className="table-empty"><span className="empty-icon">assignment</span><p>No transfers found for this filter.</p></div></td></tr>
                ) : (
                  filtered.map(t => (
                    <tr key={t.transferId} style={{ cursor: 'pointer' }} onClick={() => navigate(`/transfers/${t.transferId}`)}>
                      <td className="font-mono" style={{ fontWeight: 500 }}>#{t.transferId}</td>
                      <td style={{ fontWeight: 500 }}>{t.itemName}</td>
                      <td>{t.quantity}</td>
                      <td className="text-muted" style={{ fontSize: '13px' }}>{t.sourceLocation}</td>
                      <td className="text-muted" style={{ fontSize: '13px' }}>{t.destinationLocation}</td>
                      <td><StatusBadge status={t.status} /></td>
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
        )}
      </div>
    </div>
  );
}
