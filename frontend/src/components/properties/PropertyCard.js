import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { toggleSaveProperty } from '../../utils/api';
import { formatPrice, getPropertyImage } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './PropertyCard.css';

export default function PropertyCard({ property, onSaveToggle }) {
  const { user } = useAuth();
  const [saved, setSaved] = useState(user?.savedProperties?.includes(property._id));
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!user) { toast.error('Login to save properties'); return; }
    setSaving(true);
    try {
      const { data } = await toggleSaveProperty(property._id);
      setSaved(data.saved);
      toast.success(data.saved ? 'Property saved!' : 'Removed from saved');
      if (onSaveToggle) onSaveToggle(property._id, data.saved);
    } catch { toast.error('Failed to save property'); }
    finally { setSaving(false); }
  };

  return (
    <Link to={`/properties/${property._id}`} className="property-card">
      <div className="property-image-wrap">
        <img src={getPropertyImage(property)} alt={property.title} loading="lazy" />
        <div className="property-badges">
          {property.isFeatured && <span className="badge badge-warning">⭐ Featured</span>}
          <span className={`badge ${property.listingType === 'sale' ? 'badge-info' : 'badge-success'}`}>
            {property.listingType === 'pg' ? 'PG/Hostel' : property.listingType === 'sale' ? 'For Sale' : 'For Rent'}
          </span>
        </div>
        <button className={`save-btn ${saved ? 'saved' : ''} ${saving ? 'loading' : ''}`} onClick={handleSave} title={saved ? 'Remove from saved' : 'Save property'}>
          {saved ? '❤️' : '🤍'}
        </button>
      </div>
      <div className="property-info">
        <div className="property-price">{formatPrice(property.price, property.listingType)}</div>
        <div className="property-title">{property.title}</div>
        <div className="property-location">📍 {property.address?.locality}, {property.address?.city}</div>
        <div className="property-meta">
          {property.bhk && <span>🛏 {property.bhk} BHK</span>}
          <span>📐 {property.area} sqft</span>
          <span>🚿 {property.bathrooms} Bath</span>
          {property.furnishing && <span className="hide-mobile">🪑 {property.furnishing}</span>}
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
