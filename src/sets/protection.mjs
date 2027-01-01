import { c, layeredIcon, r } from '../draw.mjs';
import { shield, shieldFill } from './device-forms.mjs';
import { lockBody, lockShackle, openShackle } from './people.mjs';
import { favorite, minus, plus, sign, tick } from './controls-parts.mjs';
import { diagonal } from './studio-common.mjs';
import { clock, code, search, star, user } from './file-symbols.mjs';

const protection = (id, words, ...parts) =>
  layeredIcon('shield-' + id, 'security', 'security protection perisai keamanan ' + words, ...parts);

// Center compact emblems a little above the pointed end of the shield.
// Leave their counters independent of the adjustable outer stroke.
function emblem(id, words, shape, scale = 1, outline = shape) {
  const ink = sign([outline], 12, 11.5, scale)[0];
  const cut = sign([shape], 12, 11.5, scale * 1.12)[0];
  return protection(id, words, shield, shieldFill + cut, { light: shield, dark: ink }, ink);
}

const padlock =
  'M-3 -.75L-3 -1.75C-3 -5.85 3 -5.85 3 -1.75L3 -.75Q4 -.55 4 .65L4 2.9Q4 4.5 2.4 4.5' +
  'L-2.4 4.5Q-4 4.5 -4 2.9L-4 .65Q-4 -.55 -3 -.75ZM-1.4 -.75L1.4 -.75L1.4 -1.75C1.4 -3.8 -1.4 -3.8 -1.4 -1.75Z';
const lightning =
  'M.65 -5.05Q1.75 -6.2 1.62 -4.55L1.4 -.95L3.48 -.95Q4.97 -.95 3.98 .2L-.65 5.05Q-1.75 6.2 -1.62 4.55' +
  'L-1.4 .95L-3.48 .95Q-4.97 .95 -3.98 -.2Z';
const globeHalf =
  'M-4 .65Q-3.7 2.52 -2.02 3.5Q-2.62 2.4 -2.73 .65Z' +
  'M-1.4 .65Q-1.26 3.2 0 4.2Q1.26 3.2 1.4 .65Z' +
  'M4 .65Q3.7 2.52 2.02 3.5Q2.62 2.4 2.73 .65Z';
const globe = 'M-5.35 0C-5.35 -7.14 5.35 -7.14 5.35 0C5.35 7.14 -5.35 7.14 -5.35 0Z' +
  globeHalf + sign([globeHalf], 0, 0, 1, 180)[0];
const openHalf =
  'M-4.48 .57Q-4.18 2.94 -1.83 4.03Q-2.48 2.53 -2.58 .57Z' +
  'M-1.46 .57Q-1.3 3.37 0 4.52Q1.3 3.37 1.46 .57Z' +
  'M4.48 .57Q4.18 2.94 1.83 4.03Q2.48 2.53 2.58 .57Z';
const openGlobe = 'M-5.7 0C-5.7 -7.6 5.7 -7.6 5.7 0C5.7 7.6 -5.7 7.6 -5.7 0Z' +
  openHalf + sign([openHalf], 0, 0, 1, 180)[0];
const reset =
  'M-4.9 -4.25C-4.9 -5.45 -3.1 -5.45 -3.1 -4.25L-3.1 -3.74C-.15 -6.28 4.95 -4.1 4.95 0' +
  'C4.95 5.68 -2.66 6.7 -4.6 1.9C-5.1 .65 -3.4 .1 -2.91 1.2C-1.54 4.3 3.1 3.65 3.1 0' +
  'C3.1 -2.75 -.45 -4.2 -2.38 -2L-.98 -2C.24 -2 .24 -.2 -.98 -.2L-3.88 -.2Q-4.9 -.2 -4.9 -1.22Z';
const [subtract, subtractFill] = sign(minus);

// Split the solid silhouette into two sides to leave a gutter along the slash.
const upper = 'M7.25 3.22Q8.75 2.79 10 2.1Q12 1.1 14 2.1Q16.25 3.25 18.75 3.75Q21.25 4.25 21.25 7V10Q21.25 13.12 19.78 15.7Q19.4 16.42 18.78 15.8L6.91 3.93Q6.39 3.46 7.25 3.22Z';
const lower = 'M2.75 7Q2.75 6 3.4 6.65L16.33 19.58Q16.81 20.06 16.25 20.39Q15.25 21.17 14 21.85Q12 22.85 10 21.85Q2.75 17.75 2.75 10Z';
const slash = 'M3.25 3.25L20.75 20.75';

