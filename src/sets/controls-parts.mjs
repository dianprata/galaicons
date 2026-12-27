// Small inset signs share a 10-unit design grid centered on (0, 0).
// Each mark has a stroked drawing, a closed silhouette for cutouts, and optional dots.
import { c, r } from '../draw.mjs';

export const tick = [
  'M-4 0L-1.3 2.8L4.2 -2.9',
  'M-4.7 .7Q-5.6 -.2 -4.7 -.8Q-4 -1.5 -3.3 -.7L-1.3 1.3L3.45 -3.6Q4.2 -4.4 5 -3.6Q5.7 -2.9 4.9 -2.1L-.55 3.6Q-1.3 4.4 -2 3.6Z',
];
export const plus = [
  'M-4 0L4 0M0 -4L0 4',
  'M-1 -4Q-1 -5 0 -5Q1 -5 1 -4L1 -1L4 -1Q5 -1 5 0Q5 1 4 1L1 1L1 4Q1 5 0 5Q-1 5 -1 4L-1 1L-4 1Q-5 1 -5 0Q-5 -1 -4 -1L-1 -1Z',
];
export const minus = ['M-4 0L4 0', 'M-4 -1L4 -1C5.4 -1 5.4 1 4 1L-4 1C-5.4 1 -5.4 -1 -4 -1Z'];
export const arrow = [
  'M-5 0L5 0M1 -4L5 0L1 4',
  'M-5 -1L2.55 -1L.3 -3.3C-.7 -4.3 .7 -5.7 1.7 -4.7L5.7 -.7Q6.4 0 5.7 .7L1.7 4.7C.7 5.7 -.7 4.3 .3 3.3L2.55 1L-5 1C-6.4 1 -6.4 -1 -5 -1Z',
];
export const pen = [
  'M-4 4L-3 0L2.5 -5L5 -2.5L0 3Z',
  'M-5 5L-4 -.2L1.6 -5.8Q2.6 -6.8 3.6 -5.8L5.8 -3.6Q6.8 -2.6 5.8 -1.6L.2 4Z',
];
export const favorite = [
  'M0 4C-1 3.5 -5 .7 -5 -1.85C-5 -4.4 -2 -5.5 0 -3C2 -5.5 5 -4.4 5 -1.85C5 .7 1 3.5 0 4Z',
];
export const spark = ['M0 -5Q.9 -.9 5 0Q.9 .9 0 5Q-.9 .9 -5 0Q-.9 -.9 0 -5Z'];
export const play = ['M-3 -4Q-3 -5.5 -1.5 -4.6L4.2 -.9Q5.6 0 4.2 .9L-1.5 4.6Q-3 5.5 -3 4Z'];
export const bolt = ['M1 -5L-4 1L-.5 1L-1 5L4 -1L.5 -1Z'];
export const hands = [
  'M0 -4L0 0L3 2',
  'M-1 -4C-1 -5.4 1 -5.4 1 -4L1 -.55L3.6 1.2C4.75 2 3.6 3.65 2.45 2.85L-.5 .85Q-1 .5 -1 0Z',
];
export const lines = [
  'M-4 -2L4 -2M-4 2L1 2',
  'M-4 -3L4 -3C5.4 -3 5.4 -1 4 -1L-4 -1C-5.4 -1 -5.4 -3 -4 -3ZM-4 1L1 1C2.4 1 2.4 3 1 3L-4 3C-5.4 3 -5.4 1 -4 1Z',
];
export const warning = ['M0 -4L0 .5', 'M-1 -4C-1 -5.4 1 -5.4 1 -4L1 .5C1 1.9 -1 1.9 -1 .5Z', [[0, 4]]];
export const dots = [
  '',
  '',
  [
    [-4, 0],
    [0, 0],
    [4, 0],
  ],
];
const number = (n) => Math.round(n * 100) / 100;

// Definitions use absolute pairs only (M, L, Q and C). Rotate both drawings together.
export function sign([stroke, fill = stroke, dots = []], x = 12, y = 12, scale = 1, degrees = 0) {
  const angle = (Math.PI * degrees) / 180;
  const a = scale * Math.cos(angle),
    b = scale * Math.sin(angle);
  const pt = (u, v) => [number(x + a * u - b * v), number(y + b * u + a * v)];
  const path = (d) => d.replace(/([-\d.]+) ([-\d.]+)/g, (_, u, v) => pt(+u, +v).join(' '));
  const ink = dots.map(([u, v]) => c(...pt(u, v), number(Math.max(1, scale * 1.2)))).join('');
  return [path(stroke), path(fill) + ink, ink];
}
export function lock(x, y) {
  return [
    r(x - 3.5, y, 7, 5, 1.25) + 'M' + (x - 2) + ' ' + y + 'v-1.5a2 2 0 0 1 4 0V' + y,
    r(x - 4.25, y - 0.5, 8.5, 6, 1.5) +
      'M' +
      (x - 3) +
      ' ' +
      (y - 0.5) +
      'v-1a3 3 0 0 1 6 0v1Z' +
      'M' +
      (x - 1.25) +
      ' ' +
      (y - 0.5) +
      'v-1a1.25 1.25 0 0 1 2.5 0v1Z',
  ];
}
export const cross = (x, y, scale) => sign(plus, x, y, scale, 45);
export function inset(body, [line, fill, ink = ''], tone = body) {
  return [body + line, body + fill, tone, ink];
}
