import React, { useEffect, useState } from 'react';
import { getAllUsers, createUser, deactivateUser } from '../api/authApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmDialog from '../components/ConfirmDialog';
import { useToast } from '../contexts/ToastContext';
import { formatDateTime } from '../utils/transferUtils';

const ROLE_LABELS = {
  ADMIN: 'Administrator',
  INVENTORY_MANAGER: 'Inventory Manager',
  WAREHOUSE_STAFF: 'Warehouse Staff',
};

const ROLE_COLORS = {
  ADMIN: { bg: '#ffdad6', color: '#93000a' },
  INVENTORY_MANAGER: { bg: '#dbeafe', color: '#1d4ed8' },
  WAREHOUSE_STAFF: { bg: '#d1fae5', color: '#065f46' },
};

export default function UsersPage() {
  const { addToast } = useToast();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [deactivateTarget, setDeactivateTarget] = useState(null);
  const [deactivating, setDeactivating] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ username: '', passwordHash: '', fullName: '', email: '', role: 'WAREHOUSE_STAFF' });
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllUsers();
      setUsers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  const handleDeactivate = async () => {
    setDeactivating(true);
    try {
      await deactivateUser(deactivateTarget.userId);
      addToast('User deactivated.', 'success');
      setDeactivateTarget(null);
      load();
    } catch (err) {
      addToast(err.message, 'error');
    } finally {
      setDeactivating(false);
    }
  };

  const handleCreateUser = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await createUser(form);
      addToast('User created successfully.', 'success');
      setShowForm(false);
      setForm({ username: '', passwordHash: '', fullName: '', email: '', role: 'WAREHOUSE_STAFF' });
      load();
    } catch (err) {
      addToast(err.response?.data?.message || err.message || 'Failed to create user.', 'error');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2>Users</h2>
            <p>Manage system users and role assignments.</p>
          </div>
          <button className="btn btn-primary" onClick={() => setShowForm(s => !s)}>
            <span className="icon">person_add</span>
            {showForm ? 'Cancel' : 'Add User'}
          </button>
        </div>
      </div>

      {/* Add User Form */}
      {showForm && (
        <div className="form-card" style={{ marginBottom: '24px' }}>
          <div className="form-card-title"><span className="icon">person_add</span>Add New User</div>
          <form onSubmit={handleCreateUser}>
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">Username *</label>
                <input className="form-input" required value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))} placeholder="username" />
              </div>
              <div className="form-group">
                <label className="form-label">Password *</label>
                <input className="form-input" type="password" required value={form.passwordHash} onChange={e => setForm(f => ({ ...f, passwordHash: e.target.value }))} placeholder="••••••••" />
              </div>
              <div className="form-group">
                <label className="form-label">Full Name *</label>
                <input className="form-input" required value={form.fullName} onChange={e => setForm(f => ({ ...f, fullName: e.target.value }))} placeholder="Full Name" />
              </div>
              <div className="form-group">
                <label className="form-label">Email *</label>
                <input className="form-input" type="email" required value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="user@company.com" />
              </div>
              <div className="form-group col-span-2">
                <label className="form-label">Role *</label>
                <select className="form-select" value={form.role} onChange={e => setForm(f => ({ ...f, role: e.target.value }))}>
                  <option value="WAREHOUSE_STAFF">Warehouse Staff</option>
                  <option value="INVENTORY_MANAGER">Inventory Manager</option>
                  <option value="ADMIN">Administrator</option>
                </select>
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>Cancel</button>
              <button type="submit" className="btn btn-primary" disabled={saving}>
                {saving ? <><span className="icon">progress_activity</span>Saving...</> : <><span className="icon">save</span>Create User</>}
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="table-card">
        {loading && <LoadingSpinner message="Loading users..." />}
        {error && <ErrorMessage message={error} onRetry={load} />}

        {!loading && !error && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr><th>Name</th><th>Username</th><th>Email</th><th>Role</th><th>Status</th><th>Created</th><th className="text-right">Actions</th></tr>
              </thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan={7}><div className="table-empty"><span className="empty-icon">group</span><p>No users found.</p></div></td></tr>
                ) : (
                  users.map(u => {
                    const rc = ROLE_COLORS[u.role] || { bg: '#e5eeff', color: '#444653' };
                    return (
                      <tr key={u.userId}>
                        <td style={{ fontWeight: 600 }}>{u.fullName}</td>
                        <td className="font-mono">{u.username}</td>
                        <td className="text-muted" style={{ fontSize: '13px' }}>{u.email}</td>
                        <td>
                          <span style={{ padding: '2px 8px', borderRadius: '100px', fontSize: '11px', fontWeight: 600, background: rc.bg, color: rc.color }}>
                            {ROLE_LABELS[u.role] || u.role}
                          </span>
                        </td>
                        <td>
                          <span style={{ padding: '2px 8px', borderRadius: '100px', fontSize: '11px', fontWeight: 600, background: u.active ? '#d1fae5' : '#f3f4f6', color: u.active ? '#065f46' : '#374151' }}>
                            {u.active ? 'Active' : 'Inactive'}
                          </span>
                        </td>
                        <td className="text-muted" style={{ fontSize: '12px' }}>{formatDateTime(u.createdAt)}</td>
                        <td className="text-right">
                          {u.active && (
                            <button className="tbl-action-btn" title="Deactivate user"
                              onClick={() => setDeactivateTarget(u)}>
                              <span className="icon">person_off</span>
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deactivateTarget && (
        <ConfirmDialog
          title="Deactivate User?"
          message={`Are you sure you want to deactivate ${deactivateTarget.fullName}? They will no longer be able to log in.`}
          confirmLabel="Deactivate"
          confirmClass="btn-danger"
          isLoading={deactivating}
          onConfirm={handleDeactivate}
          onCancel={() => setDeactivateTarget(null)}
        />
      )}
    </div>
  );
}
