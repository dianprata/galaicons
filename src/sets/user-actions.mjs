import { c, contours, layeredIcon, r } from '../draw.mjs';
import { avatar, avatarFill, bust } from './shared-shapes.mjs';
import { arrow, minus, plus, sign, tick } from './controls-parts.mjs';

const account = (id, words, ...art) =>
  layeredIcon('user-' + id, 'users', 'pengguna akun profil account profile ' + words, ...art);
const team = (id, words, ...art) =>
  layeredIcon('users-' + id, 'users', 'grup tim anggota group team members ' + words, ...art);

// Match the head and smiling shoulders of user-plus. Keep tiny counters in
// solid ink so the hands, gear teeth and pinhole survive heavier outlines.
const [head, shoulders] = contours(avatarFill);
export const badge = (id, words, stroke, solid, ink = '') =>
  account(id, words, avatar + bust + stroke, [avatarFill, solid].flat(),
    { light: shoulders, dark: [head, ink], darkStroke: stroke }, ink);

const lens = c(18, 8, 2.625) + 'M19.86 9.86L21.75 11.75';
const lensFill = [
  c(18, 8, 3.625) + c(18, 8, 1.625),
  'M19.25 10.75L20.75 9.25L22.4 10.9A1.06 1.06 0 0 1 20.9 12.4Z',
];
const hands = 'M18 7.25a.625 .625 0 0 1 1.25 0v.875l.75.5a.625 .625 0 0 1-.75 1l-1-.625Q18 8.85 18 8.5Z';
const dial = c(18.625, 8.5, 4.125);
const tooth = 'Q-1.14 -2.81 -1.04 -3.45C-.9 -4.58 .9 -4.58 1.04 -3.45Q1.14 -2.81 1.5 -2.6';
const cog = (scale) => 'M' + (18.5 - 1.5 * scale) + ' ' + (8.5 - 2.6 * scale) +
  [0, 60, 120, 180, 240, 300].map(angle => sign([tooth], 18.5, 8.5, scale, angle)[0]).join('') +
  'Z' + c(18.5, 8.5, 1.375);
const lock = r(15.625, 8, 6, 4.5, 1.25) + 'M16.75 8V6.5a1.875 1.875 0 0 1 3.75 0V8';
const lockFill = r(14.75, 7.25, 7.75, 6, 2) +
  'M15.75 7.25V6.5a2.875 2.875 0 0 1 5.75 0v.75ZM17.5 7.25V6.5a1.125 1.125 0 0 1 2.25 0v.75Z';
