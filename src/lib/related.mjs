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
  const parts = item.id.split('-');
  while (parts.length > 1) {
    parts.pop();
    const base = byId.get(parts.join('-'));
    if (base?.group === item.group) return base;
  }
  return item;
}

// Compare subjects by their base keywords, so "add" won't suggest every plus icon.
const index = new Map(icons.map(item => {
  const base = baseOf(item);
  const words = new Set([base.id, ...base.keywords.split(' ')]);
  return [item.id, { item, base, words, row: rows.get(item.id) }];
}));
const groups = Map.groupBy(index.values(), entry => entry.item.group);

/**
 * @param {string} id
 * @returns {Array<(typeof icons)[number]>}
 */
export function relatedIcons(id) {
  const current = index.get(id);
  if (!current) throw new RangeError('Unknown icon: ' + id);
  return groups.get(current.item.group)
    .filter(entry => entry !== current)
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
