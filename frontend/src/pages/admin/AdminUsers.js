import React, { useState, useEffect } from 'react';
import { getAdminUsers, updateAdminUser, deleteAdminUser } from '../../utils/api';
import { formatDate } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './Admin.css';

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);

  const fetchUsers = async (pg = 1) => {
    setLoading(true);
    try {
      const { data } = await getAdminUsers({ search, role: roleFilter, page: pg, limit: 15 });
      setUsers(data.users);
      setTotal(data.total);
      setPages(data.pages);
      setPage(pg);
    } catch { toast.error('Failed to load users'); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchUsers(1); }, [search, roleFilter]);

  const handleToggleActive = async (user) => {
    try {
      const { data } = await updateAdminUser(user._id, { isActive: !user.isActive });
      setUsers(us => us.map(u => u._id === user._id ? data : u));
      toast.success(`User ${data.isActive ? 'activated' : 'deactivated'}`);
    } catch { toast.error('Update failed'); }
  };

  const handleRoleChange = async (user, role) => {
    try {
      const { data } = await updateAdminUser(user._id, { role });
      setUsers(us => us.map(u => u._id === user._id ? data : u));
      toast.success('Role updated');
    } catch { toast.error('Update failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Permanently delete this user?')) return;
    try {
      await deleteAdminUser(id);
      setUsers(us => us.filter(u => u._id !== id));
      toast.success('User deleted');
    } catch { toast.error('Delete failed'); }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <h1 className="admin-page-title">👥 User Management</h1>
        <span className="admin-count">{total} total users</span>
      </div>

      <div className="admin-filters">
        <input className="form-control" placeholder="🔍 Search by name or email..." value={search}
          onChange={e => setSearch(e.target.value)} style={{ maxWidth: 300 }} />
        <select className="form-control form-select" value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={{ maxWidth: 160 }}>
          <option value="">All Roles</option>
          <option value="admin">Admin</option>
          <option value="owner">Owner</option>
          <option value="tenant">Tenant</option>
        </select>
      </div>

      {loading ? <div className="loading"><div className="spinner" /></div> : (
        <>
          <div className="admin-card" style={{ padding: 0, overflow: 'hidden' }}>
            <table className="admin-table">
              <thead>
                <tr><th>User</th><th>Phone</th><th>Role</th><th>Status</th><th>Joined</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {users.map(u => (
                  <tr key={u._id} className={!u.isActive ? 'row-inactive' : ''}>
                    <td>
                      <div className="user-cell">
                        <div className="user-cell-avatar">{u.name?.[0]}</div>
                        <div>
                          <div className="user-cell-name">{u.name}</div>
                          <div className="user-cell-email">{u.email}</div>
                        </div>
                      </div>
                    </td>
                    <td className="text-sm">{u.phone}</td>
                    <td>
                      <select className="role-select-inline" value={u.role} onChange={e => handleRoleChange(u, e.target.value)}>
                        <option value="tenant">Tenant</option>
                        <option value="owner">Owner</option>
                        <option value="admin">Admin</option>
                      </select>
                    </td>
                    <td>
                      <span className={`badge ${u.isActive ? 'badge-success' : 'badge-primary'}`}>{u.isActive ? 'Active' : 'Inactive'}</span>
                    </td>
                    <td className="text-sm">{formatDate(u.createdAt)}</td>
                    <td>
                      <div className="action-btns">
                        <button className={`btn btn-sm ${u.isActive ? 'btn-outline' : 'btn-secondary'}`}
                          onClick={() => handleToggleActive(u)}>
                          {u.isActive ? 'Deactivate' : 'Activate'}
                        </button>
                        <button className="btn btn-sm" style={{ background: 'rgba(230,57,70,0.1)', color: 'var(--primary)' }}
                          onClick={() => handleDelete(u._id)}>Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {pages > 1 && (
            <div className="pagination">
              <button className="btn btn-outline btn-sm" disabled={page <= 1} onClick={() => fetchUsers(page - 1)}>← Prev</button>
              <span className="page-info">Page {page} of {pages}</span>
              <button className="btn btn-outline btn-sm" disabled={page >= pages} onClick={() => fetchUsers(page + 1)}>Next →</button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
