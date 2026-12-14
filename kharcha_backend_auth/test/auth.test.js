const request = require('supertest');
const { createApp } = require('../src/app');

const upsertUser = jest.fn(async (u) => ({ uid: u.uid, email: u.email, displayName: u.name }));

function appWith(verifyIdToken) {
  return createApp({ getAuth: () => ({ verifyIdToken }), userService: { upsertUser } });
}

test('health is public', async () => {
  const res = await request(appWith(jest.fn())).get('/health');
  expect(res.status).toBe(200);
});

test('rejects a request with no token', async () => {
  const res = await request(appWith(jest.fn())).get('/api/me');
  expect(res.status).toBe(401);
  expect(res.body.error).toBe('missing_token');
});

test('rejects an invalid token', async () => {
  const verify = jest.fn().mockRejectedValue({ code: 'auth/argument-error' });
  const res = await request(appWith(verify)).get('/api/me').set('Authorization', 'Bearer bad');
  expect(res.status).toBe(401);
  expect(res.body.error).toBe('invalid_token');
});

test('reports an expired token separately', async () => {
  const verify = jest.fn().mockRejectedValue({ code: 'auth/id-token-expired' });
  const res = await request(appWith(verify)).get('/api/me').set('Authorization', 'Bearer old');
  expect(res.status).toBe(401);
  expect(res.body.error).toBe('token_expired');
});

test('returns the user for a valid token', async () => {
  const verify = jest.fn().mockResolvedValue({ uid: 'u1', email: 'a@b.com', name: 'Aunit' });
  const res = await request(appWith(verify)).get('/api/me').set('Authorization', 'Bearer good');
  expect(res.status).toBe(200);
  expect(res.body).toEqual({ id: 'u1', email: 'a@b.com', displayName: 'Aunit' });
  expect(verify).toHaveBeenCalledWith('good', true);
});
