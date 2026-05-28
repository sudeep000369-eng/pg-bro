const Message = require('../models/Message');

const getConvId = (a, b) => [a, b].sort().join('_');

exports.sendMessage = async (req, res) => {
  try {
    const { recipientId, content, propertyId } = req.body;
    const conversationId = getConvId(req.user._id.toString(), recipientId);
    const message = await Message.create({
      sender: req.user._id,
      recipient: recipientId,
      property: propertyId || null,
      content,
      conversationId
    });
    await message.populate('sender', 'name avatar');
    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getConversation = async (req, res) => {
  try {
    const conversationId = getConvId(req.user._id.toString(), req.params.userId);
    const messages = await Message.find({ conversationId })
      .populate('sender', 'name avatar')
      .sort('createdAt');
    await Message.updateMany({ conversationId, recipient: req.user._id, read: false }, { read: true });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMyConversations = async (req, res) => {
  try {
    const userId = req.user._id.toString();
    const messages = await Message.find({
      $or: [{ sender: req.user._id }, { recipient: req.user._id }]
    }).sort('-createdAt').populate('sender recipient', 'name avatar').populate('property', 'title images');

    const seen = new Set();
    const conversations = [];
    for (const msg of messages) {
      const otherId = msg.sender._id.toString() === userId ? msg.recipient._id.toString() : msg.sender._id.toString();
      if (!seen.has(otherId)) {
        seen.add(otherId);
        const other = msg.sender._id.toString() === userId ? msg.recipient : msg.sender;
        const unread = await Message.countDocuments({ conversationId: msg.conversationId, recipient: req.user._id, read: false });
        conversations.push({ conversationId: msg.conversationId, other, lastMessage: msg, unreadCount: unread, property: msg.property });
      }
    }
    res.json(conversations);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
