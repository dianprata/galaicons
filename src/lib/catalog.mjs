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
    .replace(/[-_\s]+/g, ' ')
    .trim();
const index = ordered.map((item) => {
  const name = normalize(item.id);
  const keywords = normalize(item.keywords);
  const terms = name + ' ' + keywords;
  return { item, name, keywords, terms, words: terms.split(' ') };
});

// Break keyword ties independently of the sidebar order. For example, both
// book and checkbook match "buku". Only promote icons that already matched.
const primaryNames = new Map(Object.entries({
  daftar: 'list', favorit: 'heart', lainnya: 'more',
  tambah: 'plus', kurang: 'minus', hapus: 'trash', peringatan: 'alert', pengingat: 'bell',
  alamat: 'location', lokasi: 'location', navigasi: 'navigation', arah: 'compass',
  pesan: 'chat', teman: 'users', dokumen: 'file', arsip: 'archive', buku: 'book',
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

function rank({ item, name, keywords, words }, query, primary) {
  if (name === query) return 0;
  // Keep "book-open" ahead of "bookmark" when looking for "book".
  if (name.startsWith(query + ' ')) return 1;
  if (name.startsWith(query)) return 2;
  if (primary && (item.id === primary || item.id.startsWith(primary + '-'))) return 3;
  // A leading translation like "pesawat terbang" outranks scattered words.
  if (words.includes(query) || keywords === query || keywords.startsWith(query + ' ')) return 4;
  return 5;
}

/** @param {string} query @param {string} group @param {ReadonlySet<string> | null} visible */
export function searchCatalog(query = '', group = 'all', visible = null) {
  const text = normalize(query);
  // Search the full index. Saved lists and categories only narrow browsing.
  let matches = index;
  if (text) {
    const words = text.split(' ');
    matches = index.filter(({ terms }) => words.every((word) => terms.includes(word)));
    const primary = primaryNames.get(text);
    matches.sort((a, b) => rank(a, text, primary) - rank(b, text, primary));
  } else if (visible) {
    matches = index.filter(({ item }) => visible.has(item.id));
  }

  // Count all matches before applying the browsing category.
  const counts = Object.fromEntries(Object.keys(groups).map((key) => [key, 0]));
  counts.all = matches.length;
  const category = !text && Object.hasOwn(categories, group) ? group : 'all';
  const items = [];
  for (const { item } of matches) {
    counts[item.group]++;
    if (category === 'all' || item.group === category) items.push(item);
  }
  return { items, counts, searching: Boolean(text) };
}
