import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import PropertyCard from '../components/properties/PropertyCard';
import { getFeaturedProperties } from '../utils/api';
import { CITIES } from '../utils/helpers';
import './HomePage.css';

const STATS = [
  { value: '1.2M+', label: 'Properties Listed', icon: '🏘️' },
  { value: '50L+', label: 'Happy Families', icon: '👨‍👩‍👧‍👦' },
  { value: '0', label: 'Brokerage', icon: '💰' },
  { value: '100+', label: 'Cities', icon: '🌆' }
];

const HOW_IT_WORKS = [
  { icon: '🔍', title: 'Search Property', desc: 'Search from thousands of verified properties across India without any broker' },
  { icon: '📞', title: 'Contact Owner', desc: 'Directly connect with owners. No broker in between, no hidden charges' },
  { icon: '🏠', title: 'Move In!', desc: 'Visit the property, finalize the deal, and move in. Simple and hassle-free' }
];

const WHY_NOBROKER = [
  { icon: '💸', title: 'Zero Brokerage', desc: 'Save lakhs on brokerage. Connect directly with property owners.' },
  { icon: '✅', title: 'Verified Properties', desc: 'All properties are verified by our team for authenticity.' },
  { icon: '🔒', title: '100% Safe & Secure', desc: 'Your data and transactions are fully secured and encrypted.' },
  { icon: '📱', title: 'Easy to Use', desc: 'List or find a property in minutes with our simple interface.' },
  { icon: '🤝', title: 'Owner to Renter', desc: 'Direct communication between owner and tenant. No middlemen.' },
  { icon: '⚡', title: 'Fast & Efficient', desc: 'Find your ideal property faster with advanced filters and search.' }
];

export default function HomePage() {
  const navigate = useNavigate();
  const [search, setSearch] = useState({ city: '', listingType: 'rent', query: '' });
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
    if (search.listingType) params.set('listingType', search.listingType);
    if (search.query) params.set('search', search.query);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="container hero-content">
          <div className="hero-badge">🎉 India's #1 Broker-Free Property Platform</div>
          <h1 className="hero-title">Find Your <span>Dream Home</span><br />Without Any Broker</h1>
          <p className="hero-subtitle">Save lakhs on brokerage. Connect directly with owners across 100+ cities.</p>

          <form className="search-box" onSubmit={handleSearch}>
            <div className="search-tabs">
              {['rent', 'sale', 'pg'].map(t => (
                <button key={t} type="button" className={`search-tab ${search.listingType === t ? 'active' : ''}`}
                  onClick={() => setSearch(s => ({ ...s, listingType: t }))}>
                  {t === 'pg' ? 'PG/Hostel' : t === 'sale' ? 'Buy' : 'Rent'}
                </button>
              ))}
            </div>
            <div className="search-inputs">
              <select className="form-control" value={search.city} onChange={e => setSearch(s => ({ ...s, city: e.target.value }))}>
                <option value="">📍 Select City</option>
                {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <input className="form-control" placeholder="🔍 Locality, landmark, or property name..." value={search.query}
                onChange={e => setSearch(s => ({ ...s, query: e.target.value }))} />
              <button type="submit" className="btn btn-primary btn-lg">Search</button>
            </div>
          </form>

          <div className="popular-cities">
            <span>Popular:</span>
            {['Bangalore', 'Mumbai', 'Delhi', 'Hyderabad', 'Pune'].map(c => (
              <button key={c} className="city-chip" onClick={() => navigate(`/properties?city=${c}&listingType=rent`)}>{c}</button>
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

      {/* Featured Properties */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">⭐ Featured Properties</h2>
          <p className="section-subtitle">Handpicked properties from verified owners</p>
          {loading ? (
            <div className="loading"><div className="spinner" /></div>
          ) : featured.length > 0 ? (
            <div className="properties-grid">
              {featured.map(p => <PropertyCard key={p._id} property={p} />)}
            </div>
          ) : (
            <div className="empty-state">
              <div className="empty-icon">🏠</div>
              <p>No featured properties yet. Be the first to post!</p>
              <button className="btn btn-primary" onClick={() => navigate('/post-property')}>Post Property</button>
            </div>
          )}
          <div className="text-center mt-24">
            <button className="btn btn-outline btn-lg" onClick={() => navigate('/properties')}>View All Properties →</button>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section how-section">
        <div className="container">
          <h2 className="section-title text-center">How It Works</h2>
          <p className="section-subtitle text-center">Find your property in 3 simple steps</p>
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

      {/* Why NoBroker */}
      <section className="section">
        <div className="container">
          <h2 className="section-title text-center">Why Choose NoBroker?</h2>
          <p className="section-subtitle text-center">The smarter way to find your next home</p>
          <div className="why-grid">
            {WHY_NOBROKER.map((w, i) => (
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
            <h2>Are You a Property Owner?</h2>
            <p>List your property for FREE and connect directly with thousands of genuine buyers and renters. No brokerage. No hassle.</p>
          </div>
          <div className="cta-actions">
            <button className="btn btn-lg" style={{background:'white',color:'var(--primary)',fontWeight:700}} onClick={() => navigate('/post-property')}>
              🏠 Post Property FREE
            </button>
            <button className="btn btn-outline btn-lg" style={{borderColor:'white',color:'white'}} onClick={() => navigate('/register')}>
              Sign Up Now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
