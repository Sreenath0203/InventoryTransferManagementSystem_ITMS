import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllWarehouses } from '../api/warehouseApi';
import { getAllInventoryItems } from '../api/inventoryApi';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';

export default function WarehousesPage() {
  const navigate = useNavigate();
  const [warehouses, setWarehouses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllWarehouses();
      setWarehouses(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { load(); }, []);

  return (
    <div>
      <div className="page-header">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <h2>Warehouses</h2>
            <p>Manage warehouse locations and monitor their activity.</p>
          </div>
        </div>
      </div>

      {loading && <LoadingSpinner message="Loading warehouses..." />}
      {error && <ErrorMessage message={error} onRetry={load} />}

      {!loading && !error && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
          {warehouses.length === 0 ? (
            <div className="table-empty" style={{ gridColumn: '1/-1' }}>
              <span className="empty-icon">warehouse</span>
              <p>No warehouses found.</p>
            </div>
          ) : (
            warehouses.map(wh => (
              <div key={wh.warehouseId} className="form-card" style={{ cursor: 'pointer' }}
                onClick={() => navigate(`/warehouses/${wh.warehouseId}`)}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '12px' }}>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '16px', color: '#0b1c30' }}>{wh.name}</div>
                    <div style={{ fontSize: '13px', color: '#444653', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '14px' }}>location_on</span>
                      {wh.location}
                    </div>
                  </div>
                  <div style={{
                    width: '36px', height: '36px', background: '#e5eeff',
                    borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'Material Symbols Outlined', fontSize: '20px', color: '#00288e',
                  }}>warehouse</div>
                </div>

                {wh.managerName && (
                  <div style={{ fontSize: '12px', color: '#444653', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <span style={{ fontFamily: 'Material Symbols Outlined', fontSize: '14px' }}>person</span>
                    Manager: {wh.managerName}
                  </div>
                )}

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', paddingTop: '12px', borderTop: '1px solid #e5eeff' }}>
                  <div>
                    <div style={{ fontSize: '11px', color: '#444653', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Incoming</div>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: '#0b1c30' }}>{wh.incomingTransfers ?? 0}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: '11px', color: '#444653', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em' }}>Outgoing</div>
                    <div style={{ fontSize: '20px', fontWeight: 700, color: '#0b1c30' }}>{wh.outgoingTransfers ?? 0}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
