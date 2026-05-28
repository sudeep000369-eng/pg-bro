const express = require('express');
const router = express.Router();
const User = require('../models/User');
const { protect } = require('../middleware/auth');

router.get('/saved-properties', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate({ path: 'savedProperties', populate: { path: 'owner', select: 'name phone' } });
    res.json(user.savedProperties);
  } catch (err) { res.status(500).json({ message: err.message }); }
});

router.put('/notifications/read', protect, async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.user._id, { $set: { 'notifications.$[].read': true } });
    res.json({ message: 'All notifications marked as read' });
  } catch (err) { res.status(500).json({ message: err.message }); }
});

module.exports = router;
