import test from 'node:test';
import assert from 'node:assert/strict';
import { icons } from '../src/index.mjs';
import { iconFamily, relatedIcons } from '../src/lib/related.mjs';

const ids = id => relatedIcons(id).map(item => item.id);
const familyIds = id => iconFamily(id).map(item => item.id);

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
  assert.deepEqual(ids('camera-plus').slice(0, 5), ['camera', 'camera-flash', 'camera-timer', 'camera-switch', 'camera-off']);
  assert.deepEqual(ids('cart'), ['cart-add', 'cart-remove', 'cart-check', 'cart-clear', 'cart-share', 'cart-clock']);
  assert.deepEqual(ids('arrow-up').slice(0, 3), ['arrow-left', 'arrow-right', 'arrow-down']);
  assert.ok(ids('user').every(id => id.startsWith('user-')));
  assert.ok(!ids('floor-plan').includes('floor-lamp'));
  assert.ok(!ids('cloud-sun').includes('cloud'));
});

test('Families include the current design and all its variants, even across catalog rows', () => {
  assert.deepEqual(familyIds('heart-plus'), ['heart', 'heart-plus', 'heart-minus', 'heart-check', 'heart-sparkle']);
  assert.deepEqual(familyIds('folder-lock'), [
    'folder', 'folder-open', 'folder-plus', 'folder-minus', 'folder-check', 'folder-x',
    'folder-heart', 'folder-download', 'folder-upload', 'folder-lock',
    'folder-key', 'folder-search', 'folder-edit', 'folder-share', 'folder-clock', 'folder-star',
    'folder-link', 'folder-image', 'folder-code', 'folder-music', 'folder-cloud', 'folder-user',
    'folder-move', 'folder-tree', 'folder-sync', 'folder-archive', 'folder-more',
    'folder-video', 'folder-warning', 'folder-list',
  ]);
  assert.deepEqual(familyIds('arrow-up-circle'), [
    'arrow-left', 'arrow-right', 'arrow-up', 'arrow-down',
    'arrow-up-left', 'arrow-up-right', 'arrow-down-left', 'arrow-down-right',
    'arrow-to-left', 'arrow-to-right', 'arrow-to-up', 'arrow-to-down',
    'arrow-left-circle', 'arrow-right-circle', 'arrow-up-circle', 'arrow-down-circle',
    'arrow-up-left-circle', 'arrow-up-right-circle', 'arrow-down-left-circle', 'arrow-down-right-circle',
    'arrow-left-square', 'arrow-right-square', 'arrow-up-square', 'arrow-down-square',
  ]);
  assert.deepEqual(familyIds('git-pull-request'), ['git-pull-request', 'git-pull-request-closed']);
  assert.deepEqual(familyIds('git-pull'), ['git-push', 'git-pull']);
  assert.deepEqual(familyIds('prompt-history'), ['prompt-ai', 'prompt-library', 'prompt-play', 'prompt-plus', 'prompt-history']);
  assert.deepEqual(familyIds('map-pin-home'), [
    'map-pin-check', 'map-pin-plus', 'map-pin-minus', 'map-pin-x', 'map-pin-heart', 'map-pin-star',
    'map-pin-search', 'map-pin-home', 'map-pin-user', 'map-pin-clock', 'map-pin-flag',
  ]);
  assert.deepEqual(familyIds('shopping-bag-add'), [
    'shopping-bag', 'shopping-bag-add', 'shopping-bag-remove', 'shopping-bag-check',
    'shopping-bag-favorite', 'shopping-bag-lock',
  ]);
});

