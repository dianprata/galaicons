import { c, r, icon } from '../draw.mjs';
import { sign, inset, arrow, minus, tick } from './controls-parts.mjs';

const nav = (id, ...args) => icon(id, 'navigation', ...args);
const dirs = [
  ['right', 'kanan', 0],
  ['down', 'bawah', 90],
  ['left', 'kiri', 180],
  ['up', 'atas', 270],
];
const diagonal = [
  'M-6.5 6.5L6.5 -6.5M-4.25 -6.5L6.5 -6.5L6.5 4.25',
  'M-7.5 5.5L3 -5L-4.25 -5C-6.25 -5 -6.25 -8 -4.25 -8L6.5 -8Q8 -8 8 -6.5L8 4.25C8 6.25 5 6.25 5 4.25L5 -3L-5.5 7.5C-6.9 8.9 -8.9 6.9 -7.5 5.5Z',
];
const chevron = [
  'M-3 -6L3 0L-3 6',
  'M-4 -5C-5.4 -6.4 -3.4 -8.4 -2 -7L4 -1Q5 0 4 1L-2 7C-3.4 8.4 -5.4 6.4 -4 5L1 0Z',
];
const joint = [
  'M-7.5 8L-7.5 -1Q-7.5 -3 -5.5 -3L8 -3M3 -8L8 -3L3 2',
  'M-9 8L-9 -1Q-9 -4.5 -5.5 -4.5L4.4 -4.5L2 -7C.6 -8.4 2.6 -10.4 4 -9L9 -4Q10 -3 9 -2L4 3C2.6 4.4 .6 2.4 2 1L4.4 -1.5L-5.5 -1.5Q-6 -1.5 -6 -1L-6 8C-6 10 -9 10 -9 8Z',
];
const shift = (shape, offset, scale, deg) =>
  sign(
    shape,
    12 + offset * Math.cos((deg * Math.PI) / 180),
    12 + offset * Math.sin((deg * Math.PI) / 180),
    scale,
    deg,
  );
const double = (dir, word, deg) => {
  const [a, b] = shift(chevron, -3.5, 1, deg),
    [u, v] = shift(chevron, 3.5, 1, deg);
  return nav('chevrons-' + dir, 'double fast skip ganda cepat ' + word, a + u, [b, v], u + 'Z');
};
const end = (dir, word, deg) => {
  const [a, b] = shift(arrow, -2, 1.24, deg),
    [u, v] = sign(
      minus,
      12 + 9 * Math.cos((deg * Math.PI) / 180),
      12 + 9 * Math.sin((deg * Math.PI) / 180),
      1.65,
      deg + 90,
    );
  return nav(
    'arrow-to-' + dir,
    'jump edge panah batas ujung ' + word,
    a + u,
    [b, v],
    a.slice(a.lastIndexOf('M')) + 'Z',
  );
};
const resize = (id, words, d) => {
  const [a, b] = sign(
    chevron,
    12 + 5.5 * Math.cos((d * Math.PI) / 180),
    12 + 5.5 * Math.sin((d * Math.PI) / 180),
    0.89,
    d,
  );
  const [u, v] = shift(chevron, 5.5, 0.89, d + 180);
  const [s, f] = shift(minus, 0, 1.9, d);
  return nav('move-' + id, words, a + u + s, [b, v, f], a + 'Z' + u + 'Z');
};
const sort = (id, words, d) => {
  const [a, b] = sign(arrow, 16.25, 12, 1.27, d);
  return nav(
    'sort-' + id,
    'order urutkan ' + words,
    'M3 6H9M3 12H7.5M3 18H6' + a,
    [r(2, 4.5, 7, 3, 1.5), r(2, 10.5, 6, 3, 1.5), r(2, 16.5, 5, 3, 1.5), b],
    a.slice(a.lastIndexOf('M')) + 'Z',
  );
};
const uturn = (id, word, d) => {
  const bend = '-6.5 -1C-6.5 -10 6.5 -10 6.5 -1';
  const head = 'M2.5 2L6.5 6L10.5 2';
  const rotate = (paths) => sign(paths, 12, 12, 0.94, d);
  const [a, b] = rotate([
    'M-6.5 8L' + bend + 'L6.5 6' + head,
    'M-8 8L-8 -1C-8 -12 8 -12 8 -1L8 2.4L9.5 1C10.7 -.2 12.4 1.6 11.3 2.8L7.5 7Q6.5 8 5.5 7L1.5 3C0 1.5 2 -0.5 3.5 1L5 2.4L5 -1C5 -8 -5 -8 -5 -1L-5 8C-5 10 -8 10 -8 8Z',
  ]);
  const [tone] = rotate(['M' + bend + 'Z' + head + 'Z']);
  return nav('u-turn-' + id, 'turn around putar balik ' + word, a, b, tone);
};
const signpost = 'M4 4.5H17L21 8.5L17 12.5H4Q3 12.5 3 11.5V5.5Q3 4.5 4 4.5Z';