const bodyFill = r(3, 9, 18, 13, 5.25);
const closed = 'M7.5 10V7A4.5 4.5 0 0 1 16.5 7V10';
const opened = 'M7.5 10V7A4.5 4.5 0 0 1 16.5 6';
function lock(id, words, cut, ink, open = false) {
  const handle = open ? opened : closed;
  return layeredIcon('lock-' + id, 'security', 'padlock security gembok kunci keamanan ' + words,
    lockBody + handle, [bodyFill + cut, open ? openShackle : lockShackle],
    { light: lockBody, dark: ink, darkStroke: handle }, ink);
}

// A maximum-width outline leaves just eight units inside the body. Draw the
// compact symbols with fixed weight, then widen the cutouts for the solid body.
function lockMark(id, words, symbol, scale, open = false) {
  const mark = factor => sign([symbol], 12, 15.5, scale * factor)[0];
  return lock(id, words, mark(1.24), mark(1), open);
}

// A flared, old-fashioned keyhole contrasts with the pin on the original padlock.
const keyhole = 'M-1.52 .22C-3.46 -1.48 -2.33 -4.47 0 -4.47C2.33 -4.47 3.46 -1.48 1.52 .22L2.6 3.25Q3 4.35 1.8 4.35L-1.8 4.35Q-3 4.35 -2.6 3.25Z';
const alert = (w, top, bottom) => r(12 - w / 2, top, w, 15.9 - top, w / 2) + c(12, bottom, w / 2);
const add = 'M-1 -2.75C-1 -4.1 1 -4.1 1 -2.75L1 -1L2.75 -1C4.1 -1 4.1 1 2.75 1L1 1L1 2.75C1 4.1 -1 4.1 -1 2.75L-1 1L-2.75 1C-4.1 1 -4.1 -1 -2.75 -1L-1 -1Z';
const check = sign(tick, 12, 15.5, .84)[1];
const remove = sign(plus, 0, 0, 1, 45)[1];

export default [
  emblem('lock', 'locked secure private terkunci gembok privasi', padlock),
  emblem('user', 'user account profile identity pengguna akun profil identitas', user, 1.07),
  emblem('star', 'trusted premium rating bintang tepercaya', star, .93),
  emblem('heart', 'health care love safety hati sehat kesehatan cinta', favorite[0], 1.04),
  emblem('bolt', 'lightning fast energy power petir cepat energi daya', lightning),
  emblem('search', 'scan audit inspection find pindai cari periksa', search),
  emblem('clock', 'time expiry temporary session jam waktu sementara sesi', clock, 1.1),
  protection('minus', 'remove revoke reduce hapus cabut kurangi',
    shield + subtract, shieldFill + subtractFill, { light: shield, darkStroke: subtract }),
  protection('off', 'disabled unprotected unsafe nonaktif mati tanpa perlindungan',
    shield + slash, [upper + lower, diagonal(3.25, 3.25, 20.75, 20.75, 1.12)],
    { light: shield, darkStroke: slash }),
  emblem('code', 'secure source programming kode program pemrograman', code, .89),
  emblem('globe', 'web internet network worldwide global dunia jaringan', globe, .96, openGlobe),
  emblem('refresh', 'update renew rescan perbarui ulang pindai', reset),
  lockMark('plus', 'add create enable tambah buat aktifkan', add, .87),
  lockMark('minus', 'remove disable revoke kurangi cabut nonaktifkan', minus[1], .82),
  lock('check', 'approved trusted success centang disetujui berhasil', check, check),
  lockMark('x', 'denied blocked failed silang ditolak diblokir gagal', remove, .84),
  lock('alert', 'warning risk danger peringatan bahaya risiko', alert(2.2, 11.18, 18.52), alert(1.8, 12, 18)),
  lockMark('clock', 'time timer temporary expiry jam waktu sementara kedaluwarsa', clock, .78),
  lockMark('search', 'find inspect audit cari periksa telusuri', search, .78),
  lockMark('keyhole', 'private closed classic lubang klasik terkunci pribadi', keyhole, .81),
  lockMark('open-keyhole', 'unlock open access classic lubang klasik buka terbuka akses', keyhole, .81, true),
  lockMark('reset', 'password restore recovery atur ulang sandi pulihkan', reset, .68),
];
