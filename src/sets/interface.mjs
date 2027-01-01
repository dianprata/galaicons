import { c, r, layeredIcon } from '../draw.mjs';
import { cards, funnel } from './core.mjs';
import { rotateLeft } from './move.mjs';
import { plus, minus, sign, tick } from './controls-parts.mjs';

const ui = (id, ...parts) => layeredIcon(id, 'general', ...parts);

const track = r(2.5, 5.75, 19, 12.5, 6.25);
const trackFill = r(1.75, 5, 20.5, 14, 7);
function toggle(side, words, center) {
  const knob = c(center, 12, 2.625);
  const knobFill = c(center, 12, 3.75);
  return ui('toggle-' + side, 'switch button control sakelar saklar tombol ' + words,
    track + knob, trackFill + knobFill, { light: trackFill, dark: knobFill });
}

const tiles = cards.slice(0, 3).join('');
const addTile = sign(plus, 17.5, 17.5, 0.8125);
const centers = [4.5, 12, 19.5];
const compact = (size, radius) => centers.flatMap(y =>
  centers.map(x => r(x - size / 2, y - size / 2, size, size, radius)));
const cells = compact(4.75, 1.75);

// Keep room for the badge next to the curved stem of the original funnel.
function filter(id, words, angle) {
  const [line] = sign(plus, 20, 18.75, angle ? 0.68 : 0.5, angle);
  const [, fill] = sign(plus, 19.25, 18.25, angle ? 0.84 : 0.72, angle);
  return ui('filter-' + id, 'funnel refine saring penyaring filter ' + words,
    funnel + line, [funnel, fill], { light: funnel, darkStroke: line });
}

// The sidebar divider bows gently into the content. The opening arrow
// points away from the rail and the closing arrow points back to it.
const windowFrame = r(2.75, 4, 18.5, 16, 4.25);
const panelFill = r(2, 3.25, 20, 17.5, 5);
const chevron = [
  'M-1.5 -3L1 -0.5Q1.5 0 1 0.5L-1.5 3',
  'M-2.25 -2.25C-3.25 -3.25 -1.75 -4.75 -.75 -3.75L2.1 -.9Q3 0 2.1 .9L-.75 3.75C-1.75 4.75 -3.25 3.25 -2.25 2.25L0 0Z',
];
function panel(left, open) {
  const side = left ? 'left' : 'right';
  const action = open ? 'open' : 'close';
  const words = 'sidebar drawer menu panel bilah samping ' +
    (left ? 'kiri ' : 'kanan ') + (open ? 'expand show tampilkan buka' : 'collapse hide sembunyikan tutup');
  const edge = left ? 'M8.5 4Q10 12 8.5 20' : 'M15.5 4Q14 12 15.5 20';
  const rail = left
    ? 'M8.5 3.25Q10 12 8.5 20.75H7A5 5 0 0 1 2 15.75V8.25A5 5 0 0 1 7 3.25Z'
    : 'M15.5 3.25Q14 12 15.5 20.75H17A5 5 0 0 0 22 15.75V8.25A5 5 0 0 0 17 3.25Z';
  const divider = left ? 'M7.5 3.25Q9 12 7.5 20.75H9.5Q11 12 9.5 3.25Z'
    : 'M16.5 3.25Q15 12 16.5 20.75H14.5Q13 12 14.5 3.25Z';
  const [line, cut] = sign(chevron, left ? 15.5 : 8.5, 12, 1, left === open ? 0 : 180);
  return ui('panel-' + side + '-' + action, words, windowFrame + edge + line,
    panelFill + divider + cut, { light: panelFill, dark: rail, darkStroke: line });
}

