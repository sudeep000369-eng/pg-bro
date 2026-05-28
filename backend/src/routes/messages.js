const express = require('express');
const router = express.Router();
const { sendMessage, getConversation, getMyConversations } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.use(protect);
router.post('/', sendMessage);
router.get('/conversations', getMyConversations);
router.get('/conversation/:userId', getConversation);

module.exports = router;
