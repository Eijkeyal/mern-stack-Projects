const express = require('express');
const router = express.Router();
const {
  createConversation,
  getConversations,
  getConversationById,
  deleteConversation,
} = require('../controllers/conversation.controller');
const authMiddleware = require('../middleware/auth.middleware');

router.post('/', authMiddleware, createConversation);
router.get('/', authMiddleware, getConversations);
router.get('/:id', authMiddleware, getConversationById);
router.delete('/:id', authMiddleware, deleteConversation);

module.exports = router;
