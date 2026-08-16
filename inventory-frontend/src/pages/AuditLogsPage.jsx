import React, { useEffect, useState } from 'react';
import { getAuditLogs } from '../api/auditApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';
import { formatDateTime } from '../utils/transferUtils';

const PAGE_SIZE = 20;

export default function AuditLogsPage() {
  const [logs, setLogs] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');

  const load = async (p = page) => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAuditLogs(p, PAGE_SIZE);
      setLogs(Array.isArray(data?.logs) ? data.logs : []);
      setTotal(data?.total ?? 0);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(page); }, [page]);

  const filtered = logs.filter(log => {
    const q = search.toLowerCase();
    return !q || log.action?.toLowerCase().includes(q) ||
      log.username?.toLowerCase().includes(q) ||
      log.description?.toLowerCase().includes(q) ||
      log.entityType?.toLowerCase().includes(q);
  });

  const totalPages = Math.ceil(total / PAGE_SIZE);

  return (
    <div>
      <div className="page-header">
        <h2>Audit Logs</h2>
        <p>Complete history of all system actions and changes.</p>
      </div>

      <div className="transfers-toolbar">
        <div className="search-input-wrap">
          <span className="icon">search</span>
          <input type="text" placeholder="Search logs..." value={search}
            onChange={e => setSearch(e.target.value)} />
        </div>
        {!loading && !error && (
          <span style={{ fontSize: '13px', color: '#444653' }}>Total: {total} logs</span>
        )}
      </div>

      <div className="table-card">
        {loading && <LoadingSpinner message="Loading audit logs..." />}
        {error && <ErrorMessage message={error} onRetry={() => load(page)} />}

        {!loading && !error && (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Timestamp</th>
                    <th>User</th>
                    <th>Action</th>
                    <th>Entity</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.length === 0 ? (
                    <tr>
                      <td colSpan={5}>
                        <div className="table-empty">
                          <span className="empty-icon">history</span>
                          <p>No audit logs found.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    filtered.map(log => (
                      <tr key={log.logId}>
                        <td style={{ fontSize: '12px', whiteSpace: 'nowrap' }} className="text-muted">
                          {formatDateTime(log.createdAt)}
                        </td>
                        <td style={{ fontWeight: 500, fontSize: '13px' }}>{log.username || '-'}</td>
                        <td>
                          <span style={{
                            display: 'inline-block', padding: '2px 8px',
                            background: '#e5eeff', borderRadius: '100px',
                            fontSize: '11px', fontWeight: 600, color: '#00288e',
                          }}>
                            {log.action}
                          </span>
                        </td>
                        <td style={{ fontSize: '12px', color: '#444653' }}>
                          {log.entityType && <span>{log.entityType}</span>}
                          {log.entityId && <span style={{ marginLeft: '4px', fontWeight: 500 }}>#{log.entityId}</span>}
                        </td>
                        <td style={{ fontSize: '13px', color: '#444653', maxWidth: '300px' }}>
                          {log.description || '-'}
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}
      </div>
    </div>
  );
}
