import { icons, categories, styles } from '../index.mjs';
import { createSearch } from './search.mjs';
export { searchShortcut, missingIconQuery } from './search-shortcut.mjs';

export { variants, catalogTypes, parseStyle, parseCatalogType, stylesFor } from './styles.mjs';
export const designCount = icons.length.toLocaleString('en-US');
export const categoryCount = Object.keys(categories).length;
export const svgCount = (icons.length * styles.length).toLocaleString('en-US');
export const groups = { all: ['All icons', 'grid'], ...categories };

export const ordered = icons;
export const { featured, searchCatalog, searchSuggestions } = createSearch(ordered, categories);
