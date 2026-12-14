const express = require('express');
const { requireAuth } = require('./middleware/auth');
const { meRouter } = require('./routes/me');
const defaultUserService = require('./services/user_service');

/** Dependencies are injectable so tests don't need Firebase or MongoDB. */
function createApp({ getAuth, userService = defaultUserService } = {}) {
  const app = express();
  app.use(express.json());

  // Public: used by the app and by Azure health checks.
  app.get('/health', (_req, res) => res.json({ status: 'ok' }));

  // Everything under /api needs a valid Firebase ID token.
  const api = express.Router();
  api.use(requireAuth(getAuth));
  api.use('/me', meRouter(userService));
  // Role 3: mount receipts, budgets, etc. on `api` here; req.user.uid is the owner.
  app.use('/api', api);

  app.use((_req, res) => res.status(404).json({ error: 'not_found' }));
  // eslint-disable-next-line no-unused-vars
  app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(500).json({ error: 'server_error', message: 'Something went wrong.' });
  });

  return app;
}

module.exports = { createApp };
