import React, { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../../components/properties/PropertyCard';
import { getProperties } from '../../utils/api';
import { CITIES, ROOM_TYPES, BUDGET_RANGES } from '../../utils/helpers';
import './PropertyListPage.css';

const PG_TYPES = [
  { value: '', label: 'All PGs' },
  { value: 'boys', label: '👦 Boys PG' },
  { value: 'girls', label: '👩 Girls PG' },
  { value: 'colive', label: '🤝 Co-Living' },
  { value: 'hostel', label: '🏨 Hostel' }
];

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
    pgType: searchParams.get('pgType') || '',
    roomType: searchParams.get('roomType') || '',
    mealsIncluded: searchParams.get('mealsIncluded') || '',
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
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }, [filters]);

  useEffect(() => { fetchProperties(1); }, [filters]);

  const handleFilter = (key, value) => {
    setFilters(f => ({ ...f, [key]: value }));
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    setSearchParams(params);
  };

  const setBudgetRange = (range) => {
    handleFilter('minPrice', range ? String(range.min) : '');
    handleFilter('maxPrice', range ? String(range.max) : '');
  };

  const clearFilters = () => {
    setFilters({ city: '', pgType: '', roomType: '', mealsIncluded: '', minPrice: '', maxPrice: '', sort: '-createdAt', search: '' });
    setSearchParams({});
  };

  const activeFilterCount = [filters.city, filters.pgType, filters.roomType, filters.mealsIncluded, filters.minPrice].filter(Boolean).length;

  const getPageTitle = () => {
    const types = { boys: 'Boys PG', girls: 'Girls PG', colive: 'Co-Living Spaces', hostel: 'Hostels' };
    const t = types[filters.pgType] || 'PG & Hostels';
    return filters.city ? `${t} in ${filters.city}` : t;
  };

  return (
    <div className="property-list-page">
      <div className="container">
        {/* Top Bar */}
        <div className="list-topbar">
          <div className="list-info">
            <h1 className="list-title">{getPageTitle()}</h1>
            <p className="list-count">{total} PGs found</p>
          </div>
          <div className="list-controls">
            <select className="form-control form-select" value={filters.sort} onChange={e => handleFilter('sort', e.target.value)} style={{ maxWidth: 180 }}>
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <button className={`btn ${showFilters ? 'btn-primary' : 'btn-outline'} btn-sm`} onClick={() => setShowFilters(!showFilters)}>
              🎛️ Filters {activeFilterCount > 0 && <span className="filter-count">{activeFilterCount}</span>}
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="list-search">
          <input className="form-control" placeholder="🔍 Search PG name, locality..." value={filters.search}
            onChange={e => handleFilter('search', e.target.value)} />
        </div>

        {/* PG Type Tabs */}
        <div className="pg-type-tabs">
          {PG_TYPES.map(t => (
            <button key={t.value} className={`pg-tab ${filters.pgType === t.value ? 'active' : ''} ${t.value}`}
              onClick={() => handleFilter('pgType', t.value)}>
              {t.label}
            </button>
          ))}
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
                <label>Room Type</label>
                <select className="form-control form-select" value={filters.roomType} onChange={e => handleFilter('roomType', e.target.value)}>
                  <option value="">Any Room</option>
                  {ROOM_TYPES.map(r => <option key={r.value} value={r.value}>{r.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Meals</label>
                <select className="form-control form-select" value={filters.mealsIncluded} onChange={e => handleFilter('mealsIncluded', e.target.value)}>
                  <option value="">Any</option>
                  <option value="true">Meals Included 🍽️</option>
                </select>
              </div>
              <div className="form-group">
                <label>Budget</label>
                <select className="form-control form-select" onChange={e => {
                  const range = BUDGET_RANGES[e.target.value];
                  if (range) setBudgetRange(range); else setBudgetRange(null);
                }}>
                  <option value="">Any Budget</option>
                  {BUDGET_RANGES.map((r, i) => <option key={i} value={i}>{r.label}</option>)}
                </select>
              </div>
              <div className="form-group">
                <label>Min Price (₹)</label>
                <input className="form-control" type="number" placeholder="0" value={filters.minPrice}
                  onChange={e => handleFilter('minPrice', e.target.value)} />
              </div>
              <div className="form-group">
                <label>Max Price (₹)</label>
                <input className="form-control" type="number" placeholder="No limit" value={filters.maxPrice}
                  onChange={e => handleFilter('maxPrice', e.target.value)} />
              </div>
            </div>
            {activeFilterCount > 0 && (
              <button className="btn btn-ghost btn-sm" onClick={clearFilters}>✕ Clear all filters</button>
            )}
          </div>
        )}

        {/* Quick Room Type Chips */}
        <div className="quick-filters">
          {ROOM_TYPES.map(r => (
            <button key={r.value} className={`filter-chip ${filters.roomType === r.value ? 'active' : ''}`}
              onClick={() => handleFilter('roomType', filters.roomType === r.value ? '' : r.value)}>
              {r.label}
            </button>
          ))}
          <button className={`filter-chip ${filters.mealsIncluded === 'true' ? 'active' : ''}`}
            onClick={() => handleFilter('mealsIncluded', filters.mealsIncluded === 'true' ? '' : 'true')}>
            🍽️ Meals Included
          </button>
        </div>

        {/* Results */}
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
                {Array.from({ length: Math.min(pages, 7) }, (_, i) => i + 1).map(pg => (
                  <button key={pg} className={`btn btn-sm ${pg === page ? 'btn-primary' : 'btn-ghost'}`} onClick={() => fetchProperties(pg)}>{pg}</button>
                ))}
                <button className="btn btn-outline btn-sm" disabled={page >= pages} onClick={() => fetchProperties(page + 1)}>Next →</button>
              </div>
            )}
          </>
        ) : (
          <div className="empty-state">
            <div className="empty-icon">🏠</div>
            <h3>No PGs found</h3>
            <p>Try adjusting your filters or search in a different city.</p>
            <button className="btn btn-primary mt-16" onClick={clearFilters}>Clear Filters</button>
          </div>
        )}
      </div>
    </div>
  );
}
