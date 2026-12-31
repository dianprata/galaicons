import { c, r, icon } from '../draw.mjs';
import {
  screen, screenFill, shield, shieldFill, laptop, laptopFill, laptopBase, laptopBaseFill,
  handsetFrame, handsetFrameFill, speakerSlot,
} from './device-forms.mjs';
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
// Fixed counters keep the screen lock open at the heaviest pen weight.
const screenLock = 'M9.5 9Q8 9 8 10.5V11.5Q8 13 9.5 13H14.5Q16 13 16 11.5V10.5Q16 9 14.5 9V8.5A2.5 2.5 0 0 0 9.5 8.5ZM11 9.25V8.5A1 1 0 1 1 13 8.5V9.25Z';
const sys = (id, ...parts) => icon(id, 'system', ...parts);
const guard = (name, terms, path, hole, ink) =>
  sys(
    'shield-' + name,
    'protection security perisai keamanan ' + terms,
    shield + path,
    shieldFill + hole,
    shield,
    ink,
  );
const display = (name, terms, path, hole) =>
  sys(
    'monitor-' + name,
    'desktop display pc komputer layar ' + terms,
    screen + 'M12 17.125V21M8 21h8' + path,
    [screenFill + hole, v(12, 16, 6, 3), h(6.75, 21, 10.5, 2.25)],
    screen,
  );
const phone = (name, terms, path, hole, ink) =>
  sys(
    'smartphone-' + name,
    'mobile device perangkat ponsel gawai ' + terms,
    handsetFrame + 'M10 5Q12 5.75 14 5' + path,
    handsetFrameFill + speakerSlot + hole,
    handsetFrame,
    ink,
  );
const battery = (name, terms, count) => {
  const bars = Array.from({ length: count }, (_, i) => 6.5 + 4 * i);
  return sys(
    'battery-' + name,
    'power level charge baterai energi daya ' + terms,
    r(2.5, 6.5, 16, 11, 3.75) + 'M21.5 10.5v3' + bars.map((x) => 'M' + x + ' 10v4').join(''),
    [
      r(1.5, 5.5, 18, 13, 4.75) + r(3.75, 7.75, 13.5, 8.5, 2.375) + v(21.75, 9, 6, 2),
      ...bars.map((x) => v(x, 9, 6, 2.75)),
    ],
    r(3.5, 7.5, 4 * count + 1.5, 9, 2.75),
  );
};
const tray = r(2.5, 11.5, 19, 8, 3.375),
  indicators = c(6.5, 15.5, 1.125) + c(10, 15.5, 1.125);