export default [
  ...[
    ['down-right', 'bawah kanan', 90],
    ['down-left', 'bawah kiri', 180],
    ['up-left', 'atas kiri', 270],
  ].map(([id, word, d]) => {
    const [a, b] = sign(diagonal, 12, 12, 1, d);
    return nav('arrow-' + id, 'diagonal panah ' + word, a, b, a.slice(a.lastIndexOf('M')) + 'Z');
  }),
  ...dirs.map((args) => double(...args)),
  ...dirs.map((args) => end(...args)),
  ...dirs.map(([dir, word, d]) =>
    nav(
      'arrow-' + dir + '-circle',
      'direction panah lingkaran ' + word,
      ...inset(c(12, 12, 9.5), sign(arrow, 12, 12, 1, d)),
    ),
  ),
  ...dirs.map(([dir, word, d], i) => {
    const [line, fill] = sign(joint, 12, 12, 1, d);
    return nav(
      'corner-' + dirs[(i + 3) % 4][0] + '-' + dir,
      'turn belok panah ' + dirs[(i + 3) % 4][1] + ' ' + word,
      line,
      fill,
      line.slice(line.lastIndexOf('M')) + 'Z',
    );
  }),
  resize('horizontal', 'width resize lebar geser mendatar', 0),
  resize('vertical', 'height resize tinggi geser tegak', 90),
  sort('ascending', 'naik kecil ke besar', 270),
  sort('descending', 'turun besar ke kecil', 90),
  uturn('down', 'bawah', 0),
  uturn('up', 'atas', 180),
  nav(
    'swap-vertical',
    'opposite transfer tukar ganti arah vertikal',
    'M7 21V3M3.5 6.5L7 3L10.5 6.5M17 3V21M13.5 17.5L17 21L20.5 17.5',
    [
      'M5.5 21V6.6L4.5 7.6C3.1 9 1 7 2.5 5.5L6 2Q7 1 8 2L11.5 5.5C13 7 11 9 9.5 7.5L8.5 6.5V21Q7 24 5.5 21Z',
      'M15.5 3V17.4L14.5 16.4C13.1 15 11 17 12.5 18.5L16 22Q17 23 18 22L21.5 18.5C23 17 21 15 19.5 16.5L18.5 17.5V3Q17 0 15.5 3Z',
    ],
    'M3.5 6.5L7 3L10.5 6.5L7 21ZM13.5 17.5L17 21L20.5 17.5L17 3Z',
  ),
  nav(
    'milestone',
    'distance marker kilometer penanda jarak',
    'M5 20V9A7 7 0 0 1 19 9V20M2.5 20.5H21.5M5 10H19M10 15H14',
    ['M4 20V9A8 8 0 0 1 20 9V20Z' + r(5.5, 9, 13, 2, 1) + r(9, 14, 6, 2, 1), r(1.5, 19, 21, 3, 1.5)],
    'M5 10V9A7 7 0 0 1 19 9V10Z',
  ),
  nav(
    'map-pin-check',
    'pin destination confirmed penanda lokasi tujuan tiba',
    ...inset('M20 10.5C20 16 12 22 12 22C12 22 4 16 4 10.5A8 8 0 0 1 20 10.5Z', sign(tick, 12, 10.5)),
  ),
  nav(
    'locate',
    'current gps position lokasi saat ini bidik',
    c(12, 12, 7.5) + 'M12 2V4.5M12 19.5V22M2 12H4.5M19.5 12H22',
    [
      c(12, 12, 8.5) + c(12, 12, 4.5),
      c(12, 12, 2.5),
      r(10.75, 1, 2.5, 4, 1),
      r(10.75, 19, 2.5, 4, 1),
      r(1, 10.75, 4, 2.5, 1),
      r(19, 10.75, 4, 2.5, 1),
    ],
    c(12, 12, 7.5),
    c(12, 12, 2.5),
  ),
  nav(
    'signpost',
    'direction road guide arah papan penunjuk jalan',
    signpost + 'M11 2.5V4.5M11 12.5V21.5M7 21.5H15',
    [signpost, r(9.5, 1.5, 3, 20, 1.5), r(6, 20, 10, 2.5, 1.25)],
    signpost,
  ),
];
