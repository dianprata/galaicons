import type { APIRoute } from 'astro';
import { getIcon } from '../../index.mjs';
import { deferredTiles } from '../../lib/grid.mjs';

// Only the scriptless gallery references this file. Keep the original paths and
// their currentColor attributes so the sprite inherits the same theme as the grid.
export const GET: APIRoute = () => {
  const symbols = Array.from(deferredTiles(), ({ id, style }) => {
    const svg = getIcon(id, style);
    const paths = svg.slice(svg.indexOf('>') + 1, -'</svg>'.length);
    return `<symbol id="${style}-${id}" viewBox="0 0 24 24">${paths}</symbol>`;
  });
  return new Response(
    `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" class="absolute">${symbols.join('')}</svg>`,
    { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } },
  );
};
