import { names } from '../index.mjs';

export const STORAGE_KEY = 'galaicons.library.v1';
const iconIds = new Set(names);

/**
 * @typedef {{id: string, name: string, icons: string[]}} Collection
 * @typedef {{favorites: string[], collections: Collection[]}} Library
 * @typedef {{type: 'favorite', ids: string[], add: boolean}
 *   | {type: 'create', id: string, name: string, ids: string[]}
 *   | {type: 'rename', id: string, name: string}
 *   | {type: 'delete', id: string}
 *   | {type: 'membership', id: string, ids: string[], add: boolean}
 * } LibraryAction
 */

/** @param {unknown} id */
function validId(id) {
  return typeof id === 'string' && /^[a-zA-Z0-9_-]+$/.test(id);
}

/** @param {unknown} value */
function cleanName(value) {
  return typeof value === 'string' ? value.trim().normalize('NFC') : '';
}

/** @param {unknown} values @returns {string[]} */
function savedIcons(values) {
  return Array.isArray(values) ? [...new Set(values.filter((id) => iconIds.has(id)))] : [];
}

/**
 * Keep valid saved entries if part of the data is stale or malformed.
 * @param {string | null} raw
 * @returns {Library}
 */
export function parseLibrary(raw) {
  let data;
  try {
    data = raw && JSON.parse(raw);
  } catch {
    return { favorites: [], collections: [] };
  }

  /** @type {Collection[]} */
  const collections = [];
  const seenIds = new Set();
  const seenNames = new Set();
  for (const item of Array.isArray(data?.collections) ? data.collections : []) {
    if (!validId(item?.id) || seenIds.has(item.id)) continue;
    const name = cleanName(item.name);
    if (!name || name.length > 48 || seenNames.has(name.toLowerCase())) continue;
    seenIds.add(item.id);
    seenNames.add(name.toLowerCase());
    collections.push({ id: item.id, name, icons: savedIcons(item.icons) });
  }
  return { favorites: savedIcons(data?.favorites), collections };
}

/** @param {string[]} current @param {string[]} ids @param {boolean} add */
function changeIcons(current, ids, add) {
  const next = new Set(current);
  for (const id of ids) {
    if (!iconIds.has(id)) throw new Error('An icon is no longer available. Select the icons again.');
    if (add) next.add(id);
    else next.delete(id);
  }
  return [...next];
}

/**
 * Apply a whole selection at once without modifying the saved library.
 * @param {Library} library
 * @param {LibraryAction} action
 * @returns {Library}
 */
export function updateLibrary(library, action) {
  if (action.type === 'favorite') {
    return { ...library, favorites: changeIcons(library.favorites, action.ids, action.add) };
  }

  const { id } = action;
  const collections = library.collections.slice();
  const index = collections.findIndex((item) => item.id === id);
  if (action.type === 'create') {
    if (!validId(id) || index !== -1) throw new Error('Could not create the collection. Try again.');
  } else if (index === -1) {
    throw new Error('This collection no longer exists. Choose another collection.');
  }

  if (action.type === 'delete') {
    collections.splice(index, 1);
  } else if (action.type === 'membership') {
    const current = collections[index];
    collections[index] = { ...current, icons: changeIcons(current.icons, action.ids, action.add) };
  } else {
    const name = cleanName(action.name);
    if (!name) throw new Error('Enter a collection name.');
    if (name.length > 48) throw new Error('Use 48 characters or fewer.');
    if (collections.some((item) => item.id !== id && item.name.toLowerCase() === name.toLowerCase())) {
      throw new Error('A collection with this name already exists. Choose a different name.');
    }
    if (action.type === 'create') {
      collections.push({ id, name, icons: changeIcons([], action.ids, true) });
    } else {
      collections[index] = { ...collections[index], name };
    }
  }
  return { ...library, collections };
}
