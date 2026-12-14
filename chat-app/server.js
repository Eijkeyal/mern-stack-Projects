require('dotenv').config();
const http = require('http');
const { Server } = require('socket.io');

const app = require('./src/app');
const connectDB = require('./src/config/db');
const initSocket = require('./src/sockets/socket');

const PORT = process.env.PORT || 5000;

async function start() {
  await connectDB();

  // One HTTP server shared by Express (REST) and Socket.IO (real-time)
  const httpServer = http.createServer(app);

  const io = new Server(httpServer, {
    cors: { origin: '*' }, // tighten this in production
  });

  // Make io available inside controllers via req.app.get('io')
  app.set('io', io);

  initSocket(io);

  httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
