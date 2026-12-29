import { c, r, layeredIcon } from '../draw.mjs';
import { arrow, sign } from './controls-parts.mjs';
import panels from './ui-extra-panels.mjs';
import actions from './ui-extra-actions.mjs';
import files from './ui-extra-files.mjs';
import users from './ui-extra-users.mjs';

const square = r(3, 3, 18, 18, 5);
const circle = c(12, 12, 9.75);
const chevron = [
  'M-1.75 -4L1.75 -.5Q2.25 0 1.75 .5L-1.75 4',
  'M-2.5 -3.25C-3.5 -4.25 -2 -5.75 -1 -4.75L2.75 -1Q3.75 0 2.75 1L-1 4.75C-2 5.75 -3.5 4.25 -2.5 3.25L.25 .5Q.75 0 .25 -.5Z',
];
const cardinal = [
  ['left', 'left previous back kiri sebelumnya kembali', 180],
  ['right', 'right next forward kanan berikutnya lanjut', 0],
  ['up', 'up top previous atas naik sebelumnya', 270],
  ['down', 'down bottom next bawah turun berikutnya', 90],
];
const directions = { left: 'kiri', right: 'kanan', up: 'atas', down: 'bawah' };
const diagonal = [
  ['up-left', 'northwest kiri atas barat laut', 225],
  ['up-right', 'northeast external right atas kanan timur laut keluar', 315],
  ['down-left', 'southwest kiri bawah barat daya', 135],
  ['down-right', 'southeast kanan bawah tenggara', 45],
];

const framed = (id, group, words, shape, [stroke, cut]) =>
  layeredIcon(id, group, 'direction button arah tombol ' + words,
    shape + stroke, shape + cut, { light: shape, darkStroke: stroke });

export default [
  ...panels,
  ...actions,
  ...cardinal.map(([dir, words, angle]) =>
    framed('arrow-' + dir + '-square', 'arrows', 'arrow square panah persegi kotak ' + words,
      square, sign(arrow, 12, 12, 1, angle))),
  ...diagonal.map(([dir, words, angle]) =>
    framed('arrow-' + dir + '-circle', 'arrows', 'arrow circle diagonal panah lingkaran serong ' + words,
      circle, sign(arrow, 12, 12, 1.075, angle))),
  ...cardinal.map(([dir, words, angle]) =>
    framed('chevron-' + dir + '-circle', 'navigation', 'chevron circle navigasi lingkaran ' + words,
      circle, sign(chevron, 12, 12, 1.125, angle))),
  ...cardinal.map(([dir, words, angle]) =>
    framed('chevron-' + dir + '-square', 'navigation',
      'panah sudut ' + directions[dir] + ' dalam kotak chevron square navigasi persegi ' + words,
      square, sign(chevron, 12, 12, 1.125, angle))),
  ...files,
  ...users,
];
