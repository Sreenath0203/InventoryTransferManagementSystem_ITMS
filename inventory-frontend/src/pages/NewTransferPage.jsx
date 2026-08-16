import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createTransfer } from '../api/transferApi';
import { useToast } from '../contexts/ToastContext';

const STATUSES = ['PENDING', 'IN_TRANSIT', 'COMPLETED', 'FAILED'];

function validate(form) {
  const errors = {};
  if (!form.itemName.trim()) errors.itemName = 'Item name is required.';
  if (!form.quantity || Number(form.quantity) < 1) errors.quantity = 'Quantity must be at least 1.';
  if (!form.sourceLocation.trim()) errors.sourceLocation = 'Source location is required.';
  if (!form.destinationLocation.trim()) errors.destinationLocation = 'Destination location is required.';
  if (
    form.sourceLocation.trim() &&
    form.destinationLocation.trim() &&
    form.sourceLocation.trim().toLowerCase() === form.destinationLocation.trim().toLowerCase()
  ) {
    errors.destinationLocation = 'Source and destination cannot be the same.';
  }
  if (!form.transferDate) errors.transferDate = 'Transfer date is required.';
  if (!form.status) errors.status = 'Status is required.';
  return errors;
}

const today = new Date().toISOString().split('T')[0];

const INITIAL = {
  itemName: '',
  quantity: '',
  sourceLocation: '',
  destinationLocation: '',
  transferDate: today,
  status: 'PENDING',
};

