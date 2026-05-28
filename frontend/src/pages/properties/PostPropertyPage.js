import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProperty } from '../../utils/api';
import { CITIES, AMENITIES } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './PostPropertyPage.css';

const STEPS = ['Basic Info', 'Property Details', 'Address', 'Amenities & Photos', 'Review'];

export default function PostPropertyPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);

  const [form, setForm] = useState({
    title: '', description: '', type: 'apartment', listingType: 'rent',
    price: '', deposit: '', area: '', bhk: '2', bathrooms: '1', balconies: '0',
    floor: '0', totalFloors: '5', furnishing: 'unfurnished', parking: 'none',
    facing: 'east', availableFrom: '', preferredTenants: 'anyone',
    street: '', locality: '', city: '', state: '', pincode: '', landmark: '',
    amenities: []
  });

  const set = (key, value) => setForm(f => ({ ...f, [key]: value }));

  const toggleAmenity = (key) => {
    setForm(f => ({
      ...f,
      amenities: f.amenities.includes(key) ? f.amenities.filter(a => a !== key) : [...f.amenities, key]
    }));
  };

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setImages(prev => [...prev, ...files].slice(0, 10));
    const urls = files.map(f => URL.createObjectURL(f));
    setPreviewUrls(prev => [...prev, ...urls].slice(0, 10));
  };

  const removeImage = (i) => {
    setImages(prev => prev.filter((_, idx) => idx !== i));
    setPreviewUrls(prev => prev.filter((_, idx) => idx !== i));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const fd = new FormData();
      const address = { street: form.street, locality: form.locality, city: form.city, state: form.state, pincode: form.pincode, landmark: form.landmark };
      Object.entries(form).forEach(([k, v]) => {
        if (!['street','locality','city','state','pincode','landmark','amenities'].includes(k)) fd.append(k, v);
      });
      fd.append('address', JSON.stringify(address));
      fd.append('amenities', JSON.stringify(form.amenities));
      images.forEach(img => fd.append('images', img));
      const { data } = await createProperty(fd);
      toast.success('🎉 Property posted! Under review by admin.');
      navigate(`/properties/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to post property');
    } finally { setLoading(false); }
  };

  const isStepValid = () => {
    if (step === 0) return form.title && form.type && form.listingType;
    if (step === 1) return form.price && form.area && form.bhk;
    if (step === 2) return form.locality && form.city && form.state;
    return true;
  };

  return (
    <div className="post-property-page">
      <div className="container">
        <div className="post-header">
          <h1>📋 Post Your Property</h1>
          <p>List your property for FREE and connect with genuine buyers & tenants</p>
        </div>

        {/* Stepper */}
        <div className="stepper">
          {STEPS.map((s, i) => (
            <div key={i} className={`step ${i === step ? 'active' : ''} ${i < step ? 'done' : ''}`}>
              <div className="step-num">{i < step ? '✓' : i + 1}</div>
              <span className="step-label hide-mobile">{s}</span>
              {i < STEPS.length - 1 && <div className="step-line" />}
            </div>
          ))}
        </div>

        <div className="post-form-card">
          {/* Step 0: Basic Info */}
          {step === 0 && (
            <div className="form-step">
              <h2>Basic Information</h2>
              <div className="form-group">
                <label>Property Title *</label>
                <input className="form-control" placeholder="e.g. 2 BHK Apartment in Koramangala" value={form.title}
                  onChange={e => set('title', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea className="form-control" rows="4" placeholder="Describe your property, nearby amenities, transport links..."
                  value={form.description} onChange={e => set('description', e.target.value)} />
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Listing Type *</label>
                  <div className="type-select">
                    {[{v:'rent',l:'🏠 For Rent'},{v:'sale',l:'💰 For Sale'},{v:'pg',l:'🛏 PG/Hostel'}].map(t => (
                      <button key={t.v} type="button" className={`type-btn ${form.listingType === t.v ? 'active' : ''}`}
                        onClick={() => set('listingType', t.v)}>{t.l}</button>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Property Type *</label>
                  <select className="form-control form-select" value={form.type} onChange={e => set('type', e.target.value)}>
                    {['apartment','house','villa','plot','commercial','pg'].map(t => (
                      <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          )}

          {/* Step 1: Details */}
          {step === 1 && (
            <div className="form-step">
              <h2>Property Details</h2>
              <div className="form-row">
                <div className="form-group">
                  <label>Price (₹) *</label>
                  <input className="form-control" type="number" placeholder={form.listingType === 'rent' ? 'Monthly rent' : 'Sale price'}
                    value={form.price} onChange={e => set('price', e.target.value)} />
                </div>
                {form.listingType !== 'sale' && (
                  <div className="form-group">
                    <label>Security Deposit (₹)</label>
                    <input className="form-control" type="number" placeholder="Deposit amount"
                      value={form.deposit} onChange={e => set('deposit', e.target.value)} />
                  </div>
                )}
                <div className="form-group">
                  <label>Area (sqft) *</label>
                  <input className="form-control" type="number" placeholder="Built-up area" value={form.area}
                    onChange={e => set('area', e.target.value)} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>BHK *</label>
                  <select className="form-control form-select" value={form.bhk} onChange={e => set('bhk', e.target.value)}>
                    {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} BHK</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Bathrooms</label>
                  <select className="form-control form-select" value={form.bathrooms} onChange={e => set('bathrooms', e.target.value)}>
                    {[1,2,3,4].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Balconies</label>
                  <select className="form-control form-select" value={form.balconies} onChange={e => set('balconies', e.target.value)}>
                    {[0,1,2,3].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>Floor</label>
                  <input className="form-control" type="number" value={form.floor} onChange={e => set('floor', e.target.value)} />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Furnishing</label>
                  <select className="form-control form-select" value={form.furnishing} onChange={e => set('furnishing', e.target.value)}>
                    <option value="unfurnished">Unfurnished</option>
                    <option value="semi-furnished">Semi-Furnished</option>
                    <option value="fully-furnished">Fully-Furnished</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Parking</label>
                  <select className="form-control form-select" value={form.parking} onChange={e => set('parking', e.target.value)}>
                    <option value="none">No Parking</option>
                    <option value="bike">Bike</option>
                    <option value="car">Car</option>
                    <option value="both">Both</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Preferred Tenants</label>
                  <select className="form-control form-select" value={form.preferredTenants} onChange={e => set('preferredTenants', e.target.value)}>
                    <option value="anyone">Anyone</option>
                    <option value="family">Family</option>
                    <option value="bachelor">Bachelor</option>
                    <option value="company">Company</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Available From</label>
                  <input className="form-control" type="date" value={form.availableFrom} onChange={e => set('availableFrom', e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Address */}
          {step === 2 && (
            <div className="form-step">
              <h2>Property Address</h2>
              <div className="form-row">
                <div className="form-group" style={{gridColumn:'1/-1'}}>
                  <label>Street / Area *</label>
                  <input className="form-control" placeholder="e.g. 5th Cross, BTM Layout" value={form.street}
                    onChange={e => set('street', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Locality / Neighbourhood *</label>
                  <input className="form-control" placeholder="e.g. Koramangala" value={form.locality}
                    onChange={e => set('locality', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>City *</label>
                  <select className="form-control form-select" value={form.city} onChange={e => set('city', e.target.value)}>
                    <option value="">Select City</option>
                    {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label>State *</label>
                  <input className="form-control" placeholder="State" value={form.state}
                    onChange={e => set('state', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>PIN Code</label>
                  <input className="form-control" placeholder="560001" value={form.pincode}
                    onChange={e => set('pincode', e.target.value)} />
                </div>
                <div className="form-group" style={{gridColumn:'1/-1'}}>
                  <label>Landmark (optional)</label>
                  <input className="form-control" placeholder="Near XYZ school / hospital" value={form.landmark}
                    onChange={e => set('landmark', e.target.value)} />
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Amenities & Photos */}
          {step === 3 && (
            <div className="form-step">
              <h2>Amenities</h2>
              <div className="amenities-select">
                {AMENITIES.map(a => (
                  <div key={a.key} className={`amenity-chip ${form.amenities.includes(a.key) ? 'active' : ''}`}
                    onClick={() => toggleAmenity(a.key)}>
                    <span>{a.icon}</span> {a.label}
                  </div>
                ))}
              </div>

              <h2 style={{marginTop:'28px'}}>Property Photos</h2>
              <div className="photo-upload">
                <label className="photo-upload-btn">
                  📷 Upload Photos (max 10)
                  <input type="file" multiple accept="image/*" onChange={handleImages} hidden />
                </label>
                {previewUrls.length > 0 && (
                  <div className="photo-previews">
                    {previewUrls.map((url, i) => (
                      <div key={i} className="photo-preview">
                        <img src={url} alt="" />
                        <button onClick={() => removeImage(i)}>✕</button>
                        {i === 0 && <span className="main-badge">Main</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="form-step review-step">
              <h2>Review & Submit</h2>
              <div className="review-grid">
                <div className="review-section">
                  <h3>Basic Info</h3>
                  <div className="review-item"><span>Title</span><span>{form.title}</span></div>
                  <div className="review-item"><span>Type</span><span>{form.listingType} / {form.type}</span></div>
                  <div className="review-item"><span>Price</span><span>₹{Number(form.price).toLocaleString('en-IN')}</span></div>
                </div>
                <div className="review-section">
                  <h3>Details</h3>
                  <div className="review-item"><span>BHK</span><span>{form.bhk} BHK</span></div>
                  <div className="review-item"><span>Area</span><span>{form.area} sqft</span></div>
                  <div className="review-item"><span>Furnishing</span><span>{form.furnishing}</span></div>
                </div>
                <div className="review-section">
                  <h3>Location</h3>
                  <div className="review-item"><span>Locality</span><span>{form.locality}</span></div>
                  <div className="review-item"><span>City</span><span>{form.city}</span></div>
                  <div className="review-item"><span>State</span><span>{form.state}</span></div>
                </div>
                <div className="review-section">
                  <h3>Amenities & Photos</h3>
                  <div className="review-item"><span>Amenities</span><span>{form.amenities.length} selected</span></div>
                  <div className="review-item"><span>Photos</span><span>{images.length} uploaded</span></div>
                </div>
              </div>
              <div className="review-note">
                📋 Your property will be reviewed by our team and activated within 24 hours.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="step-nav">
            {step > 0 && <button className="btn btn-outline" onClick={() => setStep(s => s - 1)}>← Back</button>}
            <div style={{flex:1}} />
            {step < STEPS.length - 1 ? (
              <button className="btn btn-primary" disabled={!isStepValid()} onClick={() => setStep(s => s + 1)}>
                Next →
              </button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Posting...' : '🚀 Post Property FREE'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
