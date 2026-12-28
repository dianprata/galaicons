import { categories, names } from '../index.mjs';

// The sitemap and portable build publish the same set of canonical pages.
export const galleryPaths = ['/', '/catalog/'];
export const infoPaths = ['/guide/', '/license/', '/changelog/', '/about/'];
export const categoryPaths = Object.keys(categories).map((key) => `/categories/${key}/`);
export const sitePaths = [
  ...galleryPaths,
  ...infoPaths,
  ...categoryPaths,
  ...names.map((id) => `/icons/${id}/`),
];
