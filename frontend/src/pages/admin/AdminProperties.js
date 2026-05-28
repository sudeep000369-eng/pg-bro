import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAdminProperties, updateAdminProperty, deleteAdminProperty } from '../../utils/api';
import { formatPrice, formatDate, getPropertyImage } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './Admin.css';

const STATUS_OPTIONS = ['pending', 'active', 'inactive', 'sold', 'rented'];

export default function AdminProperties() {
  const [properties, setProperties] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchProps = async (pg = 1) => {
    setLoading(true);
    try {
      const { data } = await getAdminProperties({ status: statusFilter, search, page: pg, limit: 12 });
      setProperties(data.properties);
      setTotal(data.total);
      setPages(data.pages);
      setPage(pg);
    } catch { toast.error('Failed'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchProps(1); }, [statusFilter, search]);

  const updateStatus = async (id, updates) => {
    try {
      const { data } = await updateAdminProperty(id, updates);
      setProperties(ps => ps.map(p => p._id === id ? data : p));
      toast.success('Property updated');
    } catch { toast.error('Update failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property permanently?')) return;
    try {
      await deleteAdminProperty(id);
      setProperties(ps => ps.filter(p => p._id !== id));
      toast.success('Property deleted');
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1 className="admin-page-title">🏠 Property Management</h1>
        <span className="admin-count">{total} total properties</span>
      </div>

      <div className="admin-filters">
        <input className="form-control" placeholder="🔍 Search properties..." value={search}
          onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300 }} />
        <select className="form-control form-select" value={statusFilter} onChange={e => setStatusFilter(e.target.value)} style={{ maxWidth: 160 }}>
          <option value="">All Status</option>
          {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      {statusFilter === 'pending' && (
        <div className="pending-notice">
          ⏳ <strong>{total} properties</strong> are waiting for approval. Review and activate them below.
        </div>
      )}

      {loading ? <div className="loading"><div className="spinner" /></div> : (
        <>
          <div className="admin-prop-list">
            {properties.map(p => (
              <div key={p._id} className="admin-prop-row">
                <img src={getPropertyImage(p)} alt="" className="ap-thumb" />
                <div className="ap-info">
                  <Link to={`/properties/${p._id}`} className="ap-title">{p.title}</Link>
                  <div className="ap-meta">
                    <span>📍 {p.address?.city}</span>
                    <span>{formatPrice(p.price, p.listingType)}</span>
                    <span>👤 {p.owner?.name}</span>
                    <span className="text-sm">{p.owner?.email}</span>
                  </div>
                  <div className="ap-badges">
                    <span className={`badge badge-${p.status === 'active' ? 'success' : p.status === 'pending' ? 'warning' : 'info'}`}>{p.status}</span>
                    {p.isVerified && <span className="badge badge-success">✅ Verified</span>}
                    {p.isFeatured && <span className="badge badge-warning">⭐ Featured</span>}
                  </div>
                  <div className="ap-stats">
                    <span>👁️ {p.views} views</span>
                    <span>📅 {formatDate(p.createdAt)}</span>
                  </div>
                </div>
                <div className="ap-actions">
                  {p.status === 'pending' && (
                    <button className="btn btn-sm btn-primary" onClick={() => updateStatus(p._id, { status: 'active', isVerified: true })}>
                      ✅ Approve
                    </button>
                  )}
                  {p.status === 'active' && (
                    <button className="btn btn-sm btn-outline" onClick={() => updateStatus(p._id, { status: 'inactive' })}>
                      Deactivate
                    </button>
                  )}
                  {p.status !== 'active' && p.status !== 'pending' && (
                    <button className="btn btn-sm btn-secondary" onClick={() => updateStatus(p._id, { status: 'active' })}>
                      Activate
                    </button>
                  )}
                  <button className={`btn btn-sm ${p.isFeatured ? 'btn-warning' : 'btn-ghost'}`}
                    onClick={() => updateStatus(p._id, { isFeatured: !p.isFeatured })}>
                    {p.isFeatured ? '⭐ Unfeature' : '☆ Feature'}
                  </button>
                  <button className="btn btn-sm" style={{ background: 'rgba(230,57,70,0.1)', color: 'var(--primary)' }}
                    onClick={() => handleDelete(p._id)}>🗑️ Delete</button>
                </div>
              </div>
            ))}
          </div>

          {pages > 1 && (
            <div className="pagination">
              <button className="btn btn-outline btn-sm" disabled={page <= 1} onClick={() => fetchProps(page - 1)}>← Prev</button>
              <span className="page-info">Page {page} of {pages}</span>
              <button className="btn btn-outline btn-sm" disabled={page >= pages} onClick={() => fetchProps(page + 1)}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
