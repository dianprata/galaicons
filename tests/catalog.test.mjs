import test from 'node:test';
import assert from 'node:assert/strict';
import { categories, icons, styles } from '../src/index.mjs';
import { iconFamily } from '../src/lib/related.mjs';
import {
  catalogTypes,
  featured,
  groups,
  missingIconQuery,
  ordered,
  parseCatalogType,
  parseStyle,
  searchCatalog,
  searchShortcut,
  searchSuggestions,
  stylesFor,
  variants,
} from '../src/lib/catalog.mjs';

const ids = (query, group) => searchCatalog(query, group).items.map((item) => item.id);

test('Global search starts with featured icons and preserves the catalog ranking and query', () => {
  for (const query of ['', ' _- ']) {
    assert.deepEqual(searchSuggestions(query), {
      items: featured.slice(0, 6), heading: 'Featured icons', catalogQuery: '',
    });
  }
  for (const query of [' kamera ', 'camra', 'panah', 'keranjang belanja', 'user-plus']) {
    const { items, catalogQuery } = searchSuggestions(query);
    assert.deepEqual(items, searchCatalog(query).items.slice(0, 6));
    assert.equal(catalogQuery, query.trim());
  }
  const total = ids('panah').length;
  assert.ok(total > 6);
  assert.equal(searchSuggestions('panah').heading, `Top 6 of ${total} designs`);
  assert.deepEqual(searchSuggestions('xyzzy1234567'), {
    items: [], heading: 'No icons found', catalogQuery: '',
  });
});

test('A missing icon URL starts a search with the original spelling and suggests the right icon', () => {
  for (const [path, query, expected] of [
    ['/icons/haert/', 'haert', 'heart'],
    ['/icons/arrow-rigth', 'arrow-rigth', 'arrow-right'],
    ['/icons/panha-kiri/index.html', 'panha-kiri', 'arrow-left'],
  ]) {
    const term = missingIconQuery(path);
    assert.equal(term, query);
    assert.equal(searchSuggestions(term).items[0]?.id, expected);
  }
});

test('Only short, single icon slugs can prefill the 404 search', () => {
  const longest = 'a'.repeat(64);
  assert.equal(missingIconQuery('/icons/' + longest), longest);
  assert.equal(missingIconQuery('/icons/file-2/'), 'file-2');
  for (const path of [
    '/katalog', '/categories/haert/', '/icons/', '/icons/index.html', '/icons/haert.svg',
    '/icons/heart/extra/', '/icons/heart%2Fextra/', '/icons/%E0%A4%A/', '/icons/ha--ert/',
    '/icons/-heart/', '/icons/heart-/', '/icons/' + longest + 'a',
  ]) assert.equal(missingIconQuery(path), '', path);
});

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

test('A base icon precedes all names derived from it within each category', () => {
  for (const key of Object.keys(categories)) {
    const list = ids('', key);
    for (const [position, base] of list.entries()) {
      const firstVariant = list.findIndex(id => id.startsWith(base + '-'));
      if (firstVariant !== -1) assert.ok(position < firstVariant, base);
    }
  }
});

test('Default order keeps every icon family together, including alternate names', () => {
  for (const key of Object.keys(categories)) {
    const list = ids('', key);
    for (const [start, id] of list.entries()) {
      const family = iconFamily(id);
      if (family.length < 2 || family[0].id !== id) continue;
      assert.deepEqual(list.slice(start, start + family.length), family.map(item => item.id), id);
    }
  }
});

