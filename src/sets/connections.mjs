import { c, layeredIcon, r } from '../draw.mjs';
import { plus, sign, tick, warning } from './controls-parts.mjs';
import { diagonal, dots, v } from './studio-common.mjs';
import { hardware } from './connections-parts.mjs';

const connect = (id, ...art) => layeredIcon(id, 'connectivity', ...art);
const wifi = (id, keywords, ...art) => connect('wifi-' + id,
  'wireless network internet nirkabel jaringan koneksi ' + keywords, ...art);
const slash = 'M3 3L21 21';
const slashFill = diagonal(3, 3, 21, 21);

// A dotted arc shows the unavailable part of the signal, even in monochrome.
const inner = 'M6 11.5Q12 6.1 18 11.5';
const base = 'M9 15Q12 12.3 15 15';
const seed = c(12, 18.5, 1.375);
const outerDots = [[3, 8], [7.5, 4.95], [12, 3.95], [16.5, 4.95], [21, 8]];
const innerDots = [[6, 11.5], [10, 9.1], [14, 9.1], [18, 11.5]];
const innerBand = 'M5.05 10.6Q12 4.4 18.95 10.6a1.4 1.4 0 0 1-1.9 2.06Q12 8.2 6.95 12.66a1.4 1.4 0 0 1-1.9-2.06Z';
const baseBand = 'M8.3 14.25Q12 11.1 15.7 14.25a1.3 1.3 0 0 1-1.7 1.97Q12 14.55 10 16.22a1.3 1.3 0 0 1-1.7-1.97Z';
function reception(id, words, medium) {
  const dim = medium ? outerDots : outerDots.concat(innerDots);
  const lines = (medium ? inner : '') + base;
  const ink = seed + dots(dim, 1.05);
  const active = (medium ? innerBand : '') + baseBand + c(12, 19.25, 1.9);
  return wifi(id, 'signal strength sinyal kekuatan ' + words,
    lines, active + dots(dim, 1.4), { light: dots(dim, 1.25), dark: active }, ink);
}

// Move the focus of the arcs to the left so the inset never obscures the dot.
const waves = 'M2.75 8C7.75 3.25 15.5 2.25 21.25 7.25M5.5 11.75Q10.25 7.5 15.25 9.25M8.25 15.5Q10 14 11.75 14';
const waveDot = c(10, 19, 1.375);
const bands =
  'M2 7C7.25 1.9 15.75 .75 22 6.25C23.4 7.5 21.7 9.75 20.25 8.5C15 4 8.45 5 3.9 9.1C2.5 10.35 .65 8.3 2 7Z' +
  'M4.55 10.9Q9.75 6.2 15.95 8.25C17.7 8.8 16.9 11.45 15.1 10.85Q10.35 9.45 6.35 12.95C5 14.15 3.15 12.2 4.55 10.9Z' +
  'M7.25 14.75Q9.25 12.75 12 12.75a1.325 1.325 0 0 1 0 2.65Q10.4 15.4 9.05 16.65C7.8 17.85 5.9 16.1 7.25 14.75Z' +
  c(10, 19.5, 1.875);
function status(id, words, [line, fill, ink = '']) {
  return wifi(id, words, waves + line, [bands, fill].flat(),
    { lightStroke: waves, dark: waveDot + ink, darkStroke: line }, waveDot + ink);
}
const padlock = [
  r(15.5, 16.5, 6, 4.5, 1.25),
  r(14.75, 15.875, 7.5, 6, 1.8) + 'M15.5 15.875V15.5a3 3 0 0 1 6 0V15.875H19.75V15.5a1.25 1.25 0 0 0-2.5 0V15.875Z',
  'M15.625 16.5V15.25a2.875 2.875 0 0 1 5.75 0V16.5H19.625V15.25a1.125 1.125 0 0 0-2.25 0V16.5Z',
];
const lens = (x, y) => [
  c(x, y, 2.5) + 'M' + (x + 1.77) + ' ' + (y + 1.77) + 'l1.85 1.85',
  [c(x, y, 3.625) + c(x, y, 1.5), diagonal(x + 1.875, y + 1.875, x + 3.625, y + 3.625, 1.125)],
];
const silence = 'M3 8Q4.4 6.75 6.2 5.85M10.5 4Q16 3.5 21 8M6 11.5Q8.6 9.05 10 9.1M15 9.475Q16.6 10.1 18 11.5M9 15Q11.75 12.5 14.25 14.25';
const mutedBands =
  'M2.15 7L4.1 5.4L6.15 7.45L4.05 9.15C2.5 10.5 .75 8.3 2.15 7ZM8.7 2.95Q15.3 1.35 21.9 7C23.35 8.3 21.45 10.45 20 9.1Q15.5 5.3 11.5 5.75Z' +
  'M5.2 10.6Q6.5 9.5 7.95 9.1L10.25 11.4Q8.5 11.6 7 12.7C5.5 13.9 3.85 11.75 5.2 10.6ZM14 8.25Q17 8.5 18.85 10.6Q20 12.15 18.05 12.3Z' +
  'M8.6 14.15Q10.2 12.85 11.8 12.75L14.55 15.5Q11.9 14.95 10.3 16.2C9 17.3 7.3 15.2 8.6 14.15Z' + c(12, 19.5, 1.75);

