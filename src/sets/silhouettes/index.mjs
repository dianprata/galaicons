import { contours } from '../../draw.mjs';
import controls from './controls.mjs';
import media from './media.mjs';
import technology from './technology.mjs';
import living from './living.mjs';
import outdoors from './outdoors.mjs';
import learning from './learning.mjs';

// The outside of a 1.8-unit stroke lies 0.9 units beyond its centerline.
// Share that outside contour across the fills while keeping counters,
// badges and the two independently painted layers in their original order.
const drawings = new Map();
function set(ids, drawing) {
  for (const id of ids.split(' ')) {
    if (drawings.has(id)) throw new Error('Duplicate silhouette: ' + id);
    drawings.set(id, drawing);
  }
}
for (const register of [controls, media, technology, living, outdoors, learning]) register(set);

// Indices count absolute moves across a field, including compound paths.
// Numbers reuse a Solid contour for fills or an Outline contour for strokes
// and Outline ink. Leave the grouping of even-odd holes intact.
function replace(paths, changes, reference) {
  if (!changes) return paths;
  let index = 0;
  const replacePath = path => path.replace(/M[^M]*/g, original => {
    const value = changes[index++];
    if (typeof value !== 'number') return value ?? original;
    if (!reference?.[value]) throw new Error('Missing contour ' + value);
    return reference[value];
  });
  const result = Array.isArray(paths) ? paths.map(replacePath) : replacePath(paths);
  if (Object.keys(changes).some(key => +key >= index)) throw new Error('Missing source contour');
  return result;
}

const originals = new WeakMap();
export function withSilhouette(item) {
  const shape = drawings.get(item.id);
  if (!shape) return item;
  const outline = replace(item.outline, shape.outline);
  const solid = replace(item.solid, shape.solid);
  const ink = replace(item.ink, shape.ink, shape.ink && contours(outline));
  const result = { ...item, outline, solid, ink };
  originals.set(result, item);
  return result;
}

export function paintedLayers(item, paint) {
  const source = originals.get(item);
  if (!source) return;
  const shape = drawings.get(item.id);
  const layers = { ...paint(source) };
  const strokes = contours(item.outline);
  const fills = contours(item.solid);
  for (const key of ['light', 'dark', 'lightStroke', 'darkStroke']) {
    if (shape[key]) layers[key] = replace(layers[key], shape[key], key.endsWith('Stroke') ? strokes : fills);
  }
  return layers;
}