test('Base icons, variants and opposite directions stay together in the gallery and filters', () => {
  const all = ids('');
  for (const [group, family] of [
    ['arrows', ['arrow-left', 'arrow-right', 'arrow-up', 'arrow-down']],
    ['arrows', ['arrow-up-left', 'arrow-up-right', 'arrow-down-left', 'arrow-down-right']],
    ['arrows', ['arrow-left-circle', 'arrow-right-circle', 'arrow-up-circle', 'arrow-down-circle']],
    ['arrows', ['arrow-up-left-circle', 'arrow-up-right-circle', 'arrow-down-left-circle', 'arrow-down-right-circle']],
    ['arrows', ['arrow-left-square', 'arrow-right-square', 'arrow-up-square', 'arrow-down-square']],
    ['navigation', ['chevron-left', 'chevron-right', 'chevron-up', 'chevron-down']],
    ['navigation', ['chevron-left-circle', 'chevron-right-circle', 'chevron-up-circle', 'chevron-down-circle']],
    ['photography', ['camera', 'camera-plus', 'camera-flash', 'camera-flash-off', 'camera-timer']],
    ['files', [
      'folder', 'folder-open', 'folder-plus', 'folder-minus', 'folder-check', 'folder-x',
      'folder-heart', 'folder-download', 'folder-upload', 'folder-lock',
    ]],
    ['finance', ['wallet', 'wallet-add', 'wallet-remove', 'wallet-send', 'wallet-receive']],
    ['transport', ['parking', 'parking-off', 'parking-meter']],
    ['nature', ['tree', 'pine-tree', 'palm-tree', 'tree-stump', 'tree-rings', 'tree-root']],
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
  assert.deepEqual(ids('dompet'), [
    'wallet', 'wallet-add', 'wallet-remove', 'wallet-send', 'wallet-receive',
    'wallet-lock', 'wallet-history', 'wallet-low', 'wallets',
  ]);
  assert.deepEqual(ids('MAIL'), [
    'mail', 'mail-open', 'mail-plus', 'mail-check', 'mail-x', 'mail-heart',
    'mail-unread', 'mail-more', 'mail-minus', 'mail-alert', 'mail-star', 'mail-search',
    'mail-lock', 'mail-clock', 'mail-send', 'mail-download', 'mail-edit', 'mail-off',
    'mailbox', 'user-mail', 'paperclip', 'at-sign', 'voicemail',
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

test('Every exact icon ID still wins over aliases and spelling corrections', () => {
  for (const { id } of ordered) assert.equal(ids(id)[0], id, id);
});

test('Direct translations win without hiding longer English names', () => {
  for (const [word, expected, longer] of [
    ['donat', 'doughnut', 'donation'],
    ['sate', 'satay', 'satellite'],
    ['photo', 'image', 'photo-album'],
    ['loading', 'loader', 'loading-dock'],
    ['pagi', 'sunrise', 'pagination'],
  ]) {
    const matches = ids(word);
    assert.equal(matches[0], expected, word);
    assert.ok(matches.includes(longer), word);
    assert.equal(ids(longer)[0], longer);
  }
});

test('Bilingual aliases work on their own and alongside other search terms', () => {
  for (const [query, canonical] of [
    ['handphone', 'smartphone'], ['hp', 'smartphone'], ['  CELL_phone ', 'smartphone'],
    ['telpon', 'telepon'], ['tong sampah', 'trash'], ['trash can', 'trash'],
    ['raket bulutangkis', 'raket bulu tangkis'],
    ['qrcode', 'qr code'], ['E-mail', 'email'], ['café', 'cafe'],
  ]) assert.deepEqual(ids(query), ids(canonical), query);
  assert.deepEqual(ids('hp tambah'), ['smartphone-plus']);
  assert.deepEqual(ids('telpon masuk'), ['phone-incoming']);
  assert.deepEqual(ids('hapus tong sampah'), ['trash', 'trash-empty', 'trash-clock']);
});

test('Short terms do not match incidental fragments inside other words', () => {
  for (const query of ['Wi-Fi', 'WI_FI', 'wi‑fi', 'wi fi']) {
    assert.deepEqual(ids(query), [
      'wifi', 'wifi-low', 'wifi-medium', 'wifi-off', 'wifi-lock', 'wifi-check',
      'wifi-x', 'wifi-plus', 'wifi-alert', 'wifi-search', 'wifi-router', 'smart-tv',
    ], query);
  }
  assert.deepEqual(ids('wi fi router'), ['wifi-router']);
  assert.deepEqual(ids('Wi-Fi TV'), ['smart-tv']);
  assert.ok(!ids('ai').includes('train'));
  assert.deepEqual(ids('ram'), ['ram']);
  assert.deepEqual(ids('tv'), ['smart-tv', 'remote-control', 'cast']);
  assert.ok(ids('ai').includes('robot'));
  assert.equal(ids('kam')[0], 'camera');
});

test('Shopping phrases lead with the cart family and retain other relevant matches', () => {
  for (const query of ['shopping cart', 'keranjang belanja', 'belanja keranjang']) {
    assert.deepEqual(ids(query).slice(0, 5), ['cart', 'cart-add', 'cart-remove', 'cart-check', 'cart-clear']);
  }
  assert.ok(ids('keranjang belanja').includes('shopping-basket'));
});

test('Missing, repeated, swapped or mistyped letters recover names and translations', () => {
  for (const [query, canonical] of [
    ['camra', 'camera'], ['kamra', 'kamera'], ['panha', 'panah'], ['arow', 'arrow'],
    ['hmoe', 'home'], ['serach', 'search'], ['kpoi', 'kopi'], ['cofee', 'coffee'],
    ['kucingg', 'kucing'], ['wiffi', 'wifi'], ['cameta', 'camera'],
  ]) assert.deepEqual(ids(query), ids(canonical), query);
});

test('Spelling corrections keep all terms and search globally with matching counts', () => {
  assert.deepEqual(ids('kamra add'), ['camera-plus', 'video-plus']);
  assert.deepEqual(ids('camra plsu'), ['camera-plus', 'video-plus']);
  assert.deepEqual(ids('tong smapah'), ['trash', 'trash-restore', 'trash-x', 'trash-empty', 'trash-clock']);
  assert.deepEqual(searchCatalog('panha kiri', 'users', new Set()), searchCatalog('panah kiri'));
  // "filz" could be either file or film. Short and ambiguous words are not guessed.
  for (const query of ['filz', 'wfi', 'camra zz', 'camera no-such-word', 'z'.repeat(1000)]) {
    assert.deepEqual(ids(query), [], query);
  }
});

test('Specific translations beat incidental keywords even outside the selected category', () => {
  const books = ids('buku', 'finance');
  assert.deepEqual(books, ids('buku'));
  assert.deepEqual(books.slice(0, 3), ['book', 'book-open', 'book-audio']);
  assert.ok(books.includes('checkbook'));
  for (const [term, id] of [
    ['pesan', 'chat'], ['matahari', 'sun'], ['bulan', 'moon'], ['lokasi', 'location'],
    ['pembayaran', 'wallet'], ['keranjang', 'cart'], ['pesawat', 'plane'], ['sepeda', 'bicycle'],
  ]) assert.equal(ids(term)[0], id, term);
});

test('Interface, editing, people and file searches work in English and Indonesian', () => {
  for (const [english, indonesian, expected] of [
    ['toggle on', 'sakelar aktif', 'toggle-right'],
    ['open left panel', 'buka panel kiri', 'panel-left-open'],
    ['numbered list', 'daftar bernomor', 'list-ordered'],
    ['history', 'riwayat', 'history'],
    ['duplicate', 'duplikat', 'duplicate'],
    ['restore trash', 'pulihkan sampah', 'trash-restore'],
    ['search user', 'cari pengguna', 'user-search'],
    ['switch account', 'ganti akun', 'users-switch'],
    ['pdf document', 'berkas pdf', 'file-pdf'],
    ['signature', 'tanda tangan', 'file-signature'],
    ['shared folder', 'folder bersama', 'folder-share'],
  ]) {
    for (const term of [english, indonesian]) assert.equal(ids(term)[0], expected, term);
  }
});

test('Security, connectivity, business and chart terms work in both searches', () => {
  for (const [id, ...terms] of [
    ['passkey', 'pass key', 'kunci sandi'],
    ['security-key', 'hardware token', 'kunci keamanan'],
    ['otp', 'one time password', 'kode verifikasi'],
    ['two-factor', '2FA', '2-FA', 'verifikasi dua langkah'],
    ['password', 'kata sandi', 'sandi'],
    ['password-reset', 'forgot password', 'lupa kata sandi'],
    ['shield-lock', 'perisai gembok'],
    ['lock-check', 'gembok centang'],
    ['fingerprint-check', 'sidik jari terverifikasi'],
    ['wifi-off', 'Wi-Fi off', 'wifi mati'],
    ['bluetooth-off', 'bluetooth mati'],
    ['signal-low', 'sinyal lemah'],
    ['network', 'jaringan'],
    ['cable', 'kabel'],
    ['esim', 'e-SIM', 'kartu digital'],
    ['screen-share', 'berbagi layar'],
    ['contract', 'kontrak'],
    ['kanban', 'kanban board', 'papan tugas'],
    ['gantt', 'Gantt chart', 'diagram Gantt'],
    ['chart-bar-stacked', 'stacked bar chart', 'diagram batang bertumpuk'],
    ['chart-radar', 'radar chart', 'grafik radar'],
    ['chart-heatmap', 'peta panas'],
  ]) {
    for (const query of [id, ...terms]) {
      assert.equal(ids(query)[0], id, query);
      assert.equal(searchSuggestions(query).items[0]?.id, id, query);
    }
  }
});

test('Catalog and global search agree on new subjects in English and Indonesian', () => {
  for (const [id, english, indonesian] of [
    ['home-search', 'search home', 'cari beranda'],
    ['database-lock', 'database lock', 'kunci basis data'],
    ['user-mail', 'user mail', 'surel pengguna'],
    ['office-chair', 'office chair', 'kursi kantor'],
    ['chart-histogram', 'histogram', 'grafik histogram'],
    ['chat-pin', 'pin message', 'sematkan pesan'],
    ['phone-missed', 'missed call', 'panggilan tak terjawab'],
    ['microphone-off', 'muted microphone', 'mikrofon mati'],
    ['map-layers', 'map layers', 'lapisan peta'],
    ['map-search', 'map search', 'cari peta'],
    ['plane-takeoff', 'flight departure', 'pesawat lepas landas'],
    ['train-ticket', 'train ticket', 'tiket kereta'],
    ['ai-agent', 'AI agent', 'agen AI'],
    ['robot-thinking', 'robot thinking', 'robot berpikir'],
    ['gamepad', 'game controller', 'stik game'],
    ['accessibility', 'accessibility', 'aksesibilitas'],
    ['text-to-speech', 'screen reader', 'teks ke suara'],
    ['calendar-month', 'monthly calendar', 'kalender bulanan'],
    ['face-love', 'heart eyes', 'emoji cinta'],
    ['t-shirt', 'shirt', 'baju kaos'],
  ]) {
    for (const query of [english, indonesian]) {
      assert.equal(ids(query)[0], id, query);
      assert.equal(searchSuggestions(query).items[0]?.id, id, query);
    }
  }
});

test('Search spans every category and preserves global ranking and counts', () => {
  const { items, counts } = searchCatalog('kirim', 'actions');
  assert.deepEqual(items.map((item) => item.id), ids('kirim'));
  assert.equal(items.length, counts.all);
  assert.deepEqual(counts, searchCatalog('kirim').counts);
  assert.equal(counts.communication, 5);
  assert.equal(counts.actions, 3);
  assert.equal(counts.shopping, 16);
  assert.equal(counts.finance, 3);
  assert.equal(counts.maps, 1);
  assert.equal(counts.business, 1);
  assert.equal(counts.developer, 1);
  assert.equal(counts.general, 1);
  assert.equal(counts.all, 31);
  assert.deepEqual(ids('kirim', 'unknown'), ids('kirim'));
  assert.deepEqual(ids('kirim', 'constructor'), ids('kirim'));
});

test('The catalog can distinguish a global search from a filtered view even with zero results', () => {
  const none = new Set();
  for (const query of ['kamera', 'no-such-icon']) {
    const { items, searching } = searchCatalog(query, 'finance', none);
    assert.equal(searching, true);
    assert.equal(items[0]?.id, query === 'kamera' ? 'camera' : undefined);
  }
  assert.equal(searchCatalog(' _- ', 'finance', none).searching, false);
});

test('Search ignores favorites and collections, even empty ones and combined filters', () => {
  for (const query of ['camera', 'kopi', 'pengguna INVITE', '  mail_OPEN ', 'dompet']) {
    const expected = searchCatalog(query);
    assert.ok(expected.items.length, query);
    for (const saved of [new Set(), new Set(['home', 'wallet-add'])]) {
      for (const group of ['all', 'users']) {
        const { items, counts } = searchCatalog(query, group, saved);
        assert.deepEqual(items, expected.items, query);
        assert.deepEqual(counts, expected.counts, query);
      }
    }
  }
});

test('Clearing the search restores category and saved icons in catalog order', () => {
  const saved = new Set(['coffee', 'user-plus', 'home']);
  assert.equal(searchCatalog('camera', 'users', saved).items[0]?.id, 'camera');
  for (const query of ['', '   ', '-', '_', ' -_  ']) {
    const { items, counts } = searchCatalog(query, 'users', saved);
    assert.deepEqual(items.map((item) => item.id), ['user-plus']);
    assert.equal(counts.all, 3);
    assert.equal(counts.food, 1);
    assert.equal(counts.users, 1);
    assert.equal(counts.photography, 0);
    assert.deepEqual(searchCatalog(query, 'all', saved).items.map((item) => item.id), [
      'home', 'user-plus', 'coffee',
    ]);
    assert.deepEqual(ids(query, 'users'), ids('', 'users'));
    assert.equal(searchCatalog(query, 'all', new Set()).counts.all, 0);
  }
  assert.equal(searchCatalog().items.length, icons.length);
});

test('No matches return an empty list and counts of zero regardless of filters', () => {
  for (const result of [
    searchCatalog('nonexistent-icon'),
    searchCatalog('nonexistent-icon', 'users', new Set(['user-plus'])),
  ]) {
    assert.deepEqual(result.items, []);
    assert.deepEqual(Object.keys(result.counts), Object.keys(groups));
    assert.ok(Object.values(result.counts).every((value) => value === 0));
  }
});

test('All types is a catalog filter only and keeps each design in style order', () => {
  assert.deepEqual(Object.keys(catalogTypes), ['all', ...styles]);
  for (const value of [null, undefined, '', 'all']) {
    assert.equal(parseCatalogType(value), 'all');
    assert.deepEqual(stylesFor(parseCatalogType(value)), styles);
    assert.equal(parseStyle(value), 'outline');
  }
  for (const value of styles) assert.deepEqual(stylesFor(parseCatalogType(value)), [value]);
  for (const value of ['Solid', 'invalid', 'toString']) assert.equal(parseCatalogType(value), 'outline');
  const { items } = searchCatalog('kamera', 'users', new Set());
  const matches = items.flatMap(({ id }) => stylesFor('all').map((style) => style + '/' + id));
  assert.deepEqual(matches.slice(0, 3), ['outline/camera', 'solid/camera', 'two-tone/camera']);
  assert.equal(new Set(matches).size, items.length * styles.length);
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
    ['general', 'form-submit', 'kirim formulir'],
    ['navigation', 'swipe-left', 'geser ke kiri'],
    ['datetime', 'world-clock', 'jam dunia'],
    ['notifications', 'do-not-disturb', 'jangan ganggu'],
    ['design', 'line-dashed', 'garis putus-putus'],
    ['actions', 'download', 'unduh'],
    ['arrows', 'arrow-left', 'panah kiri'],
    ['users', 'user', 'pengguna'],
    ['files', 'file-text', 'berkas teks'],
    ['photography', 'camera', 'kamera'],
    ['photography', 'image-resize', 'ubah ukuran gambar'],
    ['media', 'screen-record', 'rekam layar'],
    ['audio', 'noise-cancellation', 'peredam bising'],
    ['audio', 'angklung', 'alat musik bambu'],
    ['finance', 'wallet', 'dompet'],
    ['shopping', 'sold-out', 'stok habis'],
    ['shopping', 'free-shipping', 'gratis ongkir'],
    ['finance', 'installments', 'cicilan'],
    ['business', 'job-interview', 'wawancara kerja'],
    ['food', 'satay', 'sate'],
    ['food', 'nasi-tumpeng', 'nasi tumpeng'],
    ['property', 'hammer', 'palu'],
    ['education', 'teacher', 'guru'],
    ['animals', 'horse', 'kuda'],
    ['animals', 'elephant', 'gajah'],
    ['nature', 'rice-terraces', 'sawah terasering'],
    ['nature', 'rafflesia', 'bunga rafflesia'],
    ['health', 'blood-pressure-monitor', 'tensimeter'],
    ['sports', 'badminton-racket', 'raket bulu tangkis'],
    ['devices', 'keyboard', 'papan ketik'],
  ]) {
    for (const query of [id, translation]) {
      const hit = searchSuggestions(query).items[0];
      assert.equal(hit?.id, id, query);
      assert.equal(hit.group, group, query);
      assert.equal(ids(query)[0], id, query);
      assert.equal(ids(query, group)[0], id, query);
    }
  }
});

test('Featured categories support Indonesian and English searches in the catalog', () => {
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
