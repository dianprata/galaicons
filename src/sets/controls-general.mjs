import { c, r, icon } from '../draw.mjs';
import { house, heart, bellFrame, calendarFrame, compactPlus, compactCheck, compactCross } from './smile-forms.mjs';
import {
  sign,
  inset,
  tick,
  plus,
  minus,
  cross,
  hands,
  favorite,
  warning,
  dots,
  spark,
  lines,
} from './controls-parts.mjs';

const general = (id, ...args) => icon(id, 'general', ...args);
const date = (id, words, mark) =>
  general('calendar-' + id, 'date tanggal jadwal ' + words, ...calendarFrame(...mark));
// Two connected endpoints distinguish a range from the three dots on the base calendar.
const interval =
  'M8.75 15.5H15.25a2 2 0 1 1 0 1.5H8.75a2 2 0 1 1 0-1.5Z';
const ribbon = 'M5 7.25Q5 3 9.25 3H14.75Q19 3 19 7.25V19Q19 22.5 16.25 20.5L13.65 18.65Q12 17.5 10.35 18.65L7.75 20.5Q5 22.5 5 19Z';
const save = (id, words, mark) =>
  general('bookmark-' + id, 'save simpan penanda ' + words, ...inset(ribbon, mark));
const love = (id, words, mark) =>
  general('heart-' + id, 'like hati suka ' + words, ...inset(heart, mark));
const notify = (id, words, mark) =>
  general('bell-' + id, 'notification notifikasi lonceng ' + words, ...bellFrame(...mark));
const roof = 'L9.6 3Q12 1.2 14.4 3L19.7 7';
const houseWithBase = (y, top = roof) =>
  'M2.25 11Q2.1 8.65 4.3 7' + top + 'Q21.9 8.65 21.75 11L21.3 16.75Q20.95 20.45 17.25 21.25Q12 ' +
  y + ' 6.75 21.25Q3.05 20.45 2.7 16.75Z';
const houseFill = houseWithBase(22.55);
export const houseRoof = 'M4.3 7' + roof + 'Q12 7.7 4.3 7Z';
export const houseWalls = houseWithBase(22.55, 'Q12 5.3 19.7 7');
// The open doorway in the plain Solid house ends slightly above the badged houses.
export const doorstep = houseWithBase(21.9);
const home = (id, words, [stroke, cut, ink = '']) =>
  general('home-' + id, 'house rumah beranda ' + words, house + stroke, houseFill + cut, house, ink);
const lens = c(10.5, 10.5, 8);
const magnify = (id, words, [line, fill, ink = '']) =>
  general(
    'search-' + id,
    'find cari pencarian ' + words,
    lens + 'M16.18 16.18L20.75 20.75' + line,
    [lens + fill, 'M14.5 16.62L16.62 14.5L21.86 19.74A1.5 1.5 0 0 1 19.74 21.86Z'],
    lens,
    ink,
  );
const dial = c(12, 13, 8.375);
const alarm = (id, words, [line, fill, ink = '']) =>
  general(
    id,
    'alarm jam pengingat ' + words,
    dial + 'M3 6L6 3M18 3L21 6M6.87 19.67L5.5 21.5M17.13 19.67L18.5 21.5' + line,
    [
      dial + fill,
      'M2 5L5 2C6.6 .4 8.6 2.4 7 4L4 7C2.4 8.6 .4 6.6 2 5Z',
      'M19 2L22 5C23.6 6.6 21.6 8.6 20 7L17 4C15.4 2.4 17.4 .4 19 2Z',
      'M7.72 18.36L8.28 18.64Q9 19 8.48 19.62L6.5 22Q4 23 4.5 20.5L6.43 18.57Q7 18 7.72 18.36Z',
      'M16.28 18.36L15.72 18.64Q15 19 15.52 19.62L17.5 22Q20 23 19.5 20.5L17.57 18.57Q17 18 16.28 18.36Z',
    ],
    dial,
    ink,
  );

export { houseFill, ribbon };

export default [
  date('plus', 'add event tambah acara', ['', sign(plus, 12, 16.5, 0.7)[1], compactPlus]),
  date('minus', 'remove event hapus acara', sign(minus, 12, 16.25, 0.9)),
  date('check', 'confirmed appointment janji disetujui', ['', sign(tick, 12, 16.5, 0.82)[1], compactCheck]),
  date('x', 'cancel batal acara', ['', cross(12, 16.5, 0.78)[1], compactCross]),
  date('range', 'period periode rentang', ['', interval, interval]),
  date('day', 'today hari ini', ['', r(9.5, 14, 5, 5, 1.5), r(9.625, 14, 4.75, 4.75, 1.5)]),
  save('plus', 'add tambah', sign(plus, 12, 10, 0.9)),
  save('minus', 'remove hapus', sign(minus, 12, 10, 0.9)),
  save('check', 'saved tersimpan', sign(tick, 12, 10, 0.85)),
  save('heart', 'favorite favorit', sign(favorite, 12, 10, 0.8)),
  save('list', 'reading list daftar bacaan', sign(lines, 12, 10, 0.95)),
  love('plus', 'add favorite tambah favorit', sign(plus, 12, 12.25, 0.72)),
  love('minus', 'remove favorite hapus favorit', sign(minus, 12, 12, 0.9)),
  love('check', 'liked disukai', sign(tick, 12, 12, 0.9)),
  love('sparkle', 'special istimewa', [
    '',
    sign(spark, 12, 12, 0.9)[1],
    sign(spark, 12, 12.75, 0.8)[0],
  ]),
  notify('plus', 'subscribe berlangganan', sign(plus, 12, 10, 0.74)),
  notify('minus', 'unsubscribe berhenti langganan', sign(minus, 12, 10, 0.8)),
  notify('check', 'read sudah dibaca', sign(tick, 12, 10.25, 0.7)),
  notify('alert', 'warning peringatan', sign(warning, 12, 9.75, 0.86)),
  home('heart', 'favorite favorit keluarga', [sign(favorite, 12, 13.5, 0.8)[0], sign(favorite, 12, 13, 0.95)[1]]),
  home('plus', 'add tambah alamat', sign(plus, 12, 13, 1)),
  home('check', 'verified alamat terverifikasi', sign(tick, 12, 13, 1)),
  home('window', 'residence hunian jendela', [
    r(8, 9, 8, 8, 1.5) + 'M12 9V17M8 13H16',
    [7.5, 13].flatMap((x) => [8.5, 14].map((y) => r(x, y, 3.5, 3.5, 1))).join(''),
  ]),
  magnify('check', 'found ditemukan', sign(tick, 10.5, 10.5, 0.9)),
  magnify('x', 'clear no results hapus kosong', cross(10.5, 10.5, 1)),
  magnify('more', 'explore jelajah lainnya', sign(dots, 10.5, 10.5, 0.95)),
  alarm('alarm-clock', 'wake up bangun pagi', sign(hands, 12, 13, 1.1)),
  alarm('alarm-plus', 'add tambah', sign(plus, 12, 13, 1)),
  alarm('alarm-check', 'enabled aktif selesai', sign(tick, 12, 13, 1.1)),
  alarm('alarm-x', 'cancel batal matikan', cross(12, 13, 1.1)),
];
