import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './AuthPages.css';

export default function RegisterPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', role: 'tenant' });
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) { toast.error('Password must be at least 6 characters'); return; }
    setLoading(true);
    try {
      const user = await register(form);
      toast.success(`Account created successfully! Welcome, ${user.name.split(' ')[0]}! 🎉`);
      if (user.role === 'owner') navigate('/post-property');
      else navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🏠 PG BRO</div>
          <h1>Create Account</h1>
          <p>Join for free and find your perfect home without any broker</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input className="form-control" type="text" placeholder="Your full name" required
              value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" type="email" placeholder="you@example.com" required
              value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>Phone Number</label>
            <input className="form-control" type="tel" placeholder="Enter your phone number" required
              value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-control" type="password" placeholder="Min 6 characters" required
              value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>I am a...</label>
            <div className="role-select">
              {[{ val: 'tenant', icon: '🔍', label: 'Tenant / Buyer', desc: 'Looking for a property' },
                { val: 'owner', icon: '🏠', label: 'Property Owner', desc: 'Want to list my property' }].map(r => (
                <div key={r.val} className={`role-option ${form.role === r.val ? 'active' : ''}`} onClick={() => setForm(f => ({ ...f, role: r.val }))}>
                  <span className="role-icon">{r.icon}</span>
                  <div><div className="role-label">{r.label}</div><div className="role-desc">{r.desc}</div></div>
                </div>
              ))}
            </div>
          </div>
          <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading}>
            {loading ? 'Creating Account...' : '🎉 Create FREE Account'}
          </button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Login</Link></p>
          <p className="tnc">By signing up you agree to our <a href="#">Terms of Service</a> & <a href="#">Privacy Policy</a></p>
        </div>
      </div>

      <div className="auth-visual">
        <div className="auth-visual-content">
          <h2>Zero Brokerage, Zero Stress</h2>
          <p>India's #1 platform to rent, buy, or sell property directly with owners. Save lakhs on brokerage!</p>
          <div className="auth-stats">
            <div className="auth-stat"><div className="as-val">1.2M+</div><div className="as-label">Properties</div></div>
            <div className="auth-stat"><div className="as-val">₹0</div><div className="as-label">Brokerage</div></div>
            <div className="auth-stat"><div className="as-val">50L+</div><div className="as-label">Happy Users</div></div>
          </div>
        </div>
      </div>
    </div>
  );
}
