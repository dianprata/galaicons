import { c, layeredIcon, r } from '../draw.mjs';
import { arrow, cross, lock, minus, play, plus, sign, tick } from './controls-parts.mjs';
import { browserDots, browserFill, browserFrame, browserSeam, browserTop } from './device-forms.mjs';
import { clock } from './file-symbols.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const dev = (id, words, ...art) => layeredIcon(id, 'developer', 'developer pengembang ' + words, ...art);
const seam = 'M5 5Q12 7 19 5a1 1 0 0 1 .5 2Q12 9 4.5 7a1 1 0 0 1 .5-2Z';
// Compact insets keep their own line weight between the window seam and sill.
function web(id, words, fill, ink = fill) {
  return dev('browser-' + id, 'web site window situs jendela peramban ' + words,
    browserFrame + browserSeam, browserFill + seam + fill,
    { light: browserFrame, dark: browserTop + browserDots + ink }, browserDots + ink);
}
const refresh = 'M7.75 12a.8 .8 0 0 1 1.6 0A4.25 4.25 0 1 1 9.5 18a.9 .9 0 0 1 1.125-1.375a2.5 2.5 0 1 0 0-4L10 13.25H11a.875 .875 0 0 1 0 1.75H8.75Q7.75 15 7.75 14Z';
const tabs = r(5.5, 12, 9.5, 6.875, 2.125) +
  'M10 10.75Q10.5 10.25 11.75 10.25H16.5Q19 10.25 19 12.75V15Q19 17 16.5 17V14Q16.5 10.75 13 10.75Z';
const terminalFrame = r(2.5, 4, 19, 16, 4.75);
const prompt = 'M6.25 9.25L8.5 11.5Q9 12 8.5 12.5L6.25 14.75';
const chevron = 'M5.5 10Q4.5 9 5.5 8.25Q6.25 7.5 7.125 8.5L10 11.25Q10.75 12 10 12.75L7.125 15.5Q6.25 16.5 5.5 15.75Q4.5 15 5.5 14L7.5 12Z';
function shell(id, words, [, fill]) {
  return dev('terminal-' + id, 'command line console shell prompt cli perintah konsol ' + words,
    terminalFrame + prompt, r(1.75, 3.25, 20.5, 17.5, 5.25) + chevron + fill,
    { light: terminalFrame, darkStroke: prompt, dark: fill }, fill);
}

// Rack badges share two status lamps and a shorter bottom tray.
const rack = r(3, 3, 18, 7, 3.375);
const rackFill = r(2.25, 2.25, 19.5, 8.5, 3.875) + c(6.5, 6.5, 1.375) + h(12, 6.5, 6, 2);
const tray = 'M10 14H6Q3 14 3 17V18Q3 21 6 21H10';
const trayFill = 'M9.4 13.25H6Q2.25 13.25 2.25 17V18Q2.25 21.75 6 21.75H9.4Q11 21.75 11 20.15V14.85Q11 13.25 9.4 13.25Z';
const lamps = c(6.5, 6.5, 1.25) + c(6.5, 17.5, 1.25);
function server(id, words, [line, fill], ink = '') {
  return dev('server-' + id, 'hosting network peladen jaringan ' + words,
    rack + 'M13 6.5H17' + tray + line, [rackFill, trayFill + c(6.5, 17.5, 1.375), fill],
    { light: rack, lightStroke: tray, darkStroke: 'M13 6.5H17' + line, dark: lamps + ink }, lamps + ink);
}
const time = [c(17.625, 17.25, 4), sign([clock], 17.625, 17.25, 1.125)[0]];
const hands = 'M16.875 15.5a.75 .75 0 0 1 1.5 0V17L19.5 17.75a.875 .875 0 0 1-1 1.375L17.25 18.25Q16.875 18 16.875 17.5Z';
const padlock = lock(17.5, 16.5)[1];

