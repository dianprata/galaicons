import { c, r, icon } from '../draw.mjs';

const dev = (id, ...parts) => icon(id, 'developer', ...parts);
const consoleFrame = r(2.5, 4, 19, 16, 3.5);
const prompt = 'M6 9.25A1 1 0 0 1 7.4 7.8L11 11.2Q11.9 12 11 12.8L7.4 16.2A1 1 0 0 1 6 14.75L8.95 12Z';
const revision = (x, y) => c(x, y, 2.5);
const commit = (x, y) => c(x, y, 3.25) + c(x, y, 1.075);
const trunk = revision(6, 5.25) + revision(6, 18.75);
const trunkFill = [commit(6, 5.25), commit(6, 18.75), r(4.875, 7, 2.25, 10)];
const connector = 'M2.5 12H6M18 12H21.5M9.5 6V9.5M14.5 6V9.5';
const plug = 'M6 9.5H18V12A6 6 0 0 1 6 12Z';
const shell = r(6, 6.75, 12, 14.25, 6);
const leg = 'M6 14H2.5M18 14H21.5M7.4 9L3.25 6M16.6 9L20.75 6M7.1 18.5L3.25 21M16.9 18.5L20.75 21';
const fuselage = 'M6.25 13.75Q10.7 3.25 20 2.75Q21.35 2.65 21.25 4Q20.75 13.3 10.25 17.75Z';
const fold = 'M13.5 2.5V7Q13.5 9 15.5 9H20';
const sourceSheet = 'M20 9V18Q20 21.5 16.5 21.5H7.5Q4 21.5 4 18V6Q4 2.5 7.5 2.5H13.5Z';
const list = r(4, 2.75, 16, 18.5, 3.5);
const ok = 'M8.3 15.5l2.45 2.45L16 12.7';
const hook = c(12, 6.25, 3.5) + c(6, 17, 3.5) + c(18, 17, 3.5);
const node = (x, y) => r(x, y, 6.5, 6.5, 2);
const block = (x, y) => r(x, y, 8, 8, 2.5);
const cargo = r(2.5, 5.25, 19, 13.5, 2.25);
const box = (x, y) => r(x, y, 5, 5, 1.5);
const item = (x, y) => r(x, y, 6, 6, 2);

