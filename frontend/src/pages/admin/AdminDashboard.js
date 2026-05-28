import React, { useState, useEffect } from 'react';
import { getAdminStats } from '../../utils/api';
import { formatDate } from '../../utils/helpers';
import './Admin.css';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getAdminStats().then(({ data }) => setStats(data)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!stats) return <div>Failed to load stats</div>;

  const statCards = [
    { label: 'Total Users', value: stats.totalUsers, icon: '👥', color: 'blue' },
    { label: 'Total Properties', value: stats.totalProperties, icon: '🏠', color: 'green' },
    { label: 'Active Listings', value: stats.activeProperties, icon: '✅', color: 'teal' },
    { label: 'Pending Review', value: stats.pendingProperties, icon: '⏳', color: 'orange' },
    { label: 'Total Inquiries', value: stats.totalInquiries, icon: '✉️', color: 'purple' },
  ];

  return (
    <div className="admin-page">
      <h1 className="admin-page-title">📊 Dashboard Overview</h1>

      {/* Stat Cards */}
      <div className="admin-stat-grid">
        {statCards.map(s => (
          <div key={s.label} className={`admin-stat-card color-${s.color}`}>
            <div className="asc-icon">{s.icon}</div>
            <div className="asc-val">{s.value?.toLocaleString('en-IN')}</div>
            <div className="asc-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="admin-grid-2">
        {/* Recent Users */}
        <div className="admin-card">
          <h2 className="admin-card-title">👥 Recent Users</h2>
          <table className="admin-table">
            <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Joined</th></tr></thead>
            <tbody>
              {stats.recentUsers?.map(u => (
                <tr key={u._id}>
                  <td><strong>{u.name}</strong></td>
                  <td className="text-sm">{u.email}</td>
                  <td><span className={`badge badge-${u.role === 'admin' ? 'primary' : u.role === 'owner' ? 'success' : 'info'}`}>{u.role}</span></td>
                  <td className="text-sm">{formatDate(u.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Recent Properties */}
        <div className="admin-card">
          <h2 className="admin-card-title">🏠 Recent Properties</h2>
          <table className="admin-table">
            <thead><tr><th>Title</th><th>Owner</th><th>Status</th><th>Date</th></tr></thead>
            <tbody>
              {stats.recentProperties?.map(p => (
                <tr key={p._id}>
                  <td><strong>{p.title?.slice(0, 28)}...</strong></td>
                  <td className="text-sm">{p.owner?.name}</td>
                  <td><span className={`badge badge-${p.status === 'active' ? 'success' : p.status === 'pending' ? 'warning' : 'info'}`}>{p.status}</span></td>
                  <td className="text-sm">{formatDate(p.createdAt)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Users by Role */}
        <div className="admin-card">
          <h2 className="admin-card-title">👤 Users by Role</h2>
          {stats.usersByRole?.map(r => (
            <div key={r._id} className="bar-row">
              <span className="bar-label">{r._id}</span>
              <div className="bar-wrap">
                <div className="bar-fill" style={{ width: `${(r.count / stats.totalUsers) * 100}%` }} />
              </div>
              <span className="bar-val">{r.count}</span>
            </div>
          ))}
        </div>

        {/* Top Cities */}
        <div className="admin-card">
          <h2 className="admin-card-title">🌆 Top Cities</h2>
          {stats.propertiesByCity?.map((c, i) => (
            <div key={c._id} className="bar-row">
              <span className="bar-label">{i + 1}. {c._id || 'Unknown'}</span>
              <div className="bar-wrap">
                <div className="bar-fill green" style={{ width: `${(c.count / (stats.propertiesByCity[0]?.count || 1)) * 100}%` }} />
              </div>
              <span className="bar-val">{c.count}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
