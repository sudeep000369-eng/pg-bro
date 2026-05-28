import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import toast from 'react-hot-toast';
import './AuthPages.css';

export default function LoginPage() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}! 👋`);
      if (user.role === 'admin') navigate('/admin');
      else if (user.role === 'owner') navigate('/owner-dashboard');
      else navigate('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🏠 NoBroker</div>
          <h1>Welcome Back!</h1>
          <p>Login to find your dream home without any broker</p>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-control" type="email" placeholder="you@example.com" required
              value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
          </div>
          <div className="form-group">
            <label>Password</label>
            <div className="password-field">
              <input className="form-control" type={showPass ? 'text' : 'password'} placeholder="Enter your password" required
                value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
              <button type="button" className="show-pass" onClick={() => setShowPass(!showPass)}>{showPass ? '🙈' : '👁️'}</button>
            </div>
          </div>
          <button className="btn btn-primary btn-block btn-lg" type="submit" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </button>
        </form>

        <div className="auth-demo">
          <p>Demo accounts:</p>
          <div className="demo-accounts">
            <button onClick={() => setForm({ email: 'admin@nobroker.com', password: 'Admin@123' })}>Admin</button>
            <button onClick={() => setForm({ email: 'owner1@test.com', password: 'Owner@123' })}>Owner</button>
            <button onClick={() => setForm({ email: 'tenant1@test.com', password: 'Tenant@123' })}>Tenant</button>
          </div>
        </div>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/register">Sign Up FREE</Link></p>
        </div>
      </div>

      <div className="auth-visual">
        <div className="auth-visual-content">
          <h2>Find Your Dream Home</h2>
          <p>Join millions of Indians who found their perfect home without paying any brokerage</p>
          <div className="auth-features">
            <div className="auth-feat">✅ Zero Brokerage</div>
            <div className="auth-feat">✅ Verified Properties</div>
            <div className="auth-feat">✅ Direct Owner Contact</div>
            <div className="auth-feat">✅ 100% Free to Use</div>
          </div>
        </div>
      </div>
    </div>
  );
}
