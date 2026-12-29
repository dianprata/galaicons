const featuredIds = [
  'home',
  'heart',
  'camera',
  'bell',
  'coffee',
  'chat',
  'plane',
  'sparkles',
  'compass',
  'headphones',
  'calendar',
  'gift',
  'cloud-sun',
  'folder',
  'school',
  'globe',
];

const normalize = (value) =>
  value
    .toLowerCase()
    .normalize('NFKD')
    .replace(/\p{M}+/gu, '')
    .replace(/[\p{Pd}_\s]+/gu, ' ')
    .trim();

// Resolve common spellings and phrases as a unit. "wi fi" should not find
// "winner first", and "tong sampah" should still work alongside "hapus".
const aliases = new Map(Object.entries({
  bulutangkis: 'bulu tangkis',
  'wi fi': 'wifi', 'e mail': 'email', 'surat elektronik': 'email', qrcode: 'qr code',
  'e sim': 'esim', 'pass key': 'passkey', '2 fa': 'two factor', '2fa': 'two factor',
  'hand phone': 'smartphone', handphone: 'smartphone', hp: 'smartphone', hape: 'smartphone',
  'cell phone': 'smartphone', cellphone: 'smartphone', 'mobile phone': 'smartphone',
  'telepon seluler': 'smartphone', telpon: 'telepon', telefon: 'telepon', telp: 'telepon',
  'tong sampah': 'trash', 'tempat sampah': 'trash', 'keranjang sampah': 'trash',
  'trash can': 'trash', 'garbage can': 'trash', 'garbage bin': 'trash',
  'recycle bin': 'trash', trashcan: 'trash', dustbin: 'trash', garbage: 'trash',
  checkmark: 'check', 'check mark': 'check', 'tanda centang': 'check',
  'sign in': 'log in', 'sign out': 'log out', signin: 'log in', signout: 'log out',
  'pengguna baru': 'user plus', 'direct message': 'chat', 'pesan langsung': 'chat',
  unduhan: 'unduh', unggahan: 'unggah', pembelian: 'purchase', markah: 'bookmark',
}));

function resolveAliases(words) {
  const result = [];
  for (let i = 0; i < words.length; i++) {
    const word = words[i];
    const pair = i + 1 < words.length && aliases.get(word + ' ' + words[i + 1]);
    result.push(pair || aliases.get(word) || word);
    if (pair) i++;
  }
  return result.join(' ');
}

// Break keyword ties independently of the sidebar order. For example, both
// book and checkbook match "buku". Only promote icons that already matched.
const primaryNames = new Map(Object.entries({
  daftar: 'list', favorit: 'heart', lainnya: 'more',
  riwayat: 'history', duplikat: 'duplicate',
  tambah: 'plus', kurang: 'minus', hapus: 'trash', peringatan: 'alert', pengingat: 'bell',
  alamat: 'location', lokasi: 'location', navigasi: 'navigation', arah: 'compass',
  pengguna: 'user', 'kode verifikasi': 'otp', 'garis putus putus': 'line-dashed',
  'pin message': 'chat-pin', 'sematkan pesan': 'chat-pin',
  pesan: 'chat', teman: 'users', dokumen: 'file', arsip: 'archive', buku: 'book',
  'mode malam': 'camera-night', 'lensa kamera': 'camera-lens',
  kamera: 'camera', panah: 'arrow', kirim: 'send', simpan: 'save', toko: 'store', add: 'plus',
  telepon: 'phone', ponsel: 'smartphone', 'pin lokasi': 'location',
  'shopping cart': 'cart', 'keranjang belanja': 'cart', 'belanja keranjang': 'cart',
  matahari: 'sun', siang: 'sun', bulan: 'moon', malam: 'moon', angin: 'wind', kabut: 'fog',
  petir: 'lightning', warna: 'palette', lampu: 'light-bulb', lagu: 'music',
  'stok habis': 'sold-out', kurir: 'courier', shirt: 't-shirt', 'kartu digital': 'esim',
  saham: 'stock', cicilan: 'installments',
  keranjang: 'cart', pasar: 'store', pembayaran: 'wallet', saldo: 'wallet',
  koin: 'coins', persen: 'percent', grafik: 'chart-bar',
  gembok: 'lock', kunci: 'lock', terkunci: 'lock', privasi: 'shield',
  sandi: 'password', 'kata sandi': 'password', 'kunci sandi': 'passkey', 'kunci keamanan': 'security-key',
  kontrak: 'contract', sinyal: 'signal-bars', 'sinyal lemah': 'signal-low', 'sinyal sedang': 'signal-medium',
  internet: 'globe', jaringan: 'network', nirkabel: 'wifi', kabel: 'cable', listrik: 'plug',
  kode: 'code', pemrograman: 'code', 'kecerdasan buatan': 'robot',
  vektor: 'vector', peta: 'map', aksesibilitas: 'accessibility', lampiran: 'paperclip',
  histogram: 'chart-histogram', 'grafik histogram': 'chart-histogram', 'robot berpikir': 'robot-thinking',
  'missed call': 'phone-missed', 'panggilan tak terjawab': 'phone-missed',
  'jam tangan': 'wristwatch', 'cari peta': 'map-search',
  pesawat: 'plane', sepeda: 'bicycle', daun: 'leaf', obat: 'pill', apotek: 'pharmacy',
  gajah: 'elephant', kuda: 'horse', sapi: 'cow', babi: 'pig', gua: 'cave', dokter: 'doctor',
  bambu: 'bamboo', pohon: 'tree', bantuan: 'help', informasi: 'info', klik: 'cursor-click',
  foto: 'image', jam: 'clock', waktu: 'clock', stetoskop: 'stethoscope', sawah: 'rice-terraces',
  sate: 'satay', pagi: 'sunrise', loading: 'loader', notification: 'bell', sepatu: 'running-shoe',
  tirai: 'curtains', palu: 'hammer', guru: 'teacher', selotip: 'adhesive-tape',
  meja: 'desk', cermin: 'mirror', donat: 'doughnut', jagung: 'corn',
  audio: 'music', song: 'music', photo: 'image', privacy: 'shield',
}));

