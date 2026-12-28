import assert from 'node:assert/strict';
import test from 'node:test';
import { bindDialogBackdrop } from '../src/scripts/dialog.ts';

const finger = (x, id = 1) => ({ identifier: id, clientX: x, clientY: 40 });

function setup({ nested = false, popup } = {}) {
  const closed = [];
  const layer = (name) => ({
    open: true,
    api: { close: ({ reason }) => closed.push([name, reason]) },
  });
  const backdrop = new EventTarget();
  backdrop.hasAttribute = (attr) => attr === 'data-nested-open' && nested;
  // The left edge of the panel is at x=13.
  backdrop.ownerDocument = { elementFromPoint: (x) => x < 13 ? backdrop : null };
  bindDialogBackdrop({
    ...layer('dialog'),
    querySelector: (tag) => tag === 'ui-dialog-backdrop' ? backdrop : null,
    querySelectorAll: (tag) => tag === popup ? [layer(tag)] : [],
  });
  function touch(type, point, touches = type === 'touchend' ? [] : [point]) {
    const event = new Event(type, { cancelable: true });
    Object.assign(event, { touches, changedTouches: [point] });
    backdrop.dispatchEvent(event);
    return event;
  }
  return { touch, closed };
}

test('A backdrop tap closes once without a follow-up click and prevents click-through', () => {
  const { touch, closed } = setup();
  touch('touchstart', finger(0));
  touch('touchmove', finger(5));
  assert.equal(touch('touchend', finger(12)).defaultPrevented, true);
  assert.deepEqual(closed, [['dialog', 'outside-press']]);
});

test('Swiping back, sliding onto the panel, cancelling or using two fingers keeps it open', () => {
  const { touch, closed } = setup();
  touch('touchstart', finger(5));
  touch('touchmove', finger(65));
  touch('touchend', finger(5));
  touch('touchstart', finger(11));
  touch('touchend', finger(14));
  touch('touchstart', finger(7));
  touch('touchcancel', finger(7));
  touch('touchend', finger(7));
  touch('touchstart', finger(3));
  touch('touchstart', finger(4, 2), [finger(3), finger(4, 2)]);
  touch('touchend', finger(4, 2), [finger(3)]);
  touch('touchend', finger(3));
  assert.deepEqual(closed, []);
});

test('A tap dismisses only the active layer over the preview', () => {
  for (const popup of ['ui-select', 'ui-popover']) {
    const { touch, closed } = setup({ popup });
    touch('touchstart', finger(4));
    touch('touchend', finger(4));
    assert.deepEqual(closed, [[popup, 'outside-press']]);
  }
  const { touch, closed } = setup({ nested: true });
  touch('touchstart', finger(4));
  touch('touchend', finger(4));
  assert.deepEqual(closed, []);
});
