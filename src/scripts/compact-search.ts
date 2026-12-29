import { createSearch, type SearchItem } from '../lib/search.mjs';

// Replaced at build time. The catalog itself already has the full dataset.
declare const __GALAICONS_SEARCH__: {
  categories: Record<string, string[]>;
  items: SearchItem[];
};

const { categories, items } = __GALAICONS_SEARCH__;
const { searchSuggestions } = createSearch(items, categories);
export const compactSearch = { categories, searchSuggestions };
