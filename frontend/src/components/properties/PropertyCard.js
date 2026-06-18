import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toggleSaveProperty } from '../../utils/api';
import { formatPrice, getPropertyImage, getPgTypeLabel, getPgTypeBadgeStyle } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './PropertyCard.css';

export default function PropertyCard({ property, onSaveToggle }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(user?.savedProperties?.includes(property._id));
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.error('Login to save PGs'); return; }
    setSaving(true);
    try {
      const { data } = await toggleSaveProperty(property._id);
      setSaved(data.saved);
      toast.success(data.saved ? '❤️ PG saved!' : 'Removed from saved');
      if (onSaveToggle) onSaveToggle(property._id, data.saved);
    } catch { toast.error('Failed to save'); }
    finally { setSaving(false); }
  };

  const pgStyle = getPgTypeBadgeStyle(property.pgType);
  const startingFrom = Math.min(...[property.price, property.priceDouble, property.priceTriple, property.priceDorm].filter(Boolean));

  return (
    <Link to={`/properties/${property._id}`} className="property-card">
      <div className="property-image-wrap">
        <img src={getPropertyImage(property)} alt={property.title} loading="lazy" />
        <div className="property-badges">
          {property.isFeatured && <span className="badge badge-warning">⭐ Featured</span>}
          <span className="pg-type-badge" style={pgStyle}>{getPgTypeLabel(property.pgType)}</span>
        </div>
        <button className={`save-btn ${saved ? 'saved' : ''}`} onClick={handleSave} title={saved ? 'Remove' : 'Save PG'}>
          {saved ? '❤️' : '🤍'}
        </button>
        {property.status === 'full' && (
          <div className="full-overlay">FULL</div>
        )}
      </div>

      <div className="property-info">
        <div className="pg-price-row">
          <div className="property-price">{formatPrice(startingFrom)}</div>
          <div className="price-note">starting/mo</div>
        </div>
        <div className="property-title">{property.title}</div>
        <div className="property-location">📍 {property.address?.locality}, {property.address?.city}</div>

        {/* Room Types */}
        {property.roomType && property.roomType.length > 0 && (
          <div className="room-types">
            {property.roomType.map(rt => (
              <span key={rt} className="room-chip">
                {rt === 'single' ? 'Single' : rt === 'double' ? 'Double' : rt === 'triple' ? 'Triple' : 'Dorm'}
              </span>
            ))}
          </div>
        )}

        <div className="property-meta">
          {property.mealsIncluded && <span className="meta-chip meals">🍽️ Meals</span>}
          {property.amenities?.includes('wifi') && <span className="meta-chip">📶 WiFi</span>}
          {property.amenities?.includes('ac') && <span className="meta-chip">❄️ AC</span>}
          {property.curfewTime && <span className="meta-chip">🕐 {property.curfewTime}</span>}
        </div>

        {property.owner && (
          <div className="property-owner">
            <div className="owner-avatar">{property.owner.name?.[0]}</div>
            <span>{property.owner.name}</span>
            <span className="owner-badge">Owner</span>
          </div>
        )}
      </div>
    </Link>
  );
}
