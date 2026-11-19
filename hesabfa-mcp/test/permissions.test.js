import test from 'node:test';
import assert from 'node:assert/strict';
import { FULL_SCOPE, READ_SCOPE, consentScope, normalizeScope, refreshScope } from '../src/permissions.js';

test('interactive consent offers only scopes requested by the client', () => {
  assert.equal(consentScope(FULL_SCOPE, 'write'), FULL_SCOPE);
  assert.equal(consentScope(FULL_SCOPE, 'read'), READ_SCOPE);
  assert.equal(consentScope(FULL_SCOPE, undefined), READ_SCOPE);
  assert.equal(consentScope(READ_SCOPE, 'read'), READ_SCOPE);
  assert.throws(() => consentScope(READ_SCOPE, 'write'));
});

test('refresh preserves or narrows the original grant', () => {
  assert.equal(refreshScope(READ_SCOPE), READ_SCOPE);
  assert.equal(refreshScope(FULL_SCOPE), FULL_SCOPE);
  assert.equal(refreshScope(FULL_SCOPE, READ_SCOPE), READ_SCOPE);
  assert.throws(() => refreshScope(READ_SCOPE, FULL_SCOPE));
});

test('known scope sets have a stable order and unknown sets are rejected', () => {
  assert.equal(normalizeScope('hesabfa:write hesabfa:read'), FULL_SCOPE);
  assert.equal(normalizeScope('hesabfa:read hesabfa:read'), READ_SCOPE);
  assert.throws(() => normalizeScope('hesabfa:admin'));
  assert.throws(() => normalizeScope('hesabfa:write'));
});
