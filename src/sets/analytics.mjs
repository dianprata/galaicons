import { c, layeredIcon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const chart = (id, words, ...art) => layeredIcon('chart-' + id, 'charts',
  'graph plot data analytics grafik diagram bagan analisis ' + words, ...art);

// Angles at the base are softened to match the funnel chart.
const pyramid = 'M3 17.75L10.75 4Q12 1.75 13.25 4L21 17.75Q22.5 20.5 19.25 20.5H4.75Q1.5 20.5 3 17.75Z';
const tiers = 'M8 9Q12 10 16 9M5.25 14Q12 15.5 18.75 14';
const peak = 'M8.75 8.25L10.75 4Q12 .75 13.25 4L15.25 8.25Q12 9 8.75 8.25Z';
const waist = 'M7.75 10Q12 11 16.25 10L18.25 13.5Q12 14.75 5.75 13.5Z';
const base = 'M4.75 15.25Q12 16.5 19.25 15.25L21.75 19.25Q22.75 21.5 20 21.5H4Q1.25 21.5 2.25 19.25Z';

const half = 'M2.75 16.5a9.25 9.25 0 1 1 18.5 0';
const dial = 'M2 16.5a10 10 0 1 1 20 0a1.5 1.5 0 0 1-3 0a7 7 0 1 0-14 0a1.5 1.5 0 0 1-3 0Z';
const needle = 'M12 16.5L15.5 12.75';
const pivot = c(12, 16.5, 1.875);
const gauge = [c(12, 16.5, 2.5), diagonal(12, 16.5, 15.5, 12.75, 1.125)];

const bins = [[3, 13], [7.5, 7], [12, 3], [16.5, 10]];
const steps = 'M3 21V14Q3 13 4 13H7.5V8Q7.5 7 8.5 7H12V4Q12 3 13 3H15.5Q16.5 3 16.5 4V10H20Q21 10 21 11V21Z';
const dividers = 'M7.5 13V21M12 7V21M16.5 10V21';
const columns = bins.map(([x, top]) => r(x, top, 4.5, 21 - top, .875));
const quartiles = r(5.75, 7.25, 12.5, 9.5, 1.875);
const whiskers = 'M2.375 9.5V14.5M2.375 12H5.75M18.25 12H21.625M21.625 9.5V14.5';
const sides = [v(2.6, 8.5, 7, 2.25), v(21.4, 8.5, 7, 2.25), h(2, 12, 5, 2), h(17, 12, 5, 2)];

const valley = 'M3 15L8 12Q9 11.25 10 12L14 15Q15 15.75 16 15L21 12';
const lower = valley + 'V18Q21 21 18 21H6Q3 21 3 18Z';
const upper = 'M3 8.75L8 4.25Q9 3.25 10 4.25L14 8Q15 9 16 8L21 3V12L16 15Q15 15.75 14 15L10 12Q9 11.25 8 12L3 15Z';
const dashes = [[3, 19.5, 5.25, 15.5], [7.25, 11.75, 9.5, 7.75], [12.75, 11, 15.25, 13.5], [17.75, 9, 20.75, 3.75]];
const points = dashes.map(([x, y, to, b]) => 'M' + x + ' ' + y + 'L' + to + ' ' + b);

// Leave a 2-unit cross between sectors. Trim each arc at the gutter
// instead of moving its centre away from (12, 12).
const sectors = [
  'M11 11V1.648A10.4 10.4 0 0 0 1.648 11Z',
  'M13 11V4.164A7.9 7.9 0 0 1 19.836 11Z',
  'M13 13H22.352A10.4 10.4 0 0 1 13 22.352Z',
  'M11 13H5.679A6.4 6.4 0 0 0 11 18.321Z',
];
const source = v(4, 4.5, 15, 3);
const nodes = v(20, 2.5, 7.5, 3) + v(20, 14, 7.5, 3);
const streams = 'M5.5 10C13 10 10 6 18.5 6M5.5 14C13 14 10 18 18.5 18';
const flows = [
  'M4 6.75C11 6.75 10 3.5 20 3.5V9C12 9 13 12 4 12Z',
  'M4 13.75C13 13.75 13 16 20 16V20.5C10 20.5 11 17.25 4 17.25Z',
];

const targets = [[3, 5, 14, 11], [3, 12, 8, 15], [3, 19, 21, 13]];
const lengths = targets.map(([x, y, end]) => h(x, y, end - x, 3.25));
const cuts = targets.map(([, y,, goal]) => 'M' + goal + ' ' + (y - 2.125) + 'v4.25').join('');
const pareto = [[3, 11], [8, 14], [13, 17], [18, 19]];
const rising = 'M3 7C8 4 13 3 21 3';
const rise = 'M2.5 6Q9 1.75 21 1.75a1.25 1.25 0 0 1 0 2.5Q9 4.25 3.5 8.25a1.25 1.25 0 0 1-1-2.25Z';

export default [
  chart('gauge', 'meter performance speed kpi indikator pengukur performa kecepatan',
    half + needle, [dial, ...gauge], { lightStroke: half, dark: pivot, darkStroke: needle }, pivot),
  chart('pyramid', 'hierarchy stages levels piramida tingkat jenjang hierarki',
    pyramid + tiers, [peak, waist, base], { light: pyramid, dark: waist }),
  chart('histogram', 'frequency bins distribution histogram distribusi frekuensi statistik',
    steps + dividers, bins.map(([x, y]) => r(x - .875 + (x - 3)/9, y - .75, 3.75, 22.5 - y, 1.125)),
    { light: columns[0] + columns[2], dark: columns[1] + columns[3] }),
  chart('box-plot', 'quartile median whiskers statistics kuartil kotak rentang statistik',
    quartiles + whiskers + 'M10.5 7.25V16.75',
    [...sides, panel(4.85, 6.35, 4.65, 11.3, 2.775, 1.5, 1.5, 2.775),
      panel(11.5, 6.35, 7.65, 11.3, 1.5, 2.775, 2.775, 1.5)],
    { light: quartiles, darkStroke: whiskers + 'M10.5 7.25V16.75' }),
  chart('area-stacked', 'layers volume cumulative bidang berlapis bertumpuk kumulatif',
    upper + 'M3 15V18Q3 21 6 21H18Q21 21 21 18V12', [upper, 'M2.5 17L8 13.75Q9 13.25 10 14L14 17Q15 17.75 16 17L21.5 13.75V18Q21.5 21.75 18 21.75H6Q2.5 21.75 2.5 18Z'],
    { light: upper, dark: lower }),
  chart('line-dashed', 'projection forecast trend dotted garis putus proyeksi prediksi tren',
    points.join(''), dashes.map(d => diagonal(...d, 1.5)), { lightStroke: points.slice(0, 2), darkStroke: points.slice(2) }),
  chart('polar', 'radial rose circular angle kutub lingkaran sudut mawar',
    'M12 12H2.5A9.5 9.5 0 0 1 12 2.5V21.5A9.5 9.5 0 0 0 21.5 12H12M12 5A7 7 0 0 1 19 12M12 17.5A5.5 5.5 0 0 1 6.5 12',
    sectors, { light: [sectors[1], sectors[3]], dark: [sectors[0], sectors[2]] }),
  chart('sankey', 'flow distribution stream process alir aliran distribusi proses',
    source + nodes + streams, [v(3.5, 3, 18, 3.5), ...flows, v(20.5, 1.5, 9, 3.5), v(20.5, 12.5, 9, 3.5)],
    { light: flows, dark: [source, nodes] }),
  chart('bullet', 'comparison goal performance target sasaran capaian performa perbandingan',
    targets.map(([x, y, end]) => 'M' + x + ' ' + y + 'H' + end).join('') + cuts,
    [h(2, 5, 7.25, 3.75), h(12.75, 5, 2.5, 3.75), h(2, 12, 7.5, 3.75), h(2, 19, 9.25, 3.75), h(14.75, 19, 7.25, 3.75),
      ...targets.map(([, y,, goal]) => v(goal, y-3, 6, 1.75))],
    { light: lengths, darkStroke: cuts }),
  chart('pareto', 'cumulative frequency ranking category kumulatif frekuensi peringkat kategori',
    rising + pareto.map(([x, y]) => 'M' + (x + 1.5) + ' ' + y + 'V21').join(''),
    [rise, ...pareto.map(([x, y]) => r(x - .25, y - .75, 3.5, 22.25 - y, 1.25))],
    { light: pareto.map(([x, y]) => v(x + 1.5, y, 22 - y, 3.25)), darkStroke: rising }),
];