const rows = [5, 12, 19];
const ruled = 'M10.75 5H21M10.75 12H21M10.75 19H18';
const thickRules = rows.map(y => r(9.75, y - 1.375, y === 19 ? 9.5 : 12.25, 2.75, 1.375));
const ticks = rows.map(y => sign(tick, 5, y, 0.6));
// Fixed-width numbers stay legible when the lines use a heavier pen.
const numbers = [
  'M3 3.85L4.6 2.5Q5.8 1.75 5.8 3V7a.8 .8 0 0 1-1.6 0V4.55L4 4.8Q2.9 5.55 3 3.85Z',
  'M2.75 10.75C3.55 8.1 8.4 8.8 7 11.8Q6.8 12.25 5.2 13.5H6.75a.7 .7 0 0 1 0 1.4H3.4Q2.1 14.9 2.9 13.6L5.4 11.5C6.5 10.3 4.65 10.15 4.1 11.25Q3 12.25 2.75 10.75Z',
  'M3.25 16.15H6.4Q7.85 16.15 6.95 17.4L5.85 18.35C8.95 19.1 6.75 23.65 3.05 21.35C2.25 20.8 2.9 19.55 3.85 20.15C5.7 21.25 6.85 19.35 4.5 19.55Q3.2 19.6 3.95 18.45L5 17.55H3.25a.7 .7 0 0 1 0-1.4Z',
].join('');

function listChange(id, words, symbol) {
  const [line, fill] = sign(symbol, 18.25, 17.75, 0.8);
  const bars = 'M8.5 5H21M8.5 12H14M8.5 19H10.5';
  const dots = rows.map(y => c(4, y, 1.125)).join('');
  const bold = rows.map((y, i) => c(4, y, 1.75) + r(7.5, y - 1.25, [14.5, 7.5, 4][i], 2.5, 1.25));
  return ui('list-' + id, 'daftar baris row ' + words, bars + line, [...bold, fill],
    { lightStroke: bars, dark: dots, darkStroke: line }, dots);
}

// Follow a clockwise sweep. The tail is deliberately smaller than the head.
const orbit = [[18, 6], [20.5, 12], [18, 18], [12, 20.5], [6, 18], [3.5, 12], [6, 6], [12, 3.5]];
const dots = (start, step = 0.125) => orbit.map(([x, y], i) => c(x, y, start + i * step));
const smallDots = dots(0.8125, 0.0625).join('');
const tintedDots = dots(1.125);
const progress = r(2.5, 7.5, 19, 9, 4.5);
const progressFill = r(1.75, 6.75, 20.5, 10.5, 5.25);
const glass = 'M7 3H17Q19 3 19 5C19 8.75 14.5 10 14.5 12S19 15.25 19 19Q19 21 17 21H7Q5 21 5 19C5 15.25 9.5 14 9.5 12S5 8.75 5 5Q5 3 7 3Z';
const glassFill = 'M7 2H17Q20 2 20 5C20 8.75 16 10.25 15.5 12C16 13.75 20 15.25 20 19Q20 22 17 22H7Q4 22 4 19C4 15.25 8 13.75 8.5 12C8 10.25 4 8.75 4 5Q4 2 7 2Z';
const sand = 'M6 7.5Q12 9.5 18 7.5C16.25 9.5 14.5 10.5 14.5 12H9.5C9.5 10.5 7.75 9.5 6 7.5Z' +
  'M6.75 20Q12 13.25 17.25 20L17.75 20.9Q12 21.5 6.25 20.9Z';
const [clockLine, clockFill] = sign([
  'M0 -4L0 -.85Q0 0 .75 .45L3.25 2',
  'M-1.125 -4C-1.125 -5.5 1.125 -5.5 1.125 -4L1.125 -.7L3.8 .95C5.15 1.75 4 3.7 2.65 2.9L-.4 1.05Q-1.125 .6 -1.125 -.25Z',
], 12.5, 12);

const pointer = 'M8.75 10.75Q7.5 7.5 10.75 8.75L20.5 12.5Q22.5 13.25 20.5 14L17.25 15.25Q16.5 15.5 17 16L20.25 19.25Q21 20 20.25 20.75L20 21Q19.25 21.75 18.5 21L15.25 17.75Q14.75 17.25 14.5 18L13.5 20.5Q12.75 22.5 12 20.5Z';
const ray = ['M-1 0L1 0', 'M-1 -1L1 -1C2.35 -1 2.35 1 1 1L-1 1C-2.35 1 -2.35 -1 -1 -1Z'];
const sparks = [135, 180, 225, 270, 315].map(angle => {
  const radians = angle * Math.PI / 180;
  return sign(ray, 10 + 6.5 * Math.cos(radians), 10 + 6.5 * Math.sin(radians), 1, angle);
});
const rays = sparks.map(([line]) => line).join('');

