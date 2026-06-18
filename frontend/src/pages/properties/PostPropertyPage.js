import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createProperty } from '../../utils/api';
import { CITIES, PG_AMENITIES, NEARBY_OPTIONS } from '../../utils/helpers';
import toast from 'react-hot-toast';
import './PostPropertyPage.css';

const STEPS = ['PG Type', 'Pricing & Rooms', 'Address', 'Amenities & Rules', 'Photos & Review'];

export default function PostPropertyPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState([]);
  const [previewUrls, setPreviewUrls] = useState([]);

  const [form, setForm] = useState({
    pgType: 'boys', title: '', description: '',
    price: '', priceDouble: '', priceTriple: '', priceDorm: '', deposit: '', noticePeriod: '1',
    totalRooms: '', totalBeds: '',
    roomType: ['single'],
    mealsIncluded: false, mealTypes: [],
    curfewTime: '', guestAllowed: false, smokingAllowed: false, drinkingAllowed: false, cookingAllowed: false, petsAllowed: false,
    street: '', locality: '', city: '', state: '', pincode: '', landmark: '',
    amenities: [], nearby: []
  });

  const set = (key, value) => setForm(f => ({ ...f, [key]: value }));

  const toggleArr = (key, val) => setForm(f => ({
    ...f, [key]: f[key].includes(val) ? f[key].filter(x => x !== val) : [...f[key], val]
  }));

  const handleImages = (e) => {
    const files = Array.from(e.target.files);
    setImages(prev => [...prev, ...files].slice(0, 10));
    setPreviewUrls(prev => [...prev, ...files.map(f => URL.createObjectURL(f))].slice(0, 10));
  };

  const handleSubmit = async () => {
    if (!form.title || !form.pgType || !form.price || !form.locality || !form.city) {
      toast.error('Please fill in all required fields'); return;
    }
    setLoading(true);
    try {
      const fd = new FormData();
      const address = { street: form.street, locality: form.locality, city: form.city, state: form.state, pincode: form.pincode, landmark: form.landmark };
      const skip = ['street', 'locality', 'city', 'state', 'pincode', 'landmark', 'amenities', 'roomType', 'mealTypes', 'nearby'];
      Object.entries(form).forEach(([k, v]) => { if (!skip.includes(k)) fd.append(k, v); });
      fd.append('address', JSON.stringify(address));
      fd.append('amenities', JSON.stringify(form.amenities));
      fd.append('roomType', JSON.stringify(form.roomType));
      fd.append('mealTypes', JSON.stringify(form.mealTypes));
      fd.append('nearby', JSON.stringify(form.nearby));
      images.forEach(img => fd.append('images', img));
      const { data } = await createProperty(fd);
      toast.success('🎉 PG listed! Under review by admin.');
      navigate(`/properties/${data._id}`);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to list PG');
    } finally { setLoading(false); }
  };

  const pgTypes = [
    { value: 'boys', icon: '👦', label: 'Boys PG', desc: 'For male tenants only' },
    { value: 'girls', icon: '👩', label: 'Girls PG', desc: 'For female tenants only' },
    { value: 'colive', icon: '🤝', label: 'Co-Living', desc: 'For working professionals' },
    { value: 'hostel', icon: '🏨', label: 'Hostel', desc: 'Shared dormitory style' }
  ];

  const roomTypes = [
    { value: 'single', label: 'Single Room' },
    { value: 'double', label: 'Double Sharing' },
    { value: 'triple', label: 'Triple Sharing' },
    { value: 'dormitory', label: 'Dormitory (4+ beds)' }
  ];

  const mealOptions = [
    { value: 'breakfast', label: '🌅 Breakfast' },
    { value: 'lunch', label: '☀️ Lunch' },
    { value: 'dinner', label: '🌙 Dinner' },
    { value: 'all-meals', label: '🍽️ All Meals' }
  ];

  return (
    <div className="post-property-page">
      <div className="container">
        <div className="post-header">
          <h1>🏠 List Your PG for FREE</h1>
          <p>Get genuine tenants directly — no broker, no commission</p>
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

          {/* Step 0: PG Type */}
          {step === 0 && (
            <div className="form-step">
              <h2>What type of PG are you listing?</h2>
              <div className="pg-type-select">
                {pgTypes.map(t => (
                  <div key={t.value} className={`pg-type-option ${form.pgType === t.value ? 'active' : ''}`}
                    onClick={() => set('pgType', t.value)}>
                    <div className="pto-icon">{t.icon}</div>
                    <div className="pto-label">{t.label}</div>
                    <div className="pto-desc">{t.desc}</div>
                  </div>
                ))}
              </div>
              <div className="form-group mt-20">
                <label>PG Title *</label>
                <input className="form-control" placeholder="e.g. Sunshine Boys PG - Koramangala" value={form.title}
                  onChange={e => set('title', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Description *</label>
                <textarea className="form-control" rows="4" placeholder="Describe your PG, facilities, nearby areas, house rules..."
                  value={form.description} onChange={e => set('description', e.target.value)} />
              </div>
            </div>
          )}

          {/* Step 1: Pricing */}
          {step === 1 && (
            <div className="form-step">
              <h2>Pricing & Room Details</h2>
              <p className="step-desc">Enter rent for each room type you offer. Leave blank if not available.</p>
              <div className="room-type-toggle">
                {roomTypes.map(r => (
                  <div key={r.value} className={`rt-chip ${form.roomType.includes(r.value) ? 'active' : ''}`}
                    onClick={() => toggleArr('roomType', r.value)}>
                    {r.label}
                  </div>
                ))}
              </div>
              <div className="form-row">
                {form.roomType.includes('single') && (
                  <div className="form-group">
                    <label>Single Room Rent (₹/mo) *</label>
                    <input className="form-control" type="number" placeholder="e.g. 8000" value={form.price} onChange={e => set('price', e.target.value)} />
                  </div>
                )}
                {form.roomType.includes('double') && (
                  <div className="form-group">
                    <label>Double Sharing Rent (₹/mo)</label>
                    <input className="form-control" type="number" placeholder="e.g. 6000" value={form.priceDouble} onChange={e => set('priceDouble', e.target.value)} />
                  </div>
                )}
                {form.roomType.includes('triple') && (
                  <div className="form-group">
                    <label>Triple Sharing Rent (₹/mo)</label>
                    <input className="form-control" type="number" placeholder="e.g. 5000" value={form.priceTriple} onChange={e => set('priceTriple', e.target.value)} />
                  </div>
                )}
                {form.roomType.includes('dormitory') && (
                  <div className="form-group">
                    <label>Dormitory Rent (₹/mo)</label>
                    <input className="form-control" type="number" placeholder="e.g. 3500" value={form.priceDorm} onChange={e => set('priceDorm', e.target.value)} />
                  </div>
                )}
                <div className="form-group">
                  <label>Security Deposit (₹)</label>
                  <input className="form-control" type="number" placeholder="e.g. 15000" value={form.deposit} onChange={e => set('deposit', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Notice Period (months)</label>
                  <select className="form-control form-select" value={form.noticePeriod} onChange={e => set('noticePeriod', e.target.value)}>
                    <option value="1">1 month</option>
                    <option value="2">2 months</option>
                    <option value="3">3 months</option>
                  </select>
                </div>
                <div className="form-group">
                  <label>Total Rooms</label>
                  <input className="form-control" type="number" placeholder="e.g. 20" value={form.totalRooms} onChange={e => set('totalRooms', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Total Beds/Capacity</label>
                  <input className="form-control" type="number" placeholder="e.g. 40" value={form.totalBeds} onChange={e => set('totalBeds', e.target.value)} />
                </div>
              </div>

              {/* Meals */}
              <div className="form-group mt-16">
                <label style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <input type="checkbox" checked={form.mealsIncluded} onChange={e => set('mealsIncluded', e.target.checked)} />
                  <span>Meals Included in Rent</span>
                </label>
              </div>
              {form.mealsIncluded && (
                <div className="meal-types">
                  {mealOptions.map(m => (
                    <div key={m.value} className={`meal-chip ${form.mealTypes.includes(m.value) ? 'active' : ''}`}
                      onClick={() => toggleArr('mealTypes', m.value)}>
                      {m.label}
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Step 2: Address */}
          {step === 2 && (
            <div className="form-step">
              <h2>PG Location</h2>
              <div className="form-row">
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Street Address</label>
                  <input className="form-control" placeholder="e.g. 12th Main Road, 5th Cross" value={form.street}
                    onChange={e => set('street', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Locality / Area *</label>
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
                  <input className="form-control" placeholder="State" value={form.state} onChange={e => set('state', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>PIN Code</label>
                  <input className="form-control" placeholder="560001" value={form.pincode} onChange={e => set('pincode', e.target.value)} />
                </div>
                <div className="form-group" style={{ gridColumn: '1/-1' }}>
                  <label>Nearest Landmark</label>
                  <input className="form-control" placeholder="e.g. Near Koramangala BDA Complex" value={form.landmark}
                    onChange={e => set('landmark', e.target.value)} />
                </div>
              </div>
              {/* Nearby */}
              <h3 style={{ marginTop: 20, marginBottom: 12, fontSize: 15, fontWeight: 700 }}>What's Nearby?</h3>
              <div className="amenities-select">
                {NEARBY_OPTIONS.map(n => (
                  <div key={n.key} className={`amenity-chip ${form.nearby.includes(n.key) ? 'active' : ''}`}
                    onClick={() => toggleArr('nearby', n.key)}>
                    <span>{n.icon}</span> {n.label}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Step 3: Amenities & Rules */}
          {step === 3 && (
            <div className="form-step">
              <h2>Amenities</h2>
              <div className="amenities-select">
                {PG_AMENITIES.map(a => (
                  <div key={a.key} className={`amenity-chip ${form.amenities.includes(a.key) ? 'active' : ''}`}
                    onClick={() => toggleArr('amenities', a.key)}>
                    <span>{a.icon}</span> {a.label}
                  </div>
                ))}
              </div>

              <h2 style={{ marginTop: 28 }}>PG Rules</h2>
              <div className="rules-checklist">
                {[
                  { key: 'guestAllowed', label: '👤 Guests Allowed' },
                  { key: 'cookingAllowed', label: '🍳 Cooking Allowed' },
                  { key: 'smokingAllowed', label: '🚬 Smoking Allowed' },
                  { key: 'drinkingAllowed', label: '🍺 Drinking Allowed' },
                  { key: 'petsAllowed', label: '🐾 Pets Allowed' }
                ].map(r => (
                  <label key={r.key} className="rule-check">
                    <input type="checkbox" checked={form[r.key]} onChange={e => set(r.key, e.target.checked)} />
                    <span>{r.label}</span>
                  </label>
                ))}
              </div>

              <div className="form-group mt-16">
                <label>Curfew Time (optional)</label>
                <select className="form-control form-select" value={form.curfewTime} onChange={e => set('curfewTime', e.target.value)}>
                  <option value="">No Curfew</option>
                  {['9:00 PM', '9:30 PM', '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM', '12:00 AM'].map(t => (
                    <option key={t} value={t}>{t}</option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Step 4: Photos & Review */}
          {step === 4 && (
            <div className="form-step">
              <h2>PG Photos</h2>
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
                        <button onClick={() => { setImages(p => p.filter((_, j) => j !== i)); setPreviewUrls(p => p.filter((_, j) => j !== i)); }}>✕</button>
                        {i === 0 && <span className="main-badge">Main</span>}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <h2 style={{ marginTop: 28 }}>Review Your Listing</h2>
              <div className="review-grid">
                <div className="review-section">
                  <h3>Basic Info</h3>
                  <div className="review-item"><span>PG Type</span><span>{form.pgType}</span></div>
                  <div className="review-item"><span>Title</span><span style={{ fontSize: 12 }}>{form.title}</span></div>
                  <div className="review-item"><span>Starting Rent</span><span>₹{Number(form.price).toLocaleString('en-IN')}/mo</span></div>
                </div>
                <div className="review-section">
                  <h3>Location</h3>
                  <div className="review-item"><span>Locality</span><span>{form.locality}</span></div>
                  <div className="review-item"><span>City</span><span>{form.city}</span></div>
                  <div className="review-item"><span>Deposit</span><span>₹{Number(form.deposit || 0).toLocaleString('en-IN')}</span></div>
                </div>
                <div className="review-section">
                  <h3>Facilities</h3>
                  <div className="review-item"><span>Room Types</span><span>{form.roomType.join(', ')}</span></div>
                  <div className="review-item"><span>Meals</span><span>{form.mealsIncluded ? 'Included' : 'Not included'}</span></div>
                  <div className="review-item"><span>Curfew</span><span>{form.curfewTime || 'No curfew'}</span></div>
                </div>
                <div className="review-section">
                  <h3>Media</h3>
                  <div className="review-item"><span>Photos</span><span>{images.length} uploaded</span></div>
                  <div className="review-item"><span>Amenities</span><span>{form.amenities.length} selected</span></div>
                  <div className="review-item"><span>Nearby</span><span>{form.nearby.length} selected</span></div>
                </div>
              </div>
              <div className="review-note">
                📋 Your listing will be reviewed and made live within 24 hours.
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="step-nav">
            {step > 0 && <button className="btn btn-outline" onClick={() => setStep(s => s - 1)}>← Back</button>}
            <div style={{ flex: 1 }} />
            {step < STEPS.length - 1 ? (
              <button className="btn btn-primary" onClick={() => setStep(s => s + 1)}>Next →</button>
            ) : (
              <button className="btn btn-primary btn-lg" onClick={handleSubmit} disabled={loading}>
                {loading ? 'Listing PG...' : '🚀 List PG FREE'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
