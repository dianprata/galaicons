import { c, r, layeredIcon } from '../draw.mjs';
import { file, folder } from './file-actions.mjs';
import { favorite, minus, pen, play, sign } from './controls-parts.mjs';
import { board, boardFill, clipboardBack, clip, puff, solidPuff, cylinder, seam, lid, drum, drumTone } from './shared-shapes.mjs';
import * as marks from './file-symbols.mjs';

const mark = (shape, y, scale = 1, angle = 0) => sign([shape], 12, y, scale, angle)[0];
const caution = 'M-.95 -3.5C-.95 -4.8 .95 -4.8 .95 -3.5L.95 -.25C.95 1.05 -.95 1.05 -.95 -.25Z' +
  'M-1.1 3.3C-1.1 1.82 1.1 1.82 1.1 3.3C1.1 4.78 -1.1 4.78 -1.1 3.3Z';
const rows = 'M-5 -2.5L5 -2.5C6.3 -2.5 6.3 -.55 5 -.55L-5 -.55C-6.3 -.55 -6.3 -2.5 -5 -2.5Z' +
  'M-5 .95L1 .95C2.3 .95 2.3 2.9 1 2.9L-5 2.9C-6.3 2.9 -6.3 .95 -5 .95Z';

// Closed marks keep the counters legible even at a stroke width of 3.
function clipboard(id, words, shape, size) {
  const badge = mark(shape, 14.25, size);
  return layeredIcon('clipboard-' + id, 'files', 'tasks papan klip tugas ' + words,
    clip + board, [boardFill + badge, clip], { light: clipboardBack, dark: clip + badge }, badge);
}

// A clock overlapping the list distinguishes this reminder from the central
// dial on the timesheet. Leave the corner open to fit a heavier pen.
const reminder = 'M8 4.75Q4.25 4.75 4.25 9V17Q4.25 20.25 7.5 20.75Q8.5 21 9.75 21M16 4.75Q19.75 4.75 19.75 9V9.5';
const reminderFill = 'M7 3.85V5.5Q7 8.85 12 8.85Q17 8.85 17 5.5V3.85Q20.75 4.25 20.75 9Q20.75 10.75 19.25 10.5Q10.5 9.5 10.5 17.5Q10.5 19 11 20.75Q11.5 22.5 9.5 22.125L7.25 21.75Q3.25 21 3.25 17V9Q3.25 4.25 7 3.85Z';
const note = r(7.75, 10.5, 4.5, 1.75, .875);
const hands = 'M16.65 15.5a.85 .85 0 0 1 1.7 0V17L19.5 17.75a.85 .85 0 0 1-.95 1.4L17 18.125Q16.65 17.875 16.65 17.5Z';
const dial = sign([marks.clock], 17.5, 17.5, 1.125)[0];

function cloud(id, words, shape, size = 1, ink = mark(shape, 13, size)) {
  const badge = mark(shape, 13, size);
  return layeredIcon('cloud-' + id, 'files', 'storage online awan penyimpanan ' + words,
    puff, solidPuff + mark(shape, 13, size * 1.15), { light: solidPuff, dark: badge }, ink);
}

const padlock = 'M-3 -1.25C-3 -5.25 3 -5.25 3 -1.25L3 -.75Q4 -.75 4 .5L4 2.75Q4 4 2.75 4L-2.75 4Q-4 4 -4 2.75L-4 .5Q-4 -.75 -3 -.75Z' +
  'M-1.4 -.75L1.4 -.75L1.4 -1.25C1.4 -3.12 -1.4 -3.12 -1.4 -1.25Z';
function database(id, words, shape, scale, angle = 0) {
  // The solid drum has a deeper lip than the outline seam.
  const badge = mark(shape, 15.5, scale, angle);
  return layeredIcon('database-' + id, 'files', 'storage basis data ' + words,
    cylinder + seam, [drum + mark(shape, 16.75, scale * 1.08, angle), lid],
    { light: drumTone, dark: lid + badge }, badge);
}
const transfer = 'M-1 -3.25C-1 -4.6 1 -4.6 1 -3.25L1 -.2L2.5 -1.7C3.5 -2.7 5 -.95 4 .05L.8 3.25Q0 4.05 -.8 3.25L-4 .05C-5 -.95 -3.5 -2.7 -2.5 -1.7L-1 -.2Z';
const times = 'M-3.52 -1.9C-4.6 -2.98 -2.98 -4.6 -1.9 -3.52L0 -1.62L1.9 -3.52C2.98 -4.6 4.6 -2.98 3.52 -1.9L1.62 0L3.52 1.9C4.6 2.98 2.98 4.6 1.9 3.52L0 1.62L-1.9 3.52C-2.98 4.6 -4.6 2.98 -3.52 1.9L-1.62 0Z';

export default [
  file('user', 'owner personal profile pengguna profil pemilik pribadi', mark(marks.user, 15, .94)),
  file('key', 'access permission private kunci akses izin pribadi', mark(marks.key, 15, .78)),
  file('music', 'song note track lagu musik nada', mark(marks.music, 15, .94)),
  file('cloud', 'backup online storage awan cadangan penyimpanan', mark(marks.cloud, 15, .94)),
  file('sync', 'synchronize update refresh sinkronisasi sinkron perbarui', mark(marks.compactSync, 15, .75)),
  file('more', 'options menu settings opsi lainnya pengaturan', mark(marks.more, 15, .8)),

  folder('video', 'film play movie media putar rekaman', play[0], .65),
  folder('warning', 'error alert attention galat peringatan perhatian', caution, .72),
  folder('list', 'contents index directory daftar indeks isi', rows, 1),

  clipboard('minus', 'remove delete kurangi hapus', minus[1], .95),
  clipboard('search', 'find lookup cari telusuri', marks.search, .94),
  layeredIcon('clipboard-clock', 'files', 'tasks deadline reminder schedule time papan klip tugas tenggat pengingat jadwal waktu jam',
    clip + reminder + c(17.5, 17.5, 4.25), [clip, reminderFill + r(6.625, 10.5, 4.5, 1.75, .875), dial],
    { light: clipboardBack, dark: [clip + note, dial] }, note + hands),
  clipboard('edit', 'pencil revise change pensil sunting ubah', pen[1], .75),
  clipboard('heart', 'health favorite care kesehatan favorit hati', favorite[0], .96),

  cloud('search', 'find browse cari telusuri', marks.search),
  cloud('sync', 'backup synchronize refresh cadangan sinkron sinkronisasi perbarui', marks.sync, .89, mark(marks.compactSync, 13.75, .7)),
  cloud('share', 'send access shared bagikan berbagi bersama', marks.share, .96, mark(marks.share, 13, .78)),
  cloud('alert', 'warning error failed peringatan gangguan gagal', caution),
  cloud('link', 'url shortcut connect tautan pintasan hubungkan', marks.link, 1, mark(marks.link, 13.75, .92)),
  cloud('code', 'deploy development server kode aplikasi pengembangan', marks.code, .98),

  database('lock', 'secure private kunci aman terkunci gembok', padlock, .8),
  database('upload', 'import restore unggah impor pulihkan', transfer, .875, 180),
  database('download', 'export backup unduh ekspor cadangan', transfer, .875),
  database('search', 'query find cari kueri pencarian', marks.search, .765),
  database('x', 'delete disconnect error hapus putus galat', times, .82),
];
