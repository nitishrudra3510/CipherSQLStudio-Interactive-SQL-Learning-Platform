import test from 'node:test';
import assert from 'node:assert/strict';
import { workspaceUser } from '../src/middleware/workspaceUser.js';

const run = (userId) => {
  const req = { get: () => userId };
  const result = { req, nextCalled: false, status: null };
  const res = {
    status(code) {
      result.status = code;
      return this;
    },
    json() {}
  };
  workspaceUser(req, res, () => {
    result.nextCalled = true;
  });
  return result;
};

test('accepts a browser ID and passes it on', () => {
  const id = '3f2b8c1e-1111-4a2b-9c3d-abcdef123456';
  const result = run(id);
  assert.equal(result.nextCalled, true);
  assert.equal(result.req.userId, id);
});

test('rejects a request without an ID', () => {
  const result = run(undefined);
  assert.equal(result.nextCalled, false);
  assert.equal(result.status, 400);
});

test('rejects IDs that could change the schema name', () => {
  for (const id of ['short', 'public; DROP SCHEMA public', 'user_name_1', 'a'.repeat(51)]) {
    assert.equal(run(id).status, 400, id);
  }
});
