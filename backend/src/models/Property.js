const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  type: { type: String, enum: ['apartment', 'house', 'villa', 'plot', 'commercial', 'pg'], required: true },
  listingType: { type: String, enum: ['rent', 'sale', 'pg'], required: true },
  price: { type: Number, required: true },
  deposit: { type: Number, default: 0 },
  area: { type: Number, required: true },
  areaUnit: { type: String, enum: ['sqft', 'sqm', 'sqyard'], default: 'sqft' },
  bhk: { type: Number, default: 1 },
  bathrooms: { type: Number, default: 1 },
  balconies: { type: Number, default: 0 },
  floor: { type: Number, default: 0 },
  totalFloors: { type: Number, default: 1 },
  furnishing: { type: String, enum: ['unfurnished', 'semi-furnished', 'fully-furnished'], default: 'unfurnished' },
  parking: { type: String, enum: ['none', 'bike', 'car', 'both'], default: 'none' },
  facing: { type: String, enum: ['east', 'west', 'north', 'south', 'north-east', 'north-west', 'south-east', 'south-west'], default: 'east' },
  availableFrom: { type: Date, default: Date.now },
  preferredTenants: { type: String, enum: ['anyone', 'family', 'bachelor', 'company'], default: 'anyone' },

  address: {
    street: String,
    locality: String,
    city: { type: String, required: true },
    state: { type: String, required: true },
    pincode: String,
    landmark: String
  },
  location: {
    type: { type: String, enum: ['Point'], default: 'Point' },
    coordinates: { type: [Number], default: [0, 0] }
  },

  amenities: [{
    type: String,
    enum: ['gym', 'pool', 'lift', 'power-backup', 'security', 'park', 'clubhouse', 'wifi', 'ac', 'geyser', 'washing-machine', 'refrigerator', 'tv', 'modular-kitchen', 'gas-pipeline']
  }],

  images: [{ url: String, public_id: String }],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

  status: { type: String, enum: ['active', 'inactive', 'sold', 'rented', 'pending'], default: 'pending' },
  isVerified: { type: Boolean, default: false },
  isFeatured: { type: Boolean, default: false },
  views: { type: Number, default: 0 },
  contactCount: { type: Number, default: 0 }
}, { timestamps: true });

propertySchema.index({ location: '2dsphere' });
propertySchema.index({ 'address.city': 1, listingType: 1, type: 1, price: 1 });

module.exports = mongoose.model('Property', propertySchema);
