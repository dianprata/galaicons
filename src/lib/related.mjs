import { icons } from '../index.mjs';
import sections from '../sets/categories.mjs';

const byId = new Map(icons.map(item => [item.id, item]));

// Each line in the catalog groups variations, opposite pairs or similar subjects.
const rows = new Map();
for (const [, , names] of Object.values(sections)) {
  names.trim().split('\n').forEach((line, row) => {
    for (const id of line.trim().split(/\s+/)) rows.set(id, row);
  });
}

// A base must exist as a complete icon in this category. For example, the
// weather icon cloud-sun isn't a variation of cloud in the Files category.
function baseOf(item) {
  // A pull request is a review, distinct from the git pull operation.
  if (item.id === 'git-pull-request') return item;
  const parts = item.id.split('-');
  while (parts.length > 1) {
    parts.pop();
    const base = byId.get(parts.join('-'));
    if (base?.group === item.group) return base;
  }
  return item;
}

// Family membership is stricter than a recommendation. Some sets have no
// standalone base (arrow, chart), while a common prefix alone can mislead.
const familyStems = new Set([
  'grip', 'log', 'zoom', 'alarm', 'arrow', 'corner', 'u-turn', 'move', 'rotate', 'sort',
  'chevron', 'chevrons', 'face', 'thumbs', 'cloud', 'skip', 'voice', 'card', 'chart',
  'trending', 'scan', 'flip', 'text', 'align-objects', 'align', 'layout', 'chess', 'toggle', 'panel',
  'signal', 'map-pin', 'turn', 'fork', 'prompt', 'seek', 'frame', 'audio-fade', 'swipe',
  'scrollbar', 'notification', 'distribute',
]);
const aliases = new Map([
  ['x-circle', 'close'], ['x-square', 'close'], ['upload', 'download'], ['unlink', 'link'],
  ['redo', 'undo'], ['forward', 'reply'], ['minimize', 'expand'], ['unlock', 'lock'],
  ['smile', 'face'], ['frown', 'face'], ['sunrise', 'sun'], ['sunset', 'sun'],
  ['half-moon', 'moon'], ['full-moon', 'moon'], ['temperature-high', 'thermometer'],
  ['temperature-low', 'thermometer'], ['fast-forward', 'rewind'], ['mute', 'volume'],
  ['camera-flash-off', 'camera'], ['double-tap', 'tap'], ['navigation-bar', 'navigation-layout'],
  ['navigation-rail', 'navigation-layout'], ['credit-card', 'card'], ['withdraw', 'deposit'],
  ['smart-speaker', 'speaker'],
  ['ceiling-fan', 'fan'], ['pine-tree', 'tree'], ['palm-tree', 'tree'],
  ['redo-circle', 'undo'], ['deselect', 'select-all'], ['shrink', 'maximize'], ['export', 'import'],
  ['dual-sim', 'sim-card'], ['esim', 'sim-card'],
  ['ungroup', 'group'], ['send-to-back', 'bring-to-front'], ['playing-cards', 'playing-card'],
  ['swords', 'sword'], ['git-pull', 'git-push'],
]);
// These are different objects, not alternate states of the named base.
const separateSubjects = new Set([
  'wind-turbine', 'music-player', 'gift-card', 'wifi-router', 'robot-vacuum',
  'car-key', 'car-battery', 'bus-stop', 'motorcycle-helmet', 'parking-meter', 'road-sign',
  'school-bell', 'school-bus', 'pencil-cup', 'pencil-case', 'pencil-sharpener',
  'test-tube-rack', 'hospital-bed', 'hospital-sign', 'pill-box', 'baseball-bat', 'running-shoe',
  'train-ticket', 'power-bank', 'microphone-stand', 'seat-belt',
  'camera-bag', 'camera-remote', 'camera-lens', 'toilet-paper', 'book-club',
  'school-desk', 'school-locker', 'school-uniform', 'basketball-hoop', 'pulse-oximeter',
  'tree-stump', 'tree-rings', 'tree-root',
]);

function familyOf(id, base) {
  if (separateSubjects.has(id)) return id;
  const alias = aliases.get(id);
  if (alias) return alias;
  // Match whole segments, starting with the most specific stem.
  for (let end = id.lastIndexOf('-'); end > 0; end = id.lastIndexOf('-', end - 1)) {
    const stem = id.slice(0, end);
    if (familyStems.has(stem)) return stem;
  }
  return base.id;
}

// Compare subjects by their base keywords, so "add" won't suggest every plus icon.
const index = new Map(icons.map(item => {
  const base = baseOf(item);
  const words = new Set([base.id, ...base.keywords.split(' ')]);
  return [item.id, { item, base, words, row: rows.get(item.id), family: familyOf(item.id, base) }];
}));
const groups = Map.groupBy(index.values(), entry => entry.item.group);

function lookup(id) {
  const current = index.get(id);
  if (!current) throw new RangeError('Unknown icon: ' + id);
  return current;
}

/**
 * All members in catalog order, including the current icon. Keep cloud
 * storage separate from cloud weather by searching only this category.
 * @param {string} id
 * @returns {Array<(typeof icons)[number]>}
 */
export function iconFamily(id) {
  const current = lookup(id);
  return groups.get(current.item.group)
    .filter(entry => entry.family === current.family)
    .map(entry => entry.item);
}

/**
 * @param {string} id
 * @param {{ excludeFamily?: boolean }} [options]
 * @returns {Array<(typeof icons)[number]>}
 */
export function relatedIcons(id, { excludeFamily = false } = {}) {
  const current = lookup(id);
  return groups.get(current.item.group)
    .filter(entry => excludeFamily ? entry.family !== current.family : entry !== current)
    .map(({ item, base, words, row }) => {
      const distance = Math.abs(row - current.row);
      const sameFamily = base === current.base;
      // Break ties outside the family by keyword overlap and proximity.
      const relevance = distance && !sameFamily ?
        (1 + words.intersection(current.words).size) / (1 + distance) : 0;
      return {
        item, relevance,
        parent: Number(item === current.base),
        sameRow: Number(distance === 0),
        sameFamily: Number(sameFamily),
        variant: Number(item !== base),
      };
    })
    .sort((a, b) => b.parent - a.parent || b.sameRow - a.sameRow ||
      b.sameFamily - a.sameFamily || a.variant - b.variant || b.relevance - a.relevance)
    .slice(0, 6)
    .map(({ item }) => item);
}
