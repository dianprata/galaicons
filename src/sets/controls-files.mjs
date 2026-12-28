import { r, icon } from '../draw.mjs';
import {
  sign,
  inset,
  tick,
  plus,
  minus,
  cross,
  favorite,
  warning,
  lines,
  dots,
  arrow,
  play,
  lock,
} from './controls-parts.mjs';

const files = (id, ...args) => icon(id, 'files', ...args);
const paper = 'M4 5.5Q4 2.5 7 2.5H13L20 9.5V18.5Q20 21.5 17 21.5H7Q4 21.5 4 18.5Z';
const fold = 'M13 2.5V7Q13 9.5 15.5 9.5H20';
const sheet =
  'M3.25 5.5Q3.25 1.75 7 1.75H12V7Q12 10.5 15.5 10.5H20.75V18.5Q20.75 22.25 17 22.25H7Q3.25 22.25 3.25 18.5Z';
const page = (id, words, [stroke = '', cut = '', ink = ''] = []) =>
  files(
    id,
    words,
    paper + fold + stroke,
    [sheet + cut, 'M14 2.25V7Q14 8.5 15.5 8.5H20.25Z'],
    paper,
    ink,
  );
const document = (id, words, symbol) =>
  page('file-' + id, 'document berkas dokumen ' + words, symbol);
const tab =
  'M2.5 7Q2.5 4 5.5 4H8.5Q10 4 11 5.5L12 7H18.5Q21.5 7 21.5 10V17Q21.5 20 18.5 20H5.5Q2.5 20 2.5 17Z';
const folder = (id, words, symbol) =>
  files('folder-' + id, 'directory direktori map ' + words, ...inset(tab, symbol));
// Compact strokes leave room around the marks. Cutouts can use the full inset.
const action = (mark, y) => [sign(mark, 12, y, 0.5625)[0], sign(mark, 12, y, 0.8)[1]];
const transfer = (angle) => [
  sign(['M-2.25 0L2.25 0M-.25 -2.75L2.25 0L-.25 2.75'], 12, 15, 1, angle)[0],
  sign(arrow, 12, 15, 0.7, angle)[1],
];

// Small enclosed marks use fixed counters so the thickest page stroke leaves them open.
const pencil =
  'M8 17.625L8.5 14.75L11.5 11.75Q12.25 11 13 11.75L15 13.75Q15.75 14.5 15 15.25L12 18.125L9 18.625Q7.75 18.875 8 17.625Z';
const textLines = sign(lines, 12, 15.25, 0.95)[1];
const cells = (width, height, secondRow) =>
  [11 - width, 13].flatMap((x) => [12, secondRow].map((y) => r(x, y, width, height, 0.5))).join('');
const padlock = (archY) =>
  `M9 13V${archY}A3 3 0 0 1 15 ${archY}V13Q16 13 16 14V16Q16 17 15 17H9Q8 17 8 16V14Q8 13 9 13ZM10.25 13.25V12.5A1.75 1.75 0 0 1 13.75 12.5V13.25Z`;
const board = r(4.5, 4.5, 15, 17, 3);
const clip = r(8, 2.5, 8, 4, 1.75);
const clipboard = (id, words, [stroke, cut, ink = '']) =>
  files(
    'clipboard-' + id,
    'tasks papan klip tugas ' + words,
    clip +
      'M8 4.5H7.5Q4.5 4.5 4.5 7.5V18.5Q4.5 21.5 7.5 21.5H16.5Q19.5 21.5 19.5 18.5V7.5Q19.5 4.5 16.5 4.5H16' +
      stroke,
    [
      'M7 4V6Q7 8 9 8H15Q17 8 17 6V4Q20.5 4 20.5 7.5V18.5Q20.5 22.5 16.5 22.5H7.5Q3.5 22.5 3.5 18.5V7.5Q3.5 4 7 4Z' +
        cut,
      clip,
    ],
    board,
    ink,
  );
// Leave space for the 3-unit stroke on both sides of the cloud and its inset marks.
const puff = 'M7.25 20.25C.75 20.25 .5 10 5.75 9C7 1.5 17 1.5 18.25 9C23.5 10 23.25 20.25 16.75 20.25Z';
const solidPuff = 'M6.5 19A5 5 0 0 1 6 9C7.7 1.8 17.6 2.4 18.5 9.3A5 5 0 0 1 17.5 19Z';
const cloud = (id, words, [stroke, cut, ink = '']) =>
  files(
    'cloud-' + id,
    'storage online awan penyimpanan ' + words,
    puff + stroke,
    solidPuff + cut,
    puff,
    ink,
  );
const disk = 'M4 6.5C4 1.5 20 1.5 20 6.5V17.5C20 22.5 4 22.5 4 17.5Z';
const base = (id, words, [stroke, cut]) =>
  files(
    'database-' + id,
    'storage basis data ' + words,
    disk + 'M4 6.5C4 11 20 11 20 6.5' + stroke,
    [
      'M3.25 9C8 13 16 13 20.75 9V17.5C20.75 23.8 3.25 23.8 3.25 17.5Z' + cut,
      'M3.25 6C3.25 1 20.75 1 20.75 6S3.25 11 3.25 6Z',
    ],
    disk,
  );