test('Pairs and alternate names are grouped without merging nearby subjects', () => {
  assert.deepEqual(familyIds('signal-off'), ['signal-bars', 'signal-low', 'signal-medium', 'signal-off']);
  assert.deepEqual(familyIds('esim'), ['sim-card', 'dual-sim', 'esim']);
  assert.deepEqual(familyIds('fingerprint-check'), ['fingerprint', 'fingerprint-check', 'fingerprint-off']);
  assert.deepEqual(familyIds('wifi-router'), ['wifi-router']);
  assert.deepEqual(familyIds('camera-bag'), ['camera-bag']);
  assert.deepEqual(familyIds('basketball-hoop'), ['basketball-hoop']);
  assert.deepEqual(familyIds('wheelchair'), ['wheelchair', 'wheelchair-electric']);
  assert.deepEqual(familyIds('seek-back-10'), ['seek-back-10', 'seek-forward-10']);
  assert.deepEqual(familyIds('audio-fade-out'), ['audio-fade-in', 'audio-fade-out']);
  assert.ok(familyIds('wifi-lock').includes('wifi-off'));
  assert.ok(familyIds('briefcase-lock').includes('briefcase'));
  assert.ok(familyIds('chart-bar-stacked').includes('chart-radar'));
  assert.deepEqual(familyIds('panel-left-close'), [
    'panel-left-open', 'panel-left-close', 'panel-right-open', 'panel-right-close',
  ]);
  assert.deepEqual(familyIds('toggle-right'), ['toggle-left', 'toggle-right']);
  assert.deepEqual(familyIds('redo-circle'), ['undo', 'undo-circle', 'redo', 'redo-circle']);
  assert.deepEqual(familyIds('deselect'), ['select-all', 'deselect']);
  assert.deepEqual(familyIds('shrink'), ['maximize', 'shrink']);
  assert.deepEqual(familyIds('export'), ['import', 'export']);
  assert.deepEqual(familyIds('upload'), ['download', 'upload']);
  assert.deepEqual(familyIds('x-circle'), ['close', 'x-circle', 'x-square']);
  assert.deepEqual(familyIds('trending-down'), ['trending-up', 'trending-down']);
  assert.deepEqual(familyIds('sunrise'), ['sun', 'sun-rain', 'sun-haze', 'sunrise', 'sunset']);
  assert.deepEqual(familyIds('moon'), ['moon', 'moon-rain', 'half-moon', 'full-moon']);
  assert.deepEqual(familyIds('alarm-plus'), ['alarm-clock', 'alarm-plus', 'alarm-check', 'alarm-x', 'alarm-snooze', 'alarm-ring']);
  assert.deepEqual(familyIds('card-lock'), [
    'credit-card', 'card-add', 'card-remove', 'card-check', 'card-decline', 'card-lock',
    'card-virtual', 'card-expiry', 'card-back', 'card-settings', 'card-star', 'card-limit',
  ]);
  assert.deepEqual(familyIds('align-center'), ['align-left', 'align-center', 'align-right']);
  assert.deepEqual(familyIds('cloud-sun'), [
    'cloud-sun', 'cloud-moon', 'cloud-rain', 'cloud-drizzle', 'cloud-hail', 'cloud-snow',
    'cloud-lightning', 'cloud-wind', 'cloud-fog',
  ]);
  assert.deepEqual(familyIds('star'), ['star', 'star-half', 'star-off']);
  assert.deepEqual(familyIds('swipe-up'), ['swipe-left', 'swipe-right', 'swipe-up', 'swipe-down']);
  for (const id of ['coffee', 'share', 'floor-plan', 'usb-c', 'school-bus', 'robot-vacuum'])
    assert.deepEqual(familyIds(id), [id]);
});

test('Every family is symmetric, unique and ordered, with no overlap in opt-in related links', () => {
  const byGroup = Map.groupBy(icons, item => item.group);
  for (const current of icons) {
    const { id, group } = current;
    const family = iconFamily(id);
    const members = new Set(family);
    const category = byGroup.get(group);
    assert.ok(members.has(current), id);
    assert.deepEqual(family, category.filter(item => members.has(item)), id);
    for (const member of family) assert.deepEqual(iconFamily(member.id), family, id);

    const other = relatedIcons(id, { excludeFamily: true });
    assert.equal(other.length, Math.min(6, category.length - family.length), id);
    assert.equal(new Set(other).size, other.length, id);
    assert.ok(other.every(item => category.includes(item) && !members.has(item)), id);
    const retained = relatedIcons(id).filter(item => !members.has(item));
    assert.deepEqual(other.slice(0, retained.length), retained, id);
  }
});

test('Unknown names never resolve to an unrelated icon list', () => {
  assert.throws(() => relatedIcons('not-an-icon'), RangeError);
  assert.throws(() => relatedIcons('__proto__'), RangeError);
  assert.throws(() => iconFamily('not-an-icon'), RangeError);
  assert.throws(() => iconFamily('__proto__'), RangeError);
});
