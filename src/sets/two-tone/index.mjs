import { paintedLayers } from '../silhouettes/index.mjs';
import solidParts from './solid-parts.mjs';
import controls from './controls.mjs';
import media from './media.mjs';
import tech from './tech.mjs';
import living from './living.mjs';
import interfaceShapes from './interface-shapes.mjs';
import techShapes from './tech-shapes.mjs';
import commerceShapes from './commerce-shapes.mjs';
import livingShapes from './living-shapes.mjs';

// The same centerline makes a smaller shape when painted as a fill. Give the
// affected families the outside contours while keeping their original marks.
const shapes = new Map();
for (const [draw, groups] of [
  [interfaceShapes, 'actions datetime notifications navigation users communication emoji weather maps photography media audio'],
  [techShapes, 'devices security connectivity developer ai design'],
  [commerceShapes, 'shopping business finance charts'],
  [livingShapes, 'transport food education health property sports nature animals'],
]) {
  for (const group of groups.split(' ')) shapes.set(group, draw);
}

// Light and dark mean secondary and primary ink, including on dark backgrounds.
// Fills use independent paths for overlapping shapes and compound paths for holes.
// Resolve artwork on first use so offscreen catalog cards cost no extra work.
const cache = new WeakMap();

export function twoTone(item) {
  const cached = cache.get(item);
  if (cached) return cached;
  // Recolor the final Solid geometry after any silhouette adjustments.
  const drawing = solidParts(item) ?? paintedLayers(item, twoTone) ?? drawLayers(item);
  cache.set(item, drawing);
  return drawing;
}

function drawLayers(item) {
  const original = item.layers ?? controls(item) ?? media(item) ?? tech(item) ?? living(item);
  if (!original) throw new Error('Missing Two-tone artwork: ' + item.id);
  const layers = { ...original };
  // All line subpaths on a layer use the same pen. A single path avoids
  // repeating the stroke attributes in SVGs, code snippets and grid cells.
  for (const key of ['lightStroke', 'darkStroke']) {
    if (Array.isArray(layers[key])) layers[key] = layers[key].join('');
  }
  return shapes.get(item.group)?.(item, layers) ?? layers;
}
