// A part describes the same detail as a stroke, a filled shape, and (for dots) opaque ink.
// Each silhouette gets its own path so overlapping objects stay solid under evenodd fill.
import { c, r, icon } from '../draw.mjs';

export { c, r };
export const part = (outline, solid = outline, ink = '') => ({ outline, solid, ink });
export const dot = (x, y, size = 1) => part('', c(x, y, size), c(x, y, size));
export const ring = (x, y, outer, inner) => part(c(x, y, outer), c(x, y, outer + 0.5) + c(x, y, inner));
export const plate = (body, ...cuts) =>
  part(
    body + cuts.map((d) => d.outline).join(''),
    body + cuts.map((d) => d.solid).join(''),
    cuts.map((d) => d.ink).join(''),
  );

// Expand a straight stroke to a capsule when it becomes a solid area or a cutout.
export function line(x, y, u, v, width = 2) {
  const a = width / 2;
  const scale = a / Math.hypot(u - x, v - y);
  const dx = (v - y) * scale;
  const dy = (x - u) * scale;
  const pt = (x, y) => Number(x.toFixed(3)) + ' ' + Number(y.toFixed(3));
  const cap = 'A' + a + ' ' + a + ' 0 0 1 ';
  return part(
    'M' + pt(x, y) + 'L' + pt(u, v),
    'M' +
      pt(x + dx, y + dy) +
      'L' +
      pt(u + dx, v + dy) +
      cap +
      pt(u - dx, v - dy) +
      'L' +
      pt(x - dx, y - dy) +
      cap +
      pt(x + dx, y + dy) +
      'Z',
  );
}

export const group =
  (category) =>
  (id, words, tone, ...parts) =>
    icon(
      id,
      category,
      words,
      parts.map((d) => d.outline).join(''),
      parts.map((d) => d.solid),
      tone,
      parts.map((d) => d.ink).join(''),
    );
