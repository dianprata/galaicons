import sections from '../sets/categories.mjs';

// Flatten the same category order as the full library without loading any paths.
export const names = Object.values(sections).flatMap(([, , ids]) => ids.trim().split(/\s+/));
