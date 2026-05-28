import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../../components/properties/PropertyCard';
import { getProperties } from '../../utils/api';
import { CITIES, PROPERTY_TYPES, BHK_OPTIONS, FURNISHING_TYPES } from '../../utils/helpers';
import './PropertyListPage.css';

const SORT_OPTIONS = [
  { value: '-createdAt', label: 'Newest First' },
  { value: 'price', label: 'Price: Low to High' },
  { value: '-price', label: 'Price: High to Low' },
  { value: '-views', label: 'Most Viewed' }
];

export default function PropertyListPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    city: searchParams.get('city') || '',
    listingType: searchParams.get('listingType') || '',
    type: searchParams.get('type') || '',
    bhk: searchParams.get('bhk') || '',
    furnishing: searchParams.get('furnishing') || '',
    minPrice: searchParams.get('minPrice') || '',
    maxPrice: searchParams.get('maxPrice') || '',
    sort: searchParams.get('sort') || '-createdAt',
    search: searchParams.get('search') || ''
  });

  const fetchProperties = useCallback(async (pg = 1) => {
    setLoading(true);
    try {
      const params = { page: pg, limit: 12, ...filters };
      Object.keys(params).forEach(k => !params[k] && delete params[k]);
      const { data } = await getProperties(params);
      setProperties(data.properties);
      setTotal(data.total);
      setPages(data.pages);
      setPage(pg);
    } catch (err) {
      console.error(err);
    } finally { setLoading(false); }
  }, [filters]);

  useEffect(() => { fetchProperties(1); }, [filters]);

  const handleFilter = (key, value) => {
    setFilters(f => ({ ...f, [key]: value }));
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    setSearchParams(params);
  };

  const clearFilters = () => {
    setFilters({ city: '', listingType: '', type: '', bhk: '', furnishing: '', minPrice: '', maxPrice: '', sort: '-createdAt', search: '' });
    setSearchParams({});
  };

  const activeFilterCount = Object.values(filters).filter(v => v && v !== '-createdAt').length;

  return (
    <div className="property-list-page">
      <div className="container">
        {/* Top Bar */}
        <div className="list-topbar">
          <div className="list-info">
            <h1 className="list-title">
              {filters.listingType === 'sale' ? 'Properties for Sale' : filters.listingType === 'pg' ? 'PG/Hostel' : 'Properties for Rent'}
              {filters.city ? ` in ${filters.city}` : ''}
            </h1>
            <p className="list-count">{total} properties found</p>
          </div>
          <div className="list-controls">
            <select className="form-control form-select" value={filters.sort} onChange={e => handleFilter('sort', e.target.value)}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button className={`btn ${showFilters ? 'btn-primary' : 'btn-outline'} btn-sm`} onClick={() => setShowFilters(!showFilters)}>
              🎛️ Filters {activeFilterCount > 0 && <span className="filter-count">{activeFilterCount}</span>}
            </button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="list-search">
          <input className="form-control" placeholder="🔍 Search properties..." value={filters.search}
            onChange={e => handleFilter('search', e.target.value)} />
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <div className="filters-panel">
            <div className="filters-grid">
              <div className="form-group">
                <label>City</label>
                <select className="form-control form-select" value={filters.city} onChange={e => handleFilter('city', e.target.value)}>
                  <option value="">All Cities</option>
                  {CITIES.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Listing Type</label>
                <select className="form-control form-select" value={filters.listingType} onChange={e => handleFilter('listingType', e.target.value)}>
                  <option value="">All Types</option>
                  <option value="rent">For Rent</option>
                  <option value="sale">For Sale</option>
                  <option value="pg">PG/Hostel</option>
                </select>
              </div>
              <div className="form-group">
                <label>Property Type</label>
                <select className="form-control form-select" value={filters.type} onChange={e => handleFilter('type', e.target.value)}>
                  <option value="">All</option>
                  {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>BHK</label>
                <select className="form-control form-select" value={filters.bhk} onChange={e => handleFilter('bhk', e.target.value)}>
                  <option value="">Any BHK</option>
                  {BHK_OPTIONS.map(b => <option key={b} value={b}>{b} BHK</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Furnishing</label>
                <select className="form-control form-select" value={filters.furnishing} onChange={e => handleFilter('furnishing', e.target.value)}>
                  <option value="">Any</option>
                  {FURNISHING_TYPES.map(f => <option key={f} value={f}>{f.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Min Price (₹)</label>
                <input className="form-control" type="number" placeholder="0" value={filters.minPrice}
                  onChange={e => handleFilter('minPrice', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Max Price (₹)</label>
                <input className="form-control" type="number" placeholder="No Limit" value={filters.maxPrice}
                  onChange={e => handleFilter('maxPrice', e.target.value)} />
              </div>
            </div>
            {activeFilterCount > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={clearFilters}>✕ Clear all filters</button>
            )}
          </div>
        )}

        {/* Quick Filter Chips */}
        <div className="quick-filters">
          {['rent', 'sale', 'pg'].map(t => (
            <button key={t} className={`filter-chip ${filters.listingType === t ? 'active' : ''}`}
              onClick={() => handleFilter('listingType', filters.listingType === t ? '' : t)}>
              {t === 'pg' ? 'PG/Hostel' : t === 'sale' ? 'For Sale' : 'For Rent'}
            </button>
          ))}
          {BHK_OPTIONS.map(b => (
            <button key={b} className={`filter-chip ${filters.bhk === String(b) ? 'active' : ''}`}
              onClick={() => handleFilter('bhk', filters.bhk === String(b) ? '' : String(b))}>
              {b} BHK
            </button>
          ))}
        </div>

        {/* Content */}
        {loading ? (
          <div className="loading"><div className="spinner" /></div>
        ) : properties.length > 0 ? (
          <>
            <div className="properties-grid">
              {properties.map(p => <PropertyCard key={p._id} property={p} />)}
            </div>
            {pages > 1 && (
              <div className="pagination">
                <button className="btn btn-outline btn-sm" disabled={page <= 1} onClick={() => fetchProperties(page - 1)}>← Prev</button>
                {Array.from({ length: pages }, (_, i) => i + 1).map(pg => (
                  <button key={pg} className={`btn btn-sm ${pg === page ? 'btn-primary' : 'btn-ghost'}`} onClick={() => fetchProperties(pg)}>{pg}</button>
                ))}
                <button className="btn btn-outline btn-sm" disabled={page >= pages} onClick={() => fetchProperties(page + 1)}>Next →</button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🔍</div>
            <h3>No properties found</h3>
            <p>Try adjusting your filters or search in a different city.</p>
            <button className="btn btn-primary mt-16" onClick={clearFilters}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
