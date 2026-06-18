const Property = require('../models/Property');
const User = require('../models/User');

exports.getProperties = async (req, res) => {
  try {
    const { city, pgType, roomType, minPrice, maxPrice, mealsIncluded, page = 1, limit = 12, sort = '-createdAt', search } = req.query;
    const query = { status: 'active' };
    if (city) query['address.city'] = new RegExp(city, 'i');
    if (pgType) query.pgType = pgType;
    if (roomType) query.roomType = { $in: [roomType] };
    if (mealsIncluded === 'true') query.mealsIncluded = true;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) query.$or = [
      { title: new RegExp(search, 'i') },
      { 'address.locality': new RegExp(search, 'i') },
      { description: new RegExp(search, 'i') }
    ];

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
    if (!property) return res.status(404).json({ message: 'PG not found' });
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
    const data = { ...req.body, owner: req.user._id, images, status: 'pending' };
    if (typeof data.address === 'string') data.address = JSON.parse(data.address);
    if (typeof data.amenities === 'string') data.amenities = JSON.parse(data.amenities);
    if (typeof data.roomType === 'string') data.roomType = JSON.parse(data.roomType);
    if (typeof data.mealTypes === 'string') data.mealTypes = JSON.parse(data.mealTypes);
    if (typeof data.nearby === 'string') data.nearby = JSON.parse(data.nearby);
    const property = await Property.create(data);
    res.status(201).json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateProperty = async (req, res) => {
  try {
    let property = await Property.findById(req.params.id);
    if (!property) return res.status(404).json({ message: 'PG not found' });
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
    if (!property) return res.status(404).json({ message: 'PG not found' });
    if (property.owner.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Not authorized' });
    }
    await property.deleteOne();
    res.json({ message: 'PG listing removed' });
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
      .limit(9);
    res.json(properties);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
