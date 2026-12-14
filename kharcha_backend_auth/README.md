# Kharcha backend: Firebase auth module

Drop-in Express pieces that verify the Flutter app's Firebase ID tokens.

- `src/middleware/auth.js`  `requireAuth()`: checks `Authorization: Bearer <token>`, sets `req.user = { uid, email, name }`. Returns 401 with `missing_token`, `invalid_token` or `token_expired`.
- `src/routes/me.js`  `GET /api/me` creates the user on first call.
- `src/app.js`  everything under `/api` is protected. `/health` is public. Role 3: mount receipts and budgets on the `api` router and use `req.user.uid` as the owner (`userId`).
- Tests: `npm test` (Firebase and MongoDB are mocked, 5 tests pass).

## Setup

1. Firebase console > Project settings > Service accounts > Generate new private key. Save it as `serviceAccountKey.json` (git-ignored). Never commit it.
2. `cp .env.example .env`, set `MONGODB_URI`.
3. `npm install && npm run dev`
4. For Azure/Docker, set `FIREBASE_SERVICE_ACCOUNT_JSON` to the key's JSON as an environment variable instead of shipping the file.

The Flutter app's emulator URL `http://10.0.2.2:3000` reaches this server on your computer.
