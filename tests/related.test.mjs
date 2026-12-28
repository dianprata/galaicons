import test from 'node:test';
import assert from 'node:assert/strict';
import { icons } from '../src/index.mjs';
import { relatedIcons } from '../src/lib/related.mjs';

const ids = id => relatedIcons(id).map(item => item.id);

test('Every icon has six distinct, stable links to other icons in its category', () => {
  const originals = new Map(icons.map(item => [item.id, item]));
  for (const { id, group } of icons) {
    const related = relatedIcons(id);
    const names = related.map(item => item.id);
    assert.equal(names.length, 6, id);
    assert.equal(new Set(names).size, 6, id);
    assert.ok(!names.includes(id), id);
    assert.deepEqual(ids(id), names, id);
    for (const item of related) {
      assert.equal(item.group, group, id);
      assert.equal(item, originals.get(item.id), id);
    }
  }
});

test('Variants lead back to their own base, including multi-word names', () => {
  for (const [variant, base] of [
    ['home-check', 'home'], ['heart-plus', 'heart'], ['camera-flash', 'camera'],
    ['user-heart', 'user'], ['cart-remove', 'cart'], ['arrow-up-circle', 'arrow-up'],
    ['shopping-bag-add', 'shopping-bag'], ['git-pull-request-closed', 'git-pull-request'],
  ]) assert.equal(ids(variant)[0], base, variant);
});

test('Siblings, directional sets and related subjects come before unrelated variations', () => {
  assert.deepEqual(ids('heart').slice(0, 4), ['heart-plus', 'heart-minus', 'heart-check', 'heart-sparkle']);
  assert.deepEqual(ids('camera-plus').slice(0, 5), ['camera', 'camera-flash', 'camera-timer', 'aperture', 'webcam']);
  assert.deepEqual(ids('cart'), ['cart-add', 'cart-remove', 'cart-check', 'cart-clear', 'shopping-basket', 'shopping-bag']);
  assert.deepEqual(ids('arrow-up').slice(0, 3), ['arrow-left', 'arrow-right', 'arrow-down']);
  assert.ok(ids('user').every(id => id.startsWith('user-')));
  assert.ok(!ids('floor-plan').includes('floor-lamp'));
  assert.ok(!ids('cloud-sun').includes('cloud'));
});

test('Unknown names never resolve to an unrelated icon list', () => {
  assert.throws(() => relatedIcons('not-an-icon'), RangeError);
  assert.throws(() => relatedIcons('__proto__'), RangeError);
});
