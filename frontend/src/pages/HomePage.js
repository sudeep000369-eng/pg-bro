import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/properties/PropertyCard';
import { getFeaturedProperties } from '../utils/api';
import { CITIES, PG_TYPES } from '../utils/helpers';
import './HomePage.css';

const STATS = [
  { value: '50,000+', label: 'PGs & Hostels', icon: '🏠' },
  { value: '2L+', label: 'Happy Tenants', icon: '😊' },
  { value: '₹0', label: 'Brokerage', icon: '💰' },
  { value: '50+', label: 'Cities', icon: '🌆' }
];

const HOW_IT_WORKS = [
  { icon: '🔍', title: 'Search PG', desc: 'Filter by Boys, Girls, or Co-living. Set your budget and preferred location.' },
  { icon: '📞', title: 'Contact Owner', desc: 'Chat directly with PG owners — no broker, no extra charges, no middlemen.' },
  { icon: '🏠', title: 'Move In!', desc: 'Visit the PG, finalize your stay, and move in the same day.' }
];

const WHY_PG_BRO = [
  { icon: '💸', title: 'Zero Brokerage', desc: 'Connect directly with PG owners. Save thousands on broker fees.' },
  { icon: '✅', title: 'Verified PGs', desc: 'Every listing is verified for safety and accuracy before going live.' },
  { icon: '👩‍🔒', title: 'Safe for Girls', desc: 'Dedicated ladies-only PGs with verified security and curfew details.' },
  { icon: '🤝', title: 'Co-living Options', desc: 'Modern co-living spaces for working professionals across all cities.' },
  { icon: '🍽️', title: 'Meals Included', desc: 'Find PGs with home-cooked meals — breakfast, lunch, and dinner.' },
  { icon: '💬', title: 'Direct Chat', desc: 'Message owners directly in-app. No phone calls needed to check availability.' }
];

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ city: '', pgType: '', query: '' });
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProperties()
      .then(({ data }) => setFeatured(data))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (search.city) params.set('city', search.city);
    if (search.pgType) params.set('pgType', search.pgType);
    if (search.query) params.set('search', search.query);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-badge">🎉 India's Fastest Growing PG Search Platform</div>
          <h1 className="hero-title">Find Your Perfect <span>PG, Hostel</span><br />or Co-living Space</h1>
          <p className="hero-subtitle">Boys PG · Girls PG · Co-living · Hostels — Zero brokerage, direct owner contact</p>

          <form className="search-box" onSubmit={handleSearch}>
            {/* PG Type Tabs */}
            <div className="search-tabs">
              <button type="button" className={`search-tab ${search.pgType === '' ? 'active' : ''}`} onClick={() => setSearch(s => ({ ...s, pgType: '' }))}>All PGs</button>
              <button type="button" className={`search-tab boys-tab ${search.pgType === 'boys' ? 'active-boys' : ''}`} onClick={() => setSearch(s => ({ ...s, pgType: 'boys' }))}>👦 Boys</button>
              <button type="button" className={`search-tab girls-tab ${search.pgType === 'girls' ? 'active-girls' : ''}`} onClick={() => setSearch(s => ({ ...s, pgType: 'girls' }))}>👩 Girls</button>
              <button type="button" className={`search-tab colive-tab ${search.pgType === 'colive' ? 'active-colive' : ''}`} onClick={() => setSearch(s => ({ ...s, pgType: 'colive' }))}>🤝 Co-Living</button>
            </div>
            <div className="search-inputs">
              <select className="form-control" value={search.city} onChange={e => setSearch(s => ({ ...s, city: e.target.value }))}>
                <option value="">📍 Select City</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input className="form-control" placeholder="🔍 Locality, landmark, PG name..." value={search.query}
                onChange={e => setSearch(s => ({ ...s, query: e.target.value }))} />
              <button type="submit" className="btn btn-primary btn-lg">Search PG</button>
            </div>
          </form>

          <div className="popular-cities">
            <span>Popular:</span>
            {['Bangalore', 'Mumbai', 'Hyderabad', 'Pune', 'Delhi'].map(c => (
              <button key={c} className="city-chip" onClick={() => navigate(`/properties?city=${c}`)}>{c}</button>
            ))}
          </div>
        </div>
      </section>

      {/* PG Type Quick Links */}
      <section className="pg-types-section">
        <div className="container">
          <div className="pg-types-grid">
            {PG_TYPES.map(t => (
              <div key={t.value} className="pg-type-card" onClick={() => navigate(`/properties?pgType=${t.value}`)}>
                <div className="pg-type-icon">{t.icon}</div>
                <div className="pg-type-label">{t.label}</div>
                <div className="pg-type-arrow">→</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {STATS.map(s => (
              <div key={s.label} className="stat-card">
                <div className="stat-icon">{s.icon}</div>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured PGs */}
      <section className="section">
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
            <div>
              <h2 className="section-title">⭐ Featured PGs</h2>
              <p className="section-subtitle">Handpicked verified PGs across top cities</p>
            </div>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/properties')}>View All →</button>
          </div>
          {loading ? (
            <div className="loading"><div className="spinner" /></div>
          ) : featured.length > 0 ? (
            <div className="properties-grid">
              {featured.map(p => <PropertyCard key={p._id} property={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🏠</div>
              <p>No featured PGs yet. Be the first to list!</p>
              <button className="btn btn-primary" onClick={() => navigate('/post-property')}>List Your PG</button>
            </div>
          )}
        </div>
      </section>

      {/* How It Works */}
      <section className="section how-section">
        <div className="container">
          <h2 className="section-title text-center">How PG BRO Works</h2>
          <p className="section-subtitle text-center">Find your perfect PG in 3 easy steps</p>
          <div className="how-grid">
            {HOW_IT_WORKS.map((h, i) => (
              <div key={i} className="how-card">
                <div className="how-step">{i + 1}</div>
                <div className="how-icon">{h.icon}</div>
                <h3>{h.title}</h3>
                <p>{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why PG BRO */}
      <section className="section">
        <div className="container">
          <h2 className="section-title text-center">Why Choose PG BRO?</h2>
          <p className="section-subtitle text-center">The smartest way to find your next PG</p>
          <div className="why-grid">
            {WHY_PG_BRO.map((w, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{w.icon}</div>
                <h3>{w.title}</h3>
                <p>{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container cta-inner">
          <div className="cta-text">
            <h2>Do You Own a PG or Hostel?</h2>
            <p>List your PG for FREE and get genuine tenants directly — no broker, no commission, no hassle.</p>
          </div>
          <div className="cta-actions">
            <button className="btn btn-lg" style={{ background: 'white', color: 'var(--primary)', fontWeight: 700 }} onClick={() => navigate('/post-property')}>
              🏠 List Your PG FREE
            </button>
            <button className="btn btn-outline btn-lg" style={{ borderColor: 'white', color: 'white' }} onClick={() => navigate('/register')}>
              Sign Up Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
