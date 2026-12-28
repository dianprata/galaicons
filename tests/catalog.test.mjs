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

test('The landing page keeps all 16 featured icons in their original order', () => {
  assert.deepEqual(featured.map((item) => item.id), [
    'home', 'heart', 'camera', 'bell', 'coffee', 'chat', 'plane', 'sparkles',
    'compass', 'headphones', 'calendar', 'gift', 'cloud-sun', 'folder', 'school', 'globe',
  ]);
});

test('The full gallery follows category order and filtering preserves each group intact', () => {
  const { items, counts } = searchCatalog('  ');
  assert.deepEqual(items, ordered);
  assert.equal(counts.all, icons.length);
  assert.deepEqual(new Set(items.map((item) => item.id)), new Set(icons.map((item) => item.id)));
  assert.deepEqual(Object.keys(counts), Object.keys(groups));
  let offset = 0;
  for (const key of Object.keys(categories)) {
    const category = searchCatalog('', key).items;
    assert.equal(category.length, counts[key], key);
    assert.equal(counts[key], icons.filter((item) => item.group === key).length, key);
    assert.ok(category.every((item) => item.group === key), key);
    assert.deepEqual(category, items.slice(offset, offset + category.length), key);
    offset += category.length;
  }
  assert.equal(offset, items.length);
});

test('A base icon leads its family within each category', () => {
  for (const key of Object.keys(categories)) {
    const list = ids('', key);
    for (const [position, base] of list.entries()) {
      // Directional arrows come in sets of four, grouped by shape.
      if (base.startsWith('arrow-')) continue;
      const variants = list.filter((id) => id.startsWith(base + '-'));
      if (!variants.length) continue;
      assert.deepEqual(list.slice(position + 1, position + 1 + variants.length), variants, base);
    }
  }
});

test('Base icons, variants and opposite directions stay together in the gallery and filters', () => {
  const all = ids('');
  for (const [group, family] of [
    ['arrows', ['arrow-left', 'arrow-right', 'arrow-up', 'arrow-down']],
    ['arrows', ['arrow-up-left', 'arrow-up-right', 'arrow-down-left', 'arrow-down-right']],
    ['photography', ['camera', 'camera-plus', 'camera-flash', 'camera-timer']],
    ['files', [
      'folder', 'folder-open', 'folder-plus', 'folder-minus', 'folder-check', 'folder-x',
      'folder-heart', 'folder-download', 'folder-upload', 'folder-lock',
    ]],
    ['finance', ['wallet', 'wallet-add', 'wallet-remove', 'wallet-send', 'wallet-receive']],
    ['charts', ['trending-up', 'trending-down']],
  ]) {
    for (const list of [all, ids('', group)]) {
      const start = list.indexOf(family[0]);
      assert.ok(start >= 0, family[0]);
      assert.deepEqual(list.slice(start, start + family.length), family);
    }
  }
  const charts = ids('', 'charts').filter((id) => id.startsWith('chart-'));
  assert.deepEqual(charts, all.filter((id) => id.startsWith('chart-')));
  assert.ok(charts.includes('chart-bar') && charts.includes('chart-line'));
  const first = all.indexOf(charts[0]);
  assert.deepEqual(all.slice(first, first + charts.length), charts);
  // Cloud storage and weather variants meet at the category boundary.
  const clouds = all.filter((id) => id === 'cloud' || id.startsWith('cloud-'));
  assert.deepEqual(all.slice(all.indexOf('cloud'), all.indexOf('cloud') + clouds.length), clouds);
});