// Use the same local coordinate system for both the paired and discovery states.
const rune = [
  'M-5 -4.5L4.6 3.75Q5.5 4.5 4.6 5.25L1 8.25Q0 9 0 7.75L0 -7.75Q0 -9 1 -8.25L4.6 -5.25Q5.5 -4.5 4.6 -3.75L-5 4.5',
  'M-1.2 -9Q-1.2 -11 .5 -9.75L6 -5.5Q7.25 -4.5 6 -3.5L1.9 0L6 3.5Q7.25 4.5 6 5.5L.5 9.75Q-1.2 11 -1.2 9L-1.2 2.65L-4.2 5.45C-5.45 6.55 -7.1 4.75 -5.85 3.55L-1.8 0L-5.85 -3.55C-7.1 -4.75 -5.45 -6.55 -4.2 -5.45L-1.2 -2.65Z' +
    'M1.15 -6.25L3.45 -4.5L1.15 -2.6ZM1.15 6.25L3.45 4.5L1.15 2.6Z',
];
const [paired, pairedFill] = sign(rune, 12, 12);
const [discovery, discoveryFill] = sign(rune, 7.25, 12, .85);
const pairDots = [[3.375, 12], [20.625, 12]];
const [magnifier, magnifierFill] = lens(18, 13.875);
const brokenRune = 'M12 12V19.75Q12 21 13 20.25L16.85 17.05M12 12L7 16.5M12 7.4V4.25Q12 3 13 3.75L16.6 6.75Q17.5 7.5 16.6 8.25L14.6 9.9';
const brokenRuneFill =
  'M10.8 6.25V3Q10.8 1 12.5 2.25L18 6.5Q19.25 7.5 18 8.5L15.75 10.4L14 8.65L15.45 7.5L13.15 5.75V8.6Z' +
  'M12 11L18 17L12.5 21.75Q10.8 23 10.8 21V14.65L7.8 17.45C6.55 18.55 4.9 16.75 6.15 15.55ZM13.15 18.25L15.45 16.5L13.15 14.6Z';
const bluetooth = (id, words, ...art) => connect('bluetooth-' + id,
  'wireless device nirkabel perangkat ' + words, ...art);

// Inactive cellular bars are marked with dots rather than relying on colour.
const columns = [4.5, 9.5, 14.5, 19.5];
const signal = (id, words, ...art) => connect('signal-' + id,
  'mobile cellular reception sinyal seluler jaringan ' + words, ...art);
function bars(id, words, count) {
  const active = columns.slice(0, count);
  const line = active.map((x, i) => 'M' + x + ' ' + (17.5 - i * 4.5) + 'V20').join('');
  const filled = columns.map((x, i) => v(x, 15.5 - i * 4.25, 6 + i * 4.25, 3.25));
  const fill = filled.slice(0, count).join('');
  const points = columns.slice(count).flatMap((x, i) =>
    Array.from({ length: count + i + 1 }, (_, n) => [x, 19.75 - 5 * n]));
  const ink = dots(points, 1.05);
  return signal(id, words, line, fill + dots(points, 1.35), { light: filled.slice(count), dark: fill }, ink);
}
const cutBars = 'M4.5 17.5V20M9.5 14.5V20M14.5 8.5V9.5M14.5 19.5V20M19.5 4V14.5';
const cutBarsFill = v(4.5, 15.5, 6, 3.25) + v(9.5, 13, 8.5, 3.25) +
  v(14.5, 7, 3.875, 3.25) + v(14.5, 18, 3.5, 3.25) + v(19.5, 2.75, 13.25, 3.25);

export default [
  wifi('off', 'disabled disconnected offline mati nonaktif putus',
    silence + slash, [mutedBands, slashFill], { lightStroke: silence, light: seed, darkStroke: slash }, seed),
  reception('low', 'weak low lemah rendah', false),
  reception('medium', 'moderate average sedang menengah', true),
  status('lock', 'secure private password gembok aman terkunci sandi', padlock),
  status('check', 'connected success online terhubung tersambung centang', sign(tick, 18.5, 17.5, .78)),
  status('x', 'unavailable failed error gagal gangguan silang', sign(plus, 18.5, 17.25, .93, 45)),
  status('plus', 'add join new tambah baru gabung', sign(plus, 18.5, 17.25, .78)),
  status('alert', 'warning issue problem peringatan masalah gangguan', sign(warning, 19, 16.75, .95)),
  status('search', 'scan find nearby cari pindai sekitar', lens(18, 16.75)),
  bluetooth('off', 'disconnected disabled mati putus nonaktif', brokenRune + slash,
    [brokenRuneFill, slashFill], { lightStroke: brokenRune, darkStroke: slash }),
  bluetooth('connected', 'paired pairing terhubung tersambung dipasangkan', paired,
    pairedFill + dots(pairDots, 1.7), { light: dots(pairDots, 1.75), dark: pairedFill }, dots(pairDots, 1.4)),
  bluetooth('search', 'discover scan pairing cari pindai temukan pasangkan',
    discovery + magnifier, [discoveryFill, ...magnifierFill], { lightStroke: discovery, darkStroke: magnifier }),
  bars('low', 'weak rendah lemah', 1),
  bars('medium', 'half average sedang setengah', 2),
  signal('off', 'offline lost disconnected no service mati hilang putus tanpa layanan',
    cutBars + slash, [cutBarsFill, slashFill], { lightStroke: cutBars, darkStroke: slash }),
  ...hardware,
];
