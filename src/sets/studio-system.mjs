import { c, r, icon } from '../draw.mjs';
import {
  h,
  v,
  dots,
  tick,
  tickFill,
  warning,
  warningFill,
  warningDot,
  cross,
  crossFill,
  plus,
  plusFill,
} from './studio-common.mjs';
const sys = (id, ...parts) => icon(id, 'system', ...parts);
const shield = 'M12 2.5Q15.2 4.6 20 5.5V10Q20 17.6 12 21.5Q4 17.6 4 10V5.5Q8.8 4.6 12 2.5Z';
const guard = (name, terms, path, hole, ink) =>
  sys(
    'shield-' + name,
    'protection security perisai keamanan ' + terms,
    shield + path,
    'M12 1.75Q16 4 20.75 5V10Q20.75 18.25 12 22.25Q3.25 18.25 3.25 10V5Q8 4 12 1.75Z' + hole,
    shield,
    ink,
  );
const screen = r(2.5, 3, 19, 14, 3);
const display = (name, terms, path, hole) =>
  sys(
    'monitor-' + name,
    'desktop display pc komputer layar ' + terms,
    screen + 'M12 17v4M8 21h8' + path,
    [r(1.75, 2.25, 20.5, 15.5, 3.75) + hole, v(12, 16, 6, 3), h(6.75, 21, 10.5, 2.25)],
    screen,
  );
const phone = (name, terms, path, hole, ink) =>
  sys(
    'smartphone-' + name,
    'mobile device perangkat ponsel gawai ' + terms,
    r(5, 2.5, 14, 19, 3) + 'M10 5.5h4' + path,
    r(4.25, 1.75, 15.5, 20.5, 3.75) + h(9, 5, 6, 1.75) + hole,
    r(5, 2.5, 14, 19, 3),
    ink,
  );
const battery = (name, terms, count) => {
  const bars = Array.from({ length: count }, (_, i) => 6.5 + 4 * i);
  return sys(
    'battery-' + name,
    'power level charge baterai energi daya ' + terms,
    r(2.5, 6.5, 16, 11, 2.5) + 'M21.5 10.5v3' + bars.map((x) => 'M' + x + ' 10v4').join(''),
    [
      r(1.5, 5.5, 18, 13, 3.5) + r(3.75, 7.75, 13.5, 8.5, 1.5) + v(21.75, 9, 6, 2),
      ...bars.map((x) => v(x, 9, 6, 2.75)),
    ],
    r(5, 9, 4 * count - 1, 6, 1),
  );
};
const tray = r(2.5, 11.5, 19, 8, 2.5),
  indicators = c(6.5, 15.5, 1) + c(10, 15.5, 1);
