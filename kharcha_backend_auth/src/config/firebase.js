const admin = require('firebase-admin');

let app;

/** Initialises firebase-admin once and returns the auth client. */
function getFirebaseAuth() {
  if (!app) {
    const json = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
    app = admin.initializeApp(
      json
        ? { credential: admin.credential.cert(JSON.parse(json)) }
        : { credential: admin.credential.applicationDefault() } // uses GOOGLE_APPLICATION_CREDENTIALS
    );
  }
  return admin.auth(app);
}

module.exports = { getFirebaseAuth };
