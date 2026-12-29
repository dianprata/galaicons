import { r, layeredIcon } from '../draw.mjs';
import { sign, arrow } from './controls-parts.mjs';
import { h, v, diagonal } from './studio-common.mjs';

const design = (id, words, ...art) => layeredIcon(id, 'design', 'design desain ' + words, ...art);
const type = (id, words, ...art) => design('text-' + id, 'text type typography teks huruf tipografi ' + words, ...art);

// Keep the numeral as a closed contour so it stays readable with a heavier pen.
const two = ['M-3 -1.5C-3 -5.75 3.125 -5.75 3.125 -2Q3.125 -.5 1.75 .75L-.375 2.75L2.375 2.75' +
  'C3.75 2.75 3.75 4.75 2.375 4.75L-2 4.75Q-4 4.75 -2.5 3L.5 -.625C2.875 -3.25 -.75 -3.75 -1.125 -1.5C-1.25 -.25 -3 -.25 -3 -1.5Z'];
function script(top, id, words) {
  const start = top ? 9 : 4;
  const end = start + 11;
  const small = sign(two, 18.25, top ? 6.875 : 17.125, .925)[0];
  const cross = 'M3.25 ' + start + 'l9.5 11M12.75 ' + start + 'l-9.5 11';
  return type(id, words, cross, [diagonal(3.25, start, 12.75, end, 1.5), diagonal(12.75, start, 3.25, end, 1.5), small],
    { lightStroke: cross, dark: small }, small);
}
const capital = 'M6.25 15.25L11 4Q12 1.5 13 4L17.75 15.25M8 11.5H16';
const capitalFill = 'M5 14.75L9.875 3.5Q12-.75 14.125 3.5L19 14.75A1.375 1.375 0 0 1 16.5 15.75L15.25 12.75H8.75L7.5 15.75A1.375 1.375 0 0 1 5 14.75ZM9.75 10.25H14.25L12 5Z';
const underline = r(3, 18.75, 18, 2.5, 1);
const pair = 'M2.5 12L6 3.75Q6.5 2.5 7 3.75L10.5 12M4 9.25H9M13.5 12L17 3.75Q17.5 2.5 18 3.75L21.5 12M15 9.25H20';
const spread = 'M3 18H21M6 15L3 18L6 21M18 15L21 18L18 21';
const pairFill = [6.5, 17.5].map(x => sign(['M-5 3.5L-1.5 -4.75Q0 -8 1.5 -4.75L5 3.5C5.6 4.875 3.6 5.75 3 4.375L2.25 2.5L-2.25 2.5L-3 4.375C-3.6 5.75 -5.6 4.875 -5 3.5ZM-1.5 .5L1.5 .5L0 -3.25Z'], x, 8)[0]);

const textLines = 'M3.25 4H20.75M11.5 9.25H20.75M11.5 14.75H18.5M3.25 20H20.75';
const bars = [h(2, 4, 20), h(10.5, 9.25, 11.5), h(10.5, 14.75, 9.25), h(2, 20, 20)];
const indent = (id, words, direction) => {
  const [mark, cut] = sign(arrow, 5.5, 12, .61, direction);
  return type(id, words, textLines + mark, [...bars, cut], { lightStroke: textLines, dark: cut });
};
const paragraph = 'M3 4.75H21M3 11.75H16.75Q21 11.75 21 15.5Q21 19.25 16.75 19.25H11.5M3 19.25H6.75';
const hook = 'M14.5 16.25L11.5 19.25L14.5 22.25';
const turnaround = 'M3 10.5H16.5C24.25 10.5 24.25 20.5 16.5 20.5H13.875L15.125 21.75Q16 22.5 15.125 23Q14.25 23.75 13.5 23L10.5 20Q9.75 19.25 10.5 18.5L13.5 15.5Q14.25 14.75 15.125 15.5Q16 16.125 15.125 17L14.125 18H16.5C20.75 18 20.75 13 16.5 13H3A1.25 1.25 0 0 1 3 10.5Z';
const columns = x => [4.5, 9.5, 14.5, 19.5].map((y, i) => [x, y, i === 3 ? 4.5 : 7]);
const lines = coords => coords.map(([x, y, w]) => 'M' + x + ' ' + y + 'h' + w).join('');
const barsOf = coords => coords.map(([x, y, w]) => h(x - 1, y, w + 2));
const first = columns(3);
const second = columns(14);
const drop = 'M3 14.25L7.5 4Q8 2.75 8.5 4L13 14.25M4.5 11.25H11.5';
const initial = 'M2 13.75L6.5 3.5Q8 .25 9.5 3.5L14 13.75A1.125 1.125 0 0 1 12 14.75L10.75 12.375H5.25L4 14.75A1.125 1.125 0 0 1 2 13.75ZM6.25 10H9.75L8 5.5Z';
const body = [[15.75, 4, 5.25], [15.75, 9.25, 5.25], [17, 14.5, 4], [3, 20, 15]];
const tee = 'M3 7V5.5Q3 4 4.5 4H17.5Q19 4 19 5.5V7M11 4L8 20M5 20H11';
const cancel = 'M15 14L21 20M15 20L21 14';

