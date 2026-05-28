const Property = require('../models/Property');
const User = require('../models/User');

exports.getProperties = async (req, res) => {
  try {
    const { city, type, listingType, minPrice, maxPrice, bhk, furnishing, page = 1, limit = 12, sort = '-createdAt', search } = req.query;
    const query = { status: 'active' };
    if (city) query['address.city'] = new RegExp(city, 'i');
    if (type) query.type = type;
    if (listingType) query.listingType = listingType;
    if (bhk) query.bhk = Number(bhk);
    if (furnishing) query.furnishing = furnishing;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) query.$text = { $search: search };

    const total = await Property.countDocuments(query);
    const properties = await Property.find(query)
      .populate('owner', 'name phone avatar')
      .sort(sort)
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json({ properties, total, page: Number(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id).populate('owner', 'name phone email avatar createdAt');
    if (!property) return res.status(404).json({ message: 'Property not found' });
    property.views += 1;
    await property.save();
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createProperty = async (req, res) => {
  try {
    const images = req.files ? req.files.map(f => ({ url: `/uploads/${f.filename}`, public_id: f.filename })) : [];
    const propertyData = { ...req.body, owner: req.user._id, images, status: 'pending' };
    if (typeof propertyData.address === 'string') propertyData.address = JSON.parse(propertyData.address);
    if (typeof propertyData.amenities === 'string') propertyData.amenities = JSON.parse(propertyData.amenities);
    const property = await Property.create(propertyData);
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    property = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProperty = async (req, res) => {
  try {
    const property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await property.deleteOne();
    res.json({ message: 'Property removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOwnerProperties = async (req, res) => {
  try {
    const properties = await Property.find({ owner: req.user._id }).sort('-createdAt');
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.toggleSaveProperty = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const propId = req.params.id;
    const idx = user.savedProperties.indexOf(propId);
    if (idx === -1) user.savedProperties.push(propId);
    else user.savedProperties.splice(idx, 1);
    await user.save();
    res.json({ saved: idx === -1, savedProperties: user.savedProperties });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFeaturedProperties = async (req, res) => {
  try {
    const properties = await Property.find({ isFeatured: true, status: 'active' })
      .populate('owner', 'name phone')
      .limit(8);
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
