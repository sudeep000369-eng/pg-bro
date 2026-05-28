import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { getOwnerProperties, getOwnerInquiries, deleteProperty } from '../../utils/api';
import { formatPrice, formatDate, getPropertyImage } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './Dashboard.css';

export default function OwnerDashboard() {
  const navigate = useNavigate();
  const [tab, setTab] = useState('listings');
  const [properties, setProperties] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getOwnerProperties(), getOwnerInquiries()])
      .then(([pRes, iRes]) => { setProperties(pRes.data); setInquiries(iRes.data); })
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this property?')) return;
    try {
      await deleteProperty(id);
      setProperties(p => p.filter(x => x._id !== id));
      toast.success('Property deleted');
    } catch { toast.error('Failed to delete'); }
  };

  const statusBadge = (s) => ({ active: 'badge-success', pending: 'badge-warning', inactive: 'badge-info', sold: 'badge-primary', rented: 'badge-info' }[s] || 'badge-info');

  const stats = {
    total: properties.length,
    active: properties.filter(p => p.status === 'active').length,
    pending: properties.filter(p => p.status === 'pending').length,
    totalViews: properties.reduce((s, p) => s + (p.views || 0), 0)
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>🏘️ Owner Dashboard</h1>
            <p>Manage your property listings and inquiries</p>
          </div>
          <Link to="/post-property" className="btn btn-primary">+ Post New Property</Link>
        </div>

        {/* Stats */}
        <div className="dash-stats">
          <div className="dash-stat"><div className="ds-val">{stats.total}</div><div className="ds-label">Total Listings</div></div>
          <div className="dash-stat"><div className="ds-val active">{stats.active}</div><div className="ds-label">Active</div></div>
          <div className="dash-stat"><div className="ds-val pending">{stats.pending}</div><div className="ds-label">Pending Review</div></div>
          <div className="dash-stat"><div className="ds-val">{stats.totalViews}</div><div className="ds-label">Total Views</div></div>
          <div className="dash-stat"><div className="ds-val">{inquiries.length}</div><div className="ds-label">Inquiries</div></div>
        </div>

        {/* Tabs */}
        <div className="dash-tabs">
          <button className={`dash-tab ${tab === 'listings' ? 'active' : ''}`} onClick={() => setTab('listings')}>My Listings ({properties.length})</button>
          <button className={`dash-tab ${tab === 'inquiries' ? 'active' : ''}`} onClick={() => setTab('inquiries')}>Inquiries ({inquiries.length})</button>
        </div>

        {/* Listings */}
        {tab === 'listings' && (
          properties.length === 0 ? (
            <div className="empty-dash">
              <div style={{fontSize:64}}>🏠</div>
              <h3>No properties listed yet</h3>
              <p>Post your first property and start getting inquiries!</p>
              <Link to="/post-property" className="btn btn-primary mt-16">Post Property FREE</Link>
            </div>
          ) : (
            <div className="property-list-table">
              {properties.map(p => (
                <div key={p._id} className="prop-row">
                  <img src={getPropertyImage(p)} alt={p.title} className="prop-thumb" />
                  <div className="prop-info">
                    <div className="prop-title">{p.title}</div>
                    <div className="prop-loc">📍 {p.address?.locality}, {p.address?.city}</div>
                    <div className="prop-meta-row">
                      <span className="prop-price">{formatPrice(p.price, p.listingType)}</span>
                      <span className={`badge ${statusBadge(p.status)}`}>{p.status}</span>
                      {p.isVerified && <span className="badge badge-success">✅ Verified</span>}
                    </div>
                  </div>
                  <div className="prop-stats">
                    <div className="ps-item"><span className="ps-val">{p.views || 0}</span><span className="ps-label">Views</span></div>
                    <div className="ps-item"><span className="ps-val">{p.contactCount || 0}</span><span className="ps-label">Contacts</span></div>
                    <div className="ps-item"><span className="ps-val">{formatDate(p.createdAt)}</span><span className="ps-label">Posted</span></div>
                  </div>
                  <div className="prop-actions">
                    <Link to={`/properties/${p._id}`} className="btn btn-ghost btn-sm">View</Link>
                    <button className="btn btn-outline btn-sm" onClick={() => navigate(`/chat`)}>💬</button>
                    <button className="btn btn-sm" style={{background:'rgba(230,57,70,0.1)',color:'var(--primary)'}} onClick={() => handleDelete(p._id)}>🗑️</button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}

        {/* Inquiries */}
        {tab === 'inquiries' && (
          inquiries.length === 0 ? (
            <div className="empty-dash"><div style={{fontSize:48}}>✉️</div><p>No inquiries yet</p></div>
          ) : (
            <div className="inquiry-list">
              {inquiries.map(inq => (
                <div key={inq._id} className="inquiry-card">
                  <div className="inq-header">
                    <div className="inq-prop">
                      <img src={getPropertyImage(inq.property)} alt="" />
                      <div>
                        <div className="inq-prop-title">{inq.property?.title}</div>
                        <div className="inq-prop-loc">📍 {inq.property?.address?.city}</div>
                      </div>
                    </div>
                    <span className={`badge badge-${inq.status === 'pending' ? 'warning' : 'success'}`}>{inq.status}</span>
                  </div>
                  <div className="inq-from">
                    <strong>From:</strong> {inq.buyer?.name} · 📞 {inq.buyer?.phone || inq.phone}
                  </div>
                  <p className="inq-msg">{inq.message}</p>
                  <div className="inq-footer">
                    <span className="inq-date">{formatDate(inq.createdAt)}</span>
                    <button className="btn btn-primary btn-sm" onClick={() => navigate(`/chat/${inq.buyer?._id}`)}>💬 Reply</button>
                  </div>
                </div>
              ))}
            </div>
          )
        )}
      </div>
    </div>
  );
}
