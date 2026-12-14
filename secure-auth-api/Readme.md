# 🔐 Secure Auth API

A small Express + Mongoose project demonstrating **JWT authentication** end to end:

- Register / Login
- Password hashing with `bcryptjs`
- JWT issuing and verification
- Protected routes (`protect` middleware)
- Role-based access control — Admin vs. User (`authorize` middleware)

## Project structure

```
secure-auth-api/
├── config/
│   └── db.js
├── controllers/
│   └── authController.js
├── middleware/
│   ├── auth.js           # protect + authorize
│   └── errorHandler.js
├── models/
│   └── User.js            # password hashing hooks + role field
├── routes/
│   ├── authRoutes.js
│   └── adminRoutes.js     # role-restricted example routes
├── utils/
│   └── generateToken.js
├── server.js
├── package.json
└── .env.example
```

## Setup

```bash
npm install
cp .env.example .env    # then set JWT_SECRET to a long random string
npm run dev
```

Runs at `http://localhost:6060` by default.

## How the auth flow works

1. **Register** — password is hashed with bcrypt in a Mongoose `pre('save')` hook before it ever touches the database. The plaintext password is never stored.
2. **Login** — looks up the user, compares the submitted password against the stored hash with `bcrypt.compare()`, and issues a JWT containing the user's `id` and `role`.
3. **Protected routes** — the `protect` middleware reads the `Authorization: Bearer <token>` header, verifies the JWT signature, and attaches the full user document to `req.user`.
4. **Role-based access** — the `authorize('admin')` middleware runs after `protect` and checks `req.user.role`, returning `403` if the role isn't allowed.

## Example requests

### Register

```bash
curl -X POST http://localhost:6060/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{ "name": "Alice", "email": "alice@test.com", "password": "supersecret123" }'
```

### Login

```bash
curl -X POST http://localhost:6060/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{ "email": "alice@test.com", "password": "supersecret123" }'
```

Response includes a `token` — save it for the next requests.

### Access a protected route

```bash
curl http://localhost:6060/api/auth/me \
  -H "Authorization: Bearer <token>"
```

### Access an admin-only route (will 403 for a normal user)

```bash
curl http://localhost:6060/api/admin/users \
  -H "Authorization: Bearer <token>"
```

### Promote a user to admin (must already be logged in as an admin)

```bash
curl -X PATCH http://localhost:6060/api/admin/users/<userId>/role \
  -H "Authorization: Bearer <adminToken>" \
  -H "Content-Type: application/json" \
  -d '{ "role": "admin" }'
```

## Notes on the security decisions made here

- `password` has `select: false` in the schema — it's never returned by default on `find()`/`findById()`, only explicitly via `.select('+password')` during login.
- Registration ignores any `role: "admin"` sent in the request body — the first admin has to be created either by editing the DB directly or by an existing admin promoting another user via `/api/admin/users/:id/role`. This prevents anyone from self-registering as an admin.
- Login returns a generic "Invalid email or password" message regardless of whether the email didn't exist or the password was wrong — this avoids leaking which emails are registered.
- JWT secret and expiry are pulled from `.env`, never hardcoded.

## Things worth practicing/extending from here

- Add refresh tokens (short-lived access token + longer-lived refresh token)
- Add rate limiting on `/login` to slow brute-force attempts
- Add email verification on registration
- Add a `logout` endpoint (blacklist token or use short expiry + refresh rotation)
