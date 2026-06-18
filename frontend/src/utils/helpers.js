export const formatPrice = (price) => {
  if (!price) return '₹0/mo';
  return `₹${price.toLocaleString('en-IN')}/mo`;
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

export const PG_TYPES = [
  { value: 'boys', label: 'Boys PG', icon: '👦', color: '#1d3557' },
  { value: 'girls', label: 'Girls PG', icon: '👩', color: '#e63946' },
  { value: 'colive', label: 'Co-Living', icon: '🤝', color: '#457b9d' },
  { value: 'hostel', label: 'Hostel', icon: '🏨', color: '#2d6a4f' }
];

export const ROOM_TYPES = [
  { value: 'single', label: 'Single Occupancy' },
  { value: 'double', label: 'Double Sharing' },
  { value: 'triple', label: 'Triple Sharing' },
  { value: 'dormitory', label: 'Dormitory (4+ beds)' }
];

export const BUDGET_RANGES = [
  { label: 'Under ₹5,000', min: 0, max: 5000 },
  { label: '₹5,000 – ₹8,000', min: 5000, max: 8000 },
  { label: '₹8,000 – ₹12,000', min: 8000, max: 12000 },
  { label: '₹12,000 – ₹20,000', min: 12000, max: 20000 },
  { label: 'Above ₹20,000', min: 20000, max: 100000 }
];

export const CITIES = ['Bangalore', 'Mumbai', 'Delhi', 'Chennai', 'Hyderabad', 'Pune', 'Kolkata', 'Ahmedabad', 'Jaipur', 'Noida', 'Gurgaon', 'Kochi'];

export const PG_AMENITIES = [
  { key: 'wifi', label: 'WiFi', icon: '📶' },
  { key: 'ac', label: 'AC', icon: '❄️' },
  { key: 'geyser', label: 'Geyser', icon: '🚿' },
  { key: 'washing-machine', label: 'Washing Machine', icon: '🫧' },
  { key: 'refrigerator', label: 'Refrigerator', icon: '🧊' },
  { key: 'tv', label: 'TV', icon: '📺' },
  { key: 'power-backup', label: 'Power Backup', icon: '⚡' },
  { key: 'security', label: 'Security Guard', icon: '💂' },
  { key: 'cctv', label: 'CCTV', icon: '📷' },
  { key: 'parking-bike', label: 'Bike Parking', icon: '🛵' },
  { key: 'parking-car', label: 'Car Parking', icon: '🚗' },
  { key: 'gym', label: 'Gym', icon: '🏋️' },
  { key: 'study-room', label: 'Study Room', icon: '📚' },
  { key: 'common-tv-room', label: 'Common TV Room', icon: '🛋️' },
  { key: 'terrace', label: 'Terrace', icon: '🏙️' },
  { key: 'lift', label: 'Lift', icon: '🛗' },
  { key: 'attached-bathroom', label: 'Attached Bathroom', icon: '🚽' },
  { key: 'common-bathroom', label: 'Common Bathroom', icon: '🪣' },
  { key: 'kitchen-access', label: 'Kitchen Access', icon: '🍳' },
  { key: 'house-keeping', label: 'Housekeeping', icon: '🧹' },
  { key: 'water-purifier', label: 'Water Purifier', icon: '💧' },
  { key: 'inverter', label: 'Inverter', icon: '🔋' }
];

export const NEARBY_OPTIONS = [
  { key: 'metro', label: 'Metro Station', icon: '🚇' },
  { key: 'bus-stop', label: 'Bus Stop', icon: '🚌' },
  { key: 'market', label: 'Market', icon: '🛒' },
  { key: 'hospital', label: 'Hospital', icon: '🏥' },
  { key: 'college', label: 'College/University', icon: '🎓' },
  { key: 'it-park', label: 'IT Park/Office', icon: '💼' },
  { key: 'school', label: 'School', icon: '🏫' },
  { key: 'restaurant', label: 'Restaurant/Food', icon: '🍽️' }
];

export const getPgTypeLabel = (type) => {
  const found = PG_TYPES.find(t => t.value === type);
  return found ? found.label : type;
};

export const getPgTypeColor = (type) => {
  const colors = { boys: '#1d3557', girls: '#e63946', colive: '#457b9d', hostel: '#2d6a4f' };
  return colors[type] || '#666';
};

export const getPgTypeBadgeStyle = (type) => {
  const styles = {
    boys: { background: 'rgba(29,53,87,0.1)', color: '#1d3557' },
    girls: { background: 'rgba(230,57,70,0.1)', color: '#e63946' },
    colive: { background: 'rgba(69,123,157,0.1)', color: '#457b9d' },
    hostel: { background: 'rgba(45,106,79,0.1)', color: '#2d6a4f' }
  };
  return styles[type] || {};
};

export const getPropertyImage = (property) => {
  if (property.images && property.images.length > 0) return property.images[0].url;
  return `https://picsum.photos/seed/${property._id || 'pg'}/600/400`;
};
