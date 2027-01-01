import { c, r, layeredIcon } from '../draw.mjs';
import { paper, fold, sheet, corner, sheetTone, cornerTone } from './shared-shapes.mjs';
import { folder as tab, folderFill } from './smile-forms.mjs';
import { lip, seam, pocket } from './controls-files.mjs';
import { sign, arrow, pen, warning } from './controls-parts.mjs';
import * as marks from './file-symbols.mjs';

// Each document mark is a closed cutout in Solid. Use fixed counters in
// Outline where a variable-width stroke would close the inner spaces.
export function file(id, words, cut, stroke = '', ink = stroke ? '' : cut) {
  return layeredIcon(
    'file-' + id, 'files', 'document berkas dokumen ' + words,
    paper + fold + stroke, [sheet + cut, corner],
    { light: sheetTone, dark: [cornerTone, ink], darkStroke: stroke }, ink,
  );
}

const stamp = (shape, scale = 1, y = 15) => sign([shape], 12, y, scale)[0];

// Keep the smile and its spacing across the folder family. The lighter
// pocket mark is cut through the darker front layer to reveal the back.
export function folder(id, words, shape, scale = .7) {
  // The outline pen can expand to 3 units on both sides of the mark.
  return folderArtwork(id, words, stamp(shape, scale * .84, 16), stamp(shape, scale * 1.12, 16.65));
}

// The wider symbols use the same contour in all three pockets. Its center
// sits halfway between the curved lip and the bottom edge of the outline.
function compactFolder(id, words, shape, scale) {
  const mark = stamp(shape, scale, 16);
  return folderArtwork(id, words, mark, mark);
}

function folderArtwork(id, words, ink, cut) {
  return layeredIcon(
    'folder-' + id, 'files', 'directory direktori map ' + words,
    tab + lip, folderFill + seam + cut,
    { light: folderFill, dark: pocket + cut }, ink,
  );
}

const lock =
  'M8.85 14V13.5a3.15 3.15 0 0 1 6.3 0V14Q16.15 14 16.15 15.2V17.6Q16.15 19 14.75 19H9.25Q7.85 19 7.85 17.6V15.2Q7.85 14 8.85 14Z' +
  'M10.5 14V13.5a1.5 1.5 0 0 1 3 0V14Z';

// Hand-lettered, with wide counters so the label survives at 24 px.
const pdf =
  'M6 12Q6 11.4 6.6 11.4H7.875C10.625 11.4 10.625 16.8 7.875 16.8H7.125V17.75a.5625 .5625 0 0 1-1.125 0Z' +
  'M7.125 12.6V15.6H7.875C9.025 15.6 9.025 12.6 7.875 12.6Z' +
  'M10.75 12Q10.75 11.4 11.35 11.4H12.45Q14.875 11.4 14.875 14V16.05Q14.875 18.3125 12.45 18.3125H11.35Q10.75 18.3125 10.75 17.7125Z' +
  'M11.95 12.6V17.125H12.45Q13.675 17.125 13.675 16.05V14Q13.675 12.6 12.45 12.6Z' +
  'M15.75 12Q15.75 11.4 16.35 11.4H17.5a.6 .6 0 0 1 0 1.2H16.95V14.65H17.375a.6 .6 0 0 1 0 1.2H16.95V17.7125a.6 .6 0 0 1-1.2 0Z';

const scanCorner = 'M-5.65 -2.35L-5.65 -3.4Q-5.65 -4.25 -4.8 -4.25L-3.05 -4.25C-2 -4.25 -2 -2.7 -3.05 -2.7L-4.1 -2.7L-4.1 -2.35C-4.1 -1.3 -5.65 -1.3 -5.65 -2.35Z';
const scan = [-1, 1].flatMap(x => [-1, 1].map(y =>
  scanCorner.replace(/(-[\d.]+) (-[\d.]+)/g, (_, u, v) => x * u + ' ' + y * v),
)).join('');
const signature =
  'M6.3 16.87C8.4 14.9 9.35 10.8 11.05 11.22C12.63 11.61 11.34 15.16 11.38 16.25' +
  'C13.76 13.47 14.05 13.15 15.04 15.58Q15.55 16.63 16.84 15.92C17.9 15.44 18.53 17.06 17.49 17.51' +
  'Q14.81 18.92 13.58 16.32C12.41 17.43 11.6 19.27 10.26 18.95Q9.04 18.64 9.98 14.83Q8.78 16.99 7.5 18.09C6.63 18.94 5.45 17.68 6.3 16.87Z';

const shield =
  'M11.25 10.88Q12 10.5 12.75 10.88L15.6 12.06Q16.4 12.4 16.36 13.27Q16.14 17.79 12.63 19.31Q12 19.59 11.37 19.31Q7.86 17.79 7.64 13.27Q7.6 12.4 8.4 12.06Z' +
  'M12 12.6V17.56Q14.36 16.4 14.55 13.68Z';
