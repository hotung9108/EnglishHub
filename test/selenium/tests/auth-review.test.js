import test from 'node:test';
import assert from 'node:assert/strict';
import { cases } from '../cases/01-auth-profile/uc001/auth.cases.js';
import { rejection, identity } from '../common/flows/support/common/auth.js';

test('locked-message mismatch still records URL and absence of session first', async () => {
  const checks = [];
  const alert = { isDisplayed: async () => true, getText: async () => 'Tài khoản hoặc mật khẩu không chính xác.' };
  const ctx = {
    step: async (_, action) => action(),
    driver: { wait: async () => alert, getCurrentUrl: async () => { checks.push('url'); return 'https://staging.hotung9108.me/login'; }, executeScript: async () => { checks.push('session'); return false; } }
  };
  await assert.rejects(rejection(ctx, /tạm khóa/), { code: 'ERR_ASSERTION' });
  assert.deepEqual(checks, ['url', 'session']);
});

test('browser identity cannot pass when the API returns a different user or role', async () => {
  const ctx = { pool: { base: 'https://api.example.invalid/api/v1' }, step: async (_, action) => action(), evidence: async () => {}, driver: { executeAsyncScript: async () => ({ status: 200, body: { id: 17, email: 'different@example.invalid', role: 'ADMIN' } }) } };
  await assert.rejects(identity(ctx, { id: 18, email: 'fixture@example.invalid' }, 'student'), { code: 'ERR_ASSERTION' });
});

test('locked admin scenario creates a disposable identity and never locks the coordinator', async () => {
  const writes = [];
  const user = { id: 91, email: 'locked@example.invalid', role: 'ADMIN', password: 'test-only' };
  const ctx = { pool: {
    users: { admin: { id: 1 } },
    createUser: async role => { assert.equal(role, 'ADMIN'); return user; },
    request: async (role, method, path, payload) => writes.push({ role, method, path, payload }),
    get: async () => ({ data: [{ ...user, status: 'LOCKED' }] })
  } };
  assert.equal(await cases.LOGIN_028_LOCKED_ADMIN.prepare(() => {}, ctx), user);
  assert.deepEqual(writes, [{ role: 'admin', method: 'PATCH', path: '/admin/users/91/status', payload: { status: 'LOCKED' } }]);
});