export default function NewTransferPage() {
  const navigate = useNavigate();
  const { addToast } = useToast();
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // Clear error on change
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await createTransfer({
        itemName: form.itemName.trim(),
        quantity: Number(form.quantity),
        sourceLocation: form.sourceLocation.trim(),
        destinationLocation: form.destinationLocation.trim(),
        transferDate: form.transferDate,
        status: form.status || 'REQUESTED',
      });
      addToast('Transfer created successfully!', 'success');
      navigate('/transfers');
    } catch (err) {
      addToast(err.response?.data?.message || err.message, 'error');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/transfers');
  };

  return (
    <div>
      {/* Page Header */}
      <div className="page-header">
        <h2>Create Transfer</h2>
        <p>Initiate a new inventory transfer between locations.</p>
      </div>

      <form onSubmit={handleSubmit} noValidate>
        <div className="new-transfer-grid">
          {/* Left Column */}
          <div className="new-transfer-left">
            {/* Item Details Card */}
            <div className="form-card">
              <div className="form-card-title">
                <span className="icon">inventory_2</span>
                Item Details
              </div>
              <div className="form-grid">
                {/* Item Name */}
                <div className="form-group col-span-2">
                  <label className="form-label" htmlFor="itemName">
                    Item Name <span className="required">*</span>
                  </label>
                  <input
                    id="itemName"
                    name="itemName"
                    type="text"
                    className={`form-input ${errors.itemName ? 'error' : ''}`}
                    placeholder="Enter item name..."
                    value={form.itemName}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                  {errors.itemName && (
                    <span className="form-error">
                      <span className="icon">error</span>
                      {errors.itemName}
                    </span>
                  )}
                </div>

                {/* Quantity */}
                <div className="form-group">
                  <label className="form-label" htmlFor="quantity">
                    Quantity <span className="required">*</span>
                  </label>
                  <input
                    id="quantity"
                    name="quantity"
                    type="number"
                    min="1"
                    className={`form-input ${errors.quantity ? 'error' : ''}`}
                    placeholder="0"
                    value={form.quantity}
                    onChange={handleChange}
                    disabled={submitting}
                    style={{ textAlign: 'right' }}
                  />
                  {errors.quantity && (
                    <span className="form-error">
                      <span className="icon">error</span>
                      {errors.quantity}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Routing Card */}
            <div className="form-card">
              <div className="form-card-title">
                <span className="icon">route</span>
                Transfer Route
              </div>
              <div className="routing-grid">
                {/* Source */}
                <div className="form-group">
                  <label className="form-label" htmlFor="sourceLocation">
                    Source Location <span className="required">*</span>
                  </label>
                  <input
                    id="sourceLocation"
                    name="sourceLocation"
                    type="text"
                    className={`form-input ${errors.sourceLocation ? 'error' : ''}`}
                    placeholder="e.g. Warehouse A"
                    value={form.sourceLocation}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                  {errors.sourceLocation && (
                    <span className="form-error">
                      <span className="icon">error</span>
                      {errors.sourceLocation}
                    </span>
                  )}
                  <span className="form-hint">Enter the origin warehouse or location.</span>
                </div>

                {/* Destination */}
                <div className="form-group">
                  <label className="form-label" htmlFor="destinationLocation">
                    Destination Location <span className="required">*</span>
                  </label>
                  <input
                    id="destinationLocation"
                    name="destinationLocation"
                    type="text"
                    className={`form-input ${errors.destinationLocation ? 'error' : ''}`}
                    placeholder="e.g. Warehouse B"
                    value={form.destinationLocation}
                    onChange={handleChange}
                    disabled={submitting}
                  />
                  {errors.destinationLocation && (
                    <span className="form-error">
                      <span className="icon">error</span>
                      {errors.destinationLocation}
                    </span>
                  )}
                  <span className="form-hint">Enter the target warehouse or location.</span>
                </div>
              </div>

              {/* Visual route preview */}
              {form.sourceLocation && form.destinationLocation && (
                <div style={{
                  marginTop: '16px',
                  padding: '12px 16px',
                  background: '#eff4ff',
                  border: '1px solid #b8c4ff',
                  borderRadius: '6px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  flexWrap: 'wrap',
                  fontSize: '13px',
                  color: '#0b1c30',
                }}>
                  <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '16px', color: '#00288e' }}>store</span>
                  <strong>{form.sourceLocation}</strong>
                  <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '20px', color: '#3b82f6' }}>arrow_forward</span>
                  <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '16px', color: '#166534' }}>location_on</span>
                  <strong>{form.destinationLocation}</strong>
                </div>
              )}
            </div>
          </div>

          {/* Right Column */}
          <div className="new-transfer-right">
            {/* Schedule Card */}
            <div className="form-card">
              <div className="form-card-title">
                <span className="icon">calendar_today</span>
                Schedule
              </div>
              <div className="form-group" style={{ marginBottom: '20px' }}>
                <label className="form-label" htmlFor="transferDate">
                  Transfer Date <span className="required">*</span>
                </label>
                <input
                  id="transferDate"
                  name="transferDate"
                  type="date"
                  className={`form-input ${errors.transferDate ? 'error' : ''}`}
                  value={form.transferDate}
                  onChange={handleChange}
                  disabled={submitting}
                />
                {errors.transferDate && (
                  <span className="form-error">
                    <span className="icon">error</span>
                    {errors.transferDate}
                  </span>
                )}
              </div>

              <div className="form-group">
                <label className="form-label" htmlFor="status">
                  Initial Status <span className="required">*</span>
                </label>
                <select
                  id="status"
                  name="status"
                  className={`form-select ${errors.status ? 'error' : ''}`}
                  value={form.status}
                  onChange={handleChange}
                  disabled={submitting}
                >
                  {STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s.replace('_', ' ')}
                    </option>
                  ))}
                </select>
                {errors.status && (
                  <span className="form-error">
                    <span className="icon">error</span>
                    {errors.status}
                  </span>
                )}
                <span className="form-hint">Set the initial transfer status.</span>
              </div>
            </div>

            {/* Summary Card */}
            {(form.itemName || form.quantity) && (
              <div className="form-card" style={{ background: '#f8f9ff' }}>
                <div className="form-card-title">
                  <span className="icon">preview</span>
                  Preview
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '13px' }}>
                  {form.itemName && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#444653' }}>Item</span>
                      <span style={{ fontWeight: 600 }}>{form.itemName}</span>
                    </div>
                  )}
                  {form.quantity && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#444653' }}>Quantity</span>
                      <span style={{ fontWeight: 600 }}>{form.quantity}</span>
                    </div>
                  )}
                  {form.transferDate && (
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ color: '#444653' }}>Date</span>
                      <span style={{ fontWeight: 600 }}>{form.transferDate}</span>
                    </div>
                  )}
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                    <span style={{ color: '#444653' }}>Status</span>
                    <span style={{ fontWeight: 600 }}>{form.status.replace('_', ' ')}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Form Actions */}
        <div className="form-actions" style={{ marginTop: '24px' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleCancel}
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={submitting}
          >
            {submitting ? (
              <>
                <span className="icon">progress_activity</span>
                Creating...
              </>
            ) : (
              <>
                <span className="icon">send</span>
                Create Transfer
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
