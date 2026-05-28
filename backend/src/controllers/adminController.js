const User = require('../models/User');
const Property = require('../models/Property');
const Inquiry = require('../models/Inquiry');
const Message = require('../models/Message');

exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalProperties, activeProperties, pendingProperties, totalInquiries] = await Promise.all([
      User.countDocuments(),
      Property.countDocuments(),
      Property.countDocuments({ status: 'active' }),
      Property.countDocuments({ status: 'pending' }),
      Inquiry.countDocuments()
    ]);
    const recentUsers = await User.find().sort('-createdAt').limit(5).select('name email role createdAt');
    const recentProperties = await Property.find().sort('-createdAt').limit(5).populate('owner', 'name').select('title price status createdAt owner');

    const usersByRole = await User.aggregate([{ $group: { _id: '$role', count: { $sum: 1 } } }]);
    const propertiesByType = await Property.aggregate([{ $group: { _id: '$type', count: { $sum: 1 } } }]);
    const propertiesByCity = await Property.aggregate([{ $group: { _id: '$address.city', count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 5 }]);

    res.json({ totalUsers, totalProperties, activeProperties, pendingProperties, totalInquiries, recentUsers, recentProperties, usersByRole, propertiesByType, propertiesByCity });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllUsers = async (req, res) => {
  try {
    const { role, search, page = 1, limit = 20 } = req.query;
    const query = {};
    if (role) query.role = role;
    if (search) query.$or = [{ name: new RegExp(search, 'i') }, { email: new RegExp(search, 'i') }];
    const total = await User.countDocuments(query);
    const users = await User.find(query).select('-password').sort('-createdAt').skip((page - 1) * limit).limit(Number(limit));
    res.json({ users, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateUser = async (req, res) => {
  try {
    const { role, isActive, isVerified } = req.body;
    const user = await User.findByIdAndUpdate(req.params.id, { role, isActive, isVerified }, { new: true }).select('-password');
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getAllProperties = async (req, res) => {
  try {
    const { status, city, page = 1, limit = 20, search } = req.query;
    const query = {};
    if (status) query.status = status;
    if (city) query['address.city'] = new RegExp(city, 'i');
    if (search) query.title = new RegExp(search, 'i');
    const total = await Property.countDocuments(query);
    const properties = await Property.find(query).populate('owner', 'name email phone').sort('-createdAt').skip((page - 1) * limit).limit(Number(limit));
    res.json({ properties, total, pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updatePropertyStatus = async (req, res) => {
  try {
    const { status, isVerified, isFeatured } = req.body;
    const property = await Property.findByIdAndUpdate(req.params.id, { status, isVerified, isFeatured }, { new: true }).populate('owner', 'name email');
    res.json(property);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.deleteProperty = async (req, res) => {
  try {
    await Property.findByIdAndDelete(req.params.id);
    res.json({ message: 'Property deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