export default [
  toggle('left', 'off disabled nonaktif mati kiri', 8.75),
  toggle('right', 'on enabled aktif nyala kanan', 15.25),
  filter('plus', 'add rule tambah aturan', 0),
  filter('x', 'clear reset remove hapus bersihkan atur ulang', 45),
  ui('grid-compact', 'apps launcher tiles small dense menu kisi aplikasi rapat kecil',
    compact(4, 1.25).join(''), compact(5, 1.875).join(''),
    { light: cells.filter((_, i) => i % 2).join(''), dark: cells.filter((_, i) => !(i % 2)).join('') }),
  ui('grid-plus', 'add tile widget apps tambah kisi aplikasi',
    tiles + addTile[0], tiles + addTile[1], { light: tiles, darkStroke: addTile[0] }),
  ui('list-check', 'daftar tugas centang selesai checklist done tasks todo',
    ruled + ticks.map(t => t[0]).join(''), [...thickRules, ...ticks.map(t => t[1])],
    { lightStroke: ruled, darkStroke: ticks.map(t => t[0]) }),
  ui('list-ordered', 'daftar bernomor urutan angka numbered numbers ranking',
    ruled, [...thickRules, numbers], { lightStroke: ruled, dark: numbers }, numbers),
  listChange('plus', 'add append insert tambah sisipkan', plus),
  listChange('minus', 'remove delete kurangi hapus', minus),
  panel(true, true), panel(true, false), panel(false, true), panel(false, false),
  ui('loader', 'loading spinner progress wait busy memuat muat tunggu proses putar',
    'M21.25 12A9.25 9.25 0 1 1 12 2.75',
    'M22 12A10 10 0 1 1 12 2a1.625 1.625 0 0 1 0 3.25A6.75 6.75 0 1 0 18.75 12a1.625 1.625 0 0 1 3.25 0Z',
    {
      // The leading quarter turns into the lower end of the same open arc.
      light: 'M12 22A10 10 0 0 1 12 2a1.625 1.625 0 0 1 0 3.25A6.75 6.75 0 0 0 12 18.75Z',
      dark: 'M22 12A10 10 0 0 1 12 22a1.625 1.625 0 0 1 0-3.25A6.75 6.75 0 0 0 18.75 12a1.625 1.625 0 0 1 3.25 0Z',
    }),
  ui('loader-dots', 'loading spinner progress wait busy memuat proses tunggu titik',
    smallDots, dots(1.375).join(''),
    { light: tintedDots.slice(0, 5).join(''), dark: tintedDots.slice(5).join('') }, smallDots),
  ui('progress-bar', 'loading indicator status meter kemajuan progres memuat bilah proses',
    progress + 'M6.5 12H12.5',
    progressFill + 'M13 9H17A3 3 0 0 1 17 15H13Q13.8 12 13 9Z',
    { light: progressFill, dark: 'M7 6.75H12.75Q14.05 12 12.75 17.25H7A5.25 5.25 0 0 1 7 6.75Z' }),
  ui('hourglass', 'jam pasir timer time waiting pending delay menunggu waktu tunda',
    glass + 'M6 7.5Q12 9.5 18 7.5M8 18.25Q12 13.75 16 18.25',
    glassFill +
      'M6.5 5Q6.5 4.25 7.5 4.25H16.5Q17.5 4.25 17.5 5Q17.5 6 16.75 7Q12 8.5 7.25 7Q6.5 6 6.5 5ZM7.75 18Q12 12 16.25 18Q17.25 19.5 15.75 19.5H8.25Q6.75 19.5 7.75 18Z',
    { light: glassFill, dark: sand }),
  layeredIcon('history', 'actions', 'riwayat aktivitas terbaru waktu recent activity log restore clock',
    rotateLeft[0] + clockLine, [rotateLeft[1], clockFill],
    { lightStroke: rotateLeft[0], darkStroke: clockLine }),
  ui('cursor-click', 'klik kursor tetikus pilih ketuk pointer mouse select tap press',
    pointer + rays, pointer + sparks.map(([, fill]) => fill).join(''), { lightStroke: rays, dark: pointer }),
];