export default [
  dev(
    'code',
    'kode pemrograman pengembang program coding source html tag developer syntax markup',
    'M7.25 6.75L2.5 12l4.75 5.25M16.75 6.75L21.5 12l-4.75 5.25M14 3.5l-4 17',
    [
      'M8.25 7.75L4.35 12l3.9 4.25a1.35 1.35 0 0 1-2 1.85l-4.75-5.2q-.8-.9 0-1.8l4.75-5.2a1.35 1.35 0 0 1 2 1.85Z',
      'M15.75 7.75L19.65 12l-3.9 4.25a1.35 1.35 0 0 0 2 1.85l4.75-5.2q.8-.9 0-1.8l-4.75-5.2a1.35 1.35 0 0 0-2 1.85Z',
      'M12.75 3.25a1.3 1.3 0 0 1 2.5.5l-4 17a1.3 1.3 0 0 1-2.5-.5Z',
    ],
    'M7.25 6.75L2.5 12l4.75 5.25ZM16.75 6.75L21.5 12l-4.75 5.25Z',
  ),
  dev(
    'terminal',
    'developer konsol perintah baris teks pemrograman shell command line prompt cli bash command-line',
    consoleFrame + 'M6.75 8.5l3.75 3.5-3.75 3.5M13 15.5h4',
    r(1.75, 3.25, 20.5, 17.5, 4) + prompt + r(12.25, 14.5, 5.75, 2, 1),
    consoleFrame,
  ),
  dev(
    'git-branch',
    'cabang kode versi repositori pengembangan kendali git repository source control branch fork',
    trunk + revision(18, 6) + 'M6 7.75v8.5M6 15C8 10.5 18 15 18 8.5',
    [...trunkFill, commit(18, 6), 'M5 15C6.8 9 16.8 14.1 16.8 8h2.4C19.2 16.25 9 11.4 7 16Z'],
    trunk + revision(18, 6),
  ),
  dev(
    'api',
    'developer antarmuka aplikasi sambungan integrasi colokan koneksi endpoint plug interface software connect integration',
    plug + connector + 'M12 18v3.5',
    [
      'M5 9.5Q5 8.5 6 8.5H18Q19 8.5 19 9.5V12A7 7 0 0 1 5 12Z' + r(8.5, 11.25, 7, 2, 1),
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
    c(12, 12, 4.75) + 'M2.5 12h4.75M16.75 12h4.75',
    [
      c(12, 12, 5.75) + c(12, 12, 2.25),
      r(1.5, 10.625, 6, 2.75, 1.375),
      r(16.5, 10.625, 6, 2.75, 1.375),
    ],
    c(12, 12, 4.75),
  ),
  dev(
    'git-merge',
    'gabung gabungkan cabang kode versi penggabungan git combine join source branch',
    trunk + revision(18, 18.75) + 'M6 7.75v8.5M6 8.5C7 14.5 18 9.5 18 16.25',
    [
      ...trunkFill,
      commit(18, 18.75),
      'M7 8C8.4 13 19.25 7.9 19.25 16.5H16.75C16.75 10.75 6.3 16 5 8.75Z',
    ],
    trunk + revision(18, 18.75),
  ),
  dev(
    'git-pull-request',
    'permintaan gabung tinjauan kode cabang git review contribution branch pr',
    trunk + revision(18, 18.75) + 'M6 7.75v8.5M18 16.25v-7Q18 5.5 14.25 5.5H11.5M14.5 2.5l-3 3 3 3',
    [
      ...trunkFill,
      commit(18, 18.75),
      'M19.25 16.5H16.75V9.25Q16.75 6.75 14.25 6.75H14l1.15 1.05A1.05 1.05 0 0 1 13.7 9.35l-3.35-3.1q-.8-.75 0-1.5l3.35-3.1a1.05 1.05 0 0 1 1.45 1.55L14 4.25h.25q5 0 5 5Z',
    ],
    trunk + revision(18, 18.75),
  ),
  dev(
    'braces',
    'kurung kurawal kode objek format json object curly brackets javascript css syntax',
    'M9.25 3C2.5 3 9.25 12 2.5 12C9.25 12 2.5 21 9.25 21M14.75 3C21.5 3 14.75 12 21.5 12C14.75 12 21.5 21 14.75 21',
    [
      'M9.25 1.75a1.25 1.25 0 0 1 0 2.5C6 4.25 9.5 9.75 5.95 12C9.5 14.25 6 19.75 9.25 19.75a1.25 1.25 0 0 1 0 2.5C1 22.25 8.25 13.25 2.5 13.25a1.25 1.25 0 0 1 0-2.5C8.25 10.75 1 1.75 9.25 1.75Z',
      'M14.75 1.75a1.25 1.25 0 0 0 0 2.5C18 4.25 14.5 9.75 18.05 12C14.5 14.25 18 19.75 14.75 19.75a1.25 1.25 0 0 0 0 2.5C23 22.25 15.75 13.25 21.5 13.25a1.25 1.25 0 0 0 0-2.5C15.75 10.75 23 1.75 14.75 1.75Z',
    ],
    'M9.25 3C2.5 3 9.25 12 2.5 12C9.25 12 2.5 21 9.25 21ZM14.75 3C21.5 3 14.75 12 21.5 12C14.75 12 21.5 21 14.75 21Z',
  ),
  dev(
    'bug',
    'galat kesalahan kutu serangga masalah pelacakan error issue debug testing defect',
    shell + leg + 'M8.75 7.75V6a3.25 3.25 0 0 1 6.5 0v1.75M12 12v9',
    [
      r(5.5, 7, 13, 14.75, 6.5) + r(11, 11, 2, 8.75, 1),
      'M8 6Q8 2 12 2T16 6Q12 4.5 8 6Z',
      r(1.5, 13, 5, 2, 1),
      r(17.5, 13, 5, 2, 1),
      'M6 9.5L2.75 7a1.125 1.125 0 0 1 1.5-1.75L8 8ZM18 9.5L21.25 7a1.125 1.125 0 0 0-1.5-1.75L16 8Z',
      'M7.75 19.25L4 21.95a1.125 1.125 0 0 1-1.25-1.85L6.5 17.5ZM16.25 19.25L20 21.95a1.125 1.125 0 0 0 1.25-1.85L17.5 17.5Z',
    ],
    shell,
  ),
  dev(
    'rocket',
    'roket luncur rilis terbang penerapan peluncuran deployment release launch startup publish',
    fuselage +
      c(15.25, 8.75, 1.75) +
      'M10.1 7.5H6.5L2.5 12.25L6.25 13.75M16.5 13.9v3.6L11.75 21.5L10.25 17.75M5.5 17.25L2.75 20M7 19.75l-1.5 1.5',
    [
      'M5.5 13.5C9.6 4 15.35 2.4 20.5 1.8Q22.4 1.6 22.2 3.5C21.6 8.65 20 14.4 10.5 18.5Z' +
        c(15.5, 8.5, 2.35),
      'M2 11L5.25 7.25Q6 6.5 7 6.5H9Q6 9.5 4.6 13.15L2.3 12.5Q1.25 12.25 2 11ZM13 22L16.75 18.75Q17.5 18 17.5 17V15Q14.5 18 10.85 19.4L11.5 21.7Q11.75 22.75 13 22Z',
      'M2.25 21.75Q3.1 15.5 5.5 16Q8 16.5 8 18.5Q8 20.9 2.25 21.75Z',
    ],
    fuselage + c(15.25, 8.75, 1.75),
  ),
  dev(
    'browser',
    'peramban situs jendela halaman tab web internet window website page www',
    consoleFrame + 'M2.5 10h19',
    r(1.5, 3, 21, 18, 4) + r(3.75, 10.5, 16.5, 8.25, 1.875) + c(6.25, 6.75, 1) + c(10, 6.75, 1),
    'M2.5 10V7.5Q2.5 4 6 4H18Q21.5 4 21.5 7.5V10Z',
    c(6.25, 7, 1) + c(9.75, 7, 1),
  ),
  dev(
    'server',
    'peladen pusat data jaringan penyimpanan komputasi rak hosting rack datacenter backend storage',
    r(3, 3.25, 18, 7, 2.5) + r(3, 13.75, 18, 7, 2.5) + 'M13.5 6.75h4M13.5 17.25h4',
    [3, 13.5].map(
      (y) => r(2, y - 0.5, 20, 8.5, 3) + c(6.5, y + 3.75, 1.25) + r(12.5, y + 2.75, 6, 2, 1),
    ),
    r(3, 3.25, 18, 7, 2.5) + r(3, 13.75, 18, 7, 2.5),
    c(6.75, 6.75, 1.125) + c(6.75, 17.25, 1.125),
  ),
  dev(
    'file-code',
    'berkas kode program dokumen pemrograman sumber source script document html xml',
    sourceSheet + fold + 'M10 12l-2.5 2.5L10 17M14 12l2.5 2.5L14 17',
    [
      'M12.5 2V7Q12.5 10 15.5 10H20.75V18Q20.75 22.25 16.5 22.25H7.5Q3.25 22.25 3.25 18V6Q3.25 2 7.5 2Z' +
        'M9.25 11.25a1 1 0 0 1 1.5 1.5L9 14.5l1.75 1.75a1 1 0 0 1-1.5 1.5l-2.5-2.5q-.75-.75 0-1.5ZM14.75 11.25a1 1 0 0 0-1.5 1.5L15 14.5l-1.75 1.75a1 1 0 0 0 1.5 1.5l2.5-2.5q.75-.75 0-1.5Z',
      'M14.5 2.25L20.5 8H16Q14.5 8 14.5 6.5Z',
    ],
    'M4 7Q4 2.5 7.5 2.5H13.5V7Q13.5 9 15.5 9H20V18Q20 21.5 16.5 21.5H7.5Q4 21.5 4 18Z',
  ),
  dev(
    'test-check',
    'uji cek pengujian berhasil lulus verifikasi laporan daftar periksa unit test qa validation checklist passed',
    list + 'M8 7h8M8 10.5h3' + ok,
    r(3, 1.75, 18, 20.5, 4.5) +
      r(7, 5.75, 10, 2, 1) +
      r(7, 9.5, 5, 2, 1) +
      'M9 14.75L10.75 16.5l4.5-4.5a1.05 1.05 0 0 1 1.5 1.5l-5.25 5.25q-.75.75-1.5 0L7.5 16.25a1.05 1.05 0 0 1 1.5-1.5Z',
    list,
  ),
  dev(
    'binary',
    'biner nol satu angka bilangan bit komputer data digit zero one numbers code',
    r(4, 3, 6, 7, 3) + r(14, 14, 6, 7, 3) + 'M15 5l3-2v7M6 16l3-2v7',
    [
      r(3, 2, 8, 9, 4) + r(5.75, 4.25, 2.5, 4.5, 1.25),
      r(13, 13, 8, 9, 4) + r(15.75, 15.25, 2.5, 4.5, 1.25),
      'M13.85 5.75q-.75-1.15.6-2l3-1.8q1.9-1.05 1.9 1.15v6.65a1.35 1.35 0 0 1-2.7 0V5.35l-1 .6q-1.2.75-1.8-.2Z',
      'M4.85 16.75q-.75-1.15.6-2l3-1.8q1.9-1.05 1.9 1.15v6.65a1.35 1.35 0 0 1-2.7 0v-4.4l-1 .6q-1.2.75-1.8-.2Z',
    ],
    r(4, 3, 6, 7, 3) + r(14, 14, 6, 7, 3),
  ),
  dev(
    'webhook',
    'pemicu peristiwa kait notifikasi integrasi acara panggilan balik trigger event callback endpoint',
    'M15.5 6.25A3.5 3.5 0 1 0 10.25 9.28L6 17M4.25 13.97A3.5 3.5 0 1 0 9.5 17H18M16.25 20.03A3.5 3.5 0 1 0 19.75 13.97Q17.9 13 16.25 13.97L12 6.25',
    [
      'M14.25 6.25A2.25 2.25 0 1 0 11 8.25Q12.25 8.75 11.5 10L7 17.6a1.15 1.15 0 0 1-2-1.2L8.7 10A4.75 4.75 0 1 1 16.75 6.25a1.25 1.25 0 0 1-2.5 0Z',
      'M4.85 15A2.25 2.25 0 1 0 8.25 17Q8.25 15.75 9.5 15.75H18a1.25 1.25 0 0 1 0 2.5H10.6A4.75 4.75 0 1 1 3.6 12.9a1.23 1.23 0 0 1 1.25 2.1Z',
      'M16.85 18.95A2.25 2.25 0 1 0 16.85 15Q15.75 15.6 15.1 14.45L11 6.85a1.15 1.15 0 0 1 2-1.2l3.8 6.75A4.75 4.75 0 1 1 15.6 21.1a1.23 1.23 0 0 1 1.25-2.15Z',
    ],
    hook,
  ),
  dev(
    'workflow',
    'alur kerja proses tahapan urutan otomatisasi tugas job sequence process pipeline automation',
    node(3, 3) + node(14.5, 14.5) + 'M6.25 9.5V14Q6.25 17.75 10 17.75H14.5',
    [block(2.25, 2.25), block(13.75, 13.75), 'M5 9H7.5V14Q7.5 16.5 10 16.5H15V19H10Q5 19 5 14Z'],
    node(3, 3) + node(14.5, 14.5),
  ),
  dev(
    'container',
    'kontainer wadah peti kemas distribusi perangkat lunak docker image shipping sandbox virtualization',
    cargo + 'M7.5 9.25v5.5M12 9.25v5.5M16.5 9.25v5.5M6 18.75v1.75M18 18.75v1.75',
    [
      r(1.5, 4.25, 21, 15.5, 3) + [6, 11, 16].map((x) => r(x, 8, 2, 8, 1)).join(''),
      r(4.25, 18, 3.5, 3.5, 1.25),
      r(16.25, 18, 3.5, 3.5, 1.25),
    ],
    cargo,
  ),
  dev(
    'regex',
    'ekspresi reguler pola pencarian karakter teks sintaks regular expression pattern wildcard match',
    c(6, 18, 2.5) + 'M15 3v12M9.75 6l10.5 6M9.75 12l10.5-6',
    [
      c(6, 18, 3.5),
      r(13.5, 1.5, 3, 15, 1.5),
      'M10.5 4.75l10.5 6a1.46 1.46 0 0 1-1.5 2.5L9 7.25a1.46 1.46 0 0 1 1.5-2.5Z',
      'M10.5 13.25l10.5-6a1.46 1.46 0 0 0-1.5-2.5L9 10.75a1.46 1.46 0 0 0 1.5 2.5Z',
    ],
    c(6, 18, 2.5) + c(15, 9, 4.75),
  ),
  dev(
    'sitemap',
    'peta situs hierarki struktur pohon halaman jaringan organisasi tree hierarchy architecture structure',
    box(9.5, 2.5) +
      box(2.5, 16.5) +
      box(9.5, 16.5) +
      box(16.5, 16.5) +
      'M12 7.5v9M5 16.5V14Q5 12 7 12H17Q19 12 19 14V16.5',
    [
      item(9, 2),
      item(2, 16),
      item(9, 16),
      item(16, 16),
      r(11, 7, 2, 10),
      'M4 17V14Q4 11 7 11H17Q20 11 20 14V17H18V14Q18 13 17 13H7Q6 13 6 14V17Z',
    ],
    box(9.5, 2.5) + box(2.5, 16.5) + box(9.5, 16.5) + box(16.5, 16.5),
  ),
];