const sim = 'M5 6.95Q5 3 8.95 3H14L19 8V17.05Q19 21 15.05 21H8.95Q5 21 5 17.05Z';
const card = 'M4 9L10 3H16.05Q20 3 20 6.95V17.05Q20 21 16.05 21H7.95Q4 21 4 17.05Z';
const plug = 'M6.1 3H17.9Q19 3 19 4.1V14L15 17V19.9Q15 21 13.9 21H10.1Q9 21 9 19.9V17L5 14V4.1Q5 3 6.1 3Z';
const wireless = 'M8 8Q12 3.68 16 8M5 5Q12 -1.48 19 5';
export default [
  guard('check', 'verified trusted aman terverifikasi', tick, tickFill),
  guard('alert', 'risk warning bahaya peringatan', warning, warningFill, warningDot),
  guard('x', 'blocked unsafe ditolak tidak aman', cross, crossFill),
  guard('plus', 'enable add tambah aktifkan perlindungan', plus, plusFill),
  guard(
    'keyhole',
    'private access encryption privasi akses lubang kunci',
    c(12, 10, 2.25) + 'M12 12.25V15.5',
    'M10.75 12.5a2.75 2.75 0 1 1 2.5 0v2.75a1.25 1.25 0 0 1-2.5 0Z',
  ),
  display(
    'play',
    'player video putar tayangan',
    'M11.04 7.16L14.46 9.34Q15.5 10 14.46 10.66L11.04 12.84Q10 13.5 10 12.27V7.73Q10 6.5 11.04 7.16Z',
    'M9 6.75q0-1.5 1.4-.7l5.2 3.1q1.4.85 0 1.7l-5.2 3.1Q9 14.75 9 13.25Z',
  ),
  display(
    'code',
    'programming coding layar pemrograman',
    'M9 7L6.78 9.22Q6 10 6.78 10.78L9 13M15 7L17.22 9.22Q18 10 17.22 10.78L15 13',
    'M8.3 6.3A1 1 0 0 1 9.7 7.7L8.18 9.22Q7.4 10 8.18 10.78L9.7 12.3A1 1 0 0 1 8.3 13.7L5.72 11.12Q4.6 10 5.72 8.88ZM15.7 6.3A1 1 0 0 0 14.3 7.7L15.82 9.22Q16.6 10 15.82 10.78L14.3 12.3A1 1 0 0 0 15.7 13.7L18.28 11.12Q19.4 10 18.28 8.88Z',
  ),
  display(
    'check',
    'ready success siap berhasil',
    'M8 10L9.97 11.97Q10.75 12.75 11.53 11.97L16 7.5',
    'M7.3 10.7A1 1 0 0 1 8.7 9.3L10.01 10.61Q10.75 11.35 11.49 10.61L15.3 6.8A1 1 0 0 1 16.7 8.2L11.87 13.03Q10.75 14.15 9.63 13.03Z',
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
    'M10 3V17.05M10 10h11.5',
    'M9.72 4H10.28Q11 4 11 4.72V7.9Q11 9 12.1 9H19.28Q20 9 20 9.72V10.28Q20 11 19.28 11H12.1Q11 11 11 12.1V15.28Q11 16 10.28 16H9.72Q9 16 9 15.28V4.72Q9 4 9.72 4Z',
  ),
  sys(
    'battery-alert',
    'power level charge battery warning depleted baterai daya lemah peringatan habis',
    r(2.5, 6.5, 16, 11, 3.75) + 'M21.5 10.5v3M10.5 9.25v2',
    [r(1.5, 5.5, 18, 13, 4.75) + v(10.5, 8, 4.5, 2.25) + c(10.5, 15.25, 1.375), v(21.75, 9, 6, 2)],
    r(2.5, 6.5, 16, 11, 3.75),
    c(10.5, 14.5, 1.25),
  ),
  battery('low', 'critical weak rendah lemah', 1),
  battery('medium', 'half halfway sedang separuh setengah', 2),
  battery('full', 'charged maximum penuh terisi', 3),
  phone('check', 'verified trusted terverifikasi aman', tick, tickFill),
  phone('plus', 'add new tambah baru', 'M12 9v8M8.5 13h7', plusFill),
  phone('alert', 'warning error peringatan kesalahan', 'M12 9v4.25', v(12, 8, 6.25, 2.25) + c(12, 17, 1.375), c(12, 17, 1.25)),
  phone('x', 'block remove hapus putus', cross, crossFill),
  sys(
    'wifi-router',
    'wireless hub antenna jaringan nirkabel antena pemancar',
    tray + 'M5 4V11.6M19 4V11.6M15 15.5h3',
    [r(1.75, 10.75, 20.5, 9.5, 4.125) + indicators + h(14, 15.5, 5, 2), v(5, 3, 9), v(19, 3, 9)],
    tray,
    indicators,
  ),
  sys(
    'hotspot',
    'wireless mobile tethering titik akses sinyal internet',
    c(12, 12, 2.75) +
      'M7.5 7.5a6.36 6.36 0 0 0 0 9M16.5 7.5a6.36 6.36 0 0 1 0 9M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14',
    [
      c(12, 12, 3.5),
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
    c(12, 12, 2.75),
  ),
  sys(
    'sim-card',
    'phone cellular network kartu sim nomor telepon seluler',
    sim + r(8.5, 11, 7, 6.5, 2.125) + 'M12 11v6.5',
    sim + r(8, 10.5, 3, 7, 1) + r(13, 10.5, 3, 7, 1),
    r(8.5, 11, 7, 6.5, 2.125),
  ),
  sys(
    'memory-card',
    'sd storage drive kartu memori penyimpanan',
    card + 'M10 7v3M13.5 6v4M17 6v4',
    card + v(10, 6, 5, 1.75) + v(13.5, 5, 6, 1.75) + v(17, 5, 6, 1.75),
    'M5.1 13H18.9Q20 13 20 13.89V17.05Q20 21 16.05 21H7.95Q4 21 4 17.05V13.89Q4 13 5.1 13Z',
  ),
  sys(
    'ethernet',
    'wired internet network ethernet LAN connector kabel konektor jaringan',
    plug + 'M5 10h14M9 3v4M12 3v4M15 3v4M12 17v4',
    plug + r(7, 5, 2, 4, 0.5) + r(11, 5, 2, 4, 0.5) + r(15, 5, 2, 4, 0.5) + h(7, 11.5, 10, 1.75),
    'M6.1 10H17.9Q19 10 19 11.1V14L15 17V19.9Q15 21 13.9 21H10.1Q9 21 9 19.9V17L5 14V11.1Q5 10 6.1 10Z',
  ),
  sys(
    'password',
    'passcode enter login hidden kata sandi masuk rahasia',
    r(2.5, 6, 19, 12, 4.25),
    r(1.75, 5.25, 20.5, 13.5, 5) +
      dots(
        [
          [6.5, 12],
          [12, 12],
          [17.5, 12],
        ],
        1.75,
      ),
    r(2.5, 6, 19, 12, 4.25),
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
    'M12 2.5v9M6 5.75a9 9 0 1 0 12 0',
    [
      v(12, 1.5, 11.5, 3.5),
      'M5.7 4.5a10.25 10.25 0 1 0 12.6 0a1.3 1.3 0 0 0-1.6 2 7.7 7.7 0 1 1-9.4 0 1.3 1.3 0 0 0-1.6-2Z',
    ],
    'M6.5 5.5A9 9 0 1 0 17.5 5.5L12.71 11.16Q12 12 11.29 11.16Z',
  ),
  sys(
    'signal-bars',
    'cellular reception mobile bars sinyal jaringan seluler kekuatan',
    'M4.5 17.5v2.5M9.5 13v7M14.5 8.5V20M19.5 4V20',
    [4.5, 9.5, 14.5, 19.5].map((x, i) => v(x, 15.5 - 4.25 * i, 6 + 4.25 * i, 3.25)),
    'M3 17L20.04 3.27Q21 2.5 21 3.73V19.9Q21 21 19.9 21H4.1Q3 21 3 19.9Z',
  ),
  sys(
    'usb-c',
    'type c connector cable charger port kabel pengisi daya konektor',
    r(6, 3, 12, 6, 2.125) + r(4, 9, 16, 8, 2.875) + 'M10 17v4M14 17v4M9.5 6h5',
    [r(5.25, 2, 13.5, 6, 2.625) + h(8.5, 5, 7, 2), r(3.25, 9.5, 17.5, 8.25, 3.625), r(9, 16, 6, 6, 1.625)],
    r(4, 9, 16, 8, 2.875),
  ),
  sys(
    'pc-tower',
    'computer case desktop hardware komputer casing perangkat keras',
    r(5, 2.5, 14, 19, 4.25) + 'M8.5 7h7M8.5 10.5h7' + c(12, 16.25, 2),
    r(4.25, 1.75, 15.5, 20.5, 5) + h(7.5, 6.5, 9, 2) + h(7.5, 10.25, 9, 2) + c(12, 16, 2.5),
    r(5, 2.5, 14, 19, 4.25),
  ),
  sys(
    'laptop-lock',
    'secure computer privacy laptop aman gembok privasi',
    laptop + laptopBase,
    [laptopFill + screenLock, laptopBaseFill],
    laptop + 'Z',
    screenLock + r(9.5, 10.5, 5, 1.25, .625),
  ),
  sys(
    'wireless-charger',
    'induction battery charging dock isi daya nirkabel induksi',
    wireless + 'M12 10.25V11M4 15h16q2 0 2 2v1q0 2-2 2H4q-2 0-2-2v-1q0-2 2-2Z',
    [
      r(1.5, 14.5, 21, 6.5, 3.125) + h(9.5, 17.75, 5, 1.75),
      c(12, 11.5, 2),
      'M4.3 4.25Q12 -2.75 19.7 4.25A1 1 0 0 1 18.3 5.75Q12 -0.19 5.7 5.75A1 1 0 0 1 4.3 4.25ZM7.25 7.25Q12 2.12 16.75 7.25A1.06 1.06 0 0 1 15.25 8.75Q12 5.24 8.75 8.75A1.06 1.06 0 0 1 7.25 7.25Z',
    ],
    r(2, 15, 20, 5, 2.5),
  ),
];
