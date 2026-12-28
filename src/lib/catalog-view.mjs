/**
 * @typedef {{
 *   layout: 'grid' | 'list',
 *   density: 'compact' | 'default' | 'spacious',
 *   sort: 'default' | 'asc' | 'desc'
 * }} CatalogView
 */

export const VIEW_KEY = 'galaicons.catalog-view.v1';
/** @type {Readonly<CatalogView>} */
export const defaultView = Object.freeze({ layout: 'grid', density: 'default', sort: 'default' });

/**
 * Ignore unknown values independently so a stale option cannot reset the others.
 * @param {string | null} raw
 * @returns {CatalogView}
 */
export function readView(raw) {
  if (!raw) return defaultView;
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return defaultView;
  }
  const { layout, density, sort } = data ?? {};
  return {
    layout: layout === 'list' ? layout : defaultView.layout,
    density: density === 'compact' || density === 'spacious' ? density : defaultView.density,
    sort: sort === 'asc' || sort === 'desc' ? sort : defaultView.sort,
  };
}

const names = new Intl.Collator('en', { numeric: true });

/**
 * Sort designs before expanding their styles. Search already ranks its matches.
 * @template {{ id: string }} T
 * @param {readonly T[]} items
 * @param {CatalogView['sort']} sort
 * @param {boolean} searching
 * @returns {readonly T[]}
 */
export function sortedDesigns(items, sort, searching) {
  if (searching || (sort !== 'asc' && sort !== 'desc')) return items;
  const direction = sort === 'asc' ? 1 : -1;
  return items.slice().sort((a, b) => direction * names.compare(a.id, b.id));
}
