import test from 'node:test';
import assert from 'node:assert/strict';
import { categories, icons, styles } from '../src/index.mjs';
import {
  featured,
  groups,
  ordered,
  parseStyle,
  searchCatalog,
  searchShortcut,
  variants,
} from '../src/lib/catalog.mjs';

const ids = (query, group) => searchCatalog(query, group).items.map((item) => item.id);

for (const [platform, apple, label, aria] of [
  ['MacIntel', true, '⌘ K', 'Meta+K'],
  ['Win32', false, 'Ctrl + K', 'Control+K'],
]) {
  test('Search uses the displayed shortcut on ' + platform, () => {
    const shortcut = searchShortcut(platform);
    assert.equal(shortcut.label, label);
    assert.equal(shortcut.aria, aria);
    const event = { key: 'k', metaKey: apple, ctrlKey: !apple, shiftKey: false, altKey: false };
    assert.ok(shortcut.matches(event));
    assert.ok(shortcut.matches({ ...event, key: 'K' }));
    for (const other of [
      { metaKey: !apple, ctrlKey: apple },
      { metaKey: true, ctrlKey: true },
      { metaKey: false, ctrlKey: false },
      { shiftKey: true },
      { altKey: true },
      { key: 'l' },
      { key: '/', metaKey: false, ctrlKey: false },
    ])
      assert.equal(shortcut.matches({ ...event, ...other }), false);
  });
}

test('A blank search preserves the gallery order and includes every category', () => {
  const { items, counts } = searchCatalog('  ');
  assert.deepEqual(items, ordered);
  assert.equal(counts.all, icons.length);
  assert.deepEqual(Object.keys(counts), Object.keys(groups));
  for (const key of Object.keys(categories)) {
    assert.equal(counts[key], icons.filter((item) => item.group === key).length);
  }
});

test('Search prioritizes exact names, prefixes, whole words, then partial matches', () => {
  assert.deepEqual(ids('MAIL'), [
    'mail', 'mail-open', 'mail-check', 'mail-plus', 'mail-x', 'mail-heart',
    'mail-more', 'mail-unread', 'mailbox', 'paperclip', 'at-sign',
  ]);
  assert.deepEqual(ids('  mail_OPEN '), ids('mail-open'));
  assert.equal(ids('rumah')[0], 'home');
  assert.equal(ids('kucing')[0], 'cat');
  assert.equal(ids('anjing')[0], 'dog');
  assert.ok(ids('kucing').includes('paw-print'));
});

test('All search terms must match regardless of order or language', () => {
  assert.deepEqual(ids('Pembesar  kaca'), ['search', 'zoom-in', 'zoom-out']);
  assert.deepEqual(ids('pengguna INVITE'), ['user-plus']);
  assert.deepEqual(ids('user no-such-word'), []);
});

test('Changing category filters the results without changing the search counts', () => {
  const { items, counts } = searchCatalog('kirim', 'actions');
  assert.deepEqual(
    items.map((item) => item.id),
    ['upload', 'share'],
  );
  assert.deepEqual(counts, searchCatalog('kirim').counts);
  assert.equal(counts.social, 3);
  assert.equal(counts.actions, 2);
  assert.equal(counts.commerce, 5);
  assert.equal(counts.finance, 3);
  assert.equal(counts.all, 13);
  assert.deepEqual(ids('kirim', 'unknown'), ids('kirim'));
  assert.deepEqual(ids('kirim', 'constructor'), ids('kirim'));
});

test('Favorites and collections restrict bilingual results and category counts', () => {
  const saved = new Set(['home', 'user-plus', 'coffee']);
  const all = searchCatalog('', 'all', saved);
  assert.equal(all.counts.all, 3);
  assert.equal(all.counts.food, 1);
  assert.deepEqual(
    searchCatalog('kopi', 'food', saved).items.map((i) => i.id),
    ['coffee'],
  );
  assert.deepEqual(
    searchCatalog('pengguna invite', 'all', saved).items.map((i) => i.id),
    ['user-plus'],
  );
  assert.deepEqual(searchCatalog('kopi', 'social', saved).items, []);
  assert.equal(searchCatalog('home', 'all', new Set()).counts.all, 0);
  assert.equal(searchCatalog().items.length, icons.length);
});

