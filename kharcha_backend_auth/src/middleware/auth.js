const { getFirebaseAuth } = require('../config/firebase');

/**
 * Requires `Authorization: Bearer <Firebase ID token>`.
 * On success sets req.user = { uid, email, name }.
 *
 * The Flutter AuthInterceptor sends exactly this header, and on a 401 it
 * refreshes the token and retries once, so expired tokens recover on their own.
 */
function requireAuth(getAuth = getFirebaseAuth) {
  return async (req, res, next) => {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ error: 'missing_token', message: 'Sign in to continue.' });
    }

    try {
      // checkRevoked = true so a disabled or signed-out-everywhere account is refused.
      const decoded = await getAuth().verifyIdToken(token, true);
      req.user = { uid: decoded.uid, email: decoded.email || null, name: decoded.name || null };
      return next();
    } catch (err) {
      const expired = err && err.code === 'auth/id-token-expired';
      return res.status(401).json({
        error: expired ? 'token_expired' : 'invalid_token',
        message: expired ? 'Your session expired.' : 'Invalid sign-in.',
      });
    }
  };
}

module.exports = { requireAuth };
