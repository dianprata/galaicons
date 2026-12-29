export const styles = ['outline', 'solid', 'two-tone'];
export const variants = { outline: 'Outline', solid: 'Solid', 'two-tone': 'Two-tone' };
export const catalogTypes = { all: 'All types', ...variants };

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