const question =
  'M8.85 12.87C9.86 9.52 15.33 10.28 15.33 13.59C15.33 15.57 13.22 15.49 12.87 16.39C12.53 17.43 10.79 16.99 11.08 15.78' +
  'C11.5 14.12 13.49 14.43 13.49 13.4C13.49 12.11 11.12 11.94 10.64 13.46C10.26 14.55 8.47 14.04 8.85 12.87Z' + c(12, 18.45, .98);

const copy = 'M6.98 16.4V13.18Q6.98 11.05 9.11 11.05H12.53a.8 .8 0 0 1 0 1.6H9.18Q8.58 12.65 8.58 13.26V16.4a.8 .8 0 0 1-1.6 0Z' + r(9.75, 13.75, 7, 5.25, 1.6);
const list = [12, 15, 18].map((y, i) => c(8, y, .875) + r(10, y - .875, i === 2 ? 5.25 : 7.25, 1.75, .875)).join('');
const audio = [3, 6, 8, 6, 3].map((h, i) => r(6.25 + 2.5 * i, 15 - h / 2, 1.5, h, .75)).join('');
const chart = [5, 8, 3.5].map((h, i) => r(7 + 4 * i, 19 - h, 2, h, 1)).join('');
const [warningStroke, warningCut, warningDot] = sign(warning, 12, 15, .79);
const [arrowStroke, arrowCut] = sign(arrow, 12, 15, .72);

export default [
  file('search', 'find lookup cari telusuri', stamp(marks.search, .92)),
  file('lock', 'private secure locked kunci aman terkunci pribadi', lock),
  file('clock', 'recent history time pending riwayat waktu terbaru tertunda', stamp(marks.clock, .95)),
  file('share', 'send distribute bagikan berbagi', stamp(marks.share, .78, 15.2)),
  file('image', 'photo picture jpg png gambar foto', stamp(marks.image, .9)),
  file('audio', 'sound recording mp3 waveform suara rekaman musik', audio),
  file('pdf', 'portable format paper print cetak kertas', pdf),
  file('scan', 'scanner digitize pindai pemindai', stamp(scan, .88) + r(7.25, 14.3, 9.5, 1.4, .7)),
  file('signature', 'sign contract autograph tanda tangan kontrak', signature),
  file('chart', 'report analytics graph bar laporan grafik analisis', chart, 'M8 15V17.5M12 12.75V17.5M16 16.5V17.5'),
  file('shield', 'protected security safe protection terlindungi keamanan perlindungan', shield),
  file('warning', 'alert error attention peringatan galat perhatian', warningCut, warningStroke, warningDot),
  file('question', 'help unknown missing bantuan tanya tidak dikenal', question),
  file('star', 'favorite important favorit bintang penting', stamp(marks.star, .8)),
  file('link', 'url shortcut attachment tautan pintasan lampiran', stamp(marks.link, .92)),
  file('copy', 'duplicate clone salin duplikat', copy),
  file('arrow-right', 'forward move export teruskan pindah ekspor kanan', arrowCut, arrowStroke),
  file('list', 'items index contents daftar isi indeks', list),

  folder('search', 'find lookup cari telusuri', marks.search, .73),
  folder('edit', 'pencil rename sunting ubah nama', pen[1], .51),
  folder('share', 'shared distribute berbagi bagikan bersama', marks.share, .64),
  folder('clock', 'recent history time riwayat waktu terbaru', marks.clock),
  folder('star', 'favorite important favorit bintang penting', marks.star, .61),
  folder('link', 'url shortcut tautan pintasan', marks.link, .82),
  compactFolder('image', 'photos pictures gallery gambar foto galeri', marks.image, .67),
  folder('code', 'source project development kode proyek sumber', marks.code, .71),
  compactFolder('music', 'songs audio tracks lagu musik suara', marks.music, .6),
  compactFolder('cloud', 'backup online storage awan penyimpanan cadangan', marks.cloud, .57),
  folder('user', 'account profile personal akun profil pengguna pribadi', marks.user, .67),
  compactFolder('move', 'transfer relocate arrow right pindah geser kanan', arrow[1], .52),
  compactFolder('tree', 'hierarchy structure nested subdirectory pohon hierarki struktur cabang', marks.tree, .59),
  compactFolder('sync', 'synchronize refresh update sinkron sinkronisasi perbarui', marks.compactSync, .5),
  compactFolder('key', 'access permission secure kunci akses izin', marks.key, .64),
  folder('archive', 'box storage backup arsip simpan kotak', marks.archive, .78),
  folder('more', 'options menu settings lainnya opsi pengaturan', marks.more, .82),
];
