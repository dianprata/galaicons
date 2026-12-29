// Geometry helpers. All coordinates are in the 24 by 24 design grid.
export function c(x, y, radius) {
  return `M${x - radius} ${y}a${radius} ${radius} 0 1 0 ${2 * radius} 0a${radius} ${radius} 0 1 0 ${-2 * radius} 0Z`;
}
export function r(x, y, w, h, radius=0) {
  const u = Math.min(w/2,h/2,radius);
  if (!u) return `M${x} ${y}h${w}v${h}h${-w}Z`;
  const arc = `a${u} ${u} 0 0 1 `;
  return `M${x+u} ${y}h${w-2*u}${arc}${u} ${u}v${h-2*u}${arc}-${u} ${u}h${2*u-w}${arc}-${u} -${u}v${2*u-h}${arc}${u} -${u}Z`;
}
// Uppercase moves in the artwork start independent contours. A relative
// move still belongs to its parent shape, including any even-odd cutouts.
export function contours(data) {
  const path = Array.isArray(data) ? data.join('') : data;
  return path.match(/M[^M]+/g) ?? [];
}

// Each field is one SVG path "d" string, or an array when shapes overlap.
// Outline: stroke only, 1.8 round joins & caps. Solid: fill only (evenodd).
// tone and ink are reusable contours and marks. The Two-tone families in
// src/sets/two-tone/ assign shapes and strokes to the two layers independently.
// Optional ink is also the extra opaque fill in Outline.
export function icon(id, group, keywords, outline, solid, tone, ink='') {
  return { id, group, keywords, outline, solid, tone, ink };
}

// Keep the two layers with their source geometry when a family draws its own marks.
export function layeredIcon(id, group, keywords, outline, solid, layers, ink = '') {
  return {
    ...icon(id, group, keywords, outline, solid, layers.light || layers.lightStroke, ink),
    layers,
  };
}
