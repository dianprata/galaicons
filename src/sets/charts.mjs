import { c, layeredIcon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { dots, h, v } from './studio-common.mjs';

const chart = (id, words, ...parts) =>
  layeredIcon('chart-' + id, 'charts', 'graph data analytics grafik diagram bagan analisis ' + words, ...parts);

// Use the same curved origin as the existing line and area charts.
const axis = 'M3 3V18Q3 21 6 21H21';
const axisFill = 'M2 3a1 1 0 0 1 2 0V18Q4 20 6 20H21a1 1 0 0 1 0 2H6Q2 22 2 18Z';
const plot = (id, words, line, fill) =>
  chart(id, words, axis + line, [axisFill, fill], { lightStroke: axis, darkStroke: line });

const horizontal = [12, 18, 8].map((width, i) => h(3, 4.5 + i * 7.5, width, 4));
const parts = [[4.75, 6, 14], [12, 3, 10.75], [19.25, 9, 15]];
const stack = parts.map(([x, top]) => v(x, top, 21 - top, 4));
const seams = parts.map(([x, , y]) => 'M' + (x - 2) + ' ' + y + 'h4').join('');
const caps = parts.map(([x, top, y]) => panel(x - 2.9, top - .9, 5.8, y - top, 2.9, 2.9, 1.875, 1.875));
const bases = parts.map(([x, , y]) => panel(x - 2.9, y + .9, 5.8, 21 - y, 1.875, 1.875, 2.9, 2.9));
const paired = [[4, 4], [8.5, 11], [15.5, 9], [20, 3]];
const pairs = paired.map(([x, y]) => 'M' + x + ' ' + y + 'V17');
const labels = 'M3.5 21H9M15 21H20.5';

// Five spokes extend to the corners of the outer web, leaving the value
// polygon legible even when the pen is set to its maximum width.
const web = 'M10.75 3Q12 2.1 13.25 3L20.5 8.25Q21.65 9.1 21.2 10.5L18.4 19.25Q18 20.5 16.5 20.5H7.5Q6 20.5 5.6 19.25L2.8 10.5Q2.35 9.1 3.5 8.25Z';
const spokes = 'M12 2.6V6.25M21.15 9.25L15.5 11M17.8 20L15.5 16.75M6.2 20L10 15M2.85 9.25L6 10.25';
const polygon = 'M11.4 6.5Q12 6 12.55 6.75L15.5 11L15.8 16Q15.85 17.1 14.85 16.75L10 15L6.5 11Q5.85 10.25 6.7 9.7Z';
const webCut = 'M11 5.1Q12 4.35 13 5.1L18.5 9Q19.5 9.75 19.15 10.85L17.1 17.35Q16.8 18.5 15.6 18.5H8.4Q7.2 18.5 6.9 17.35L4.85 10.85Q4.5 9.75 5.5 9Z';
const scatter = [[7.25, 15], [8.75, 8.75], [12.5, 12], [16.25, 5.25], [18.5, 14.5], [20.25, 9]];
const bubbles = [[7, 7.25, 4.25], [8.5, 18, 2.75], [17.25, 13, 3.75]];
const circles = bubbles.map(args => c(...args));

const candles = [[4.75, 6.5, 10, 16.5, 20], [12, 2.75, 5.5, 13, 16], [19.25, 5, 8.5, 17.75, 21.25]];
const bodies = candles.map(([x, , top, base]) => r(x - 2, top, 4, base - top, 1.5));
const wicks = candles.map(([x, y, top, base, end]) => 'M' + x + ' ' + y + 'V' + top + 'M' + x + ' ' + base + 'V' + end).join('');
const slices = [
  'M3.25 6.5Q1.25 3.5 4.75 3.5H19.25Q22.75 3.5 20.75 6.5L19 9Q12 10 5 9Z',
  'M5 9Q12 10 19 9L15.25 14.5Q12 15.25 8.75 14.5Z',
  'M8.75 14.5Q12 15.25 15.25 14.5L13.25 20Q12 23 10.75 20Z',
];
const funnel = [
  'M2.75 6.25Q.25 2.5 4.75 2.5H19.25Q23.75 2.5 21.25 6.25L20 8Q12 9 4 8Z',
  'M5.25 10Q12 11 18.75 10L16 13.75Q12 14.5 8 13.75Z',
  'M9 15.75Q12 16.25 15 15.75L13.6 20Q12 24.5 10.4 20Z',
];
const tiles = [[3, 3, 9.75, 18], [16, 3, 5, 9], [16, 15.25, 5, 5.75]];
const blocks = tiles.map(([x, y, w, height]) => r(x, y, w, height, 2.25));

// A gain followed by a loss, with a thin bridge at each balance.
const levels = [[3.25, 13, 21], [9, 4, 13], [15, 4, 9], [20.75, 9, 21]];
const falls = levels.map(([x, y, end]) => 'M' + x + ' ' + y + 'V' + end);
const bridges = h(3.25, 13, 5.75, 1.25) + h(9, 4, 6, 1.25) + h(15, 9, 5.75, 1.25);
const trace = 'M3 10.5L8 6Q9 5 10.5 6L13 7.75Q14.5 8.75 15.75 7.5L21 3';
const traceFill = 'M2.25 9.5L7.25 5Q9 3.45 11.25 5L13.75 6.75Q14.25 7.1 14.85 6.6L20.1 2.1C21.4 1 23.1 2.8 21.85 4L16.6 8.5Q14.5 10.25 12.25 8.75L9.75 7Q9 6.5 8.5 7.05L3.85 11.45C2.6 12.6 .9 10.7 2.25 9.5Z';
const columns = [[5, 15], [12, 13], [19, 10.5]];
const mixedBars = columns.map(([x, y]) => v(x, y, 21 - y, 3.75));

const spline = 'M7 15C10 15 8.75 7 12 7C15 7 13.5 14 17 14C20.5 14 18.25 4 21 4';
const splineFill = 'M7 13.5C8.5 13.5 7.75 5.5 12 5.5C16 5.5 15.25 12.5 17 12.5C18.5 12.5 16.75 2.5 21 2.5a1.25 1.25 0 0 1 0 2.5C20 5 21.5 15.5 17 15.5C12.8 15.5 13.75 8.5 12 8.5C10.5 8.5 11 16.5 7 16.5a1.5 1.5 0 0 1 0-3Z';
const step = 'M7 16.5H10Q11 16.5 11 15.5V12Q11 11 12 11H16Q17 11 17 10V5.5Q17 4.5 18 4.5H21';
const stepFill = 'M7 15H9.5V12Q9.5 9.5 12 9.5H15.5V5.5Q15.5 3 18 3H21a1.5 1.5 0 0 1 0 3H18.5V10Q18.5 12.5 16 12.5H12.5V15.5Q12.5 18 10 18H7a1.5 1.5 0 0 1 0-3Z';

const heat = [1, 2, 0, 2, 2, 1, 0, 1, 2];
const cells = (level, size) => heat.map((value, i) => {
  const x = 4.75 + 7.25 * (i % 3);
  const y = 4.75 + 7.25 * Math.floor(i / 3);
  return value === level ? r(x - size / 2, y - size / 2, size, size, Math.min(size / 2, 1.5)) : '';
}).join('');
const ranges = [[3.5, 14.5, 5], [8, 20.5, 12], [5, 11, 19]];
const ends = ranges.flatMap(([left, right, y]) => [[left, y], [right, y]]);
const spans = ranges.map(([left, right, y]) => 'M' + left + ' ' + y + 'H' + right).join('');

export default [
  chart('bar-horizontal', 'batang mendatar horizontal ranking peringkat',
    horizontal.join(''), [13.5, 20, 9.5].map((w, i) => h(2, 4.75 + 7.25 * i, w, 5.5)),
    { light: horizontal[0] + horizontal[2], dark: horizontal[1] }),
  chart('bar-stacked', 'column categories batang bertumpuk kolom kategori komposisi',
    stack.join('') + seams, [...caps, ...bases], { light: caps, dark: bases }),
  chart('bar-grouped', 'comparison group compare batang berkelompok kelompok perbandingan',
    pairs.join('') + labels,
    [...paired.map(([x, y]) => v(x, y - 1, 19 - y, 3.25)), h(2.25, 21, 8, 2), h(13.75, 21, 8, 2)],
    { lightStroke: pairs[1] + pairs[3], darkStroke: pairs[0] + pairs[2] + labels }),
  chart('radar', 'spider web polygon jaring kemampuan perbandingan',
    web + spokes + polygon, [web + webCut, polygon], { light: web, dark: polygon }),
  chart('scatter', 'dots correlation plot sebar titik korelasi pencar',
    axis, [axisFill, dots(scatter, 1.875)], { lightStroke: axis, dark: dots(scatter, 1.625) }, dots(scatter, 1.375)),
  chart('bubble', 'circle size proportion gelembung ukuran proporsi lingkaran',
    circles.join(''), bubbles.map(([x, y, radius]) => c(x, y, radius + .875)),
    { light: circles[0] + circles[1], dark: circles[2] }),
  chart('candlestick', 'trading stocks prices candle financial saham harga lilin bursa',
    bodies.join('') + wicks,
    candles.flatMap(([x, y, top, base, end]) => [r(x - 2.75, top - .5, 5.5, base - top + 1, 2), v(x, y - .75, end - y + 1.5, 2)]),
    { light: bodies[0] + bodies[2], dark: bodies[1], darkStroke: wicks }),
  chart('funnel', 'conversion sales stages corong konversi penjualan tahapan',
    slices.join(''), funnel, { light: funnel[1] + funnel[2], dark: funnel[0] }),
  chart('treemap', 'hierarchy proportion rectangle peta pohon persegi hierarki proporsi',
    blocks.join(''), tiles.map(([x, y, w, height]) => r(x - .75, y - .75, w + 1.5, height + 1.5, 2.875)),
    { light: blocks[1] + blocks[2], dark: blocks[0] }),
  chart('waterfall', 'bridge change cash flow air terjun arus kas perubahan',
    falls.join(''), [levels.map(([x, y, end]) => v(x, y - 1.25, end - y + 2.5, 3.75)).join(''), bridges],
    { light: bridges, dark: levels.map(([x, y, end]) => v(x, y - 1, end - y + 2, 3.5)) }, bridges),
  chart('mixed', 'line column combo combination kombinasi gabungan garis batang campuran',
    trace + mixedBars.join(''), [traceFill, ...columns.map(([x, y]) => v(x, y - .75, 22.5 - y, 5.25))],
    { light: mixedBars, darkStroke: trace }),
  plot('spline', 'smooth curve wave kurva mulus gelombang lengkung', spline, splineFill),
  chart('heatmap', 'heat density matrix peta panas intensitas matriks kepadatan',
    cells(1, 4), cells(0, 2.5) + cells(1, 4.25) + cells(2, 5.875),
    { light: cells(0, 2.75) + cells(1, 5.25), dark: cells(2, 5.25) }, cells(0, 2.25) + cells(2, 5.25)),
  plot('step', 'stair levels sequence tangga tingkat bertahap undak', step, stepFill),
  chart('range', 'interval min max minimum maximum rentang jangkauan batas jarak',
    spans, [dots(ends, 2.25), ...ranges.map(([left, right, y]) => h(left, y, right - left))],
    { lightStroke: spans, dark: dots(ends, 2) }, dots(ends, 1.875)),
];
