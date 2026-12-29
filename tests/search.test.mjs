import test from 'node:test';
import assert from 'node:assert/strict';
import { categories, icons } from '../src/index.mjs';
import { searchSuggestions } from '../src/lib/catalog.mjs';
import { createSearch } from '../src/lib/search.mjs';

test('Search without artwork preserves the featured picks, ranking and result counts', () => {
  const metadata = icons.map(({ id, group, keywords }) => ({ id, group, keywords }));
  const compact = createSearch(metadata, categories);
  const byId = new Map(metadata.map(item => [item.id, item]));
  for (const query of ['', ' KÁMERA ', 'camra', 'panha kiri', 'wi-fi', 'ai', 'folder', 'qxyz123']) {
    const expected = searchSuggestions(query);
    const actual = compact.searchSuggestions(query);
    assert.deepEqual(actual, { ...expected, items: expected.items.map(item => byId.get(item.id)) });
    for (const item of actual.items) assert.equal(item, byId.get(item.id));
  }
});

test('Opening search and browsing do not build the index, and later queries reuse it', () => {
  let reads = 0;
  const item = { id: 'home', group: 'general', get keywords() { reads++; return 'rumah'; } };
  const { searchSuggestions, searchCatalog } = createSearch([item], { general: 'General' });
  assert.equal(searchSuggestions().items[0], item);
  assert.equal(searchCatalog('', 'general').items[0], item);
  assert.equal(reads, 0);
  assert.equal(searchSuggestions('rumah').items[0], item);
  assert.equal(searchCatalog('home').items[0], item);
  assert.equal(reads, 1);
});

test('Independent metadata sets do not share typo correction or matches', () => {
  const first = createSearch([{ id: 'camera', group: 'photo', keywords: '' }], { photo: 'Photo' });
  const second = createSearch([{ id: 'cavera', group: 'other', keywords: '' }], { other: 'Other' });
  assert.equal(first.searchSuggestions('caera').items[0].id, 'camera');
  assert.equal(second.searchSuggestions('caera').items[0].id, 'cavera');
  assert.equal(first.searchSuggestions('caera').items[0].id, 'camera');
});
