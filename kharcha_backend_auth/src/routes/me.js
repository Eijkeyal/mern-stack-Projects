const express = require('express');

/** GET /api/me: who am I. Creates the user record on the first call. */
function meRouter({ upsertUser }) {
  const router = express.Router();

  router.get('/', async (req, res, next) => {
    try {
      const user = await upsertUser(req.user);
      res.json({ id: user.uid, email: user.email, displayName: user.displayName });
    } catch (err) {
      next(err);
    }
  });

  return router;
}

module.exports = { meRouter };
