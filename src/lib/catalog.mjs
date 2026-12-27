import { icons, categories } from '../index.mjs';

export const variants = { outline: 'Outline', solid: 'Solid', 'two-tone': 'Two-tone' };
export const groups = { all: ['All icons', 'grid'], ...categories };

const lead = (
  'home search user heart star bell bookmark settings calendar clock location chat mail camera image folder ' +
  'shopping-bag wallet coffee briefcase gift globe cloud layers grid compass navigation plane shield lock music headphones sun moon ' +
  'graduation-cap smile sparkles filter eye cloud-sun download upload copy edit cat dog'
).split(' ');
const byName = new Map(icons.map((i) => [i.id, i]));
function lookup(name) {
  const item = byName.get(name);
  if (!item) throw new RangeError('Unknown catalog icon: ' + name);
  return item;
}

export const ordered = [...new Set([...lead, ...byName.keys()])].map(lookup);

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
  const terms = normalize(item.id + ' ' + item.keywords);
  return { item, name: normalize(item.id), terms, words: terms.split(' ') };
});

function rank({ name, words }, query) {
  if (name === query) return 0;
  if (name.startsWith(query)) return 1;
  return words.includes(query) ? 2 : 3;
}

/** @param {string} query @param {string} group @param {ReadonlySet<string> | null} visible */
export function searchCatalog(query = '', group = 'all', visible = null) {
  const text = normalize(query);
  const words = text.split(' ');
  const matches = index.filter(
    ({ item, terms }) =>
      (!visible || visible.has(item.id)) && words.every((word) => terms.includes(word)),
  );
  if (text) matches.sort((a, b) => rank(a, text) - rank(b, text));

  // Counts reflect the query across the whole catalog, before applying the selected group.
  const counts = Object.fromEntries(Object.keys(groups).map((key) => [key, 0]));
  counts.all = matches.length;
  const category = Object.hasOwn(categories, group) ? group : 'all';
  const items = [];
  for (const { item } of matches) {
    counts[item.group]++;
    if (category === 'all' || item.group === category) items.push(item);
  }
  return { items, counts };
}
