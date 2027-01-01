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
  'M-6.5 6.5L6.2 -6.2M-4.25 -6.5L5.4 -6.5Q6.5 -6.5 6.5 -5.4L6.5 4.25',
  'M-7.5 5.5L2.13 -4.13Q3 -5 1.77 -5L-4.25 -5C-6.41 -5 -6.41 -8 -4.25 -8L5.6 -8Q8 -8 8 -5.6L8 4.25C8 6.41 5 6.41 5 4.25L5 -1.77Q5 -3 4.13 -2.13L-5.5 7.5C-6.9 8.9 -8.9 6.9 -7.5 5.5Z',
];
const chevron = [
  'M-3 -6L2.22 -0.78Q3 0 2.22 0.78L-3 6',
  'M-4 -5C-5.4 -6.4 -3.4 -8.4 -2 -7L3.4 -1.6Q5 0 3.4 1.6L-2 7C-3.4 8.4 -5.4 6.4 -4 5L0.22 0.78Q1 0 0.22 -0.78Z',
];
const joint = [
  'M-7.5 8L-7.5 -0.05Q-7.5 -3 -4.55 -3L7.5 -3M3 -8L7.22 -3.78Q8 -3 7.22 -2.22L3 2',
  'M-9 8L-9 -0.05Q-9 -4.5 -4.55 -4.5L3.29 -4.5Q4.4 -4.5 3.55 -5.39L2 -7C0.6 -8.4 2.6 -10.4 4 -9L8.4 -4.6Q10 -3 8.4 -1.4L4 3C2.6 4.4 0.6 2.4 2 1L3.55 -0.61Q4.4 -1.5 3.17 -1.5L-5.5 -1.5Q-6 -1.5 -6 -1L-6 8C-6 10.16 -9 10.16 -9 8Z',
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
  const [a, b] = shift(arrow, -2, 1.32, deg),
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
  const [s, f] = shift(minus, 0, 1.3, d);
  return nav('move-' + id, words, a + u + s, [b, v, f], a + 'Z' + u + 'Z');
};
const sort = (id, words, d) => {
  const [a, b] = sign(arrow, 16, 12, 1.4, d);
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
  const head = 'M2.5 2L5.72 5.22Q6.5 6 7.28 5.22L10.5 2';
  const rotate = (paths) => sign(paths, 12, 12, 0.94, d);
  const [a, b] = rotate([
    'M-6.5 8L' + bend + 'L6.5 5.5' + head,
    'M-8 8L-8 -1C-8 -12.4 8 -12.4 8 -1L8 1.66Q8 2.4 8.54 1.9L9.5 1C10.7 -0.2 12.4 1.6 11.3 2.8L7.5 7Q6.5 8 5.5 7L1.5 3C0 1.5 2 -0.5 3.5 1L4.46 1.9Q5 2.4 5 1.66L5 -1C5 -8.4 -5 -8.4 -5 -1L-5 8C-5 10.16 -8 10.16 -8 8Z',
  ]);
  const [tone] = rotate(['M' + bend + 'Z' + head + 'Z']);
  return nav('u-turn-' + id, 'turn around putar balik ' + word, a, b, tone);
};
const signpost = 'M4.6 4.5L17 4.5L20.22 7.72Q21 8.5 20.22 9.28L17 12.5L4.6 12.5Q3 12.5 3 10.9L3 6.1Q3 4.5 4.6 4.5Z';

