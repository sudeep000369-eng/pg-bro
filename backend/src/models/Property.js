const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },

  // PG Type
  pgType: { type: String, enum: ['boys', 'girls', 'colive', 'hostel'], required: true },
  roomType: [{ type: String, enum: ['single', 'double', 'triple', 'dormitory'] }],

  // Pricing
  price: { type: Number, required: true }, // monthly rent (lowest room)
  priceDouble: { type: Number, default: 0 },
  priceTriple: { type: Number, default: 0 },
  priceDorm: { type: Number, default: 0 },
  deposit: { type: Number, default: 0 },
  noticePeriod: { type: Number, default: 1 }, // months

  // Property details
  totalRooms: { type: Number, default: 1 },
  totalBeds: { type: Number, default: 1 },
  area: { type: Number, default: 0 }, // sqft

  // Meals
  mealsIncluded: { type: Boolean, default: false },
  mealTypes: [{
    type: String,
    enum: ['breakfast', 'lunch', 'dinner', 'all-meals']
  }],

  // Rules
  curfewTime: { type: String, default: '' }, // e.g. "10:00 PM"
  guestAllowed: { type: Boolean, default: false },
  smokingAllowed: { type: Boolean, default: false },
  drinkingAllowed: { type: Boolean, default: false },
  cookingAllowed: { type: Boolean, default: false },
  petsAllowed: { type: Boolean, default: false },

  // Address
  address: {
    street: String,
    locality: { type: String, required: true },
    landmark: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: String
  },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }
  },

  // Amenities
  amenities: [{
    type: String,
    enum: [
      'wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv',
      'power-backup', 'security', 'cctv', 'parking-bike', 'parking-car',
      'gym', 'study-room', 'common-tv-room', 'terrace', 'lift',
      'attached-bathroom', 'common-bathroom', 'kitchen-access',
      'house-keeping', 'water-purifier', 'inverter'
    ]
  }],

  nearby: [{
    type: String,
    enum: ['metro', 'bus-stop', 'market', 'hospital', 'college', 'it-park', 'school', 'restaurant']
  }],

  images: [{ url: String, public_id: String }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  status: { type: String, enum: ['active', 'inactive', 'full', 'pending'], default: 'pending' },
  isVerified: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  contactCount: { type: Number, default: 0 }
}, { timestamps: true });

propertySchema.index({ location: '2dsphere' });
propertySchema.index({ 'address.city': 1, pgType: 1, price: 1 });

module.exports = mongoose.model('Property', propertySchema);
