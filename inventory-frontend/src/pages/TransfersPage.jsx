import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllTransfers } from '../api/transferApi';
import StatusBadge from '../components/StatusBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';
import { formatDate, ALL_STATUSES } from '../utils/transferUtils';
import { useAuth } from '../contexts/AuthContext';

const PAGE_SIZE = 15;
const FILTER_STATUSES = ['ALL', ...ALL_STATUSES];

export default function TransfersPage() {
  const navigate = useNavigate();
  const { isAdmin, isManager } = useAuth();

  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const loadTransfers = async () => {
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

  useEffect(() => { loadTransfers(); }, []);

  const filtered = transfers.filter(t => {
    const matchStatus = statusFilter === 'ALL' || t.status === statusFilter;
    const q = search.toLowerCase();
    const matchSearch = !q ||
      String(t.transferId).includes(q) ||
      t.itemName?.toLowerCase().includes(q) ||
      t.sourceLocation?.toLowerCase().includes(q) ||
      t.destinationLocation?.toLowerCase().includes(q) ||
      t.status?.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  const statusCounts = ALL_STATUSES.reduce((acc, s) => {
    acc[s] = transfers.filter(t => t.status === s).length;
    return acc;
  }, {});

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2>All Transfers</h2>
            <p>Manage and track all inventory transfer records.</p>
          </div>
          {(isAdmin || isManager) && (
            <button className="btn btn-primary" onClick={() => navigate('/transfers/new')}>
              <span className="icon">add</span>
              Create Transfer
            </button>
          )}
        </div>
      </div>

      {/* Status filter pills */}
      {!loading && !error && (
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
          <button
            onClick={() => { setStatusFilter('ALL'); setPage(1); }}
            style={{
              padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: 600,
              border: statusFilter === 'ALL' ? '1px solid #00288e' : '1px solid #c4c5d5',
              background: statusFilter === 'ALL' ? '#00288e' : '#ffffff',
              color: statusFilter === 'ALL' ? '#ffffff' : '#444653',
              cursor: 'pointer',
            }}
          >
            All ({transfers.length})
          </button>
          {ALL_STATUSES.filter(s => statusCounts[s] > 0).map(s => (
            <button key={s}
              onClick={() => { setStatusFilter(s); setPage(1); }}
              style={{
                padding: '6px 14px', borderRadius: '100px', fontSize: '12px', fontWeight: 600,
                border: statusFilter === s ? '1px solid #00288e' : '1px solid #c4c5d5',
                background: statusFilter === s ? '#00288e' : '#ffffff',
                color: statusFilter === s ? '#ffffff' : '#444653',
                cursor: 'pointer',
              }}
            >
              {s.replace(/_/g, ' ')} ({statusCounts[s]})
            </button>
          ))}
        </div>
      )}

      {/* Search toolbar */}
      <div className="transfers-toolbar">
        <div className="transfers-filters">
          <div className="search-input-wrap">
            <span className="icon">search</span>
            <input type="text" placeholder="Search transfers..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
        </div>
        {!loading && !error && (
          <span style={{ fontSize: '13px', color: '#444653' }}>{filtered.length} of {transfers.length} transfers</span>
        )}
      </div>

      <div className="table-card">
        {loading && <LoadingSpinner message="Loading transfers..." />}
        {error && <ErrorMessage message={error} onRetry={loadTransfers} />}

        {!loading && !error && (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>ID</th><th>Item</th><th>Qty</th>
                    <th>Source</th><th>Destination</th>
                    <th>Date</th><th>Status</th><th className="text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.length === 0 ? (
                    <tr>
                      <td colSpan={8}>
                        <div className="table-empty">
                          <span className="empty-icon">{search || statusFilter !== 'ALL' ? 'filter_alt_off' : 'inventory_2'}</span>
                          <p>{search || statusFilter !== 'ALL' ? 'No transfers match your filters.' : 'No transfers found.'}</p>
                          {!search && statusFilter === 'ALL' && (isAdmin || isManager) && (
                            <button className="btn btn-primary btn-sm" onClick={() => navigate('/transfers/new')}>
                              <span className="icon">add</span>Create Transfer
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paged.map(t => (
                      <tr key={t.transferId} style={{ cursor: 'pointer' }} onClick={() => navigate(`/transfers/${t.transferId}`)}>
                        <td className="font-mono" style={{ fontWeight: 500 }}>#{t.transferId}</td>
                        <td style={{ fontWeight: 500 }}>{t.itemName}</td>
                        <td>{t.quantity}</td>
                        <td className="text-muted" style={{ fontSize: '13px' }}>{t.sourceLocation}</td>
                        <td className="text-muted" style={{ fontSize: '13px' }}>{t.destinationLocation}</td>
                        <td className="text-muted" style={{ fontSize: '12px' }}>{formatDate(t.transferDate)}</td>
                        <td><StatusBadge status={t.status} /></td>
                        <td className="text-right">
                          <button className="tbl-action-btn" title="View Details"
                            onClick={e => { e.stopPropagation(); navigate(`/transfers/${t.transferId}`); }}>
                            <span className="icon">visibility</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            {totalPages > 1 && (
              <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
            )}
          </>
        )}
      </div>
    </div>
  );
}
