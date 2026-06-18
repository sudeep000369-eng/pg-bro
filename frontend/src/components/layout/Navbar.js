import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => { logout(); navigate('/'); setDropdownOpen(false); };
  const isAdmin = user?.role === 'admin';
  const isOwner = user?.role === 'owner' || isAdmin;

  return (
    <nav className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">🏠</span>
          <span className="brand-text">PG <span className="brand-accent">BRO</span></span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/properties?pgType=boys" className="nav-link boys" onClick={() => setMenuOpen(false)}>👦 Boys PG</Link>
          <Link to="/properties?pgType=girls" className="nav-link girls" onClick={() => setMenuOpen(false)}>👩 Girls PG</Link>
          <Link to="/properties?pgType=colive" className="nav-link colive" onClick={() => setMenuOpen(false)}>🤝 Co-Living</Link>
          <Link to="/properties?pgType=hostel" className="nav-link" onClick={() => setMenuOpen(false)}>🏨 Hostel</Link>
          {isOwner && <Link to="/post-property" className="nav-link highlight" onClick={() => setMenuOpen(false)}>+ List Your PG</Link>}
        </div>

        <div className="navbar-actions">
          {user ? (
            <div className="user-menu" onClick={() => setDropdownOpen(!dropdownOpen)}>
              <div className="user-avatar">{user.name?.[0]?.toUpperCase()}</div>
              <span className="user-name hide-mobile">{user.name?.split(' ')[0]}</span>
              <span className="dropdown-arrow">▾</span>
              {dropdownOpen && (
                <div className="dropdown-menu">
                  <div className="dropdown-header">
                    <div className="dropdown-name">{user.name}</div>
                    <div className="dropdown-role badge badge-primary">{user.role}</div>
                  </div>
                  <div className="divider" />
                  {isAdmin && <Link to="/admin" className="dropdown-item" onClick={() => setDropdownOpen(false)}>🛡️ Admin Panel</Link>}
                  {isOwner && <Link to="/owner-dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>🏘️ My PG Listings</Link>}
                  <Link to="/my-dashboard" className="dropdown-item" onClick={() => setDropdownOpen(false)}>❤️ Saved PGs</Link>
                  <Link to="/chat" className="dropdown-item" onClick={() => setDropdownOpen(false)}>💬 Messages</Link>
                  <Link to="/profile" className="dropdown-item" onClick={() => setDropdownOpen(false)}>👤 Profile</Link>
                  <div className="divider" />
                  <button className="dropdown-item logout-btn" onClick={handleLogout}>🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-ghost btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}
          <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
