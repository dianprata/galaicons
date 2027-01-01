import { r, icon } from '../draw.mjs';
import {
  paper, fold, sheet, corner, board, boardFill, boardTone, clip, puff, solidPuff,
  cylinder, seam as diskSeam, lid, drum,
} from './shared-shapes.mjs';
import { folder as tab, folderFill, folderPocket, compactPlus, compactCheck, compactCross } from './smile-forms.mjs';
import {
  sign,
  tick,
  plus,
  minus,
  cross,
  favorite,
  warning,
  lines,
  dots,
  play,
  lock,
} from './controls-parts.mjs';

const files = (id, ...args) => icon(id, 'files', ...args);
const page = (id, words, [stroke = '', cut = '', ink = ''] = []) =>
  files(
    id,
    words,
    paper + fold + stroke,
    [sheet + cut, corner],
    paper,
    ink,
  );
const document = (id, words, symbol) =>
  page('file-' + id, 'document berkas dokumen ' + words, symbol);
// The shallower pocket leaves a second row for the action. Its seam also defines the tint.
const lip = 'M3 10H5.5C8 10 8.5 11.5 12 11.5S16 10 18.5 10H21';
const seam =
  'M5 8.75H5.5C8 8.75 9 10.25 12 10.25S16 8.75 18.5 8.75H19a.9 .9 0 0 1 0 1.8H18.5C16 10.55 15.5 12.05 12 12.05S8 10.55 5.5 10.55H5a.9 .9 0 0 1 0-1.8Z';
const pocket = folderPocket('H5.5C8 10.25 8.5 11.5 12 11.5S16 10.25 18.5 10.25');
export { lip, seam, pocket };
const folderMark = ([stroke, cut, ink = '']) => [tab + lip + stroke, folderFill + seam + cut, pocket + cut, ink];
const folder = (id, words, symbol) =>
  files('folder-' + id, 'directory direktori map ' + words, ...folderMark(symbol));
// Room for a shorter shaft and a wider head than the taller document variant.
const shortArrow = [
  'M-2 -.75L.35 -.75L-.55 -1.75Q-1.1 -2.35 -.55 -2.85Q0 -3.35 .55 -2.8L2.55 -.5Q3 0 2.55 .5L.55 2.8Q0 3.35 -.55 2.85Q-1.1 2.35 -.55 1.75L.35 .75L-2 .75C-3 .75 -3 -.75 -2 -.75Z',
];
const folderTransfer = (angle) => [
  '',
  sign(shortArrow, 12, 16.625, 1.2, angle)[1],
  angle === 270
    ? 'M11.25 18V15.75L9.625 17.375C8.875 18.125 7.75 17 8.5 16.25L11.4 13.625Q12 13.025 12.6 13.625L15.5 16.25C16.25 17 15.125 18.125 14.375 17.375L12.75 15.75V18a.75 .75 0 0 1-1.5 0Z'
    : sign(shortArrow, 12, 16, 0.955, angle)[0],
];
// Compact strokes leave room around the marks. Cutouts can use the full inset.
const action = (mark, y) => [sign(mark, 12, y, 0.5625)[0], sign(mark, 12, y, 0.8)[1]];
// A 1.8-unit outline reaches 0.9 units past the shaft and the arrowhead.
// Give the document cutout the same span in both transfer directions.
const transferArrow = [
  'M-2.25 0L2.25 0M-.25 -2.75L2.25 0L-.25 2.75',
  'M-2.25 -.9L.06 -.9L-.92 -2.15C-1.7 -3.02 -.37 -4.23 .41 -3.35L2.92 -.6Q3.38 0 2.92 .6L.41 3.35C-.37 4.23 -1.7 3.02 -.92 2.15L.06 .9L-2.25 .9C-3.45 .9 -3.45 -.9 -2.25 -.9Z',
];
const transfer = angle => sign(transferArrow, 12, 15, 1, angle);

// Small enclosed marks use fixed counters so the thickest page stroke leaves them open.
const pencil =
  'M8 17.625L8.5 14.75L11.5 11.75Q12.25 11 13 11.75L15 13.75Q15.75 14.5 15 15.25L12 18.125L9 18.625Q7.75 18.875 8 17.625Z';
const textLines = sign(lines, 12, 15.25, 0.95)[1];
const cells = (width, height, secondRow) =>
  [11 - width, 13].flatMap((x) => [12, secondRow].map((y) => r(x, y, width, height, 1))).join('');
const padlock = 'M9.25 15.85a2.75 2.75 0 0 1 5.5 0Q16 15.85 16 17.1V18.6Q16 19.85 14.75 19.85H9.25Q8 19.85 8 18.6V17.1Q8 15.85 9.25 15.85ZM10.5 15.85a1.5 1.5 0 0 1 3 0Z';
const clipboard = (id, words, [stroke, cut, ink = '']) =>
  files(
    'clipboard-' + id,
    'tasks papan klip tugas ' + words,
    clip + board + stroke,
    [boardFill + cut, clip],
    boardTone,
    ink,
  );
