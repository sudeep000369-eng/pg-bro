import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProperty, createInquiry } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { formatPrice, formatDate, PG_AMENITIES, NEARBY_OPTIONS, getPropertyImage, getPgTypeLabel, getPgTypeBadgeStyle } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './PropertyDetailPage.css';

const ROOM_LABELS = { single: 'Single Room', double: 'Double Sharing', triple: 'Triple Sharing', dormitory: 'Dormitory' };

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeImg, setActiveImg] = useState(0);
  const [showInquiry, setShowInquiry] = useState(false);
  const [inquiry, setInquiry] = useState({ message: '', phone: '', email: '' });
  const [sending, setSending] = useState(false);
  const [showPhone, setShowPhone] = useState(false);

  useEffect(() => {
    getProperty(id)
      .then(({ data }) => setProperty(data))
      .catch(() => toast.error('PG not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleInquiry = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setSending(true);
    try {
      await createInquiry({ propertyId: id, ...inquiry });
      toast.success('✅ Inquiry sent! Owner will contact you soon.');
      setShowInquiry(false);
      setInquiry({ message: '', phone: '', email: '' });
    } catch { toast.error('Failed to send inquiry'); }
    finally { setSending(false); }
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!property) return <div className="container" style={{ padding: '60px 0', textAlign: 'center' }}><h3>PG not found</h3></div>;

  const images = property.images?.length > 0 ? property.images : [{ url: getPropertyImage(property) }];
  const amenityItems = PG_AMENITIES.filter(a => property.amenities?.includes(a.key));
  const nearbyItems = NEARBY_OPTIONS.filter(n => property.nearby?.includes(n.key));
  const pgBadgeStyle = getPgTypeBadgeStyle(property.pgType);

  // Build pricing table
  const pricingRows = [
    property.price && { label: 'Single Room', price: property.price },
    property.priceDouble && { label: 'Double Sharing', price: property.priceDouble },
    property.priceTriple && { label: 'Triple Sharing', price: property.priceTriple },
    property.priceDorm && { label: 'Dormitory', price: property.priceDorm },
  ].filter(Boolean);

  return (
    <div className="property-detail">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate(-1)}>← Back</button>
          <span>/</span>
          <span>{property.address?.city}</span>
          <span>/</span>
          <span>{property.address?.locality}</span>
          <span>/</span>
          <span>{getPgTypeLabel(property.pgType)}</span>
        </div>

        <div className="detail-layout">
          {/* Left */}
          <div className="detail-main">
            {/* Gallery */}
            <div className="gallery">
              <div className="gallery-main">
                <img src={images[activeImg]?.url} alt={property.title} />
                {property.isVerified && <span className="verified-badge">✅ Verified</span>}
                {property.isFeatured && <span className="featured-badge">⭐ Featured</span>}
                {property.status === 'full' && <span className="full-badge">FULL</span>}
              </div>
              {images.length > 1 && (
                <div className="gallery-thumbs">
                  {images.map((img, i) => (
                    <img key={i} src={img.url} alt="" className={activeImg === i ? 'active' : ''} onClick={() => setActiveImg(i)} />
                  ))}
                </div>
              )}
            </div>

            {/* Header */}
            <div className="detail-header">
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                  <span className="pg-type-badge-lg" style={pgBadgeStyle}>{getPgTypeLabel(property.pgType)}</span>
                  {property.mealsIncluded && <span className="meals-badge">🍽️ Meals Included</span>}
                </div>
                <h1 className="detail-title">{property.title}</h1>
                <p className="detail-location">📍 {property.address?.locality}, {property.address?.city}, {property.address?.state}</p>
                {property.address?.landmark && <p className="detail-landmark">🏛️ Near: {property.address.landmark}</p>}
              </div>
              <div className="detail-price">
                <div className="price-from">Starting from</div>
                <div className="price-main">{formatPrice(property.price)}</div>
                {property.deposit > 0 && <div className="price-deposit">Deposit: ₹{property.deposit?.toLocaleString('en-IN')}</div>}
              </div>
            </div>

            {/* Pricing Table */}
            {pricingRows.length > 0 && (
              <div className="detail-card">
                <h2>Pricing & Room Types</h2>
                <div className="pricing-table">
                  {pricingRows.map((row, i) => (
                    <div key={i} className="pricing-row">
                      <div className="pricing-room">
                        <span className="room-icon">🛏️</span>
                        <span>{row.label}</span>
                      </div>
                      <div className="pricing-amount">{formatPrice(row.price)}</div>
                    </div>
                  ))}
                  {property.deposit > 0 && (
                    <div className="pricing-row deposit-row">
                      <div className="pricing-room"><span className="room-icon">🔐</span><span>Security Deposit</span></div>
                      <div className="pricing-amount">₹{property.deposit?.toLocaleString('en-IN')}</div>
                    </div>
                  )}
                  {property.noticePeriod > 0 && (
                    <div className="pricing-row">
                      <div className="pricing-room"><span className="room-icon">📋</span><span>Notice Period</span></div>
                      <div className="pricing-amount">{property.noticePeriod} month(s)</div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* PG Details */}
            <div className="detail-card">
              <h2>PG Details</h2>
              <div className="details-grid">
                <div className="detail-item"><span className="di-icon">🏠</span><span className="di-label">PG Type</span><span className="di-value">{getPgTypeLabel(property.pgType)}</span></div>
                {property.totalRooms > 0 && <div className="detail-item"><span className="di-icon">🚪</span><span className="di-label">Total Rooms</span><span className="di-value">{property.totalRooms}</span></div>}
                {property.totalBeds > 0 && <div className="detail-item"><span className="di-icon">🛏️</span><span className="di-label">Total Beds</span><span className="di-value">{property.totalBeds}</span></div>}
                <div className="detail-item"><span className="di-icon">🍽️</span><span className="di-label">Meals</span><span className="di-value">{property.mealsIncluded ? (property.mealTypes?.join(', ') || 'Included') : 'Not included'}</span></div>
                {property.curfewTime && <div className="detail-item"><span className="di-icon">🕐</span><span className="di-label">Curfew Time</span><span className="di-value">{property.curfewTime}</span></div>}
                <div className="detail-item"><span className="di-icon">👥</span><span className="di-label">Guest Policy</span><span className="di-value">{property.guestAllowed ? 'Allowed' : 'Not allowed'}</span></div>
              </div>
            </div>

            {/* Rules */}
            <div className="detail-card">
              <h2>Rules & Policies</h2>
              <div className="rules-grid">
                <div className={`rule-item ${property.smokingAllowed ? 'allowed' : 'notallowed'}`}>
                  🚬 Smoking {property.smokingAllowed ? 'Allowed' : 'Not Allowed'}
                </div>
                <div className={`rule-item ${property.drinkingAllowed ? 'allowed' : 'notallowed'}`}>
                  🍺 Drinking {property.drinkingAllowed ? 'Allowed' : 'Not Allowed'}
                </div>
                <div className={`rule-item ${property.cookingAllowed ? 'allowed' : 'notallowed'}`}>
                  🍳 Cooking {property.cookingAllowed ? 'Allowed' : 'Not Allowed'}
                </div>
                <div className={`rule-item ${property.petsAllowed ? 'allowed' : 'notallowed'}`}>
                  🐾 Pets {property.petsAllowed ? 'Allowed' : 'Not Allowed'}
                </div>
                <div className={`rule-item ${property.guestAllowed ? 'allowed' : 'notallowed'}`}>
                  👤 Guests {property.guestAllowed ? 'Allowed' : 'Not Allowed'}
                </div>
                {property.curfewTime && (
                  <div className="rule-item info">🕐 Curfew at {property.curfewTime}</div>
                )}
              </div>
            </div>

            {/* Amenities */}
            {amenityItems.length > 0 && (
              <div className="detail-card">
                <h2>Amenities</h2>
                <div className="amenities-grid">
                  {amenityItems.map(a => (
                    <div key={a.key} className="amenity-item">
                      <span>{a.icon}</span><span>{a.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Nearby */}
            {nearbyItems.length > 0 && (
              <div className="detail-card">
                <h2>Nearby</h2>
                <div className="nearby-grid">
                  {nearbyItems.map(n => (
                    <div key={n.key} className="nearby-item">
                      <span>{n.icon}</span><span>{n.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="detail-card">
              <h2>About This PG</h2>
              <p className="description-text">{property.description}</p>
            </div>

            {/* Location */}
            <div className="detail-card">
              <h2>Location</h2>
              <p style={{ fontSize: 14, marginBottom: 12 }}>
                {property.address?.street && `${property.address.street}, `}{property.address?.locality}, {property.address?.city} — {property.address?.pincode}
              </p>
              <div className="map-placeholder">
                🗺️ Map View<br /><small>{property.address?.locality}, {property.address?.city}</small>
              </div>
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="detail-sidebar">
            <div className="owner-card">
              <div className="owner-card-header">Contact PG Owner Directly</div>
              <div className="owner-info">
                <div className="owner-avatar-lg">{property.owner?.name?.[0]}</div>
                <div>
                  <div className="owner-name">{property.owner?.name}</div>
                  <div className="owner-tag">🏠 PG Owner</div>
                  <div className="owner-since">Member since {new Date(property.owner?.createdAt).getFullYear()}</div>
                </div>
              </div>

              {showPhone ? (
                <a href={`tel:${property.owner?.phone}`} className="btn btn-primary btn-block">📞 {property.owner?.phone}</a>
              ) : (
                <button className="btn btn-primary btn-block" onClick={() => { if (!user) navigate('/login'); else setShowPhone(true); }}>
                  📞 Show Phone Number
                </button>
              )}

              <a href={`https://wa.me/916238877589?text=Hi, I'm interested in ${encodeURIComponent(property.title)} listed on PG BRO.`} target="_blank" rel="noopener noreferrer" className="btn btn-block mt-8" style={{ background: '#25D366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, textDecoration: 'none' }}>
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp Owner
              </a>

              <button className="btn btn-secondary btn-block mt-8" onClick={() => { if (!user) navigate('/login'); else navigate(`/chat/${property.owner?._id}`, { state: { property } }); }}>
                💬 Chat with Owner
              </button>

              <button className="btn btn-outline btn-block mt-8" onClick={() => { if (!user) navigate('/login'); else setShowInquiry(!showInquiry); }}>
                ✉️ Send Inquiry
              </button>

              {showInquiry && (
                <form className="inquiry-form" onSubmit={handleInquiry}>
                  <div className="form-group">
                    <label>Your Message</label>
                    <textarea className="form-control" rows="3" required placeholder={`Hi, I'm interested in this PG. Is it available?`}
                      value={inquiry.message} onChange={e => setInquiry(s => ({ ...s, message: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Your Phone</label>
                    <input className="form-control" type="tel" placeholder="Your phone number" value={inquiry.phone}
                      onChange={e => setInquiry(s => ({ ...s, phone: e.target.value }))} />
                  </div>
                  <button className="btn btn-primary btn-block" type="submit" disabled={sending}>
                    {sending ? 'Sending...' : 'Send Inquiry'}
                  </button>
                </form>
              )}

              <div className="no-broker-badge">
                <span>🚫</span>
                <div>
                  <strong>Zero Brokerage</strong>
                  <p>Contact owner directly — save on broker fees</p>
                </div>
              </div>
            </div>

            {/* Quick Summary */}
            <div className="summary-card">
              <div className="summary-row"><span>PG Type</span><span className="pg-type-badge" style={pgBadgeStyle}>{getPgTypeLabel(property.pgType)}</span></div>
              <div className="summary-row"><span>Starting Rent</span><span className="price-sm">{formatPrice(property.price)}</span></div>
              {property.deposit > 0 && <div className="summary-row"><span>Deposit</span><span>₹{property.deposit?.toLocaleString('en-IN')}</span></div>}
              <div className="summary-row"><span>Meals</span><span>{property.mealsIncluded ? '✅ Included' : '❌ Not included'}</span></div>
              {property.curfewTime && <div className="summary-row"><span>Curfew</span><span>🕐 {property.curfewTime}</span></div>}
              <div className="summary-row"><span>City</span><span>{property.address?.city}</span></div>
              <div className="summary-row"><span>Views</span><span>{property.views}</span></div>
              <div className="summary-row"><span>Listed On</span><span style={{ fontSize: 12 }}>{formatDate(property.createdAt)}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