const sim = 'M5 6q0-3 3-3h6l5 5v10q0 3-3 3H8q-3 0-3-3Z';
const card = 'M4 9l6-6h7q3 0 3 3v12q0 3-3 3H7q-3 0-3-3Z';
const plug = 'M5 3h14v11l-4 3v4H9v-4l-4-3Z';
const wireless = 'M8 8q4-4 8 0M5 5q7-6 14 0';
const laptop = 'M5 15V7q0-3 3-3h8q3 0 3 3v8';
const laptopBase = 'M2.5 15.5h19l-1 3Q20 20 18 20H6q-2 0-2.5-1.5Z';
export default [
  guard('check', 'verified trusted aman terverifikasi', tick, tickFill),
  guard('alert', 'risk warning bahaya peringatan', warning, warningFill, warningDot),
  guard('x', 'blocked unsafe ditolak tidak aman', cross, crossFill),
  guard('plus', 'enable add tambah aktifkan perlindungan', plus, plusFill),
  guard(
    'keyhole',
    'private access encryption privasi akses lubang kunci',
    c(12, 10, 2) + 'M12 12v3.5',
    'M10.75 12.5a2.75 2.75 0 1 1 2.5 0v2.75a1.25 1.25 0 0 1-2.5 0Z',
  ),
  display(
    'play',
    'player video putar tayangan',
    'M10 6.5l5.5 3.5-5.5 3.5Z',
    'M9 6.75q0-1.5 1.4-.7l5.2 3.1q1.4.85 0 1.7l-5.2 3.1Q9 14.75 9 13.25Z',
  ),
  display(
    'code',
    'programming coding layar pemrograman',
    'M9 7 6 10l3 3M15 7l3 3-3 3',
    'M8.3 6.3a1 1 0 0 1 1.4 1.4L7.4 10l2.3 2.3a1 1 0 0 1-1.4 1.4l-3-3q-.7-.7 0-1.4ZM15.7 6.3a1 1 0 0 0-1.4 1.4L16.6 10l-2.3 2.3a1 1 0 0 0 1.4 1.4l3-3q.7-.7 0-1.4Z',
  ),
  display(
    'check',
    'ready success siap berhasil',
    'M8 10l2.75 2.75L16 7.5',
    'M7.3 10.7a1 1 0 0 1 1.4-1.4l2.05 2.05 4.55-4.55a1 1 0 0 1 1.4 1.4l-5.25 5.25q-.7.7-1.4 0Z',
  ),
  display(
    'chart',
    'performance stats dashboard statistik kinerja grafik',
    'M7.5 10v3M12 7v6M16.5 9v4',
    v(7.5, 9, 5) + v(12, 6, 8) + v(16.5, 8, 6),
  ),
  display(
    'split',
    'panes multitask window bagi jendela terpisah',
    'M10 3v14M10 10h11.5',
    'M9 4h2v5h9v2h-9v5H9Z',
  ),
  sys(
    'battery-alert',
    'power level charge battery warning depleted baterai daya lemah peringatan habis',
    r(2.5, 6.5, 16, 11, 2.5) + 'M21.5 10.5v3M10.5 9.25v2',
    [r(1.5, 5.5, 18, 13, 3.5) + v(10.5, 8, 4.5, 2.25) + c(10.5, 15.25, 1.25), v(21.75, 9, 6, 2)],
    r(2.5, 6.5, 16, 11, 2.5),
    c(10.5, 14.5, 1.125),
  ),
  battery('low', 'critical weak rendah lemah', 1),
  battery('medium', 'half halfway sedang separuh setengah', 2),
  battery('full', 'charged maximum penuh terisi', 3),
  phone('check', 'verified trusted terverifikasi aman', tick, tickFill),
  phone('plus', 'add new tambah baru', plus, plusFill),
  phone('alert', 'warning error peringatan kesalahan', warning, warningFill, warningDot),
  phone('x', 'block remove hapus putus', cross, crossFill),
  sys(
    'wifi-router',
    'wireless hub antenna jaringan nirkabel antena pemancar',
    tray + 'M5 4v7.5M19 4v7.5M15 15.5h3',
    [r(1.75, 10.75, 20.5, 9.5, 3.25) + indicators + h(14, 15.5, 5, 2), v(5, 3, 9), v(19, 3, 9)],
    tray,
    indicators,
  ),
  sys(
    'hotspot',
    'wireless mobile tethering titik akses sinyal internet',
    c(12, 12, 2.5) +
      'M7.5 7.5a6.36 6.36 0 0 0 0 9M16.5 7.5a6.36 6.36 0 0 1 0 9M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14',
    [
      c(12, 12, 3.25),
      ...[4.5, 7].map(
        (a) =>
          'M' +
          (12 - a - 0.75) +
          ' ' +
          (12 - a - 0.75) +
          'a' +
          (a * 1.42 + 1) +
          ' ' +
          (a * 1.42 + 1) +
          ' 0 0 0 0 ' +
          (2 * a + 1.5) +
          'l1.5-1.5a' +
          (a * 1.42 - 1) +
          ' ' +
          (a * 1.42 - 1) +
          ' 0 0 1 0 -' +
          (2 * a - 1.5) +
          'ZM' +
          (12 + a + 0.75) +
          ' ' +
          (12 - a - 0.75) +
          'a' +
          (a * 1.42 + 1) +
          ' ' +
          (a * 1.42 + 1) +
          ' 0 0 1 0 ' +
          (2 * a + 1.5) +
          'l-1.5-1.5a' +
          (a * 1.42 - 1) +
          ' ' +
          (a * 1.42 - 1) +
          ' 0 0 0 0 -' +
          (2 * a - 1.5) +
          'Z',
      ),
    ],
    c(12, 12, 2.5),
  ),
  sys(
    'sim-card',
    'phone cellular network kartu sim nomor telepon seluler',
    sim + r(8.5, 11, 7, 6.5, 1.5) + 'M12 11v6.5',
    sim + r(8, 10.5, 3, 7, 1) + r(13, 10.5, 3, 7, 1),
    r(8.5, 11, 7, 6.5, 1.5),
  ),
  sys(
    'memory-card',
    'sd storage drive kartu memori penyimpanan',
    card + 'M10 7v3M13.5 6v4M17 6v4',
    card + v(10, 6, 5, 1.75) + v(13.5, 5, 6, 1.75) + v(17, 5, 6, 1.75),
    'M4 13h16v5q0 3-3 3H7q-3 0-3-3Z',
  ),
  sys(
    'ethernet',
    'wired internet network ethernet LAN connector kabel konektor jaringan',
    plug + 'M5 10h14M9 3v4M12 3v4M15 3v4M12 17v4',
    plug + r(7, 5, 2, 4, 0.5) + r(11, 5, 2, 4, 0.5) + r(15, 5, 2, 4, 0.5) + h(7, 11.5, 10, 1.75),
    'M5 10h14v4l-4 3v4H9v-4l-4-3Z',
  ),
  sys(
    'password',
    'passcode enter login hidden sandi masuk rahasia',
    r(2.5, 6, 19, 12, 3),
    r(1.75, 5.25, 20.5, 13.5, 3.75) +
      dots(
        [
          [6.5, 12],
          [12, 12],
          [17.5, 12],
        ],
        1.75,
      ),
    r(2.5, 6, 19, 12, 3),
    dots(
      [
        [6.5, 12],
        [12, 12],
        [17.5, 12],
      ],
      1.5,
    ),
  ),
  sys(
    'power',
    'on off shutdown switch button daya hidup mati tombol',
    'M12 3v9M6.5 5.5a9 9 0 1 0 11 0',
    [
      v(12, 1.75, 11.5, 3),
      'M5.7 4.5a10.25 10.25 0 1 0 12.6 0a1.3 1.3 0 0 0-1.6 2 7.7 7.7 0 1 1-9.4 0 1.3 1.3 0 0 0-1.6-2Z',
    ],
    'M6.5 5.5a9 9 0 1 0 11 0L12 12Z',
  ),
  sys(
    'signal-bars',
    'cellular reception mobile bars sinyal jaringan seluler kekuatan',
    'M4.5 17v3M9.5 13v7M14.5 9v11M19.5 4v16',
    [4.5, 9.5, 14.5, 19.5].map((x, i) => v(x, 15 - 4 * i, 6.5 + 4 * i, 3.5)),
    'M3 17 21 2.5V21H3Z',
  ),
  sys(
    'usb-c',
    'type c connector cable charger port kabel pengisi daya konektor',
    r(6, 3, 12, 6, 1.5) + r(4, 9, 16, 8, 2) + 'M10 17v4M14 17v4M9.5 6h5',
    [r(5.25, 2, 13.5, 6, 2) + h(8.5, 5, 7, 2), r(3.25, 9.5, 17.5, 8.25, 2.75), r(9, 16, 6, 6, 1)],
    r(4, 9, 16, 8, 2),
  ),
  sys(
    'pc-tower',
    'computer case desktop hardware komputer casing perangkat keras',
    r(5, 2.5, 14, 19, 3) + 'M8.5 7h7M8.5 10.5h7' + c(12, 16.25, 1.75),
    r(4.25, 1.75, 15.5, 20.5, 3.75) + h(7.5, 6.5, 9, 2) + h(7.5, 10.25, 9, 2) + c(12, 16, 2.25),
    r(5, 2.5, 14, 19, 3),
  ),
  sys(
    'laptop-lock',
    'secure computer privacy laptop aman gembok privasi',
    laptop + laptopBase + r(9, 9.5, 6, 3.5, 1) + 'M10.5 9.5V8a1.5 1.5 0 0 1 3 0v1.5',
    [
      'M4 14.5V7q0-4 4-4h8q4 0 4 4v7.5ZM9.5 9q-1.5 0-1.5 1.5V12q0 1.5 1.5 1.5h5Q16 13.5 16 12v-1.5Q16 9 14.5 9V8a2.5 2.5 0 0 0-5 0ZM11 9V8a1 1 0 1 1 2 0v1Z',
      'M1.5 16.25h21l-1 3q-.6 1.75-3.5 1.75H6q-2.9 0-3.5-1.75Z',
    ],
    laptop + 'Z',
  ),
  sys(
    'wireless-charger',
    'induction battery charging dock isi daya nirkabel induksi',
    wireless + 'M12 10.25V11M4 15h16q2 0 2 2v1q0 2-2 2H4q-2 0-2-2v-1q0-2 2-2Z',
    [
      r(1.5, 14.5, 21, 6.5, 2.5) + h(9.5, 17.75, 5, 1.75),
      c(12, 11.5, 1.75),
      'M4.3 4.25q7.7-7 15.4 0a1 1 0 0 1-1.4 1.5q-6.3-5.5-12.6 0a1 1 0 0 1-1.4-1.5ZM7.25 7.25q4.75-4.75 9.5 0a1.06 1.06 0 0 1-1.5 1.5q-3.25-3.25-6.5 0a1.06 1.06 0 0 1-1.5-1.5Z',
    ],
    r(2, 15, 20, 5, 2),
  ),
];
