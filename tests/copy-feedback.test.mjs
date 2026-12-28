import assert from 'node:assert/strict';
import test from 'node:test';
import { createCopyFeedback } from '../src/scripts/copy-feedback.ts';

test('Repeated copies extend the check without flashing the original label', (t) => {
  t.mock.timers.enable({ apis: ['setTimeout'] });
  globalThis.window = globalThis;
  t.after(() => { delete globalThis.window; });
  const status = { textContent: '' };
  const feedback = createCopyFeedback(status);
  const cleared = [];
  const button = { setAttribute() {}, removeAttribute(key) { cleared.push(key); } };

  feedback.confirm(button, 'SVG copied.');
  t.mock.timers.tick(2400);
  feedback.clear(button);
  t.mock.timers.tick(200); // The previous timer would expire during this write.
  assert.equal(status.textContent, 'SVG copied.');
  feedback.confirm(button, 'SVG copied.');
  t.mock.timers.tick(2499);
  assert.deepEqual(cleared, []);
  t.mock.timers.tick(1);
  assert.deepEqual(cleared, ['data-copied']);
  assert.equal(status.textContent, '');

  feedback.confirm(button, 'SVG copied.');
  feedback.clear(button);
  feedback.clear(); // A denied write must not leave a stale check.
  assert.equal(status.textContent, '');
  assert.equal(cleared.length, 2);
});
