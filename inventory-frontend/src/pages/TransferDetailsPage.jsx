import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getTransferById, updateTransferStatus, deleteTransfer } from '../api/transferApi';
import StatusBadge from '../components/StatusBadge';
import TransferTimeline from '../components/TransferTimeline';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import ConfirmDialog from '../components/ConfirmDialog';
import { formatDate, getValidTransitions, canDelete } from '../utils/transferUtils';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';

const STATUS_ICONS = {
  REQUESTED: 'add_circle', PENDING: 'schedule',
  APPROVED: 'thumb_up', IN_TRANSIT: 'local_shipping',
  RECEIVED: 'inbox', COMPLETED: 'check_circle',
  CANCELLED: 'cancel', REJECTED: 'block', FAILED: 'error',
};

const ACTION_LABELS = {
  APPROVED: 'Approve',
  REJECTED: 'Reject',
  CANCELLED: 'Cancel Transfer',
  IN_TRANSIT: 'Mark In Transit',
  RECEIVED: 'Mark Received',
  COMPLETED: 'Complete Transfer',
};

const ACTION_CLASSES = {
  APPROVED: 'btn-primary',
  REJECTED: 'btn-danger',
  CANCELLED: 'btn-secondary',
  IN_TRANSIT: 'btn-primary',
  RECEIVED: 'btn-primary',
  COMPLETED: 'btn-primary',
};