export default [
  page('file', 'document sheet page paper lembar halaman berkas dokumen kertas'),
  page(
    'file-text',
    'document note article report berkas teks kertas dokumen artikel laporan',
    ['', textLines, textLines],
  ),
  page('file-plus', 'add create document new file baru berkas buat tambah dokumen', action(plus, 15)),
  document('check', 'approved valid sah disetujui', sign(tick, 12, 15, 0.85)),
  document('x', 'delete invalid hapus batal', [cross(12, 15, 0.65)[0], cross(12, 15, 0.9)[1]]),
  document('minus', 'remove kurangi keluarkan', sign(minus, 12, 15, 0.95)),
  document('heart', 'favorite favorit penting', [
    '',
    sign(favorite, 12, 15.5, 0.74)[1],
    sign(favorite, 12, 15.5, 0.85)[0] + sign(favorite, 12, 15.65, 0.475)[0],
  ]),
  document('download', 'save unduh simpan', transfer(90)),
  document('upload', 'submit unggah', transfer(270)),
  document('edit', 'pencil revise sunting ubah', [
    '',
    pencil,
    pencil + 'M9.5 17L9.75 15.5L12.25 13L13.75 14.5L11.25 17Z',
  ]),
  document('video', 'movie play putar film', [
    '',
    sign(play, 12, 15, 0.8)[1],
    sign(play, 11.375, 14.5, 0.85)[0] + sign(play, 11.125, 14.5, 0.45)[0],
  ]),
  document('spreadsheet', 'table data tabel lembar kerja', [
    '',
    cells(4.5, 3, 16.5),
    cells(3.5, 2.5, 16.25),
  ]),
  document('archive', 'zip compress arsip kompres', [
    'M8.5 6H10M10 9H11.5M8.5 12H10' + r(8, 15, 4, 3, 1),
    r(6, 5, 3, 2, 0.5) + r(8, 8, 3, 2, 0.5) + r(6, 11, 3, 2, 0.5) + r(6, 14.5, 5, 4, 1),
  ]),
  files(
    'folder-plus',
    'add new create directory map folder baru tambah buat',
    ...inset(tab, action(plus, 13.5)),
  ),
  folder('minus', 'remove hapus keluarkan', action(minus, 13.5)),
  folder('check', 'approved verified sudah diperiksa', sign(tick, 12, 13.5)),
  folder('x', 'delete cancel hapus batal', cross(12, 13.5)),
  folder('heart', 'favorite favorit', sign(favorite, 12, 13.5, 0.88)),
  folder('download', 'save unduh simpan', sign(arrow, 12, 13.5, 0.82, 90)),
  folder('upload', 'transfer unggah', sign(arrow, 12, 13.5, 0.82, 270)),
  folder('lock', 'private secure terkunci pribadi', [
    '',
    padlock(12.5),
    padlock(12.625) + r(9.25, 14.5, 5.5, 1.5, 0.25),
  ]),
  clipboard('list', 'notes list catatan daftar', sign(lines, 12, 14)),
  clipboard('check', 'done complete selesai centang', sign(tick, 12, 14, 1.1)),
  clipboard('x', 'cancel reject batal tolak', cross(12, 14, 1.1)),
  clipboard('plus', 'create add tambah baru', sign(plus, 12, 14)),
  clipboard('alert', 'warning pending perhatian tertunda', sign(warning, 12, 14)),
  cloud('check', 'synced saved tersimpan sinkron', [
    sign(tick, 12, 13.75, 0.75)[0],
    sign(tick, 12, 12.5, 0.95)[1],
  ]),
  cloud('plus', 'add tambah', sign(plus, 12, 12.5, 0.95)),
  cloud('x', 'disconnected remove terputus hapus', [cross(12, 13.25, 0.9)[0], cross(12, 12.5)[1]]),
  cloud('lock', 'secure private aman terkunci', [
    r(8.5, 11.5, 7, 4.5, 1.25) + 'M9.75 11.5v-1.75a2.25 2.25 0 0 1 4.5 0v1.75',
    lock(12, 12)[1],
  ]),
  cloud('more', 'loading pending memuat tertunda', sign(dots, 12, 13, 1.25)),
  base('plus', 'insert add tambah', [
    sign(plus, 12, 15.75, 0.8)[0],
    'M11.2 14.3a.8 .8 0 0 1 1.6 0v1.9h1.9a.8 .8 0 0 1 0 1.6h-1.9v1.9a.8 .8 0 0 1-1.6 0v-1.9H9.3a.8 .8 0 0 1 0-1.6h1.9Z',
  ]),
  base('minus', 'remove delete hapus', sign(minus, 12, 15.75, 0.88)),
  base('check', 'ready connected tersambung siap', sign(tick, 12, 15.75, 0.89)),
];
