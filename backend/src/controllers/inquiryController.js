const Inquiry = require('../models/Inquiry');
const Property = require('../models/Property');

exports.createInquiry = async (req, res) => {
  try {
    const { propertyId, message, phone, email } = req.body;
    const property = await Property.findById(propertyId);
    if (!property) return res.status(404).json({ message: 'Property not found' });
    const inquiry = await Inquiry.create({ property: propertyId, buyer: req.user._id, owner: property.owner, message, phone, email });
    property.contactCount += 1;
    await property.save();
    await inquiry.populate(['property', 'buyer']);
    res.status(201).json(inquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ buyer: req.user._id }).populate('property', 'title images price address').populate('owner', 'name phone').sort('-createdAt');
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getOwnerInquiries = async (req, res) => {
  try {
    const inquiries = await Inquiry.find({ owner: req.user._id }).populate('property', 'title images price address').populate('buyer', 'name phone email').sort('-createdAt');
    res.json(inquiries);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateInquiryStatus = async (req, res) => {
  try {
    const inquiry = await Inquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(inquiry);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