const pilcrow = 'M12 14H8.75C1.75 14 1.75 3.5 8.75 3.5H20.5M12 3.5V20.5M17.5 3.5V20.5';
const bowl = 'M12 14H8.75C1.75 14 1.75 3.5 8.75 3.5H12Z';
const upper = 'M5 8V6.25Q5 2.75 8.5 2.75H15.5Q19 2.75 19 6.25V8';
const lower = 'M5 16V17.75Q5 21.25 8.5 21.25H15.5Q19 21.25 19 17.75V16';
const segments = [2.75, 10.5, 18.25];
const dashed = segments.map(x => 'M' + x + ' 12h3').join('');
const dashes = segments.map(x => h(x - 1.25, 12, 5.5, 2.75));
function distribute(vertical, words) {
  const panel = vertical ? r(5, 7.75, 14, 8.5, 2.5) : r(7.75, 5, 8.5, 14, 2.5);
  const guides = vertical ? 'M3 3.25H21M3 20.75H21' : 'M3.25 3V21M20.75 3V21';
  const limits = [3.25, 20.75].map(p => vertical ? h(2, p, 20) : v(p, 2, 20));
  return design('distribute-' + (vertical ? 'vertical' : 'horizontal'), 'layout align distribute space evenly tata letak sejajar ' + words,
    panel + guides, [panel, ...limits], { light: panel, darkStroke: guides });
}

export default [
  script(true, 'superscript', 'superscript exponent power squared teks pangkat atas kuadrat'),
  script(false, 'subscript', 'subscript formula index lower teks indeks bawah rumus'),
  type('highlight', 'highlight background color marker teks dengan warna latar sorot penanda',
    capital + underline, [capitalFill, h(2, 20, 20, 3.75)], { light: h(2.5, 20, 19, 4), dark: capitalFill }),
  type('spacing', 'letter spacing kerning tracking jarak antarhuruf spasi', pair + spread,
    [...pairFill, h(2.5, 18, 19, 2), sign(arrow, 6, 18, .7, 180)[1], sign(arrow, 18, 18, .7)[1]],
    { light: pairFill, darkStroke: spread }),
  indent('indent', 'increase paragraph indent right tambah inden paragraf kanan masuk', 0),
  indent('outdent', 'decrease paragraph indent left kurangi inden paragraf kiri keluar', 180),
  type('wrap', 'wrap text line break return bungkus teks baris baru otomatis',
    paragraph + hook, [h(1.75, 4.75, 20.5), h(1.75, 19.25, 6.25), turnaround],
    { lightStroke: 'M3 4.75H21M3 19.25H6.75', darkStroke: 'M3 11.75H16.75Q21 11.75 21 15.5Q21 19.25 16.75 19.25H11.5' + hook }),
  type('columns', 'two columns layout article teks dua kolom tata letak artikel', lines(first) + lines(second),
    [...barsOf(first), ...barsOf(second)], { lightStroke: lines(first), darkStroke: lines(second) }),
  type('drop-cap', 'drop cap initial paragraph huruf besar di awal paragraf inisial',
    drop + lines(body), [initial, ...barsOf(body)], { lightStroke: lines(body), dark: initial }),
  type('clear', 'clear formatting reset style plain hapus format teks bersihkan gaya',
    tee + cancel, [h(2, 4, 18), v(3.25, 3, 5.5), v(18.75, 3, 5.5), diagonal(11, 4, 8, 20, 1.5), h(3.75, 20, 8.5),
      diagonal(15, 14, 21, 20), diagonal(15, 20, 21, 14)], { lightStroke: tee, darkStroke: cancel }),
  design('paragraph-mark', 'text pilcrow paragraph formatting marks tanda paragraf simbol teks',
    pilcrow, [bowl, h(8, 3.5, 13.5), v(12, 2.5, 19.25), v(17.5, 2.5, 19.25)],
    { light: bowl, darkStroke: 'M8.75 3.5H20.5M12 3.5V20.5M17.5 3.5V20.5' }),
  design('page-break', 'document insert page break split pemisah halaman dokumen sisipkan',
    upper + lower + dashed,
    ['M4 8.75V6.25Q4 1.75 8.5 1.75H15.5Q20 1.75 20 6.25V8.75ZM4 15.25H20V17.75Q20 22.25 15.5 22.25H8.5Q4 22.25 4 17.75Z', ...dashes],
    { light: upper + 'Z' + lower + 'Z', darkStroke: dashed }),
  design('line-dashed', 'dashed line stroke border separator garis putus-putus batas pemisah',
    dashed, dashes, { light: dashes[1], dark: [dashes[0], dashes[2]] }),
  distribute(true, 'vertical ratakan jarak tegak vertikal'),
  distribute(false, 'horizontal ratakan jarak mendatar horizontal'),
];
