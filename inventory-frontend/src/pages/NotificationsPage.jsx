import React, { useEffect, useState } from 'react';
import { getNotifications, markAsRead, markAllAsRead } from '../api/notificationApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import { getPriorityInfo, formatDateTime } from '../utils/transferUtils';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 20;

const TYPE_ICONS = {
  INFO: 'info', WARNING: 'warning', ALERT: 'error', SUCCESS: 'check_circle',
};
const TYPE_COLORS = {
  INFO: '#0369a1', WARNING: '#854d0e', ALERT: '#9a3412', SUCCESS: '#166534',
};
const TYPE_BG = {
  INFO: '#e0f2fe', WARNING: '#fef9c3', ALERT: '#fee2e2', SUCCESS: '#d1fae5',
};

export default function NotificationsPage() {
  const [data, setData] = useState({ notifications: [], total: 0, unreadCount: 0 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async (p = 1) => {
    setLoading(true);
    setError(null);
    try {
      const result = await getNotifications(p, PAGE_SIZE);
      setData(result || { notifications: [], total: 0, unreadCount: 0 });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(page); }, [page]);

  const handleMarkRead = async (id) => {
    await markAsRead(id);
    load(page);
  };

  const handleMarkAllRead = async () => {
    await markAllAsRead();
    load(page);
  };

  const notifications = data.notifications || [];
  const totalPages = Math.ceil((data.total || 0) / PAGE_SIZE);

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2>Notifications</h2>
            <p>System alerts and transfer status updates. {data.unreadCount > 0 && <strong style={{ color: '#ba1a1a' }}>{data.unreadCount} unread</strong>}</p>
          </div>
          {data.unreadCount > 0 && (
            <button className="btn btn-secondary" onClick={handleMarkAllRead}>
              <span className="icon">done_all</span>
              Mark All Read
            </button>
          )}
        </div>
      </div>

      {loading && <LoadingSpinner message="Loading notifications..." />}
      {error && <ErrorMessage message={error} onRetry={() => load(page)} />}

      {!loading && !error && (
        <>
          {notifications.length === 0 ? (
            <div className="table-empty" style={{ padding: '64px', textAlign: 'center' }}>
              <span className="empty-icon">notifications_none</span>
              <p>No notifications yet.</p>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
              {notifications.map(n => {
                const type = n.type || 'INFO';
                const { cls, label: pLabel } = getPriorityInfo(n.priority);
                return (
                  <div key={n.notificationId} style={{
                    background: n.read ? '#fff' : TYPE_BG[type] || '#e0f2fe',
                    border: `1px solid ${n.read ? '#c4c5d5' : (TYPE_COLORS[type] + '40')}`,
                    borderLeft: `4px solid ${TYPE_COLORS[type] || '#0369a1'}`,
                    borderRadius: '4px', padding: '14px 16px',
                    display: 'flex', gap: '12px', alignItems: 'flex-start',
                  }}>
                    <span style={{
                      fontFamily: 'Material Symbols Outlined', fontSize: '20px',
                      color: TYPE_COLORS[type] || '#0369a1', flexShrink: 0, marginTop: '1px',
                    }}>
                      {TYPE_ICONS[type] || 'info'}
                    </span>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '8px' }}>
                        <div style={{ fontWeight: 600, fontSize: '14px', color: '#0b1c30' }}>{n.title}</div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexShrink: 0 }}>
                          <span className={`priority-badge ${cls}`}>{pLabel}</span>
                          <span style={{ fontSize: '11px', color: '#757684', whiteSpace: 'nowrap' }}>{formatDateTime(n.createdAt)}</span>
                        </div>
                      </div>
                      <div style={{ fontSize: '13px', color: '#444653', marginTop: '4px' }}>{n.message}</div>
                    </div>
                    {!n.read && (
                      <button className="btn btn-secondary btn-sm" style={{ flexShrink: 0 }}
                        onClick={() => handleMarkRead(n.notificationId)}>
                        Mark Read
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
        </>
      )}
    </div>
  );
}
