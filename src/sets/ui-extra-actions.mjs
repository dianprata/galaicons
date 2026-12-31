import { c, r, layeredIcon } from '../draw.mjs';
import { bin, binLid, binTopFill, binFill } from './shared-shapes.mjs';
import { sign, cross, tick } from './controls-parts.mjs';
import { chain, linkBar, linkEnds, rear, rearFill, front } from './edit-actions.mjs';
import { link, code, clock } from './file-symbols.mjs';
import { h, v } from './studio-common.mjs';

const act = (id, ...parts) => layeredIcon(id, 'actions', ...parts);
function copy(id, words, symbol) {
  const mark = sign([symbol], 14.25, 14.25, .735)[0];
  const cut = sign([symbol], 14.25, 14.25, .85)[0];
  return act('copy-' + id, 'clipboard duplicate salin duplikat papan klip ' + words,
    rear + front, [rearFill, front + cut], { light: front, dark: rearFill + mark }, mark);
}

function status(id, words, [stroke, fill]) {
  return act('link-' + id, 'url connection tautan sambungan ' + words,
    linkEnds + linkBar + stroke, [chain, h(6.75, 14.75, 10.5), fill],
    { lightStroke: linkEnds, darkStroke: linkBar + stroke });
}
const time = sign([clock], 12, 14, .9)[0];
const timeCut = sign([clock], 12, 15.25, 1.065)[0];

// The same two objects trade places. Separate the silhouettes in Solid and
// use the full back shape under the foreground object in Two-tone.
const disc = 'M2.65 9a6.35 6.35 0 1 0 12.7 0a6.35 6.35 0 1 0-12.7 0Z';
const square = r(9, 9, 12.25, 12.25, 4);
const backSquare = 'M15.35 8.9H17.25A4.1 4.1 0 0 1 21.35 13V17.25A4.1 4.1 0 0 1 17.25 21.35H13A4.1 4.1 0 0 1 8.9 17.25V15.35';
const backCircle = 'M9 15.25A6.25 6.25 0 1 1 15.25 9';
const lower = 'M17.25 8A5 5 0 0 1 22.25 13V17.25A5 5 0 0 1 17.25 22.25H13A5 5 0 0 1 8 17.25A8.31 8.31 0 0 0 17.25 8Z';
const upper = 'M6.25 15.7A7.25 7.25 0 1 1 15.7 6.25H12Q6.25 6.25 6.25 12Z';

const corners = [[4.75, 4.75], [19.25, 4.75], [4.75, 19.25], [19.25, 19.25]];
const handles = (size) => corners.map(([x, y]) =>
  r(x - size / 2, y - size / 2, size, size, size / 3)).join('');
const rails = 'M7 4.75H17M7 19.25H17M4.75 7V17M19.25 7V17';
const railsFill = [h(4.75, 4.75, 14.5), h(4.75, 19.25, 14.5), v(4.75, 4.75, 14.5), v(19.25, 4.75, 14.5)];
const objects = c(10, 10, 2.125) + r(12, 12, 4.5, 4.5, 1.25);
const apart = c(6.25, 6.25, 3.625) + r(14.125, 14.125, 7.25, 7.25, 2.375);
const apartFill = c(6.25, 6.25, 4.625) + r(13.125, 13.125, 9.25, 9.25, 3.375);
const brackets = 'M15 3H18Q21 3 21 6V9M9 21H6Q3 21 3 18V15';
const bracketsFill = 'M15 1.75H18Q22.25 1.75 22.25 6V9a1.25 1.25 0 0 1-2.5 0V6Q19.75 4.25 18 4.25H15a1.25 1.25 0 0 1 0-2.5Z' +
  'M9 22.25H6Q1.75 22.25 1.75 18V15a1.25 1.25 0 0 1 2.5 0V18Q4.25 19.75 6 19.75H9a1.25 1.25 0 0 1 0 2.5Z';

export default [
  copy('link', 'url address shortcut tautan alamat pintasan', link),
  copy('code', 'source snippet programming kode sumber potongan pemrograman', code),
  status('check', 'verified valid connected terverifikasi sah tersambung centang', sign(tick, 12, 5.5, .86)),
  status('x', 'broken invalid remove disconnect rusak hapus putus batal', cross(12, 5.5, .875)),
  act('trash-empty', 'bin clear delete purge sampah kosong bersihkan hapus',
    bin + binLid, [...binTopFill, binFill], { light: binFill, dark: binTopFill }),
  act('trash-clock', 'bin recently deleted temporary history time sampah baru dihapus sementara riwayat jam',
    bin + binLid, [...binTopFill, binFill + timeCut], { light: binFill, dark: [...binTopFill, timeCut] }, time),
  act('bring-to-front', 'layers arrange forward order above lapisan susun maju depan atas',
    disc + backSquare, [c(9, 9, 7.25), lower], { light: square, dark: disc }),
  act('send-to-back', 'layers arrange backward order behind lapisan susun mundur belakang bawah',
    square + backCircle, [r(8, 8, 14.25, 14.25, 5), upper], { light: disc, dark: square }),
  act('group', 'combine join selection objects group layers gabung satukan buat grup kelompok objek lapisan',
    handles(4) + rails, [handles(5.75), ...railsFill, objects], { lightStroke: rails, dark: handles(4.75) + objects }, objects),
  act('ungroup', 'split separate objects individual layers pisah uraikan kelompok objek lapisan',
    apart + brackets, [apartFill, bracketsFill], { lightStroke: brackets, dark: apart }),
];
