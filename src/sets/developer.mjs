import { c, r, icon } from '../draw.mjs';
import { diagonal } from './studio-common.mjs';
import { browserFrame, browserFill, browserSeam, browserTop, browserDots } from './device-forms.mjs';
import { paper, fold, sheet, corner } from './shared-shapes.mjs';

const dev = (id, ...parts) => icon(id, 'developer', ...parts);
const consoleFrame = r(2.5, 4, 19, 16, 4.75);
const prompt = 'M6 9.25A1 1 0 0 1 7.4 7.8L11 11.2Q11.9 12 11 12.8L7.4 16.2A1 1 0 0 1 6 14.75L8.15 12.75Q8.95 12 8.15 11.25Z';
const revision = (x, y) => c(x, y, 2.75);
const commit = (x, y) => c(x, y, 3.5) + c(x, y, 1.25);
const trunk = revision(6, 5.25) + revision(6, 18.75);
const trunkFill = [commit(6, 5.25), commit(6, 18.75), r(4.875, 7, 2.25, 10)];
const connector = 'M2.5 12H6M18 12H21.5M9.5 6V9.67M14.5 6V9.67';
const plug = 'M7.5 9.25Q12 10.5 16.5 9.25Q18 9 18 11V12A6 6 0 0 1 6 12V11Q6 9 7.5 9.25Z';
const shell = r(5.75, 6.75, 12.5, 14.25, 6.25);
const leg = 'M5.75 14H2.5M18.25 14H21.5M7.27 8.9L3.25 6M16.73 8.9L20.75 6M7.03 18.55L3.25 21M16.97 18.55L20.75 21';
const fuselage = 'M6.69 12.76Q11.15 3.23 20 2.75Q21.35 2.65 21.25 4Q20.77 12.85 11.24 17.31Q10.25 17.75 9.47 16.97L7.03 14.53Q6.25 13.75 6.69 12.76Z';
const sourceMark =
  'M9.25 11.75a1 1 0 0 1 1.5 1.5L9 15l1.75 1.75a1 1 0 0 1-1.5 1.5l-2.5-2.5q-.75-.75 0-1.5ZM14.75 11.75a1 1 0 0 0-1.5 1.5L15 15l-1.75 1.75a1 1 0 0 0 1.5 1.5l2.5-2.5q.75-.75 0-1.5Z';
const list = r(4, 2.75, 16, 18.5, 4.75);
const ok = 'M8.3 15.5L9.97 17.17Q10.75 17.95 11.53 17.17L16 12.7';
const hook = c(12, 6.25, 3.75) + c(6, 17, 3.75) + c(18, 17, 3.75);
const node = (x, y) => r(x, y, 6.5, 6.5, 2);
const block = (x, y) => r(x, y, 8, 8, 2.5);
const cargo = r(2.5, 5.25, 19, 13.5, 3.5);
const box = (x, y) => r(x, y, 5, 5, 2);
const item = (x, y) => r(x, y, 6, 6, 2.5);