const cloud = (id, words, [stroke, cut, ink = '']) =>
  files(
    'cloud-' + id,
    'storage online awan penyimpanan ' + words,
    puff + stroke,
    solidPuff + cut,
    puff,
    ink,
  );
const base = (id, words, [stroke, cut, ink = '']) =>
  files(
    'database-' + id,
    'storage basis data ' + words,
    cylinder + diskSeam + stroke,
    [drum + cut, lid],
    cylinder,
    ink,
  );

export default [
  page('file', 'document sheet page paper lembar halaman berkas dokumen kertas'),
  page(
    'file-text',
    'document note article report berkas teks kertas dokumen artikel laporan',
    ['', textLines, textLines],
  ),
  page('file-plus', 'add create document new file baru berkas buat tambah dokumen', action(plus, 15)),
  document('check', 'approved valid sah disetujui', sign(tick, 12, 15.25, 0.75)),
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
    '',
    r(6, 5, 3, 2, 0.5) + r(8, 8, 3, 2, 0.5) + r(6, 11, 3, 2, 0.5) + r(6, 14.5, 5, 4, 1.625),
    r(6.5, 5.25, 3, 1.75, 0.75) + r(8.5, 8.25, 3, 1.75, 0.75) +
      r(6.5, 11.25, 3, 1.75, 0.75) + r(6.5, 14.5, 5, 4, 1.5) + r(8, 15.75, 2, 1.5, 0.5),
  ]),
  files(
    'folder-plus',
    'add new create directory map folder baru tambah buat',
    ...folderMark(['', sign(plus, 12, 16.5, 0.7)[1], compactPlus]),
  ),
  folder('minus', 'remove hapus keluarkan', sign(minus, 12, 16, 0.85)),
  folder('check', 'approved verified sudah diperiksa', ['', sign(tick, 12, 16.5, 0.78)[1], compactCheck]),
  folder('x', 'delete cancel hapus batal', ['', cross(12, 16.5, 0.78)[1], compactCross]),
  folder('heart', 'favorite favorit', [
    '',
    sign(favorite, 12, 16.5, 0.75)[1],
    sign(favorite, 12, 16, 0.65)[0],
  ]),
  folder('download', 'save unduh simpan', folderTransfer(90)),
  folder('upload', 'transfer unggah', folderTransfer(270)),
  folder('lock', 'private secure terkunci pribadi', [
    '',
    padlock,
    'M9.75 15.4a2.25 2.25 0 0 1 4.5 0Q15.25 15.4 15.25 16.4V17.9Q15.25 18.9 14.25 18.9H9.75Q8.75 18.9 8.75 17.9V16.4Q8.75 15.4 9.75 15.4ZM10.75 15.4a1.25 1.25 0 0 1 2.5 0Z',
  ]),
  clipboard('list', 'notes list catatan daftar', sign(lines, 12, 14)),
  clipboard('check', 'done complete selesai centang', sign(tick, 12, 14.5, 0.875)),
  clipboard('x', 'cancel reject batal tolak', cross(12, 14.25, 0.96)),
  clipboard('plus', 'create add tambah baru', sign(plus, 12, 14.25, 0.8)),
  clipboard('alert', 'warning pending perhatian tertunda', sign(warning, 12, 14.25, 0.85)),
  cloud('check', 'synced saved tersimpan sinkron', [
    sign(tick, 12, 13.75, 0.75)[0],
    sign(tick, 12, 12.5, 0.95)[1],
  ]),
  cloud('plus', 'add tambah', sign(plus, 12, 12.5, 0.88)),
  cloud('x', 'disconnected remove terputus hapus', [cross(12, 13.25, 0.9)[0], cross(12, 12.5)[1]]),
  cloud('lock', 'secure private aman terkunci', [
    '',
    lock(12, 12)[1],
    lock(12, 12)[1] + r(9.5, 13, 5, 2.75, 0.75),
  ]),
  cloud('more', 'loading pending memuat tertunda', sign(dots, 12, 13, 1.25)),
  base('plus', 'insert add tambah', [
    '',
    'M11.2 14.3a.8 .8 0 0 1 1.6 0v1.9h1.9a.8 .8 0 0 1 0 1.6h-1.9v1.9a.8 .8 0 0 1-1.6 0v-1.9H9.3a.8 .8 0 0 1 0-1.6h1.9Z',
    sign(plus, 12, 15.5, 0.72)[1],
  ]),
  base('minus', 'remove delete hapus', sign(minus, 12, 16, 0.88)),
  base('check', 'ready connected tersambung siap', ['', sign(tick, 12, 16.75, 0.9)[1], sign(tick, 12, 15.5, 0.86)[1]]),
];
