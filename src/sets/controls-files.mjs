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
  pen,
  play,
  lock,
} from './controls-parts.mjs';

const files = (id, ...args) => icon(id, 'files', ...args);
const paper = 'M4 5.5Q4 2.5 7 2.5H13L20 9.5V18.5Q20 21.5 17 21.5H7Q4 21.5 4 18.5Z';
const fold = 'M13 2.5V7Q13 9.5 15.5 9.5H20';
const sheet =
  'M3.25 5.5Q3.25 1.75 7 1.75H12V7Q12 10.5 15.5 10.5H20.75V18.5Q20.75 22.25 17 22.25H7Q3.25 22.25 3.25 18.5Z';
const document = (id, words, [stroke, cut, ink = '']) =>
  files(
    'file-' + id,
    'document berkas dokumen ' + words,
    paper + fold + stroke,
    [sheet + cut, 'M14 2.25V7Q14 8.5 15.5 8.5H20.25Z'],
    paper,
    ink,
  );
const tab =
  'M2.5 7Q2.5 4 5.5 4H8.5Q10 4 11 5.5L12 7H18.5Q21.5 7 21.5 10V17Q21.5 20 18.5 20H5.5Q2.5 20 2.5 17Z';
const folder = (id, words, symbol) =>
  files('folder-' + id, 'directory direktori map ' + words, ...inset(tab, symbol));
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
const puff = 'M6.5 19A5 5 0 0 1 6 9C7.7 1.8 17.6 2.4 18.5 9.3A5 5 0 0 1 17.5 19Z';
const cloud = (id, words, symbol) =>
  files('cloud-' + id, 'storage online awan penyimpanan ' + words, ...inset(puff, symbol));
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
  document('check', 'approved valid sah disetujui', sign(tick, 12, 15, 0.85)),
  document('x', 'delete invalid hapus batal', cross(12, 15, 0.9)),
  document('minus', 'remove kurangi keluarkan', sign(minus, 12, 15, 0.95)),
  document('heart', 'favorite favorit penting', sign(favorite, 12, 15, 0.8)),
  document('download', 'save unduh simpan', sign(arrow, 12, 15, 0.7, 90)),
  document('upload', 'submit unggah', sign(arrow, 12, 15, 0.7, 270)),
  document('edit', 'pencil revise sunting ubah', sign(pen, 12, 15, 0.69)),
  document('video', 'movie play putar film', sign(play, 12, 15, 0.8)),
  document('spreadsheet', 'table data tabel lembar kerja', [
    r(7.5, 12, 9, 6.5, 1) + 'M12 12V18.5M7.5 15.25H16.5',
    [7, 13].flatMap((x) => [12, 16].map((y) => r(x, y, 4, 2.5, 0.5))).join(''),
  ]),
  document('archive', 'zip compress arsip kompres', [
    'M8.5 6H10M10 9H11.5M8.5 12H10' + r(8, 15, 4, 3, 1),
    r(7.5, 5, 3, 2, 0.5) + r(10, 8, 3, 2, 0.5) + r(7.5, 11, 3, 2, 0.5) + r(7.5, 14.5, 5, 4, 1),
  ]),
  folder('minus', 'remove hapus keluarkan', sign(minus, 12, 13.5)),
  folder('check', 'approved verified sudah diperiksa', sign(tick, 12, 13.5)),
  folder('x', 'delete cancel hapus batal', cross(12, 13.5)),
  folder('heart', 'favorite favorit', sign(favorite, 12, 13.5, 0.88)),
  folder('download', 'save unduh simpan', sign(arrow, 12, 13.5, 0.82, 90)),
  folder('upload', 'transfer unggah', sign(arrow, 12, 13.5, 0.82, 270)),
  folder('lock', 'private secure terkunci pribadi', lock(12, 13)),
  clipboard('list', 'notes list catatan daftar', sign(lines, 12, 14)),
  clipboard('check', 'done complete selesai centang', sign(tick, 12, 14, 1.1)),
  clipboard('x', 'cancel reject batal tolak', cross(12, 14, 1.1)),
  clipboard('plus', 'create add tambah baru', sign(plus, 12, 14)),
  clipboard('alert', 'warning pending perhatian tertunda', sign(warning, 12, 14)),
  cloud('check', 'synced saved tersimpan sinkron', sign(tick, 12, 12.5, 0.95)),
  cloud('plus', 'add tambah', sign(plus, 12, 12.5, 0.95)),
  cloud('x', 'disconnected remove terputus hapus', cross(12, 12.5)),
  cloud('lock', 'secure private aman terkunci', lock(12, 12)),
  cloud('more', 'loading pending memuat tertunda', sign(dots, 12, 13, 1.25)),
  base('plus', 'insert add tambah', sign(plus, 12, 15.75, 0.8)),
  base('minus', 'remove delete hapus', sign(minus, 12, 15.75, 0.88)),
  base('check', 'ready connected tersambung siap', sign(tick, 12, 15.75, 0.89)),
];