export default [
  ...[
    ['up-right', 'arrow northeast diagonal external open panah kanan atas serong keluar', 0],
    ['down-right', 'diagonal panah bawah kanan', 90],
    ['down-left', 'diagonal panah bawah kiri', 180],
    ['up-left', 'diagonal panah atas kiri', 270],
  ].map(([id, word, d]) => {
    const [a, b] = sign(diagonal, 12, 12, 1, d);
    return nav('arrow-' + id, word, a, b, a.slice(a.lastIndexOf('M')) + 'Z');
  }),
  ...dirs.map((args) => double(...args)),
  ...dirs.map((args) => end(...args)),
  ...dirs.map(([dir, word, d]) =>
    nav(
      'arrow-' + dir + '-circle',
      'direction panah lingkaran ' + word,
      ...inset(c(12, 12, 9.75), sign(arrow, 12, 12, 1, d)),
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
    'M7 21L7 3.5M3.5 6.5L6.22 3.78Q7 3 7.78 3.78L10.5 6.5M17 3L17 20.5M13.5 17.5L16.22 20.22Q17 21 17.78 20.22L20.5 17.5',
    [
      'M5.5 21L5.5 7.11Q5.5 6.6 5.14 6.96L4.5 7.6C3.1 9 1 7 2.5 5.5L5.4 2.6Q7 1 8.6 2.6L11.5 5.5C13 7 11 9 9.5 7.5L8.86 6.86Q8.5 6.5 8.5 7.01L8.5 21Q7 24.24 5.5 21Z',
      'M15.5 3L15.5 16.89Q15.5 17.4 15.14 17.04L14.5 16.4C13.1 15 11 17 12.5 18.5L15.4 21.4Q17 23 18.6 21.4L21.5 18.5C23 17 21 15 19.5 16.5L18.86 17.14Q18.5 17.5 18.5 16.99L18.5 3Q17 -0.24 15.5 3Z',
    ],
    'M4.28 5.72L6.22 3.78Q7 3 7.78 3.78L9.72 5.72Q10.5 6.5 10.24 7.57L7.29 19.8Q7 21 6.71 19.8L3.76 7.57Q3.5 6.5 4.28 5.72ZM14.28 18.28L16.22 20.22Q17 21 17.78 20.22L19.72 18.28Q20.5 17.5 20.24 16.43L17.29 4.2Q17 3 16.71 4.2L13.76 16.43Q13.5 17.5 14.28 18.28Z',
  ),
  nav(
    'milestone',
    'distance marker kilometer penanda jarak',
    'M5 20.5V9A7 7 0 0 1 19 9V20.5M2.5 20.5H21.5M5 9.5Q12 12 19 9.5M9.5 15.25H14.5',
    ['M4 20V9a8 8 0 0 1 16 0V20Z' + 'M6.75 8.5Q12 10.25 17.25 8.5a1 1 0 0 1 .5 2Q12 12.5 6.25 10.5a1 1 0 0 1 .5-2Z' + r(9, 14.5, 6, 2, 1), r(1.5, 19, 21, 3, 1.5)],
    'M5 9.5V9A7 7 0 0 1 19 9V9.5Q12 12 5 9.5Z',
  ),
  nav(
    'map-pin-check',
    'pin destination confirmed penanda lokasi tujuan tiba',
    ...inset('M20 10.5C20 16.4 12 22 12 22C12 22 4 16.4 4 10.5A8 8 0 0 1 20 10.5Z', sign(tick, 12, 10.5)),
  ),
  nav(
    'locate',
    'current gps position lokasi saat ini bidik',
    c(12, 12, 7.875) + 'M12 2V4.125M12 19.875V22M2 12H4.125M19.875 12H22',
    [
      c(12, 12, 8.875) + c(12, 12, 4.75),
      c(12, 12, 2.75),
      r(10.75, 1, 2.5, 4, 1),
      r(10.75, 19, 2.5, 4, 1),
      r(1, 10.75, 4, 2.5, 1),
      r(19, 10.75, 4, 2.5, 1),
    ],
    c(12, 12, 7.875),
    c(12, 12, 2.75),
  ),
  nav(
    'signpost',
    'direction road guide arah papan penunjuk jalan',
    signpost + 'M11 2.5V4.5M11 12.5V21.5M7 21.5H15',
    [signpost, r(9.5, 1.5, 3, 20, 1.5), r(6, 20, 10, 2.5, 1.25)],
    signpost,
  ),
];
