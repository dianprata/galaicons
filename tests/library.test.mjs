import test from 'node:test';
import assert from 'node:assert/strict';
import { names } from '../src/index.mjs';
import { parseLibrary, updateLibrary } from '../src/lib/library.mjs';

const create = (id, name, ids = []) => ({ type: 'create', id, name, ids });
const shop = create('shop', '  Shop ', ['home', 'wallet', 'home']);

test('Missing or damaged storage falls back to an empty library', () => {
  for (const raw of [null, '', '{', 'null', '123', '[]', '{"favorites":true,"collections":{}}']) {
    assert.deepEqual(parseLibrary(raw), { favorites: [], collections: [] });
  }
});

test('Loading salvages valid icons and collections in order and discards stale data', () => {
  const raw = JSON.stringify({
    favorites: ['camera', 'missing', null, 'home', 'camera', 'constructor'],
    collections: [
      null,
      { id: '1', name: '  Store ', icons: ['wallet', 'wallet', 'missing', 1, 'home'] },
      { id: '1', name: 'Duplicate ID' },
      { id: '2', name: 'store' },
      { id: '', name: 'Empty ID' },
      { id: 'not valid', name: 'Invalid ID' },
      { id: '3', name: ' ' },
      { id: '4', name: 'a'.repeat(49) },
      { id: '5', name: 'Mobile', icons: 'home' },
    ],
  });
  assert.deepEqual(parseLibrary(raw), {
    favorites: ['camera', 'home'],
    collections: [
      { id: '1', name: 'Store', icons: ['wallet', 'home'] },
      { id: '5', name: 'Mobile', icons: [] },
    ],
  });
});

test('Favorites preserve order, deduplicate and support bulk add and remove', () => {
  const initial = parseLibrary(null);
  const saved = updateLibrary(initial, {
    type: 'favorite',
    ids: ['heart', 'home', 'heart'],
    add: true,
  });
  const added = updateLibrary(saved, { type: 'favorite', ids: ['home', 'bell'], add: true });
  const removed = updateLibrary(added, { type: 'favorite', ids: ['home', 'bell', 'user'], add: false });
  assert.deepEqual(initial.favorites, []);
  assert.deepEqual(saved.favorites, ['heart', 'home']);
  assert.deepEqual(added.favorites, ['heart', 'home', 'bell']);
  assert.deepEqual(removed.favorites, ['heart']);
});

test('One icon can belong to favorites and multiple independent collections', () => {
  const one = updateLibrary(parseLibrary(null), shop);
  const two = updateLibrary(one, create('other', 'Other', ['home']));
  const initial = updateLibrary(two, { type: 'favorite', ids: ['home'], add: true });
  const action = { type: 'membership', id: 'shop', ids: ['home', 'camera', 'user'], add: true };
  const added = updateLibrary(initial, action);
  const removed = updateLibrary(added, { ...action, add: false });
  const renamed = updateLibrary(removed, { type: 'rename', id: 'shop', name: ' STORE ' });
  const deleted = updateLibrary(renamed, { type: 'delete', id: 'shop' });
  assert.deepEqual(one.collections, [{ id: 'shop', name: 'Shop', icons: ['home', 'wallet'] }]);
  assert.deepEqual(added.collections[0].icons, ['home', 'wallet', 'camera', 'user']);
  assert.deepEqual(removed.collections[0], { id: 'shop', name: 'Shop', icons: ['wallet'] });
  assert.deepEqual(renamed.collections[0], { id: 'shop', name: 'STORE', icons: ['wallet'] });
  assert.deepEqual(deleted, {
    favorites: ['home'],
    collections: [{ id: 'other', name: 'Other', icons: ['home'] }],
  });
});

test('Collection names are case-insensitive, nonempty and limited to 48 characters', () => {
  const library = updateLibrary(updateLibrary(parseLibrary(null), shop), create('bar', 'Café'));
  const rename = (name) => ({ type: 'rename', id: 'bar', name });
  for (const name of ['', '  ', 'a'.repeat(49), ' sHoP ']) {
    assert.throws(() => updateLibrary(library, create('new', name)), /name|48 characters/);
    assert.throws(() => updateLibrary(library, rename(name)), /name|48 characters/);
  }
  assert.throws(() => updateLibrary(library, create('new', 'CAFE\u0301')), /already exists/);
  assert.equal(updateLibrary(library, rename('CAFÉ')).collections[1].name, 'CAFÉ');
  const maxName = 'a'.repeat(48);
  assert.equal(updateLibrary(library, rename(maxName)).collections[1].name, maxName);
});

test('Invalid changes fail without partially saving a selection or overwriting a collection', () => {
  const library = updateLibrary(parseLibrary(null), shop);
  const unchanged = structuredClone(library);
  for (const action of [
    create('', 'Bad ID'),
    create('shop', 'Other name'),
    create('new', 'Other name', ['home', 'missing']),
    { type: 'membership', id: 'shop', ids: ['camera', 'missing'], add: true },
    { type: 'favorite', ids: ['home', 'missing'], add: true },
    { type: 'membership', id: 'missing', ids: ['home'], add: false },
    { type: 'delete', id: 'missing' },
    { type: 'rename', id: 'missing', name: 'Other name' },
  ]) {
    assert.throws(() => updateLibrary(library, action), Error);
    assert.deepEqual(library, unchanged);
  }
});

test('A full catalog and an empty collection survive a storage round trip', () => {
  const all = updateLibrary(parseLibrary(null), { type: 'favorite', ids: names, add: true });
  const full = updateLibrary(all, create('all-icons', 'Current catalog', names));
  const both = updateLibrary(full, create('project_2', 'Second project'));
  assert.deepEqual(parseLibrary(JSON.stringify(both)), both);
  assert.deepEqual(both.collections[0].icons, names);
  assert.deepEqual(both.favorites, names);
});
