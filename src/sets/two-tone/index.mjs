import controls from './controls.mjs';
import media from './media.mjs';
import tech from './tech.mjs';
import living from './living.mjs';

// Light and dark mean secondary and primary ink, including on dark backgrounds.
// Fills use independent paths for overlapping shapes and compound paths for holes.
// Resolve artwork on first use so offscreen catalog cards cost no extra work.
const cache = new WeakMap();

export function twoTone(item) {
  const cached = cache.get(item);
  if (cached) return cached;
  const layers = item.layers ?? controls(item) ?? media(item) ?? tech(item) ?? living(item);
  if (!layers) throw new Error('Missing Two-tone artwork: ' + item.id);
  // All line subpaths on a layer use the same pen. A single path avoids
  // repeating the stroke attributes in SVGs, code snippets and grid cells.
  for (const key of ['lightStroke', 'darkStroke']) {
    if (Array.isArray(layers[key])) layers[key] = layers[key].join('');
  }
  cache.set(item, layers);
  return layers;
}