// Use commit rings on the left and the operation on the right.
const commit = (x, y) => c(x, y, 3.625) + c(x, y, 1.25);
const trunk = c(6, 5.25, 2.75) + c(6, 18.75, 2.75);
const rings = [commit(6, 5.25), commit(6, 18.75), v(6, 7, 10)];
function git(id, words, line, fill, ink = '') {
  return dev('git-' + id, 'revision source control repository commit versi kode repositori ' + words,
    trunk + 'M6 8V16' + line, [...rings, fill].flat(),
    { light: trunk, lightStroke: 'M6 8V16', darkStroke: line, dark: ink }, ink);
}
const transfer = [
  'M0 7.5L0 -7.5M-4 -3.5L-.5 -7Q0 -7.5 .5 -7L4 -3.5',
  'M-1.25 7.5L-1.25 -4.25L-3.125 -2.5C-4.375 -1.25 -6 -3 -4.875 -4.375L-.875 -8.375Q0 -9.25 .875 -8.375L4.875 -4.375C6 -3 4.375 -1.25 3.125 -2.5L1.25 -4.25L1.25 7.5C1.25 9.125 -1.25 9.125 -1.25 7.5Z',
];
const tag = 'M13 6Q13 4.5 14.5 4.5H19Q21 4.5 21 6.5V18.25Q21 20.5 19.25 19L17 17L14.75 19Q13 20.5 13 18.25Z';
const pin = c(17, 9, 1.25);
const undo = 'M12.75 8H15.75C23.25 8 23.25 19 15.75 19H13.5M16 4.5L12.5 8L16 11.5';
const undoFill = 'M11.75 7.25L15.25 3.75a1.125 1.125 0 0 1 1.5 1.625L15.5 6.75H16C25 6.75 25 20.25 16 20.25H13.5a1.25 1.25 0 0 1 0-2.5H16C21.5 17.75 21.5 9.25 16 9.25H15.5L16.75 10.625a1.125 1.125 0 0 1-1.5 1.625L11.75 8.75Q11 8 11.75 7.25Z';

// Fold away two legs to make room for the lower-right check mark.
const body = 'M10 21Q5 20 5 14V12Q5 6 11 6Q17 6 17 11';
const back = 'M10 21.75Q4 21 4 14V12Q4 5 11 5Q18 5 18 11Q18 12.5 16.5 12.5Q11.75 12.5 11.75 20.25Q11.75 22 10 21.75Z';
const legs = 'M8 6.5L6.5 3M14 6.5L15.5 3M5.75 9L2.5 7M16.25 9L19.5 7M5 14H2.5M6 18L3 20';
const feet = [diagonal(6.5, 3, 8, 6.5), diagonal(15.5, 3, 14, 6.5), diagonal(2.5, 7, 6, 9),
  diagonal(19.5, 7, 16, 9), h(1.5, 14, 4), diagonal(3, 20, 6, 18)];
const [check, checked] = sign(tick, 17.375, 17.875, .925);
const split = 'M11 6Q18 5 18 13M6.5 8Q5 10 5 14Q5 21 12 21Q15 21 17 18';
const broken = ['M10 5.75Q17.75 3.75 19 14.75Z', 'M5.5 8.5Q4 10 4 14Q4 22 12 22Q15.5 22 17.25 20.25Z'];

export default [
  web('minus', 'close remove tab tutup hapus kurang', sign(minus, 12, 14.5, 1.125)[1]),
  web('refresh', 'reload restart repeat muat ulang segarkan', refresh),
  web('download', 'save get transfer unduh simpan', sign(arrow, 12, 14.625, .7, 90)[1]),
  web('tabs', 'multiple windows tab switch beberapa jendela ganti', tabs, tabs + r(7.25, 13.75, 6, 3.375, .75)),
  shell('play', 'run execute script eksekusi jalankan skrip', sign(play, 15, 12, .8)),
  shell('check', 'success test command done berhasil selesai uji', sign(tick, 15.5, 12, .75)),
  shell('x', 'exit failure error cancel tutup galat gagal', cross(15.75, 12, .95)),
  server('plus', 'add new instance baru tambah instans', sign(plus, 17.5, 17.5, .95)),
  server('lock', 'secure private restricted access aman privat gembok terkunci akses',
    ['', padlock], padlock + r(15, 17.75, 5, 2.5, .625)),
  server('clock', 'latency delay history pending waktu riwayat tertunda jam', time, hands),
  git('push', 'upload publish remote unggah terbitkan kirim', ...sign(transfer, 16.875, 12)),
  git('pull', 'download fetch remote unduh tarik ambil', ...sign(transfer, 16.875, 12, 1, 180)),
  git('tag', 'version release label rilis penanda label', tag, tag + pin, pin),
  git('revert', 'undo rollback reset restore batalkan pulihkan kembali', undo, undoFill),
  dev('bug-check', 'debug resolved fix issue test errors masalah galat diperbaiki berhasil',
    body + legs + 'M5 11H13' + check, [back + h(6.5, 10.5, 8, 2), ...feet, checked],
    { light: back, lightStroke: legs, darkStroke: 'M5 11H13' + check }),
  dev('bug-off', 'disabled ignore suppress errors debug masalah galat nonaktif abaikan',
    split + 'M14 6.5L15.5 3M17 9L20 7M18 13H21M5 14H2.5M6 18L3 20M3 3L21 21',
    [...broken, feet[1], feet[3], feet[4], feet[5], h(17, 13, 5.25), diagonal(3, 3, 21, 21)],
    { light: broken, lightStroke: 'M14 6.5L15.5 3M17 9L20 7M18 13H21M5 14H2.5M6 18L3 20', darkStroke: 'M3 3L21 21' }),
];
