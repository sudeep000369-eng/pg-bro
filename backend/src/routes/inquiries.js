const express = require('express');
const router = express.Router();
const { createInquiry, getMyInquiries, getOwnerInquiries, updateInquiryStatus } = require('../controllers/inquiryController');
const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.post('/', createInquiry);
router.get('/my', getMyInquiries);
router.get('/owner', authorize('owner', 'admin'), getOwnerInquiries);
router.put('/:id', updateInquiryStatus);

module.exports = router;