const shield = 'M18.625 4.75Q20 5.5 21.75 5.875V8Q21.75 10.875 18.625 12.5Q15.5 10.875 15.5 8V5.875Q17.25 5.5 18.625 4.75Z';
const shieldFill = 'M18 4Q18.625 3.625 19.25 4Q20.5 4.75 21.75 4.875Q22.625 5 22.625 6V8Q22.625 11.5 19.25 13.25Q18.625 13.625 18 13.25Q14.625 11.5 14.625 8V6Q14.625 5 15.5 4.875Q16.75 4.75 18 4Z';
const key = c(19.5, 6.75, 2.125) + 'M18 8.26L15 11.25L16.375 12.625';
const keyFill = [
  c(19.5, 6.75, 3.125) + c(19.5, 6.75, 1.125),
  'M17.5 7.25L19 8.75L16.5 11.25L17.1 11.85A1 1 0 0 1 15.65 13.3L14.35 12Q13.6 11.25 14.35 10.5Z',
];
const star = ['M-.6 -3.3Q0 -4.65 .6 -3.3L1.55 -1.55L3.5 -1.2Q4.9 -1 3.85 .05L2.45 1.45L2.75 3.4Q3 4.8 1.7 4.1L0 3.25L-1.7 4.1Q-3 4.8 -2.75 3.4L-2.45 1.45L-3.85 .05Q-4.9 -1 -3.5 -1.2L-1.55 -1.55Z'];
const slash = 'M16.25 7.25a.8 .8 0 0 1 1.125-1.125l3.5 3.5a.8 .8 0 0 1-1.125 1.125Z';
const banFill = [
  c(18.625, 8.5, 4.125) + c(18.625, 8.5, 2.375),
  'M15.75 6.875L17 5.625L21.5 10.125L20.25 11.375Z',
];
const tag = 'M15.5 6.25Q15.5 5 16.75 5H18.5L21.125 7.625Q22.375 8.875 21.125 10.125L20.25 11Q19 12.25 17.75 11L15.5 8.5Z';
const tagFill = 'M14.625 6Q14.625 4.125 16.5 4.125H18.25Q19 4.125 19.75 4.875L21.75 6.875Q23.75 8.875 21.75 10.875L20.875 11.75Q19.25 13.375 17.5 11.625L15.375 9.5Q14.625 8.75 14.625 8Z';
const pin = 'M15.625 7.625a3 3 0 0 1 6 0Q21.625 10 18.625 12.625Q15.625 10 15.625 7.625Z';
const pinFill = 'M14.625 7.625a4 4 0 0 1 8 0Q22.625 10.25 19.25 13.25Q18.625 13.875 18 13.25Q14.625 10.25 14.625 7.625Z';
const crown = 'M15.25 6.5L17.125 8L18.5 5L19.875 8L21.75 6.5L21.125 11.25Q18.5 12.25 15.875 11.25Z';
const crownFill = 'M14.375 6.625Q14.125 4.625 15.75 5.75L16.875 6.5L17.75 4.625Q18.625 2.75 19.5 4.625L20.375 6.5L21.5 5.75Q22.875 4.625 22.625 6.625L22.125 10.75Q22 12 20.75 12.25Q18.625 12.875 16.25 12.25Q15 12 14.875 10.75Z';
// The same bubble fits beside a single member and a pair.
const bubble = [
  'M0 -3.5Q3.25 -3.5 3.25 -.5Q3.25 2.25 -.25 2.25Q-1.25 3.25 -2.75 3.5L-2.25 1.5Q-3.25 .75 -3.25 -.5Q-3.25 -3.5 0 -3.5Z',
  'M0 -4.4Q4.25 -4.4 4.25 -.5Q4.25 2.9 .25 3.15Q-1 4.15 -3 4.4Q-4 4.5 -3.75 3.5L-3.4 1.85Q-4.25 1 -4.25 -.5Q-4.25 -4.4 0 -4.4Z',
];

// The scan frame stays open at the center of each edge.
const scan = 'M2.75 7.5V6Q2.75 2.75 6 2.75H7.5M16.5 2.75H18Q21.25 2.75 21.25 6V7.5M21.25 16.5V18Q21.25 21.25 18 21.25H16.5M7.5 21.25H6Q2.75 21.25 2.75 18V16.5';
const corner = 'M-4.5 -10.25C-3.1 -10.25 -3.1 -8.25 -4.5 -8.25L-6 -8.25Q-8.25 -8.25 -8.25 -6L-8.25 -4.5C-8.25 -3.1 -10.25 -3.1 -10.25 -4.5L-10.25 -6Q-10.25 -10.25 -6 -10.25Z';
const scanFill = [0, 90, 180, 270].map(angle => sign([corner], 12, 12, 1, angle)[0]).join('');
const portrait = c(12, 8.5, 2.75) +
  'M7.625 17C7.875 12.25 16.125 12.25 16.375 17C16.5 19.375 7.5 19.375 7.625 17Z';
const portraitFill = c(12, 8.5, 3.5) +
  'M6.125 16.875C6.875 11.25 17.125 11.25 17.875 16.875C18.25 20.5 5.75 20.5 6.125 16.875Z';
const square = r(3, 3, 18, 18, 5.375);
const squareUser = c(12, 9.125, 2.75) + 'M5.75 20.25C6.5 13.25 17.5 13.25 18.25 20.25';
const squareUserFill = c(12, 9.125, 3.375) +
  'M5.75 18.25C7 12.5 17 12.5 18.25 18.25Q18.5 19.875 16 19.875H8Q5.5 19.875 5.75 18.25Z';
const card = 'M9.5 4.5Q4.25 4.5 4.25 9.25V17Q4.25 20.25 7.5 20.75Q12 21.75 16.5 20.75Q19.75 20.25 19.75 17V9.25Q19.75 4.5 14.5 4.5';
const cardFill = 'M8 3.625V5Q8 8 12 8Q16 8 16 5V3.625Q20.75 4 20.75 9.25V17Q20.75 21 16.75 21.75Q12 22.75 7.25 21.75Q3.25 21 3.25 17V9.25Q3.25 4 8 3.625Z';
const clasp = r(9.5, 2.625, 5, 3.5, 1.25);
const claspFill = r(9.5, 1.875, 5, 4.625, 1.5);
const idPhoto = c(12, 11.25, 2.25) +
  'M8 17.875C8.5 14.375 15.5 14.375 16 17.875C16.375 20 7.625 20 8 17.875Z';

