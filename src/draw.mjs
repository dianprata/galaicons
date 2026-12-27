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
// Each field is one SVG path "d" string, or an array when shapes overlap.
// Outline: stroke only, 1.8 round joins & caps. Solid: fill only (evenodd).
// Two-tone: tone (a translucent fill under the outline) plus outline.
// Optional ink is additional opaque fill in Outline + Two-tone only.
export function icon(id, group, keywords, outline, solid, tone, ink='') {
  return { id, group, keywords, outline, solid, tone, ink };
}
