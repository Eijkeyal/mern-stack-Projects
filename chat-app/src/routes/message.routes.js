const express = require('express');
// mergeParams lets this router read :conversationId from the parent mount in app.js
const router = express.Router({ mergeParams: true });
const {
  createMessage,
  getMessages,
  updateMessage,
  deleteMessage,
} = require('../controllers/message.controller');
const authMiddleware = require('../middleware/auth.middleware');

// Mounted at /conversations/:conversationId/messages
router.post('/', authMiddleware, createMessage);
router.get('/', authMiddleware, getMessages);

// Mounted at /messages
router.put('/:id', authMiddleware, updateMessage);
router.delete('/:id', authMiddleware, deleteMessage);

module.exports = router;