// Two heads staggered diagonally leave a clear lower corner for team actions.
const first = c(7.25, 9.25, 3.375) +
  'M2.375 18.75C2.875 14.125 11.625 14.125 12.125 18.75C12.5 22 2 22 2.375 18.75Z';
const firstMember = c(7.25, 9.25, 4.125) +
  'M1.5 18.75C2.125 12.875 12.375 12.875 13 18.75C13.5 23.25 1 23.25 1.5 18.75Z';
const second = c(16.5, 5.75, 2.875) + 'M13.25 12.75Q16.5 10 20.5 12.25';
const secondMember = c(16.5, 5.75, 3.625) +
  'M12.625 12.375C13.75 9.875 19.75 9.875 21 11.875Q21.875 13.375 20.125 13.125Q16.75 12.625 13.625 13.875Q11.875 14.5 12.625 12.375Z';
export const teamAction = (id, words, [stroke, fill]) =>
  team(id, words, first + second + stroke, [firstMember, secondMember, fill],
    { light: secondMember, dark: firstMember, darkStroke: stroke });

const front = c(12, 7.75, 3.625) +
  'M6.5 18.5C7.125 13 16.875 13 17.5 18.5C18 21.875 6 21.875 6.5 18.5Z';
const frontFill = c(12, 7.75, 4.375) +
  'M5.625 18.5C6.25 11.75 17.75 11.75 18.375 18.5C19 23 5 23 5.625 18.5Z';
const back = 'M5.125 5.5C1.625 6.125 1.625 11 5.125 11.625M18.875 5.5C22.375 6.125 22.375 11 18.875 11.625M5 14.375Q2.125 15.25 2.5 18.125M19 14.375Q21.875 15.25 21.5 18.125';
const backFill = 'M6.5 4.5C.5 4 .625 13.75 7.75 12Q4.875 9.25 6.5 4.5ZM17.5 4.5C23.5 4 23.375 13.75 16.25 12Q19.125 9.25 17.5 4.5ZM6.25 13.75C1.5 13.125 .25 19.5 4.125 19.5Q3.875 16 6.25 13.75ZM17.75 13.75C22.5 13.125 23.75 19.5 19.875 19.5Q20.125 16 17.75 13.75Z';

// Small portraits share the same baseline and chin-to-shoulder spacing.
const mini = (x, y) => [
  c(x, y, 2.375) + sign(['M-4 7.25C-3.25 3.375 3.25 3.375 4 7.25'], x, y)[0],
  c(x, y, 3) + sign(['M-4.75 7C-4 2.75 4 2.75 4.75 7C5.125 9 -5.125 9 -4.75 7Z'], x, y)[0],
];
const diagonal = [mini(6.875, 5.375), mini(17.125, 14)];
const twins = [mini(6.75, 4.875), mini(17.25, 4.875)];
const combine = ([a, b]) => [a[0] + b[0], a[1] + b[1]];
const [switchUsers, switchUsersFill] = combine(diagonal);
const [linkedUsers, linkedUsersFill] = combine(twins);
const [switchArrows, switchArrowsFill] = combine([
  sign(arrow, 18, 6.25, .72), sign(arrow, 6, 18.25, .72, 180),
]);
const links = 'M9.5 16.125H8a2.5 2.5 0 0 0 0 5h1.5M14.5 16.125H16a2.5 2.5 0 0 1 0 5h-1.5';
const bridge = r(8.875, 18, 6.25, 1.25, .625);
const linksFill = 'M10 15.25H8a3.375 3.375 0 0 0 0 6.75h2a.875 .875 0 0 0 0-1.75H8a1.625 1.625 0 0 1 0-3.25h2a.875 .875 0 0 0 0-1.75ZM14 15.25H16a3.375 3.375 0 0 1 0 6.75h-2a.875 .875 0 0 1 0-1.75H16a1.625 1.625 0 0 0 0-3.25h-2a.875 .875 0 0 1 0-1.75Z' + r(8.5, 17.875, 7, 1.5, .75);
const [lead, leadFill] = mini(12, 4.875);
const reporting = 'M12 14.5V17M4.5 17V16.375Q4.5 14.5 6.375 14.5H17.625Q19.5 14.5 19.5 16.375V17';
const reports = radius => [4.5, 12, 19.5].map(x => c(x, 19, radius)).join('');
const reportingFill = 'M3.5 18V16.625Q3.5 13.75 6.375 13.75H17.625Q20.5 13.75 20.5 16.625V18H18.5V16.75Q18.5 15.75 17.5 15.75H6.5Q5.5 15.75 5.5 16.75V18Z';

