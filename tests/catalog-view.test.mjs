import assert from 'node:assert/strict';
import test from 'node:test';
import { ordered, searchCatalog, stylesFor } from '../src/lib/catalog.mjs';
import { VIEW_KEY, defaultView, readView, sortedDesigns } from '../src/lib/catalog-view.mjs';

test('Catalog view preferences round-trip and discard only unsupported fields', () => {
  assert.equal(VIEW_KEY, 'galaicons.catalog-view.v1');
  assert.ok(Object.isFrozen(defaultView));
  assert.deepEqual(defaultView, { layout: 'grid', density: 'default', sort: 'default' });
  for (const raw of [null, '', '{', 'null', '42', 'false', '[]', '{}']) {
    assert.deepEqual(readView(raw), defaultView);
  }
  for (const layout of ['grid', 'list']) {
    for (const density of ['compact', 'default', 'spacious']) {
      for (const sort of ['default', 'asc', 'desc']) {
        const view = { layout, density, sort };
        assert.deepEqual(readView(JSON.stringify(view)), view);
      }
    }
  }
  const saved = { layout: 'list', density: 'compact', sort: 'desc' };
  for (const [field, invalid] of [['layout', ['list']], ['density', 'dense'], ['sort', 1]]) {
    const raw = JSON.stringify({ ...saved, [field]: invalid, ignored: true });
    assert.deepEqual(readView(raw), { ...saved, [field]: defaultView[field] });
  }
});

const ids = (items) => items.map(({ id }) => id);

test('Browsing sorts names naturally without mutating the curated catalog or saved subsets', () => {
  const samples = [{ id: 'item-10' }, { id: 'item-2' }, { id: 'item' }];
  assert.deepEqual(ids(sortedDesigns(samples, 'asc', false)), ['item', 'item-2', 'item-10']);
  const favorites = new Set(['camera-timer', 'camera-plus', 'camera', 'heart']);
  for (const items of [ordered, searchCatalog('', 'photography').items, searchCatalog('', 'all', favorites).items]) {
    const original = ids(items);
    const asc = sortedDesigns(items, 'asc', false);
    const desc = sortedDesigns(items, 'desc', false);
    assert.deepEqual(ids(asc), original.slice().sort((a, b) => a.localeCompare(b, 'en', { numeric: true })));
    assert.deepEqual(ids(desc), ids(asc).reverse());
    assert.deepEqual(ids(sortedDesigns(items, 'default', false)), original);
    assert.deepEqual(ids(items), original);
  }
  const subset = searchCatalog('', 'photography', favorites).items;
  const variants = sortedDesigns(subset, 'desc', false).flatMap(({ id }) =>
    stylesFor('all').map((style) => [id, style]));
  assert.deepEqual(variants, ['camera-timer', 'camera-plus', 'camera'].flatMap((id) =>
    ['outline', 'solid', 'two-tone'].map((style) => [id, style])));
});

test('Searching keeps relevance ahead of saved sort, category and favorites', () => {
  for (const query of ['kamera', 'camra', 'heart', 'panah']) {
    const { items, searching } = searchCatalog(query, 'finance', new Set(['wallet']));
    const expected = ids(searchCatalog(query).items);
    assert.ok(expected.length > 1);
    for (const sort of ['default', 'asc', 'desc']) {
      assert.deepEqual(ids(sortedDesigns(items, sort, searching)), expected);
    }
  }
});
