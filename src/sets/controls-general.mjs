import { c, r, icon } from '../draw.mjs';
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
const day = r(3, 4.5, 18, 16.5, 3);
const pins = [r(7, 1.5, 2, 6, 1), r(15, 1.5, 2, 6, 1)];
const date = (id, words, [line, fill, ink = '']) =>
  general(
    'calendar-' + id,
    'date tanggal jadwal ' + words,
    day + 'M8 2.5V6M16 2.5V6M3 9H21' + line,
    [day + r(4.25, 8, 15.5, 1.75, 0.875) + fill, ...pins],
    r(3, 9, 18, 12, 2.5),
    ink,
  );
const ribbon = 'M5 6Q5 3 8 3H16Q19 3 19 6V20Q19 22 17.4 21L12 17.6L6.6 21Q5 22 5 20Z';
const save = (id, words, mark) =>
  general('bookmark-' + id, 'save simpan penanda ' + words, ...inset(ribbon, mark));
const heart =
  'M12 21C9.5 19.5 2.5 14.5 2.5 9C2.5 3.5 8.5 2.1 12 6.5C15.5 2.1 21.5 3.5 21.5 9C21.5 14.5 14.5 19.5 12 21Z';
const love = (id, words, mark) =>
  general('heart-' + id, 'like hati suka ' + words, ...inset(heart, mark));
const dome = 'M5 10a7 7 0 0 1 14 0C19 14 21 14 21 16Q21 17.5 19 17.5H5Q3 17.5 3 16C3 14 5 14 5 10Z';
const clapper = 'M9 19Q12 25 15 19Z';
const notify = (id, words, [line, fill, ink = '']) =>
  general(
    'bell-' + id,
    'notification notifikasi lonceng ' + words,
    dome + 'M9.75 20Q12 22.8 14.25 20' + line,
    [dome + fill, clapper],
    dome,
    ink,
  );
const house =
  'M3 11Q3 9 4.5 8L10 3.8Q12 2.3 14 3.8L19.5 8Q21 9 21 11V17.5Q21 21 17.5 21H6.5Q3 21 3 17.5Z';
const home = (id, words, mark) =>
  general('home-' + id, 'house rumah beranda ' + words, ...inset(house, mark));
const lens = c(10.5, 10.5, 7.75);
const magnify = (id, words, [line, fill, ink = '']) =>
  general(
    'search-' + id,
    'find cari pencarian ' + words,
    lens + 'M16 16L21.5 21.5' + line,
    [lens + fill, 'M15 17L17 15L22 20Q23 21 22 22Q21 23 20 22Z'],
    lens,
    ink,
  );
const dial = c(12, 13, 8);
const alarm = (id, words, [line, fill, ink = '']) =>
  general(
    id,
    'alarm jam pengingat ' + words,
    dial + 'M3 6L6 3M18 3L21 6M7 19.5L5.5 21.5M17 19.5L18.5 21.5' + line,
    [
      dial + fill,
      'M2 5L5 2C6.6 .4 8.6 2.4 7 4L4 7C2.4 8.6 .4 6.6 2 5Z',
      'M19 2L22 5C23.6 6.6 21.6 8.6 20 7L17 4C15.4 2.4 17.4 .4 19 2Z',
      'M7 18L9 19L6.5 22Q4 23 4.5 20.5Z',
      'M17 18L15 19L17.5 22Q20 23 19.5 20.5Z',
    ],
    dial,
    ink,
  );

export default [
  date('plus', 'add event tambah acara', sign(plus, 12, 15, 0.8)),
  date('minus', 'remove event hapus acara', sign(minus, 12, 15)),
  date('check', 'confirmed appointment janji disetujui', sign(tick, 12, 15, 0.9)),
  date('x', 'cancel batal acara', cross(12, 15, 0.85)),
  date('range', 'period periode rentang', sign(dots, 12, 15, 1.15)),
  date('day', 'today hari ini', [r(6.75, 12.75, 4.5, 4.5, 1), r(6.25, 12.25, 5.5, 5.5, 1.25)]),
  save('plus', 'add tambah', sign(plus, 12, 10, 0.9)),
  save('minus', 'remove hapus', sign(minus, 12, 10, 0.9)),
  save('check', 'saved tersimpan', sign(tick, 12, 10, 0.85)),
  save('heart', 'favorite favorit', sign(favorite, 12, 10, 0.8)),
  save('list', 'reading list daftar bacaan', sign(lines, 12, 10, 0.95)),
  love('plus', 'add favorite tambah favorit', sign(plus, 12, 12, 0.8)),
  love('minus', 'remove favorite hapus favorit', sign(minus, 12, 12, 0.9)),
  love('check', 'liked disukai', sign(tick, 12, 12, 0.85)),
  love('sparkle', 'special istimewa', [
    sign(spark, 12, 13, 0.55)[0],
    sign(spark, 12, 12, 0.8)[1],
  ]),
  notify('plus', 'subscribe berlangganan', sign(plus, 12, 11, 0.85)),
  notify('minus', 'unsubscribe berhenti langganan', sign(minus, 12, 11, 0.85)),
  notify('check', 'read sudah dibaca', sign(tick, 12, 11, 0.85)),
  notify('alert', 'warning peringatan', sign(warning, 12, 10.25, 0.85)),
  home('heart', 'favorite favorit keluarga', sign(favorite, 12, 13.5, 0.95)),
  home('plus', 'add tambah alamat', sign(plus, 12, 13.5, 1)),
  home('check', 'verified alamat terverifikasi', sign(tick, 12, 13.5, 1)),
  home('window', 'residence hunian jendela', [
    r(8, 10, 8, 8, 1) + 'M12 10V18M8 14H16',
    [8, 13].flatMap((x) => [10, 15].map((y) => r(x, y, 3, 3, 0.5))).join(''),
  ]),
  magnify('check', 'found ditemukan', sign(tick, 10.5, 10.5, 0.9)),
  magnify('x', 'clear no results hapus kosong', cross(10.5, 10.5, 1)),
  magnify('more', 'explore jelajah lainnya', sign(dots, 10.5, 10.5, 0.95)),
  alarm('alarm-clock', 'wake up bangun pagi', sign(hands, 12, 13, 1.1)),
  alarm('alarm-plus', 'add tambah', sign(plus, 12, 13, 1)),
  alarm('alarm-check', 'enabled aktif selesai', sign(tick, 12, 13, 1.1)),
  alarm('alarm-x', 'cancel batal matikan', cross(12, 13, 1.1)),
];