export default [
  badge('search', 'find lookup person cari orang pencarian', lens, lensFill),
  badge('clock', 'time pending schedule waktu jam tertunda jadwal',
    '', dial + hands, dial + c(18.625, 8.5, 2.625) + hands),
  badge('settings', 'preferences manage gear pengaturan setelan kelola', '', cog(1), cog(.95)),
  badge('lock', 'private locked privacy gembok terkunci pribadi privasi', lock, lockFill),
  badge('shield', 'security protection safe keamanan perlindungan perisai aman', shield, shieldFill),
  badge('key', 'access permission password akses izin kunci sandi', key, keyFill),
  badge('star', 'favorite featured rating bintang unggulan favorit', sign(star, 18.5, 8.25, .75)[0], sign(star, 18.5, 8.25, .95)[0]),
  badge('ban', 'blocked suspended restricted blokir diblokir ditangguhkan larangan', c(18.625, 8.5, 3.25), banFill, slash),
  badge('tag', 'label category role tanda kategori peran', tag, tagFill + c(17.25, 6.875, 1), c(17.75, 7.25, .75)),
  badge('pin', 'location map address marker lokasi peta alamat penanda', pin, pinFill + c(18.625, 7.625, 1.375), c(18.625, 7.625, .875)),
  account('scan', 'identify verify recognition pindai identitas verifikasi pengenalan',
    scan + portrait, scanFill + portraitFill, { lightStroke: scan, dark: portraitFill }),
  badge('crown', 'premium owner admin vip mahkota pemilik pengelola', crown, crownFill),
  badge('message', 'chat direct conversation dm pesan obrolan percakapan', ...sign(bubble, 18.5, 8.5)),
  badge('online', 'active available status daring aktif tersedia', '', c(18.625, 8.5, 3.25), c(18.625, 8.5, 2.875)),
  badge('offline', 'inactive unavailable status luring nonaktif terputus',
    c(18.625, 8.5, 2.75), c(18.625, 8.5, 3.5) + c(18.625, 8.5, 1.625)),
  account('square', 'avatar portrait photo persegi foto potret',
    square + squareUser, r(2, 2, 20, 20, 6.25) + squareUserFill,
    { light: square, dark: squareUserFill }),
  account('card', 'employee id badge identity kartu identitas pegawai karyawan',
    card + clasp, [cardFill + idPhoto, claspFill],
    { light: card + 'Z', dark: [claspFill, idPhoto] }, idPhoto),
  teamAction('plus', 'add invite join tambah undang gabung', sign(plus, 18.5, 18.25, .7)),
  teamAction('minus', 'remove leave hapus keluar kurangi', sign(minus, 18.5, 18.25, .7)),
  teamAction('check', 'approve verified confirm disetujui terverifikasi konfirmasi centang', sign(tick, 18.5, 18.25, .7)),
  team('group', 'crowd community audience people komunitas orang kerumunan',
    front + back, frontFill + backFill, { light: backFill, dark: frontFill }),
  team('switch', 'change swap accounts ganti tukar akun',
    switchUsers + switchArrows, switchUsersFill + switchArrowsFill,
    { lightStroke: switchArrows, dark: switchUsersFill }),
  teamAction('chat', 'discussion conversation messages diskusi obrolan percakapan pesan', sign(bubble, 18.5, 18.25, .85)),
  team('link', 'connection network relationship koneksi relasi jaringan tautan',
    linkedUsers + links, linkedUsersFill + linksFill, { light: linkedUsersFill, darkStroke: links, dark: bridge }, bridge),
  team('tree', 'organization hierarchy structure bagan organisasi struktur hierarki',
    lead + reporting + reports(2), [leadFill, reportingFill, r(11, 13.75, 2, 5.25, 1), reports(2.625)],
    { lightStroke: reporting, dark: leadFill + reports(2.625) }),
];
