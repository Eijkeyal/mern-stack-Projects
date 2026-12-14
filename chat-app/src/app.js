const express = require('express');
const cors = require('cors');

const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const conversationRoutes = require('./routes/conversation.routes');
const messageRoutes = require('./routes/message.routes');
const errorMiddleware = require('./middleware/error.middleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => res.json({ status: 'ok' }));

app.use('/auth', authRoutes);
app.use('/users', userRoutes);
app.use('/conversations', conversationRoutes);
// Nested: POST/GET /conversations/:conversationId/messages
app.use('/conversations/:conversationId/messages', messageRoutes);
// Standalone: PUT/DELETE /messages/:id
app.use('/messages', messageRoutes);

app.use(errorMiddleware);

module.exports = app;
