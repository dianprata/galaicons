import { icons, categories, styles } from '../index.mjs';

export const variants = { outline: 'Outline', solid: 'Solid', 'two-tone': 'Two-tone' };
export const catalogTypes = { all: 'All types', ...variants };
export const svgCount = (icons.length * styles.length).toLocaleString('en-US');
export const groups = { all: ['All icons', 'grid'], ...categories };

export const ordered = icons;

const byName = new Map(icons.map((i) => [i.id, i]));
function lookup(name) {
  const item = byName.get(name);
  if (!item) throw new RangeError('Unknown catalog icon: ' + name);
  return item;
}

export const featured = [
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
].map(lookup);

/** @param {unknown} value */
export function parseStyle(value) {
  return value === 'solid' || value === 'two-tone' ? value : 'outline';
}

/** @param {unknown} value */
export function parseCatalogType(value) {
  return value === 'all' || value == null || value === '' ? 'all' : parseStyle(value);
}

/**
 * @param {keyof typeof catalogTypes} type
 * @returns {readonly (keyof typeof variants)[]}
 */
export function stylesFor(type) {
  return type === 'all' ? /** @type {(keyof typeof variants)[]} */ (styles) : [type];
}

export function searchShortcut(platform) {
  const apple = /Mac|iPhone|iPad|iPod/i.test(platform);
  return {
    label: apple ? '⌘ K' : 'Ctrl + K',
    aria: apple ? 'Meta+K' : 'Control+K',
    /** @param {KeyboardEvent} event */
    matches(event) {
      return (
        event.key.toLowerCase() === 'k' &&
        !event.shiftKey &&
        !event.altKey &&
        event.metaKey === apple &&
        event.ctrlKey !== apple
      );
    },
  };
}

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
  'wi fi': 'wifi', 'e mail': 'email', 'surat elektronik': 'email', qrcode: 'qr code',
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
  tambah: 'plus', kurang: 'minus', hapus: 'trash', peringatan: 'alert', pengingat: 'bell',
  alamat: 'location', lokasi: 'location', navigasi: 'navigation', arah: 'compass',
  pesan: 'chat', teman: 'users', dokumen: 'file', arsip: 'archive', buku: 'book',
  kamera: 'camera', panah: 'arrow', kirim: 'send', simpan: 'save', toko: 'store', add: 'plus',
  telepon: 'phone', ponsel: 'smartphone', 'pin lokasi': 'location',
  'shopping cart': 'cart', 'keranjang belanja': 'cart', 'belanja keranjang': 'cart',
  matahari: 'sun', siang: 'sun', bulan: 'moon', malam: 'moon', angin: 'wind', kabut: 'fog',
  petir: 'lightning', warna: 'palette', lampu: 'light-bulb', lagu: 'music',
  keranjang: 'cart', pasar: 'store', pembayaran: 'wallet', saldo: 'wallet',
  koin: 'coins', persen: 'percent', grafik: 'chart-bar',
  gembok: 'lock', kunci: 'lock', terkunci: 'lock', privasi: 'shield',
  internet: 'globe', jaringan: 'wifi', nirkabel: 'wifi', listrik: 'plug',
  kode: 'code', pemrograman: 'code', 'kecerdasan buatan': 'robot',
  pesawat: 'plane', sepeda: 'bicycle', daun: 'leaf', obat: 'pill', apotek: 'pharmacy',
  meja: 'desk', cermin: 'mirror', donat: 'doughnut', jagung: 'corn',
  audio: 'music', song: 'music', photo: 'image', network: 'globe', privacy: 'shield',
}));

// Browsing and the landing page don't need a search index. Build it once on
// the first query, keeping the original icon objects and category order.
let index;
function buildIndex() {
  return ordered.map((item) => {
    const name = normalize(item.id);
    return { item, name, terms: ' ' + name + ' ' + normalize(item.keywords) + ' ' };
  });
}

function rankedMatches(query) {
  const primary = primaryNames.get(query);
  const phrase = ' ' + query + ' ';
  // Match short fragments at word boundaries, and common abbreviations as
  // whole tokens so searching "ai" doesn't include "train" or "airplane".
  const words = query.split(' ');
  const patterns = words.map(word => {
    if (/^(ai|ar|vr|qr|ui|pc|id|ac|up|in|on|x)$/.test(word)) return ' ' + word + ' ';
    return word.length < 3 ? ' ' + word : word;
  });
  // Each match is scored once. Buckets preserve family order within ties.
  const prefixes = words.map(word => ' ' + word);
  const tokens = prefixes.map(prefix => prefix + ' ');
  const [exact, variants, names, preferred, leading, whole, partial, embedded] =
    Array.from({ length: 8 }, () => []);
  for (const { item, name, terms } of index) {
    if (!patterns.every(word => terms.includes(word))) continue;
    if (name === query) exact.push(item);
    else if (name.startsWith(query + ' ')) variants.push(item);
    else if (name.startsWith(query)) names.push(item);
    else if (primary && (item.id === primary || item.id.startsWith(primary + '-'))) preferred.push(item);
    // A phrase starting the keyword list is a translation like "pesawat terbang".
    // Later words in the list may be independent tags in either order.
    else if (words.length > 1 && terms.startsWith(phrase, name.length + 1)) leading.push(item);
    else if (tokens.every(token => terms.includes(token))) whole.push(item);
    else if (prefixes.every(prefix => terms.includes(prefix))) partial.push(item);
    else embedded.push(item);
  }
  const items = exact.concat(variants, names, preferred, leading, whole, partial, embedded);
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
  const direct = rankedMatches(query);
  // Retry misses and isolated mid-word hits like "kpoi" in "breakpoint".
  // Never correct an exact name, a prefix being typed or a matching phrase.
  if (direct.hasPrefix || (direct.items.length && words.length > 1) || words.length > 8)
    return direct.items;
  const corrected = resolveAliases(words.map(correct));
  if (corrected === query) return direct.items;
  const retry = rankedMatches(corrected);
  return retry.items.length ? retry.items : direct.items;
}

/** Only suggest plausible icon names from broken detail links. */
export function missingIconQuery(pathname) {
  const slug = /^\/icons\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\/(?:index\.html)?)?$/i.exec(pathname)?.[1];
  return slug && slug.length <= 64 ? slug : '';
}

/** A short list of designs, with the same ranking as the full catalog. */
export function searchSuggestions(query = '') {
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
export function searchCatalog(query = '', group = 'all', visible = null) {
  const text = normalize(query);
  // Search the full index. Saved lists and categories only narrow browsing.
  const matches = text ? search(text) : visible ? ordered.filter(item => visible.has(item.id)) : ordered;

  // Count all matches before applying the browsing category.
  const counts = Object.fromEntries(Object.keys(groups).map((key) => [key, 0]));
  counts.all = matches.length;
  const category = !text && Object.hasOwn(categories, group) ? group : 'all';
  const items = [];
  for (const item of matches) {
    counts[item.group]++;
    if (category === 'all' || item.group === category) items.push(item);
  }
  return { items, counts, searching: Boolean(text) };
}