export default function TransferDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToast } = useToast();
  const { user } = useAuth();

  const [transfer, setTransfer] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusLoading, setStatusLoading] = useState(false);
  const [deleteConfirm, setDeleteConfirm] = useState(false);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const loadTransfer = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getTransferById(id);
      setTransfer(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { loadTransfer(); }, [id]);

  const handleStatusChange = async (newStatus) => {
    setStatusLoading(true);
    try {
      await updateTransferStatus(transfer.transferId, newStatus);
      addToast(`Transfer status updated to ${newStatus.replace(/_/g, ' ')}.`, 'success');
      await loadTransfer();
    } catch (err) {
      addToast(err.response?.data?.message || err.message, 'error');
    } finally {
      setStatusLoading(false);
    }
  };

  const handleDelete = async () => {
    setDeleteLoading(true);
    try {
      await deleteTransfer(transfer.transferId);
      addToast('Transfer deleted successfully.', 'success');
      navigate('/transfers');
    } catch (err) {
      addToast(err.response?.data?.message || err.message, 'error');
      setDeleteLoading(false);
      setDeleteConfirm(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading transfer details..." />;
  if (error) return <ErrorMessage message={error} onRetry={loadTransfer} />;
  if (!transfer) return null;

  const validTransitions = getValidTransitions(transfer.status, user?.role);
  const canBeDeleted = canDelete(transfer.status, user?.role);

  return (
    <div>
      {/* Breadcrumb */}
      <div className="breadcrumb">
        <Link to="/transfers">All Transfers</Link>
        <span className="icon">chevron_right</span>
        <span style={{ color: '#0b1c30' }}>Transfer #{transfer.transferId}</span>
      </div>

      {/* Header */}
      <div className="details-header">
        <div className="details-header-row">
          <div className="details-title-row">
            <h2 className="details-title">Transfer #{transfer.transferId}</h2>
            <StatusBadge status={transfer.status} />
          </div>
          <div className="page-actions">
            <button className="btn btn-secondary" onClick={() => navigate('/transfers')}>
              <span className="icon">arrow_back</span>
              Back
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="details-grid">
        {/* Left Column */}
        <div className="details-left">

          {/* Transfer Overview */}
          <div className="form-card">
            <div className="form-card-title">
              <span className="icon">inventory_2</span>
              Transfer Overview
            </div>
            <div className="detail-grid">
              <div className="detail-item">
                <label>Item Name</label>
                <div className="value" style={{ fontWeight: 600 }}>{transfer.itemName}</div>
              </div>
              <div className="detail-item">
                <label>Quantity</label>
                <div className="value large">{transfer.quantity}</div>
              </div>
              <div className="detail-item">
                <label>Transfer Date</label>
                <div className="value">{formatDate(transfer.transferDate)}</div>
              </div>
            </div>

            {/* Route visualization */}
            <div style={{ background: '#eff4ff', border: '1px solid #b8c4ff', borderRadius: '6px', padding: '16px', marginTop: '8px' }}>
              <div style={{ fontSize: '11px', fontWeight: 600, color: '#444653', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px' }}>
                Transfer Route
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#e5eeff', border: '1px solid #c4c5d5', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '14px', color: '#00288e' }}>store</span>
                  </div>
                  <div>
                    <div style={{ fontSize: '10px', color: '#444653', fontWeight: 600, textTransform: 'uppercase' }}>Source</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#0b1c30' }}>{transfer.sourceLocation}</div>
                  </div>
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '4px', minWidth: '40px' }}>
                  <div style={{ flex: 1, height: '1px', background: '#b8c4ff' }} />
                  <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '20px', color: '#3b82f6' }}>local_shipping</span>
                  <div style={{ flex: 1, height: '1px', background: '#b8c4ff' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', background: '#bbf7d0', border: '1px solid #86efac', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '14px', color: '#166534' }}>location_on</span>
                  </div>
                  <div>
                    <div style={{ fontSize: '10px', color: '#444653', fontWeight: 600, textTransform: 'uppercase' }}>Destination</div>
                    <div style={{ fontSize: '14px', fontWeight: 600, color: '#0b1c30' }}>{transfer.destinationLocation}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Workflow Actions */}
          {validTransitions.length > 0 && (
            <div className="form-card">
              <div className="form-card-title">
                <span className="icon">play_arrow</span>
                Actions
              </div>
              <p style={{ fontSize: '13px', color: '#444653', marginBottom: '16px' }}>
                Perform the next step in the transfer workflow.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {validTransitions.map(nextStatus => (
                  <button
                    key={nextStatus}
                    className={`btn ${ACTION_CLASSES[nextStatus] || 'btn-secondary'}`}
                    onClick={() => handleStatusChange(nextStatus)}
                    disabled={statusLoading}
                  >
                    <span className="icon">{STATUS_ICONS[nextStatus] || 'update'}</span>
                    {ACTION_LABELS[nextStatus] || nextStatus.replace(/_/g, ' ')}
                  </button>
                ))}
              </div>
              {statusLoading && (
                <p style={{ fontSize: '12px', color: '#444653', marginTop: '12px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '14px' }}>progress_activity</span>
                  Updating status...
                </p>
              )}
            </div>
          )}

          {/* Timeline */}
          <div className="form-card">
            <div className="form-card-title">
              <span className="icon">timeline</span>
              Transfer Timeline
            </div>
            <TransferTimeline currentStatus={transfer.status} />
          </div>
        </div>

        {/* Right Column */}
        <div className="details-right">
          {/* Transfer Info Card */}
          <div className="form-card">
            <div className="form-card-title">
              <span className="icon">info</span>
              Transfer Info
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { label: 'Transfer ID', value: `#${transfer.transferId}`, mono: true },
                { label: 'Item Name', value: transfer.itemName },
                { label: 'Quantity', value: transfer.quantity },
                { label: 'Source', value: transfer.sourceLocation },
                { label: 'Destination', value: transfer.destinationLocation },
                { label: 'Transfer Date', value: formatDate(transfer.transferDate) },
                { label: 'Status', value: <StatusBadge status={transfer.status} /> },
              ].map(({ label, value, mono }) => (
                <div key={label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', borderBottom: '1px solid #f1f5f9', paddingBottom: '10px' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600, color: '#444653', textTransform: 'uppercase', letterSpacing: '0.04em', flexShrink: 0 }}>{label}</span>
                  <span style={{ fontSize: '13px', color: '#0b1c30', fontWeight: 500, textAlign: 'right', fontFamily: mono ? 'monospace' : undefined }}>{value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Danger Zone — only if user can delete */}
          {canBeDeleted && (
            <div className="danger-zone">
              <h3><span className="icon">warning</span>Danger Zone</h3>
              <p>This transfer has a <strong>FAILED</strong> status. You can permanently delete it from the system.</p>
              <button className="btn btn-danger" style={{ width: '100%', justifyContent: 'center' }} onClick={() => setDeleteConfirm(true)}>
                <span className="icon">delete_forever</span>
                Delete Transfer
              </button>
            </div>
          )}

          {!canBeDeleted && validTransitions.length === 0 && (
            <div className="info-alert">
              <span className="icon">info</span>
              This transfer is in a terminal state. No further actions are available.
            </div>
          )}
        </div>
      </div>

      {deleteConfirm && (
        <ConfirmDialog
          title="Delete Transfer?"
          message={`Are you sure you want to permanently delete Transfer #${transfer.transferId} (${transfer.itemName})? This action cannot be undone.`}
          confirmLabel="Delete Transfer"
          confirmClass="btn-danger"
          isLoading={deleteLoading}
          onConfirm={handleDelete}
          onCancel={() => setDeleteConfirm(false)}
        />
      )}
    </div>
  );
}