test('No matches return an empty list and counts of zero', () => {
  const { items, counts } = searchCatalog('nonexistent-icon');
  assert.deepEqual(items, []);
  assert.deepEqual(Object.keys(counts), Object.keys(groups));
  assert.ok(Object.values(counts).every((value) => value === 0));
});

test('Only supported URL styles override the outline default', () => {
  assert.deepEqual(Object.keys(variants), styles);
  for (const style of styles) assert.equal(parseStyle(style), style);
  for (const value of [null, undefined, '', 'Solid', 'toString', 'invalid']) {
    assert.equal(parseStyle(value), 'outline');
  }
});

test('English and Indonesian queries find the same top icon in the original categories', () => {
  for (const [group, id, translation] of [
    ['general', 'home', 'rumah'],
    ['actions', 'download', 'unduh'],
    ['navigation', 'arrow-left', 'panah kiri'],
    ['social', 'user', 'pengguna'],
    ['files', 'file-text', 'berkas teks'],
    ['media', 'camera', 'kamera'],
    ['commerce', 'wallet', 'dompet'],
    ['system', 'keyboard', 'papan ketik'],
  ]) {
    for (const query of [id, translation]) {
      assert.equal(ids(query)[0], id);
      assert.equal(ids(query, group)[0], id);
    }
  }
});

test('Expanded sets are searchable in Indonesian and English, including on the home page', () => {
  for (const [group, id, query] of [
    ['transport', 'plane', 'pesawat terbang'],
    ['food', 'coffee', 'kopi'],
    ['education', 'graduation-cap', 'wisuda'],
    ['weather', 'cloud-sun', 'cerah berawan'],
  ]) {
    assert.equal(ids(id)[0], id);
    assert.equal(ids(query)[0], id);
    assert.equal(ids(query, group)[0], id);
    assert.ok(featured.some((item) => item.group === group));
    assert.deepEqual(
      ids('', group),
      ordered.filter((item) => item.group === group).map((item) => item.id),
    );
  }
});

test('The expanded library supports mixed-language searches in all categories', () => {
  const examples = [
    ['general', 'calendar-plus', 'jadwal add'],
    ['actions', 'plus-circle', 'tambah circle'],
    ['navigation', 'arrow-down-left', 'panah left'],
    ['social', 'user-minus', 'hapus member'],
    ['files', 'file-check', 'berkas approved'],
    ['media', 'play-circle', 'putar audio'],
    ['commerce', 'shopping-bag-add', 'pesanan add'],
    ['system', 'shield-check', 'keamanan verified'],
    ['transport', 'helicopter', 'udara flight'],
    ['food', 'banana', 'buah yellow'],
    ['education', 'library-books', 'perpustakaan reading'],
    ['weather', 'full-moon', 'purnama moon'],
    ['developer', 'browser-code', 'peramban source'],
    ['ai', 'scan-barcode', 'batang scanner'],
    ['health', 'medical-cross', 'apotek emergency'],
    ['finance', 'pound', 'inggris currency'],
    ['property', 'skyscraper', 'pencakar tower'],
    ['sports', 'chess-king', 'catur king'],
    ['nature', 'cat', 'kucing pet'],
    ['design', 'text-bold', 'tebal font'],
  ];
  assert.deepEqual(examples.map(([group]) => group), Object.keys(categories));
  for (const [group, id, query] of examples) {
    assert.equal(ids(id)[0], id);
    assert.ok(ids(query, group).includes(id), query);
  }
});

test('New categories resolve their own symbols, exact IDs and Indonesian search terms', () => {
  for (const [group, id, query] of [
    ['developer', 'code', 'kode pemrograman'],
    ['ai', 'robot', 'kecerdasan buatan'],
    ['health', 'heartbeat', 'detak jantung'],
    ['finance', 'stock', 'saham'],
    ['property', 'building', 'gedung kantor'],
    ['sports', 'football', 'sepak bola'],
    ['nature', 'mountain', 'gunung'],
    ['design', 'vector', 'vektor'],
  ]) {
    const symbol = categories[group][1];
    assert.equal(ids(symbol, group)[0], symbol);
    assert.equal(ids(id)[0], id);
    assert.equal(ids(query)[0], id);
    assert.equal(ids(query, group)[0], id);
  }
});
