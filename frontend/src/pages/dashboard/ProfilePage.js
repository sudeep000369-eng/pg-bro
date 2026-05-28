import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { updateProfile, changePassword } from '../../utils/api';
import toast from 'react-hot-toast';
import './Dashboard.css';
import './ProfilePage.css';

export default function ProfilePage() {
  const { user, updateUser } = useAuth();
  const [tab, setTab] = useState('profile');
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' });
  const [passForm, setPassForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' });
  const [saving, setSaving] = useState(false);

  const handleProfile = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const { data } = await updateProfile(form);
      updateUser(data);
      toast.success('Profile updated!');
    } catch { toast.error('Update failed'); }
    finally { setSaving(false); }
  };

  const handlePassword = async (e) => {
    e.preventDefault();
    if (passForm.newPassword !== passForm.confirmPassword) { toast.error('Passwords do not match'); return; }
    setSaving(true);
    try {
      await changePassword({ currentPassword: passForm.currentPassword, newPassword: passForm.newPassword });
      toast.success('Password changed!');
      setPassForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
    } catch (err) { toast.error(err.response?.data?.message || 'Failed'); }
    finally { setSaving(false); }
  };

  return (
    <div className="dashboard-page">
      <div className="container" style={{ maxWidth: 700 }}>
        <div className="dashboard-header">
          <div>
            <h1>👤 My Profile</h1>
            <p>Manage your account settings</p>
          </div>
        </div>

        <div className="profile-card">
          <div className="profile-avatar-section">
            <div className="profile-avatar">{user?.name?.[0]?.toUpperCase()}</div>
            <div>
              <div className="profile-name">{user?.name}</div>
              <div className="profile-email">{user?.email}</div>
              <span className={`badge badge-${user?.role === 'admin' ? 'primary' : user?.role === 'owner' ? 'success' : 'info'}`}>{user?.role}</span>
            </div>
          </div>
        </div>

        <div className="dash-tabs">
          <button className={`dash-tab ${tab === 'profile' ? 'active' : ''}`} onClick={() => setTab('profile')}>Profile Info</button>
          <button className={`dash-tab ${tab === 'password' ? 'active' : ''}`} onClick={() => setTab('password')}>Change Password</button>
        </div>

        {tab === 'profile' && (
          <div className="form-card">
            <form onSubmit={handleProfile}>
              <div className="form-group">
                <label>Full Name</label>
                <input className="form-control" value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label>Email Address</label>
                <input className="form-control" value={user?.email} disabled style={{ opacity: 0.6 }} />
              </div>
              <div className="form-group">
                <label>Phone Number</label>
                <input className="form-control" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              </div>
              <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Saving...' : 'Save Changes'}</button>
            </form>
          </div>
        )}

        {tab === 'password' && (
          <div className="form-card">
            <form onSubmit={handlePassword}>
              <div className="form-group">
                <label>Current Password</label>
                <input className="form-control" type="password" value={passForm.currentPassword}
                  onChange={e => setPassForm(f => ({ ...f, currentPassword: e.target.value }))} required />
              </div>
              <div className="form-group">
                <label>New Password</label>
                <input className="form-control" type="password" value={passForm.newPassword}
                  onChange={e => setPassForm(f => ({ ...f, newPassword: e.target.value }))} required minLength={6} />
              </div>
              <div className="form-group">
                <label>Confirm New Password</label>
                <input className="form-control" type="password" value={passForm.confirmPassword}
                  onChange={e => setPassForm(f => ({ ...f, confirmPassword: e.target.value }))} required />
              </div>
              <button className="btn btn-primary" type="submit" disabled={saving}>{saving ? 'Changing...' : 'Change Password'}</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