test('Search keeps direct variants ahead of similar prefixes and keyword matches', () => {
  assert.deepEqual(ids('book').slice(0, 3), ['book', 'book-open', 'book-audio']);
  assert.deepEqual(ids('car').slice(0, 3), ['car', 'car-key', 'car-battery']);
  assert.deepEqual(ids('dompet'), ['wallet', 'wallet-add', 'wallet-remove', 'wallet-send', 'wallet-receive']);
  assert.deepEqual(ids('MAIL'), [
    'mail', 'mail-open', 'mail-plus', 'mail-check', 'mail-x', 'mail-heart',
    'mail-unread', 'mail-more', 'mailbox', 'paperclip', 'at-sign',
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

test('Specific translations beat incidental keywords without bypassing filters', () => {
  assert.deepEqual(ids('buku').slice(0, 3), ['book', 'book-open', 'book-audio']);
  assert.deepEqual(ids('buku', 'finance'), ['checkbook']);
  for (const [term, id] of [
    ['pesan', 'chat'], ['matahari', 'sun'], ['bulan', 'moon'], ['lokasi', 'location'],
    ['pembayaran', 'wallet'], ['keranjang', 'cart'], ['pesawat', 'plane'], ['sepeda', 'bicycle'],
  ]) assert.equal(ids(term)[0], id, term);
});

test('Changing category filters the results without changing the search counts', () => {
  const { items, counts } = searchCatalog('kirim', 'actions');
  assert.deepEqual(items.map((item) => item.id), ['upload', 'share']);
  assert.deepEqual(counts, searchCatalog('kirim').counts);
  assert.equal(counts.communication, 3);
  assert.equal(counts.actions, 2);
  assert.equal(counts.shopping, 5);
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
  assert.deepEqual(searchCatalog('kopi', 'users', saved).items, []);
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

test('English and Indonesian queries find the same top icon after regrouping', () => {
  for (const [group, id, translation] of [
    ['general', 'home', 'rumah'],
    ['actions', 'download', 'unduh'],
    ['arrows', 'arrow-left', 'panah kiri'],
    ['users', 'user', 'pengguna'],
    ['files', 'file-text', 'berkas teks'],
    ['photography', 'camera', 'kamera'],
    ['finance', 'wallet', 'dompet'],
    ['devices', 'keyboard', 'papan ketik'],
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
  }
});

test('The expanded library supports mixed-language searches in all categories', () => {
  const examples = [
    ['general', 'heart-plus', 'hati add'],
    ['actions', 'plus-circle', 'tambah circle'],
    ['datetime', 'calendar-plus', 'jadwal add'],
    ['notifications', 'bell-check', 'lonceng read'],
    ['arrows', 'arrow-down-left', 'panah left'],
    ['navigation', 'navigation', 'posisi gps'],
    ['maps', 'map', 'peta travel'],
    ['communication', 'chat-heart', 'pesan love'],
    ['users', 'user-minus', 'hapus member'],
    ['emoji', 'face-laugh', 'wajah happy'],
    ['files', 'file-check', 'berkas approved'],
    ['media', 'play-circle', 'putar audio'],
    ['audio', 'music-note', 'nada song'],
    ['photography', 'camera-plus', 'kamera add'],
    ['shopping', 'shopping-bag-add', 'pesanan add'],
    ['business', 'briefcase', 'kantor work'],
    ['charts', 'chart-line', 'grafik growth'],
    ['finance', 'pound', 'inggris currency'],
    ['devices', 'keyboard', 'tombol typing'],
    ['security', 'shield-check', 'keamanan verified'],
    ['connectivity', 'wifi', 'jaringan wireless'],
    ['developer', 'browser-code', 'peramban source'],
    ['ai', 'scan-barcode', 'batang scanner'],
    ['design', 'text-bold', 'tebal font'],
    ['transport', 'helicopter', 'udara flight'],
    ['food', 'banana', 'buah yellow'],
    ['education', 'library-books', 'perpustakaan reading'],
    ['weather', 'full-moon', 'purnama moon'],
    ['health', 'medical-cross', 'apotek emergency'],
    ['property', 'skyscraper', 'pencakar tower'],
    ['sports', 'chess-king', 'catur king'],
    ['nature', 'tree', 'pohon forest'],
    ['animals', 'cat', 'kucing pet'],
  ];
  assert.deepEqual(new Set(examples.map(([group]) => group)), new Set(Object.keys(categories)));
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
