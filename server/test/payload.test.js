import test from 'node:test';
import assert from 'node:assert/strict';
import { selectPayload } from '../src/services/payload.js';
test('only editable fields are retained', () => {
  assert.deepEqual(selectPayload({ name: 'Ada', extra: true }, ['name']), { name: 'Ada' });
});
test('invalid payloads and dates are rejected', () => {
  assert.throws(() => selectPayload([], ['name']));
  assert.throws(() => selectPayload({ date: '2026-02-30' }, ['date']));
});
