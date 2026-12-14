const Message = require('../models/Message');
const Conversation = require('../models/Conversation');

// POST /conversations/:conversationId/messages
exports.createMessage = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { content } = req.body;
    const senderId = req.userId;

    if (!content) {
      return res.status(400).json({ message: 'content is required' });
    }

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) return res.status(404).json({ message: 'Conversation not found' });

    const isParticipant =
      conversation.user1Id.toString() === senderId || conversation.user2Id.toString() === senderId;
    if (!isParticipant) {
      return res.status(403).json({ message: 'Not a participant of this conversation' });
    }

    const message = await Message.create({ conversationId, senderId, content });

    // Bump conversation's updatedAt so conversation lists sort by recent activity
    conversation.updatedAt = new Date();
    await conversation.save();

    // Real-time push to both participants in this conversation's room
    const io = req.app.get('io');
    if (io) {
      io.to(conversationId).emit('newMessage', message);
    }

    res.status(201).json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// GET /conversations/:conversationId/messages
exports.getMessages = async (req, res) => {
  try {
    const { conversationId } = req.params;
    const { page = 1, limit = 50 } = req.query;

    const conversation = await Conversation.findById(conversationId);
    if (!conversation) return res.status(404).json({ message: 'Conversation not found' });

    const myId = req.userId;
    const isParticipant =
      conversation.user1Id.toString() === myId || conversation.user2Id.toString() === myId;
    if (!isParticipant) {
      return res.status(403).json({ message: 'Not a participant of this conversation' });
    }

    const messages = await Message.find({ conversationId })
      .sort({ createdAt: -1 }) // newest first
      .skip((page - 1) * limit)
      .limit(Number(limit));

    res.json(messages.reverse()); // return in chronological order
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT /messages/:id
exports.updateMessage = async (req, res) => {
  try {
    const { content } = req.body;
    const message = await Message.findById(req.params.id);

    if (!message) return res.status(404).json({ message: 'Message not found' });
    if (message.senderId.toString() !== req.userId) {
      return res.status(403).json({ message: 'You can only edit your own messages' });
    }

    message.content = content;
    await message.save();

    const io = req.app.get('io');
    if (io) {
      io.to(message.conversationId.toString()).emit('messageUpdated', message);
    }

    res.json(message);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE /messages/:id
exports.deleteMessage = async (req, res) => {
  try {
    const message = await Message.findById(req.params.id);

    if (!message) return res.status(404).json({ message: 'Message not found' });
    if (message.senderId.toString() !== req.userId) {
      return res.status(403).json({ message: 'You can only delete your own messages' });
    }

    const conversationId = message.conversationId.toString();
    await message.deleteOne();

    const io = req.app.get('io');
    if (io) {
      io.to(conversationId).emit('messageDeleted', { id: req.params.id });
    }

    res.json({ message: 'Message deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
