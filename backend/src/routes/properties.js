const express = require('express');
const router = express.Router();
const { getProperties, getProperty, createProperty, updateProperty, deleteProperty, getOwnerProperties, toggleSaveProperty, getFeaturedProperties } = require('../controllers/propertyController');
const { protect, authorize } = require('../middleware/auth');
const upload = require('../middleware/upload');

router.get('/', getProperties);
router.get('/featured', getFeaturedProperties);
router.get('/my-listings', protect, authorize('owner', 'admin'), getOwnerProperties);
router.get('/:id', getProperty);
router.post('/', protect, authorize('owner', 'admin'), upload.array('images', 10), createProperty);
router.put('/:id', protect, upload.array('images', 10), updateProperty);
router.delete('/:id', protect, deleteProperty);
router.post('/:id/save', protect, toggleSaveProperty);

module.exports = router;