/**
 * @template {SearchItem} T
 * @param {{item: T, name: string, terms: string}[]} index
 * @param {string} query
 */
function rankedMatches(index, query) {
  const primary = primaryNames.get(query);
  const phrase = ' ' + query + ' ';
  // Match short fragments at word boundaries, and common abbreviations as
  // whole tokens so searching "ai" doesn't include "train" or "airplane".
  const words = query.split(' ');
  const patterns = words.map(word => {
    if (/^(ai|ar|vr|qr|ui|pc|id|ac|up|in|on|x|ram|tv)$/.test(word)) return ' ' + word + ' ';
    return word.length < 3 ? ' ' + word : word;
  });
  // Each match is scored once. Buckets preserve family order within ties.
  const prefixes = words.map(word => ' ' + word);
  const tokens = prefixes.map(prefix => prefix + ' ');
  /** @type {T[][]} */
  const [exact, translated, variants, names, preferred, leading, whole, partial, embedded] =
    Array.from({ length: 9 }, () => []);
  for (const { item, name, terms } of index) {
    if (!patterns.every(word => terms.includes(word))) continue;
    if (name === query) exact.push(item);
    // "donat" means doughnut, even though "donation" starts with those letters.
    else if (item.id === primary) translated.push(item);
    else if (name.startsWith(query + ' ')) variants.push(item);
    else if (name.startsWith(query)) names.push(item);
    else if (primary && item.id.startsWith(primary + '-')) preferred.push(item);
    // A phrase starting the keyword list is a translation like "pesawat terbang".
    // Later words in the list may be independent tags in either order.
    else if (words.length > 1 && terms.startsWith(phrase, name.length + 1)) leading.push(item);
    else if (tokens.every(token => terms.includes(token))) whole.push(item);
    else if (prefixes.every(prefix => terms.includes(prefix))) partial.push(item);
    else embedded.push(item);
  }
  const items = exact.concat(translated, variants, names, preferred, leading, whole, partial, embedded);
  return { items, hasPrefix: items.length > embedded.length };
}

// One missing/extra letter or an adjacent swap outranks a substitution.
// Stop at the first mismatch instead of building an edit-distance matrix.
function editCost(a, b) {
  if (a.length < b.length) return editCost(b, a);
  if (a.length > b.length + 1) return Infinity;
  let i = 0;
  while (i < b.length && a[i] === b[i]) i++;
  if (a.length !== b.length) return a.slice(i + 1) === b.slice(i) ? 1 : Infinity;
  if (a[i] === b[i + 1] && a[i + 1] === b[i] && a.slice(i + 2) === b.slice(i + 2)) return 1;
  return a.slice(i + 1) === b.slice(i + 1) ? 2 : Infinity;
}