export default [
  dev(
    'code',
    'kode pemrograman pengembang program coding source html tag developer syntax markup',
    'M7.25 6.75L3.24 11.18Q2.5 12 3.24 12.82L7.25 17.25M16.75 6.75L20.76 11.18Q21.5 12 20.76 12.82L16.75 17.25M14 3.5L10 20.5',
    [
      'M8.25 7.75L5.09 11.19Q4.35 12 5.09 12.81L8.25 16.25A1.35 1.35 0 0 1 6.25 18.1L1.5 12.9Q0.7 12 1.5 11.1L6.25 5.9A1.35 1.35 0 0 1 8.25 7.75Z',
      'M15.75 7.75L18.91 11.19Q19.65 12 18.91 12.81L15.75 16.25A1.35 1.35 0 0 0 17.75 18.1L22.5 12.9Q23.3 12 22.5 11.1L17.75 5.9A1.35 1.35 0 0 0 15.75 7.75Z',
      'M12.75 3.25a1.3 1.3 0 0 1 2.5.5l-4 17a1.3 1.3 0 0 1-2.5-.5Z',
    ],
    'M6.42 7.66L3.24 11.18Q2.5 12 3.24 12.82L6.42 16.34Q7.25 17.25 7.25 16.02V7.98Q7.25 6.75 6.42 7.66ZM17.58 7.66L20.76 11.18Q21.5 12 20.76 12.82L17.58 16.34Q16.75 17.25 16.75 16.02V7.98Q16.75 6.75 17.58 7.66Z',
  ),
  dev(
    'terminal',
    'developer konsol perintah baris teks pemrograman shell command line prompt cli bash command-line',
    consoleFrame + 'M6.75 8.5L9.7 11.25Q10.5 12 9.7 12.75L6.75 15.5M13 15.5H17',
    r(1.75, 3.25, 20.5, 17.5, 5.25) + prompt + r(12.25, 14.5, 5.75, 2, 1),
    consoleFrame,
  ),
  dev(
    'git-branch',
    'cabang kode versi repositori pengembangan kendali git repository source control branch fork',
    trunk + revision(18, 6) + 'M6 8V16M6 15C8.16 10.14 18 15.4 18 8.75',
    [...trunkFill, commit(18, 6), 'M5.28 14.29C7.52 9.66 15.91 13.43 16.74 8.79Q16.8 8 17.66 8H18.34Q19.2 8 19.16 8.82C18.53 15.53 9.96 12.01 7.39 15.34Q7 16 6.28 15.64L5.72 15.36Q5 15 5.28 14.29Z'],
    trunk + revision(18, 6),
  ),
  dev(
    'api',
    'developer antarmuka aplikasi sambungan integrasi colokan koneksi endpoint plug interface software connect integration',
    plug + connector + 'M12 18v3.5',
    [
      'M5 10.1Q5 8.5 6.6 8.5H17.4Q19 8.5 19 10.1V12A7 7 0 0 1 5 12Z' + 'M9.5 11.25Q12 12.5 14.5 11.25a1 1 0 0 1 1 1.75Q12 14.75 8.5 13a1 1 0 0 1 1-1.75Z',
      r(1.5, 10.875, 4.5, 2.25, 1.125),
      r(18, 10.875, 4.5, 2.25, 1.125),
      r(8.25, 4.5, 2.5, 5.5, 1.25),
      r(13.25, 4.5, 2.5, 5.5, 1.25),
      r(10.75, 17, 2.5, 5, 1.25),
    ],
    plug,
  ),
  dev(
    'git-commit',
    'simpan riwayat perubahan kode versi titik git revision history snapshot update',
    c(12, 12, 5) + 'M2.5 12H7M17 12H21.5',
    [
      c(12, 12, 6) + c(12, 12, 2.5),
      r(1.5, 10.625, 6, 2.75, 1.375),
      r(16.5, 10.625, 6, 2.75, 1.375),
    ],
    c(12, 12, 5),
  ),
  dev(
    'git-merge',
    'gabung gabungkan cabang kode versi penggabungan git combine join source branch',
    trunk + revision(18, 18.75) + 'M6 8V16M6 8.5C7.07 14.89 18 9.1 18 16',
    [
      ...trunkFill,
      commit(18, 18.75),
      'M7.27 8.67C9.37 12.39 18.54 8.62 19.21 15.65Q19.25 16.5 18.35 16.5H17.65Q16.75 16.5 16.67 15.69C15.72 11.43 6.91 15.31 5.17 9.46Q5 8.75 5.72 8.48L6.28 8.27Q7 8 7.27 8.67Z',
    ],
    trunk + revision(18, 18.75),
  ),
  dev(
    'git-pull-request',
    'permintaan gabung tinjauan kode cabang git review contribution branch pr',
    trunk + revision(18, 18.75) + 'M6 8V16M18 16V9.91Q18 5.5 13.59 5.5H12M14.5 2.5L12.28 4.72Q11.5 5.5 12.28 6.28L14.5 8.5',
    [
      ...trunkFill,
      commit(18, 18.75),
      'M18.35 16.5H17.65Q16.75 16.5 16.75 15.6V9.25Q16.75 6.75 14.25 6.75H14L15.15 7.8A1.05 1.05 0 0 1 13.7 9.35L10.35 6.25Q9.55 5.5 10.35 4.75L13.7 1.65A1.05 1.05 0 0 1 15.15 3.2L14 4.25H14.25Q19.25 4.25 19.25 9.25V15.6Q19.25 16.5 18.35 16.5Z',
    ],
    trunk + revision(18, 18.75),
  ),
  dev(
    'braces',
    'kurung kurawal kode objek format json object curly brackets javascript css syntax',
    'M9.25 3C2.1 3 9.65 12 2.5 12C9.65 12 2.1 21 9.25 21M14.75 3C21.9 3 14.35 12 21.5 12C14.35 12 21.9 21 14.75 21',
    [
      'M9.25 1.75A1.25 1.25 0 0 1 9.25 4.25C6.32 4.25 8.88 8.73 6.8 11.26Q5.95 12 6.8 12.74C8.88 15.27 6.32 19.75 9.25 19.75A1.25 1.25 0 0 1 9.25 22.25C0.6 22.25 8.65 13.25 2.5 13.25A1.25 1.25 0 0 1 2.5 10.75C8.65 10.75 0.6 1.75 9.25 1.75Z',
      'M14.75 1.75A1.25 1.25 0 0 0 14.75 4.25C17.68 4.25 15.12 8.73 17.2 11.26Q18.05 12 17.2 12.74C15.12 15.27 17.68 19.75 14.75 19.75A1.25 1.25 0 0 0 14.75 22.25C23.4 22.25 15.35 13.25 21.5 13.25A1.25 1.25 0 0 0 21.5 10.75C15.35 10.75 23.4 1.75 14.75 1.75Z',
    ],
    'M8.27 3.08C3.19 3.95 8.88 12 2.5 12C8.88 12 3.19 20.05 8.27 20.92Q9.25 21 9.25 19.9V4.1Q9.25 3 8.27 3.08ZM15.73 3.08C20.81 3.95 15.12 12 21.5 12C15.12 12 20.81 20.05 15.73 20.92Q14.75 21 14.75 19.9V4.1Q14.75 3 15.73 3.08Z',
  ),
  dev(
    'bug',
    'galat kesalahan kutu serangga masalah pelacakan error issue debug testing defect',
    shell + leg + 'M8.75 7.65V6a3.25 3.25 0 0 1 6.5 0v1.65M12 12v9',
    [
      r(5.5, 7, 13, 14.75, 6.5) + r(11, 11, 2, 8.75, 1),
      'M8.09 4.86Q8.62 2 12 2Q15.38 2 15.91 4.86Q16 6 14.85 5.63Q12 4.87 9.15 5.63Q8 6 8.09 4.86Z',
      r(1.5, 13, 5, 2, 1),
      r(17.5, 13, 5, 2, 1),
      'M5.29 8.95L2.75 7A1.125 1.125 0 0 1 4.25 5.25L7.27 7.47Q8 8 7.28 8.54L6.72 8.96Q6 9.5 5.29 8.95ZM18.71 8.95L21.25 7A1.125 1.125 0 0 0 19.75 5.25L16.73 7.47Q16 8 16.72 8.54L17.28 8.96Q18 9.5 18.71 8.95Z',
      'M7.12 19.7L4 21.95A1.125 1.125 0 0 1 2.75 20.1L5.86 17.94Q6.5 17.5 6.95 18.13L7.3 18.62Q7.75 19.25 7.12 19.7ZM16.88 19.7L20 21.95A1.125 1.125 0 0 0 21.25 20.1L18.14 17.94Q17.5 17.5 17.05 18.13L16.7 18.62Q16.25 19.25 16.88 19.7Z',
    ],
    shell,
  ),
  dev(
    'rocket',
    'roket luncur rilis terbang penerapan peluncuran deployment release launch startup publish',
    fuselage +
      c(15.25, 8.75, 2) +
      'M10.1 7.5H6.5L3.29 11.31Q2.5 12.25 3.64 12.71L6.53 13.69M16.5 13.9V17.5L12.69 20.71Q11.75 21.5 11.29 20.36L10.31 17.47M5.5 17.25L2.75 20M7 19.75L5.5 21.25',
    [
      'M5.94 12.52C10.01 3.89 15.53 2.38 20.5 1.8Q22.4 1.6 22.2 3.5C21.62 8.47 20.11 13.99 11.48 18.06Q10.5 18.5 9.72 17.72L6.28 14.28Q5.5 13.5 5.94 12.52Z' +
        c(15.5, 8.5, 2.5),
      'M2 11L5.25 7.25Q6 6.5 7 6.5H8.28Q9 6.5 8.5 7.01Q6.2 9.47 4.93 12.35Q4.6 13.15 3.77 12.92L2.3 12.5Q1.25 12.25 2 11ZM13 22L16.75 18.75Q17.5 18 17.5 17V15.72Q17.5 15 16.99 15.5Q14.53 17.8 11.65 19.07Q10.85 19.4 11.08 20.23L11.5 21.7Q11.75 22.75 13 22Z',
      diagonal(5.15, 16.9, 2.75, 19.3, 1) + diagonal(7.45, 19.3, 5.5, 21.25, 1),
    ],
    fuselage + c(15.25, 8.75, 2),
  ),
  dev(
    'browser',
    'peramban situs jendela halaman tab web internet window website page www',
    browserFrame + browserSeam,
    browserFill + 'M4 12Q4 10 6 10.5Q12 12 18 10.5Q20 10 20 12V15Q20 19 16 19H8Q4 19 4 15Z' + browserDots,
    browserTop,
    browserDots,
  ),
  dev(
    'server',
    'peladen pusat data jaringan penyimpanan komputasi rak hosting rack datacenter backend storage',
    r(3, 3.25, 18, 7, 3.375) + r(3, 13.75, 18, 7, 3.375) + 'M13.5 6.75h4M13.5 17.25h4',
    [3, 13.5].map(
      (y) => r(2, y - 0.5, 20, 8.5, 4) + c(6.5, y + 3.75, 1.25) + r(12.5, y + 2.75, 6, 2, 1),
    ),
    r(3, 3.25, 18, 7, 3.375) + r(3, 13.75, 18, 7, 3.375),
    c(6.75, 6.75, 1.25) + c(6.75, 17.25, 1.25),
  ),
  dev(
    'file-code',
    'berkas kode program dokumen pemrograman sumber source script document html xml',
    paper + fold,
    [sheet + sourceMark, corner],
    paper,
    sourceMark,
  ),
  dev(
    'test-check',
    'uji cek pengujian berhasil lulus verifikasi laporan daftar periksa unit test qa validation checklist passed',
    list + 'M8 7h8M8 10.5h3' + ok,
    r(3, 1.75, 18, 20.5, 5.75) +
      r(7, 5.75, 10, 2, 1) +
      r(7, 9.5, 5, 2, 1) +
      'M9 14.75L10.12 15.87Q10.75 16.5 11.38 15.87L15.25 12A1.05 1.05 0 0 1 16.75 13.5L11.95 18.3Q10.75 19.5 9.55 18.3L7.5 16.25A1.05 1.05 0 0 1 9 14.75Z',
    list,
  ),
  dev(
    'binary',
    'biner nol satu angka bilangan bit komputer data digit zero one numbers code',
    r(4, 3, 6, 7, 3) + r(14, 14, 6, 7, 3) + 'M15 5L16.97 3.68Q18 3 18 4.23V10M6 16L7.97 14.68Q9 14 9 15.23V21',
    [
      r(3, 2, 8, 9, 3.5) + r(5.75, 4.25, 2.5, 4.5, 1.25),
      r(13, 13, 8, 9, 3.5) + r(15.75, 15.25, 2.5, 4.5, 1.25),
      'M13.85 5.75q-.75-1.15.6-2l3-1.8q1.9-1.05 1.9 1.15v6.65a1.35 1.35 0 0 1-2.7 0V5.35l-1 .6q-1.2.75-1.8-.2Z',
      'M4.85 16.75q-.75-1.15.6-2l3-1.8q1.9-1.05 1.9 1.15v6.65a1.35 1.35 0 0 1-2.7 0v-4.4l-1 .6q-1.2.75-1.8-.2Z',
    ],
    r(4, 3, 6, 7, 3) + r(14, 14, 6, 7, 3),
  ),
  dev(
    'webhook',
    'pemicu peristiwa kait notifikasi integrasi acara panggilan balik trigger event callback endpoint',
    'M15.5 6.25A3.5 3.5 0 1 0 10.25 9.28L6 17M4.25 13.97A3.5 3.5 0 1 0 9.5 17H18M16.25 20.03A3.5 3.5 0 1 0 19.75 13.97Q18.23 13.17 16.85 13.68Q16.25 13.97 15.92 13.37L12 6.25',
    [
      'M14.25 6.25A2.1 2.1 0 1 0 11 8.25Q12.25 8.75 11.5 10L7 17.6a1.15 1.15 0 0 1-2-1.2L8.7 10A4.75 4.75 0 1 1 16.75 6.25a1.25 1.25 0 0 1-2.5 0Z',
      'M4.85 15A2.1 2.1 0 1 0 8.25 17Q8.25 15.75 9.5 15.75H18a1.25 1.25 0 0 1 0 2.5H10.6A4.75 4.75 0 1 1 3.6 12.9a1.23 1.23 0 0 1 1.25 2.1Z',
      'M16.85 18.95A2.1 2.1 0 1 0 16.85 15Q15.75 15.6 15.1 14.45L11 6.85a1.15 1.15 0 0 1 2-1.2l3.8 6.75A4.75 4.75 0 1 1 15.6 21.1a1.23 1.23 0 0 1 1.25-2.15Z',
    ],
    hook,
  ),
  dev(
    'workflow',
    'alur kerja proses tahapan urutan otomatisasi tugas job sequence process pipeline automation',
    node(3, 3) + node(14.5, 14.5) + 'M6.25 9.5V13.05Q6.25 17.75 10.95 17.75H14.5',
    [block(2.25, 2.25), block(13.75, 13.75), 'M5.9 9H6.6Q7.5 9 7.5 9.73V13.05Q7.5 16.5 10.95 16.5H14.27Q15 16.5 15 17.4V18.1Q15 19 14.27 19H10.95Q5 19 5 13.05V9.73Q5 9 5.9 9Z'],
    node(3, 3) + node(14.5, 14.5),
  ),
  dev(
    'container',
    'kontainer wadah peti kemas distribusi perangkat lunak docker image shipping sandbox virtualization',
    cargo + 'M7.5 9.25v5.5M12 9.25v5.5M16.5 9.25v5.5M6 18.75v1.75M18 18.75v1.75',
    [
      r(1.5, 4.25, 21, 15.5, 4.25) + [6, 11, 16].map((x) => r(x, 8, 2, 8, 1)).join(''),
      r(4.25, 18, 3.5, 3.5, 1.75),
      r(16.25, 18, 3.5, 3.5, 1.75),
    ],
    cargo,
  ),
  dev(
    'regex',
    'ekspresi reguler pola pencarian karakter teks sintaks regular expression pattern wildcard match',
    c(6, 18, 2.75) + 'M15 3v12M9.75 6l10.5 6M9.75 12l10.5-6',
    [
      c(6, 18, 3.75),
      r(13.5, 1.5, 3, 15, 1.5),
      'M10.5 4.75l10.5 6a1.46 1.46 0 0 1-1.5 2.5L9 7.25a1.46 1.46 0 0 1 1.5-2.5Z',
      'M10.5 13.25l10.5-6a1.46 1.46 0 0 0-1.5-2.5L9 10.75a1.46 1.46 0 0 0 1.5 2.5Z',
    ],
    c(6, 18, 2.75) + c(15, 9, 5),
  ),
  dev(
    'sitemap',
    'peta situs hierarki struktur pohon halaman jaringan organisasi tree hierarchy architecture structure',
    box(9.5, 2.5) +
      box(2, 16.5) +
      box(9.5, 16.5) +
      box(17, 16.5) +
      'M12 7.5V16.5M4.5 16.5V14.6Q4.5 12 7.1 12H16.9Q19.5 12 19.5 14.6V16.5',
    [
      item(9, 2),
      item(2, 16),
      item(9, 16),
      item(16, 16),
      r(11, 7, 2, 10),
      'M4 16.45V14.72Q4 11 7.72 11H16.28Q20 11 20 14.72V16.45Q20 17 19.28 17H18.72Q18 17 18 16.42V14.6Q18 13 16.4 13H7.6Q6 13 6 14.6V16.42Q6 17 5.28 17H4.72Q4 17 4 16.45Z',
    ],
    box(9.5, 2.5) + box(2, 16.5) + box(9.5, 16.5) + box(17, 16.5),
  ),
];
