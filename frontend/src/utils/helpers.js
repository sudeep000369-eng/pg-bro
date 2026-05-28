export const formatPrice = (price, listingType) => {
  if (listingType === 'rent' || listingType === 'pg') {
    return `₹${price.toLocaleString('en-IN')}/mo`;
  }
  if (price >= 10000000) return `₹${(price / 10000000).toFixed(2)} Cr`;
  if (price >= 100000) return `₹${(price / 100000).toFixed(1)} L`;
  return `₹${price.toLocaleString('en-IN')}`;
};

export const formatDate = (date) => new Date(date).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });

export const timeAgo = (date) => {
  const diff = Date.now() - new Date(date);
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
};

export const PROPERTY_TYPES = ['apartment', 'house', 'villa', 'plot', 'commercial', 'pg'];
export const LISTING_TYPES = ['rent', 'sale', 'pg'];
export const FURNISHING_TYPES = ['unfurnished', 'semi-furnished', 'fully-furnished'];
export const BHK_OPTIONS = [1, 2, 3, 4, 5];
export const CITIES = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Surat'];

export const AMENITIES = [
  { key: 'gym', label: 'Gym', icon: '🏋️' },
  { key: 'pool', label: 'Swimming Pool', icon: '🏊' },
  { key: 'lift', label: 'Lift', icon: '🛗' },
  { key: 'power-backup', label: 'Power Backup', icon: '⚡' },
  { key: 'security', label: '24/7 Security', icon: '🔒' },
  { key: 'park', label: 'Park', icon: '🌳' },
  { key: 'clubhouse', label: 'Clubhouse', icon: '🏛️' },
  { key: 'wifi', label: 'WiFi', icon: '📶' },
  { key: 'ac', label: 'AC', icon: '❄️' },
  { key: 'geyser', label: 'Geyser', icon: '🚿' },
  { key: 'washing-machine', label: 'Washing Machine', icon: '🫧' },
  { key: 'refrigerator', label: 'Refrigerator', icon: '🧊' },
  { key: 'tv', label: 'TV', icon: '📺' },
  { key: 'modular-kitchen', label: 'Modular Kitchen', icon: '🍳' },
  { key: 'gas-pipeline', label: 'Gas Pipeline', icon: '🔥' },
];

export const getPropertyImage = (property) => {
  if (property.images && property.images.length > 0) return property.images[0].url;
  return `https://picsum.photos/seed/${property._id}/600/400`;
};