/** @typedef {{ id: string, group: string, keywords: string }} SearchItem */

/**
 * Share ranking and typo correction between the full gallery and the compact
 * search data. Results refer to the original objects, in their catalog order.
 * @template {SearchItem} T
 * @param {readonly T[]} ordered
 * @param {Record<string, unknown>} categories
 */
export function createSearch(ordered, categories) {
  const byName = new Map(ordered.map(item => [item.id, item]));
  /** @type {T[]} */
  const featured = [];
  for (const id of featuredIds) {
    const item = byName.get(id);
    if (item) featured.push(item);
  }
  const groupKeys = ['all', ...Object.keys(categories)];

  // Visiting a page or opening an empty search should not index the catalog.
  /** @type {ReturnType<typeof buildIndex> | undefined} */
  let index;
  function buildIndex() {
    return ordered.map((item) => {
      const name = normalize(item.id);
      return { item, name, terms: ' ' + name + ' ' + normalize(item.keywords) + ' ' };
    });
  }

  let vocabulary;
  function correct(word) {
    if (!/^[a-z]{4,24}$/.test(word)) return word;
    if (!vocabulary) {
      vocabulary = new Set();
      for (const { terms } of index) for (const term of terms.split(' ')) vocabulary.add(term);
      for (const alias of aliases.keys()) for (const part of alias.split(' ')) vocabulary.add(part);
    }
    if (vocabulary.has(word)) return word;
    // A partially typed alias, e.g. "handph", takes priority over guessing a typo.
    for (const alias of aliases.keys()) {
      if (!alias.includes(' ') && alias.startsWith(word)) return alias;
    }
    let best = Infinity;
    let result = word;
    for (const candidate of vocabulary) {
      if (candidate.length < 4 || Math.abs(candidate.length - word.length) > 1) continue;
      const cost = editCost(word, candidate);
      if (!Number.isFinite(cost)) continue;
      const primary = byName.has(candidate) || primaryNames.has(candidate);
      if (cost === 2 && word.length === 4 && !primary) continue;
      const score = 2 * cost + (primary ? 0 : 1);
      if (score < best) {
        best = score;
        result = candidate;
      } else if (score === best) {
        // Equally plausible spellings are too ambiguous to autocorrect.
        result = word;
      }
    }
    return result;
  }

  function search(text) {
    index ??= buildIndex();
    const words = text.split(' ');
    const query = resolveAliases(words);
    const direct = rankedMatches(index, query);
    // Retry misses and isolated mid-word hits like "kpoi" in "breakpoint".
    // Never correct an exact name, a prefix being typed or a matching phrase.
    if (direct.hasPrefix || (direct.items.length && words.length > 1) || words.length > 8)
      return direct.items;
    const corrected = resolveAliases(words.map(correct));
    if (corrected === query) return direct.items;
    const retry = rankedMatches(index, corrected);
    return retry.items.length ? retry.items : direct.items;
  }

  /** A short list of designs, with the same ranking as the full catalog. */
  function searchSuggestions(query = '') {
    const text = normalize(query);
    const matches = text ? search(text) : featured;
    const items = matches.slice(0, 6);
    const total = matches.length;
    let heading = total === 1 ? '1 design' : `${total} designs`;
    if (!text) heading = 'Featured icons';
    else if (!total) heading = 'No icons found';
    else if (total > items.length) heading = `Top ${items.length} of ${total} designs`;
    return { items, heading, catalogQuery: text && total ? query.trim() : '' };
  }

  /** @param {string} query @param {string} group @param {ReadonlySet<string> | null} visible */
  function searchCatalog(query = '', group = 'all', visible = null) {
    const text = normalize(query);
    // Search the full index. Saved lists and categories only narrow browsing.
    const matches = text ? search(text) : visible ? ordered.filter(item => visible.has(item.id)) : ordered;

    // Count all matches before applying the browsing category.
    const counts = Object.fromEntries(groupKeys.map((key) => [key, 0]));
    counts.all = matches.length;
    const category = !text && Object.hasOwn(categories, group) ? group : 'all';
    const items = [];
    for (const item of matches) {
      counts[item.group]++;
      if (category === 'all' || item.group === category) items.push(item);
    }
    return { items, counts, searching: Boolean(text) };
  }

  return { featured, searchSuggestions, searchCatalog };
}
