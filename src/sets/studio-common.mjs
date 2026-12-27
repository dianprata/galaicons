import { c, r } from '../draw.mjs';

// Stems and connectors are round capsules in the filled artwork.
export const h = (x, y, w, weight = 2.5) => r(x, y - weight / 2, w, weight, weight / 2);
export const v = (x, y, height, weight = 2.5) => r(x - weight / 2, y, weight, height, weight / 2);
export const dots = (points, size) => points.map(([x, y]) => c(x, y, size)).join('');
export const diagonal = (x, y, x2, y2, radius = 1.25) => {
  const angle = Math.atan2(y2 - y, x2 - x);
  const dx = Math.round(100 * radius * Math.sin(angle)) / 100;
  const dy = Math.round(100 * radius * Math.cos(angle)) / 100;
  const pt = (x, y) => Math.round(x * 100) / 100 + ' ' + Math.round(y * 100) / 100;
  const arc = 'A' + radius + ' ' + radius + ' 0 0 1 ';
  return (
    'M' +
    pt(x + dx, y - dy) +
    'L' +
    pt(x2 + dx, y2 - dy) +
    arc +
    pt(x2 - dx, y2 + dy) +
    'L' +
    pt(x - dx, y + dy) +
    arc +
    pt(x + dx, y - dy) +
    'Z'
  );
};
export const plus = 'M12 8v8M8 12h8';
export const plusFill = 'M11 9a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2H9a1 1 0 0 1 0-2h2Z';
export const tick = 'M8 12l2.75 2.75L16 9.5';
export const tickFill =
  'M7.3 12.7a1 1 0 0 1 1.4-1.4l2.05 2.05 4.55-4.55a1 1 0 0 1 1.4 1.4l-5.25 5.25q-.7.7-1.4 0Z';
export const cross = 'M9 9l6 6M9 15l6-6';
export const crossFill =
  'M8.3 9.7a1 1 0 0 1 1.4-1.4l2.3 2.3 2.3-2.3a1 1 0 0 1 1.4 1.4L13.4 12l2.3 2.3a1 1 0 0 1-1.4 1.4L12 13.4l-2.3 2.3a1 1 0 0 1-1.4-1.4l2.3-2.3Z';
export const play = 'M9.5 8.5Q9.5 7.1 10.8 7.8L16.3 11.1Q17.8 12 16.3 12.9L10.8 16.2Q9.5 16.9 9.5 15.5Z';
export const warning = 'M12 8v4.5';
export const warningDot = c(12, 16, 1.125);
export const warningFill = v(12, 7, 6.25, 2.25) + c(12, 16, 1.25);
export const sparkle = (x, y, t) => {
  const k = t / 4;
  return `M${x} ${y - t}q${k} ${3 * k} ${t} ${t}q${-3 * k} ${k} ${-t} ${t}q${-k} ${-3 * k} ${-t} ${-t}q${3 * k} ${-k} ${t} ${-t}Z`;
};
export const angles = 'M9 8.5 5.5 12 9 15.5M15 8.5l3.5 3.5-3.5 3.5';
export const anglesFill =
  'M8.3 7.8a1 1 0 0 1 1.4 1.4L6.9 12l2.8 2.8a1 1 0 0 1-1.4 1.4l-3.5-3.5q-.7-.7 0-1.4ZM15.7 7.8a1 1 0 0 0-1.4 1.4l2.8 2.8-2.8 2.8a1 1 0 0 0 1.4 1.4l3.5-3.5q.7-.7 0-1.4Z';
