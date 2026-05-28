import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getSavedProperties, getMyInquiries } from '../../utils/api';
import PropertyCard from '../../components/properties/PropertyCard';
import { formatDate } from '../../utils/helpers';
import './Dashboard.css';

export default function TenantDashboard() {
  const [tab, setTab] = useState('saved');
  const [saved, setSaved] = useState([]);
  const [inquiries, setInquiries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getSavedProperties(), getMyInquiries()])
      .then(([sRes, iRes]) => { setSaved(sRes.data); setInquiries(iRes.data); })
      .finally(() => setLoading(false));
  }, []);

  const handleUnsave = (id) => setSaved(prev => prev.filter(p => p._id !== id));

  if (loading) return <div className="loading"><div className="spinner" /></div>;

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1>❤️ My Dashboard</h1>
            <p>Your saved properties and inquiry status</p>
          </div>
          <Link to="/properties" className="btn btn-primary">🔍 Browse Properties</Link>
        </div>

        <div className="dash-stats">
          <div className="dash-stat"><div className="ds-val">{saved.length}</div><div className="ds-label">Saved Properties</div></div>
          <div className="dash-stat"><div className="ds-val">{inquiries.length}</div><div className="ds-label">Inquiries Sent</div></div>
          <div className="dash-stat"><div className="ds-val">{inquiries.filter(i => i.status === 'responded').length}</div><div className="ds-label">Responded</div></div>
        </div>

        <div className="dash-tabs">
          <button className={`dash-tab ${tab === 'saved' ? 'active' : ''}`} onClick={() => setTab('saved')}>❤️ Saved ({saved.length})</button>
          <button className={`dash-tab ${tab === 'inquiries' ? 'active' : ''}`} onClick={() => setTab('inquiries')}>✉️ Inquiries ({inquiries.length})</button>
        </div>

        {tab === 'saved' && (
          saved.length === 0 ? (
            <div className="empty-dash">
              <div style={{fontSize:64}}>❤️</div>
              <h3>No saved properties yet</h3>
              <p>Browse properties and tap the heart icon to save them!</p>
              <Link to="/properties" className="btn btn-primary mt-16">Browse Properties</Link>
            </div>
          ) : (
            <div className="properties-grid">
              {saved.map(p => <PropertyCard key={p._id} property={p} onSaveToggle={handleUnsave} />)}
            </div>
          )
        )}

        {tab === 'inquiries' && (
          inquiries.length === 0 ? (
            <div className="empty-dash"><div style={{fontSize:48}}>✉️</div><p>No inquiries sent yet.</p></div>
          ) : (
            <div className="inquiry-list">
              {inquiries.map(inq => (
                <div key={inq._id} className="inquiry-card">
                  <div className="inq-header">
                    <div className="inq-prop">
                      <div>
                        <div className="inq-prop-title">{inq.property?.title}</div>
                        <div className="inq-prop-loc">📍 {inq.property?.address?.city} · Owner: {inq.owner?.name}</div>
                      </div>
                    </div>
                    <span className={`badge badge-${inq.status === 'pending' ? 'warning' : inq.status === 'responded' ? 'success' : 'info'}`}>{inq.status}</span>
                  </div>
                  <p className="inq-msg">{inq.message}</p>
                  <div className="inq-footer">
                    <span className="inq-date">{formatDate(inq.createdAt)}</span>
                    <Link to={`/properties/${inq.property?._id}`} className="btn btn-outline btn-sm">View Property</Link>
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
