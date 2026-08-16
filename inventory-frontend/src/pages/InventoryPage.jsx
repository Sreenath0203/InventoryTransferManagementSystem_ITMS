import React, { useEffect, useState } from 'react';
import { getAllInventoryItems } from '../services/inventoryService';
import StockBadge from '../components/StockBadge';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 15;

export default function InventoryPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('ALL');
  const [stockFilter, setStockFilter] = useState('ALL');
  const [page, setPage] = useState(1);

  const loadItems = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await getAllInventoryItems();
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadItems(); }, []);

  const categories = ['ALL', ...new Set(items.map(i => i.category).filter(Boolean))];

  const filtered = items.filter(item => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      item.itemName?.toLowerCase().includes(q) ||
      item.sku?.toLowerCase().includes(q) ||
      item.category?.toLowerCase().includes(q);
    const matchCategory = categoryFilter === 'ALL' || item.category === categoryFilter;
    const matchStock = stockFilter === 'ALL' || item.stockStatus === stockFilter;
    return matchSearch && matchCategory && matchStock;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div>
      <div className="page-header">
        <h2>Inventory</h2>
        <p>View and manage all inventory items across warehouses.</p>
      </div>

      {/* Summary cards */}
      {!loading && !error && (
        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)', marginBottom: '24px' }}>
          {[
            { label: 'Total Items', value: items.length, icon: 'inventory_2', color: '#00288e' },
            { label: 'In Stock', value: items.filter(i => i.stockStatus === 'IN_STOCK').length, icon: 'check_circle', color: '#22c55e' },
            { label: 'Low Stock', value: items.filter(i => ['LOW_STOCK','CRITICAL'].includes(i.stockStatus)).length, icon: 'warning', color: '#eab308' },
            { label: 'Out of Stock', value: items.filter(i => i.stockStatus === 'OUT_OF_STOCK').length, icon: 'remove_shopping_cart', color: '#ba1a1a' },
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

      {/* Filters */}
      <div className="transfers-toolbar">
        <div className="transfers-filters">
          <div className="search-input-wrap">
            <span className="icon">search</span>
            <input type="text" placeholder="Search items..." value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }} />
          </div>
          <select className="filter-select" value={categoryFilter}
            onChange={e => { setCategoryFilter(e.target.value); setPage(1); }}>
            {categories.map(c => <option key={c} value={c}>{c === 'ALL' ? 'All Categories' : c}</option>)}
          </select>
          <select className="filter-select" value={stockFilter}
            onChange={e => { setStockFilter(e.target.value); setPage(1); }}>
            <option value="ALL">All Stock Status</option>
            <option value="IN_STOCK">In Stock</option>
            <option value="LOW_STOCK">Low Stock</option>
            <option value="CRITICAL">Critical</option>
            <option value="OUT_OF_STOCK">Out of Stock</option>
          </select>
        </div>
        {!loading && !error && (
          <span style={{ fontSize: '13px', color: '#444653' }}>{filtered.length} of {items.length} items</span>
        )}
      </div>

      <div className="table-card">
        {loading && <LoadingSpinner message="Loading inventory..." />}
        {error && <ErrorMessage message={error} onRetry={loadItems} />}

        {!loading && !error && (
          <>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>SKU</th>
                    <th>Item Name</th>
                    <th>Category</th>
                    <th className="text-right">Qty</th>
                    <th>Stock Status</th>
                    <th className="text-right">Reorder Level</th>
                    <th className="text-right">Unit Price</th>
                  </tr>
                </thead>
                <tbody>
                  {paged.length === 0 ? (
                    <tr>
                      <td colSpan={7}>
                        <div className="table-empty">
                          <span className="empty-icon">inventory_2</span>
                          <p>No items match your filters.</p>
                        </div>
                      </td>
                    </tr>
                  ) : (
                    paged.map(item => (
                      <tr key={item.itemId}>
                        <td className="font-mono" style={{ fontWeight: 500, fontSize: '12px' }}>{item.sku}</td>
                        <td style={{ fontWeight: 500 }}>{item.itemName}</td>
                        <td className="text-muted" style={{ fontSize: '13px' }}>{item.category || '-'}</td>
                        <td className="text-right" style={{ fontWeight: 600, fontSize: '16px' }}>{item.totalQuantity ?? 0}</td>
                        <td><StockBadge stockStatus={item.stockStatus} /></td>
                        <td className="text-right text-muted">{item.reorderLevel}</td>
                        <td className="text-right" style={{ fontSize: '13px', fontWeight: 500 }}>
                          {item.unitPrice > 0 ? `$${item.unitPrice.toFixed(2)}` : '-'}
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
