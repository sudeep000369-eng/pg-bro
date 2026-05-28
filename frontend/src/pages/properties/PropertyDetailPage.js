import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getProperty, createInquiry } from '../../utils/api';
import { useAuth } from '../../context/AuthContext';
import { formatPrice, formatDate, AMENITIES, getPropertyImage } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './PropertyDetailPage.css';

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
      .then(({ data }) => { setProperty(data); })
      .catch(() => toast.error('Property not found'))
      .finally(() => setLoading(false));
  }, [id]);

  const handleInquiry = async (e) => {
    e.preventDefault();
    if (!user) { navigate('/login'); return; }
    setSending(true);
    try {
      await createInquiry({ propertyId: id, ...inquiry });
      toast.success('Inquiry sent! Owner will contact you soon.');
      setShowInquiry(false);
      setInquiry({ message: '', phone: '', email: '' });
    } catch { toast.error('Failed to send inquiry'); }
    finally { setSending(false); }
  };

  const handleChat = () => {
    if (!user) { navigate('/login'); return; }
    navigate(`/chat/${property.owner._id}`, { state: { property } });
  };

  if (loading) return <div className="loading"><div className="spinner" /></div>;
  if (!property) return <div className="container"><div className="empty-state">Property not found</div></div>;

  const images = property.images?.length > 0 ? property.images : [{ url: getPropertyImage(property) }];

  const amenityItems = AMENITIES.filter(a => property.amenities?.includes(a.key));

  return (
    <div className="property-detail">
      <div className="container">
        {/* Breadcrumb */}
        <div className="breadcrumb">
          <button onClick={() => navigate(-1)}>← Back</button>
          <span>/</span>
          <span>{property.address?.city}</span>
          <span>/</span>
          <span>{property.title}</span>
        </div>

        <div className="detail-layout">
          {/* Left Column */}
          <div className="detail-main">
            {/* Image Gallery */}
            <div className="gallery">
              <div className="gallery-main">
                <img src={images[activeImg]?.url} alt={property.title} />
                {property.isVerified && <span className="verified-badge">✅ Verified</span>}
                {property.isFeatured && <span className="featured-badge">⭐ Featured</span>}
              </div>
              {images.length > 1 && (
                <div className="gallery-thumbs">
                  {images.map((img, i) => (
                    <img key={i} src={img.url} alt="" className={activeImg === i ? 'active' : ''} onClick={() => setActiveImg(i)} />
                  ))}
                </div>
              )}
            </div>

            {/* Title */}
            <div className="detail-header">
              <div>
                <h1 className="detail-title">{property.title}</h1>
                <p className="detail-location">📍 {property.address?.locality}, {property.address?.city}, {property.address?.state}</p>
              </div>
              <div className="detail-price">
                <div className="price-main">{formatPrice(property.price, property.listingType)}</div>
                {property.deposit > 0 && <div className="price-deposit">Deposit: ₹{property.deposit.toLocaleString('en-IN')}</div>}
              </div>
            </div>

            {/* Key Details */}
            <div className="detail-card">
              <h2>Property Details</h2>
              <div className="details-grid">
                {property.bhk && <div className="detail-item"><span className="di-icon">🛏</span><span className="di-label">BHK</span><span className="di-value">{property.bhk} BHK</span></div>}
                <div className="detail-item"><span className="di-icon">📐</span><span className="di-label">Area</span><span className="di-value">{property.area} {property.areaUnit}</span></div>
                <div className="detail-item"><span className="di-icon">🚿</span><span className="di-label">Bathrooms</span><span className="di-value">{property.bathrooms}</span></div>
                {property.balconies > 0 && <div className="detail-item"><span className="di-icon">🌅</span><span className="di-label">Balconies</span><span className="di-value">{property.balconies}</span></div>}
                <div className="detail-item"><span className="di-icon">🏢</span><span className="di-label">Floor</span><span className="di-value">{property.floor}/{property.totalFloors}</span></div>
                <div className="detail-item"><span className="di-icon">🪑</span><span className="di-label">Furnishing</span><span className="di-value">{property.furnishing?.replace('-', ' ')}</span></div>
                <div className="detail-item"><span className="di-icon">🚗</span><span className="di-label">Parking</span><span className="di-value">{property.parking}</span></div>
                <div className="detail-item"><span className="di-icon">🧭</span><span className="di-label">Facing</span><span className="di-value">{property.facing}</span></div>
                <div className="detail-item"><span className="di-icon">📅</span><span className="di-label">Available From</span><span className="di-value">{formatDate(property.availableFrom)}</span></div>
                <div className="detail-item"><span className="di-icon">👥</span><span className="di-label">Preferred Tenants</span><span className="di-value">{property.preferredTenants}</span></div>
                <div className="detail-item"><span className="di-icon">👁️</span><span className="di-label">Views</span><span className="di-value">{property.views}</span></div>
                <div className="detail-item"><span className="di-icon">📋</span><span className="di-label">Listed On</span><span className="di-value">{formatDate(property.createdAt)}</span></div>
              </div>
            </div>

            {/* Amenities */}
            {amenityItems.length > 0 && (
              <div className="detail-card">
                <h2>Amenities</h2>
                <div className="amenities-grid">
                  {amenityItems.map(a => (
                    <div key={a.key} className="amenity-item">
                      <span>{a.icon}</span>
                      <span>{a.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Description */}
            <div className="detail-card">
              <h2>About This Property</h2>
              <p className="description-text">{property.description}</p>
            </div>

            {/* Location */}
            <div className="detail-card">
              <h2>Location</h2>
              <div className="location-info">
                <p><strong>Address:</strong> {property.address?.street}, {property.address?.locality}, {property.address?.city} - {property.address?.pincode}</p>
                {property.address?.landmark && <p><strong>Landmark:</strong> {property.address.landmark}</p>}
              </div>
              <div className="map-placeholder">
                🗺️ Map View<br />
                <small>{property.address?.locality}, {property.address?.city}</small>
              </div>
            </div>
          </div>

          {/* Right Column - Contact Card */}
          <div className="detail-sidebar">
            <div className="owner-card">
              <div className="owner-card-header">Contact Owner Directly</div>
              <div className="owner-info">
                <div className="owner-avatar-lg">{property.owner?.name?.[0]}</div>
                <div>
                  <div className="owner-name">{property.owner?.name}</div>
                  <div className="owner-tag">🏠 Property Owner</div>
                  <div className="owner-since">Member since {new Date(property.owner?.createdAt).getFullYear()}</div>
                </div>
              </div>

              {showPhone ? (
                <div className="phone-reveal">
                  <a href={`tel:${property.owner?.phone}`} className="btn btn-primary btn-block">📞 {property.owner?.phone}</a>
                </div>
              ) : (
                <button className="btn btn-primary btn-block" onClick={() => { if (!user) navigate('/login'); else setShowPhone(true); }}>
                  📞 Show Phone Number
                </button>
              )}

              <button className="btn btn-secondary btn-block mt-8" onClick={handleChat}>
                💬 Chat with Owner
              </button>

              <button className="btn btn-outline btn-block mt-8" onClick={() => { if (!user) navigate('/login'); else setShowInquiry(!showInquiry); }}>
                ✉️ Send Inquiry
              </button>

              {showInquiry && (
                <form className="inquiry-form" onSubmit={handleInquiry}>
                  <div className="form-group">
                    <label>Your Message</label>
                    <textarea className="form-control" rows="3" required
                      placeholder="I'm interested in this property..."
                      value={inquiry.message} onChange={e => setInquiry(s => ({ ...s, message: e.target.value }))} />
                  </div>
                  <div className="form-group">
                    <label>Phone</label>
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
                  <p>Contact owner directly — no middleman, no extra charges</p>
                </div>
              </div>
            </div>

            {/* Property Summary */}
            <div className="summary-card">
              <div className="summary-row"><span>Type</span><span>{property.type}</span></div>
              <div className="summary-row"><span>Listing</span><span className={`badge badge-${property.listingType === 'sale' ? 'info' : 'success'}`}>{property.listingType === 'pg' ? 'PG' : property.listingType}</span></div>
              <div className="summary-row"><span>Price</span><span className="price-sm">{formatPrice(property.price, property.listingType)}</span></div>
              {property.deposit > 0 && <div className="summary-row"><span>Deposit</span><span>₹{property.deposit.toLocaleString('en-IN')}</span></div>}
              <div className="summary-row"><span>City</span><span>{property.address?.city}</span></div>
              <div className="summary-row"><span>Inquiries</span><span>{property.contactCount}</span></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
