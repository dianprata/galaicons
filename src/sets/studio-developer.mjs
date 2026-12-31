import { c, r, icon } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { browserFrame, browserFill, browserSeam, browserTop, browserDots } from './device-forms.mjs';
import { h, v, dots, diagonal, angles, anglesFill } from './studio-common.mjs';
const dev = (id, ...parts) => icon(id, 'developer', ...parts);
const browserLock = 'M9 13.5V13.375a3 3 0 1 1 6 0v.125q1.5 0 1.5 1.6v2.15Q16.5 19 15 19H9q-1.5 0-1.5-1.75V15.1q0-1.6 1.5-1.6ZM10.75 13.5h2.5v-.25a1.25 1.25 0 0 0-2.5 0Z';
const web = (name, terms, outline, cutout, ink = '') =>
  dev(
    'browser-' + name,
    'web browser peramban jendela ' + terms,
    browserFrame + browserSeam + outline,
    browserFill + 'M5 5Q12 7 19 5a1 1 0 0 1 .5 2Q12 9 4.5 7a1 1 0 0 1 .5-2Z' + cutout,
    browserTop,
    browserDots + ink,
  );
const branch = (name, terms, points, outline, connections) =>
  dev(
    'git-' + name,
    'git source control versi repositori cabang kode ' + terms,
    dots(points, 2.5) + outline,
    [...points.map(([x, y]) => c(x, y, 3.375) + c(x, y, 1.125)), ...connections],
    dots(points, 2.5),
  );
const brackets = 'M9 3H6.1Q5 3 5 4.1V19.9Q5 21 6.1 21H9M15 3H17.9Q19 3 19 4.1V19.9Q19 21 17.9 21H15';
const bracketFill =
  'M9 1.75A1.25 1.25 0 0 1 9 4.25H7.24Q6.25 4.25 6.25 5.24V18.76Q6.25 19.75 7.24 19.75H9A1.25 1.25 0 0 1 9 22.25H5.75Q3.75 22.25 3.75 20.25V3.75Q3.75 1.75 5.75 1.75ZM15 1.75A1.25 1.25 0 0 0 15 4.25H16.76Q17.75 4.25 17.75 5.24V18.76Q17.75 19.75 16.76 19.75H15A1.25 1.25 0 0 0 15 22.25H18.25Q20.25 22.25 20.25 20.25V3.75Q20.25 1.75 18.25 1.75Z';
const parentheses = 'M8.5 3Q-0.14 12 8.5 21M15.5 3Q24.14 12 15.5 21';
const parenFill =
  'M7.5 2.2A1.25 1.25 0 0 1 9.5 3.8Q1.94 12 9.5 20.2A1.25 1.25 0 0 1 7.5 21.8Q-1.3 12 7.5 2.2ZM16.5 2.2A1.25 1.25 0 0 0 14.5 3.8Q22.06 12 14.5 20.2A1.25 1.25 0 0 0 16.5 21.8Q25.3 12 16.5 2.2Z';
const box = r(3, 3, 18, 18, 5.25),
  tile = r(2.25, 2.25, 19.5, 19.5, 5.75);
const bubble = 'M2.5 7.95Q2.5 3 7.45 3H16.55Q21.5 3 21.5 7.95V13.05Q21.5 18 16.55 18H11L6.54 20.84Q5.5 21.5 5.5 20.27V19.1Q5.5 18 4.52 17.69Q2.5 16.79 2.5 14Z';
const repo = 'M4 18V6.372A3.372 3.372 0 0 1 7.372 3H18.1A.9 .9 0 0 1 19 3.9V20.06A.94 .94 0 0 1 18.06 21H7A3 3 0 0 1 7 15H19';
const cover = 'V6.372A4.272 4.272 0 0 1 7.372 2.1H18.1A1.8 1.8 0 0 1 19.9 3.9';
const prompt = 'M6 9L8.22 11.22Q9 12 8.22 12.78L6 15',
  promptFill = 'M5.25 9.75A1.06 1.06 0 0 1 6.75 8.25L9.3 10.8Q10.5 12 9.3 13.2L6.75 15.75A1.06 1.06 0 0 1 5.25 14.25L6.72 12.78Q7.5 12 6.72 11.22Z';
const rack = r(3, 3, 18, 7, 3.375),
  top = r(2.25, 2.25, 19.5, 8.5, 3.875) + c(6.5, 6.5, 1.375) + h(12, 6.5, 6, 2);
const lower = 'M10 14H6q-3 0-3 3v1q0 3 3 3h4';
const base = 'M9.4 13.25H6Q2.25 13.25 2.25 17V18Q2.25 21.75 6 21.75H9.4Q11 21.75 11 20.15V14.85Q11 13.25 9.4 13.25Z';
const rackLights = c(6.5, 6.5, 1.25) + c(6.5, 17.5, 1.25);
const server = (name, terms, badge, fill) =>
  dev(
    'server-' + name,
    'hosting peladen jaringan network ' + terms,
    rack + 'M13 6.5h4' + lower + badge,
    [top, base + c(6.5, 17.5, 1.375), ...fill],
    rack,
    rackLights,
  );
const diamond = 'M10.4 5.6Q12 4 13.6 5.6L18.4 10.4Q20 12 18.4 13.6L13.6 18.4Q12 20 10.4 18.4L5.6 13.6Q4 12 5.6 10.4Z';
const matrix = r(3, 3, 7, 7, 2.375) + r(14, 3, 7, 7, 2.375) + r(3, 14, 7, 7, 2.375);
const extension =
  'M3 10V7.72Q3 5 5.72 5H9A3 3 0 0 1 15 5H17.28Q20 5 20 7.72V10A2.75 2.75 0 0 0 20 15.5V18.16Q20 21 17.16 21H14A3 3 0 0 0 8 21H5.72Q3 21 3 18.28V16A3 3 0 0 0 3 10Z';
const forkRight = 'M13 11.5h2q3.5 0 3.5-3.5V7.5';
const hash = 'M10 3 6 21M18 3l-4 18M4 8.5h17M3 15.5h17';
const flow = 'M7.5 6H16.25M19 8.75V15.5M16.5 18H7.75M5 15.25V8.5';
const compareLeft = 'M6 7.5V15.52Q6 19 9.48 19H10.5M8.5 16.5L10.22 18.22Q11 19 10.22 19.78L8.5 21.5';
const compareRight = 'M18 16.5V8.48Q18 5 14.52 5H13.5M15.5 7.5L13.78 5.78Q13 5 13.78 4.22L15.5 2.5';
export default [
  web(
    'code',
    'web development HTML source kode sumber pengembang',
    'M9.5 11.75L7.53 13.72Q6.75 14.5 7.53 15.28L9.5 17.25M14.5 11.75L16.47 13.72Q17.25 14.5 16.47 15.28L14.5 17.25',
    'M8.8 11.05A1 1 0 0 1 10.2 12.45L8.89 13.76Q8.15 14.5 8.89 15.24L10.2 16.55A1 1 0 0 1 8.8 17.95L6.47 15.62Q5.35 14.5 6.47 13.38ZM15.2 11.05A1 1 0 0 0 13.8 12.45L15.11 13.76Q15.85 14.5 15.11 15.24L13.8 16.55A1 1 0 0 0 15.2 17.95L17.53 15.62Q18.65 14.5 17.53 13.38Z',
  ),
  web(
    'search',
    'inspect find cari telusuri situs',
    c(11, 13.75, 2.75) + 'M12.95 15.7L15.75 18.5',
    'M14.3 15.65a3.8 3.8 0 1 0-1.4 1.4l2.3 2.3a1 1 0 0 0 1.4-1.4Z' + c(11, 13.75, 2.125),
  ),
  web(
    'check',
    'success verified online situs terverifikasi berhasil',
    'M8 14.5L9.97 16.47Q10.75 17.25 11.53 16.47L16 12',
    'M7.3 15.2A1 1 0 0 1 8.7 13.8L10.01 15.11Q10.75 15.85 11.49 15.11L15.3 11.3A1 1 0 0 1 16.7 12.7L11.87 17.53Q10.75 18.65 9.63 17.53Z',
  ),
  web(
    'lock',
    'secure private certificate https aman sertifikat gembok',
    '',
    browserLock,
    browserLock + r(9.25, 15.125, 5.5, 2.25, .875),
  ),
  web(
    'plus',
    'new tab add baru tambah tab',
    'M9 14.5h6M12 11.5v6',
    'M11 11.5A1 1 0 0 1 13 11.5V12.78Q13 13.5 13.72 13.5H15A1 1 0 0 1 15 15.5H13.72Q13 15.5 13 16.22V17.5A1 1 0 0 1 11 17.5V16.22Q11 15.5 10.28 15.5H9A1 1 0 0 1 9 13.5H10.28Q11 13.5 11 12.78Z',
  ),
  web(
    'error',
    'close tab fail offline galat tutup gagal',
    'M9.5 12l5 5m0-5-5 5',
    'M8.8 12.7A1 1 0 0 1 10.2 11.3L11.35 12.45Q12 13.1 12.65 12.45L13.8 11.3A1 1 0 0 1 15.2 12.7L14.05 13.85Q13.4 14.5 14.05 15.15L15.2 16.3A1 1 0 0 1 13.8 17.7L12.65 16.55Q12 15.9 11.35 16.55L10.2 17.7A1 1 0 0 1 8.8 16.3L9.95 15.15Q10.6 14.5 9.95 13.85Z',
  ),
  dev('brackets', 'square array list kurung siku larik daftar', brackets, bracketFill, r(5, 3, 14, 18)),
  dev(
    'parentheses',
    'group expression round brackets tanda kurung bulat ekspresi',
    parentheses,
    parenFill,
    'M8.5 3Q-0.14 12 8.5 21H15.5Q24.14 12 15.5 3Z',
  ),
  dev('code-square', 'snippet script source potongan kode program', box + angles, tile + anglesFill, box),
  dev(
    'code-comment',
    'review feedback discussion komentar tinjau kode',
    bubble + 'M9 8L7.28 9.72Q6.5 10.5 7.28 11.28L9 13M15 8L16.72 9.72Q17.5 10.5 16.72 11.28L15 13',
    bubble +
      'M8.3 7.3A1 1 0 0 1 9.7 8.7L8.55 9.85Q7.9 10.5 8.55 11.15L9.7 12.3A1 1 0 0 1 8.3 13.7L6.22 11.62Q5.1 10.5 6.22 9.38ZM15.7 7.3A1 1 0 0 0 14.3 8.7L15.45 9.85Q16.1 10.5 15.45 11.15L14.3 12.3A1 1 0 0 0 15.7 13.7L17.78 11.62Q18.9 10.5 17.78 9.38Z',
    bubble,
  ),
  dev(
    'code-diff',
    'change compare version differences tambah kurang perubahan selisih versi',
    box + 'M8 6v5M5.5 8.5h5M13 16h5M7 17 17 7',
    tile +
      'M7 6A1 1 0 0 1 9 6V6.96Q9 7.5 9.54 7.5H10.5A1 1 0 0 1 10.5 9.5H9.54Q9 9.5 9 10.04V11A1 1 0 0 1 7 11V10.04Q7 9.5 6.46 9.5H5.5A1 1 0 0 1 5.5 7.5H6.46Q7 7.5 7 6.96Z' +
      h(12, 16.5, 7, 2) +
      diagonal(7, 17, 17, 7, 1),
    'M3 8.25A5.25 5.25 0 0 1 8.25 3H15.75A5.25 5.25 0 0 1 19.462 4.538L4.538 19.462A5.25 5.25 0 0 1 3 15.75Z',
  ),
  branch(
    'fork',
    'duplicate clone salin percabangan',
    [
      [5, 5],
      [19, 5],
      [12, 19],
    ],
    'M5 7.5V8.58Q5 12 8.42 12H15.58Q19 12 19 8.58V7.5M12 12V16.5',
    ['M4.72 7H5.28Q6 7 6 7.55V8.52Q6 11 8.48 11H15.52Q18 11 18 8.52V7.55Q18 7 18.72 7H19.28Q20 7 20 7.55V8.52Q20 13 15.52 13H8.48Q4 13 4 8.52V7.55Q4 7 4.72 7Z', v(12, 11, 6.5)],
  ),
  branch(
    'compare',
    'difference changes bandingkan beda perubahan',
    [
      [6, 5],
      [18, 19],
    ],
    compareLeft + compareRight,
    [
      'M5.72 7H6.28Q7 7 7 7.72V16Q7 18 9 18H10V20H9Q5 20 5 16V7.72Q5 7 5.72 7ZM18.28 17H17.72Q17 17 17 16.28V8Q17 6 15 6H14V4H15Q19 4 19 8V16.28Q19 17 18.28 17Z',
      'M8 16q0-1.5 1.2-.5l3 2.6q1 .9 0 1.8l-3 2.6Q8 23.5 8 22ZM16 8q0 1.5-1.2.5l-3-2.6q-1-.9 0-1.8l3-2.6Q16 .5 16 2Z',
    ],
  ),
  branch(
    'branch-plus',
    'create new buat tambah baru',
    [
      [5.5, 5],
      [5.5, 19],
      [18.5, 5],
    ],
    'M5.5 7.5V16.5M5.5 15Q5.84 11.36 10.5 11.5H13' + forkRight + 'M14 18.5h7m-3.5-3.5v7',
    [
      v(5.5, 7, 10),
      'M4.61 14.31Q5.44 10.5 10.5 10.5H15Q17.5 10.5 17.5 8V7H19.5V8Q19.5 12.5 15 12.5H10.5Q7.49 12.5 6.7 14.34Q6.5 15 5.78 15H5.22Q4.5 15 4.61 14.31Z',
      v(17.5, 14, 9, 2.25),
      h(13, 18.5, 9, 2.25),
    ],
  ),
  branch(
    'pull-request-closed',
    'cancel rejected ditolak permintaan gabung batal',
    [
      [5.5, 5],
      [5.5, 19],
      [18, 19],
    ],
    'M5.5 7.5V16.5M18 16.5V13M15 3l6 6m0-6-6 6',
    [v(5.5, 7, 10), v(18, 12, 5.5), diagonal(15, 3, 21, 9), diagonal(21, 3, 15, 9)],
  ),
  dev(
    'server-rack',
    'host data storage hardware rak peladen pusat data',
    panel(4.9, 2.15, 14.2, 19.7, 4.25),
    [
      panel(4, 1.25, 16, 6.375, 5.15, 5.15, 1.2, 1.2),
      panel(4, 9.125, 16, 5.75, 1.2),
      panel(4, 16.375, 16, 6.375, 1.2, 1.2, 5.15, 5.15),
    ].map((shelf, i) => {
      const y = 4.75 + i * 7.25;
      return shelf + c(8.25, y, 1.5) + h(11, y, 5.25, 2.125);
    }),
    r(4.9, 8.625, 14.2, 6.75),
    // Keep dividers and indicators separate even at the thickest frame setting.
    r(4.9, 7.75, 14.2, 1.75) +
      r(4.9, 14.5, 14.2, 1.75) +
      [5.5, 12, 18.5].map((y) => c(8.25, y, 1.25) + h(11, y, 5, 1.875)).join(''),
  ),
  server('check', 'online available healthy aktif terhubung berhasil', 'M13.5 17.5L15.47 19.47Q16.25 20.25 17.03 19.47L21.5 15', [
    diagonal(13.5, 17.5, 16.25, 20.25),
    diagonal(16.25, 20.25, 21.5, 15),
  ]),
  server('error', 'offline unavailable gagal putus galat', 'M14.5 14.5l6 6m0-6-6 6', [
    diagonal(14.5, 14.5, 20.5, 20.5),
    diagonal(14.5, 20.5, 20.5, 14.5),
  ]),
  dev(
    'repository',
    'git project source book repositori proyek pustaka kode',
    repo + 'M8 6.5h6M8 10h3',
    [
      'M3.1 13.9' + cover + 'V12.65Q19.9 13.75 18.8 13.75H7Q5.36 13.75 3.74 14.25Q3.1 14.5 3.1 13.9Z' +
        h(7, 6.5, 8, 2) +
        h(7, 10.5, 5, 2),
      'M19.9 16.35V20.06A1.84 1.84 0 0 1 18.06 21.9H7A3.9 3.9 0 0 1 3.1 18A2.75 2.75 0 0 1 5.85 15.25H18.8Q19.9 15.25 19.9 16.35ZM6.5 17.5A1.1 1.1 0 0 0 6.5 19.7H16.65A1.1 1.1 0 0 0 16.65 17.5Z',
    ],
    'M3.1 14.6' + cover + 'V13.9Q19.9 15 18.8 15H7Q5.35 15 3.88 15.42Q3.1 15.65 3.1 14.6Z',
  ),
  dev(
    'pipeline',
    'integration ci cd process stages alur proses tahapan',
    c(5, 6, 2.75) + c(19, 18, 2.75) + 'M7.75 6H18a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6H16.25',
    [
      c(5, 6, 3.5),
      c(19, 18, 3.5),
      'M7.72 5H18A4 4 0 0 1 18 13H6A2 2 0 1 0 6 17H16.28Q17 17 17 17.72V18.28Q17 19 16.28 19H6A4 4 0 1 1 6 11H18A2 2 0 1 0 18 7H7.72Q7 7 7 6.28V5.72Q7 5 7.72 5Z',
    ],
    c(5, 6, 2.75) + c(19, 18, 2.75),
  ),
  dev(
    'breakpoint',
    'debug pause stop testing titik henti jeda uji',
    diamond + 'M2.5 12H4.8M19.2 12H21.5' + c(12, 12, 2.5),
    [diamond + c(12, 12, 3), h(1.5, 12, 4), h(18.5, 12, 4)],
    diamond,
  ),
  dev(
    'terminal-split',
    'shell console panes divide command layar terpisah konsol perintah',
    r(2.5, 4, 19, 16, 4.25) + 'M13 4v16M16 9h2.5M16 13h1.5' + prompt,
    r(1.75, 3.25, 20.5, 17.5, 5) +
      v(13, 5, 14, 1.75) +
      h(15, 9, 5, 1.75) +
      h(15, 13, 3.75, 1.75) +
      promptFill,
    'M13 4H17.25A4.25 4.25 0 0 1 21.5 8.25V15.75A4.25 4.25 0 0 1 17.25 20H13Z',
  ),
  dev(
    'variable',
    'parameter algebra x value nilai parameter peubah',
    'M6 3Q-0.21 12 6 21M18 3Q24.21 12 18 21M9 8L15 16M9 16L15 8',
    [
      'M5 2.25A1.25 1.25 0 0 1 7 3.75Q1.33 12 7 20.25A1.25 1.25 0 0 1 5 21.75Q-1.25 12 5 2.25ZM19 2.25A1.25 1.25 0 0 0 17 3.75Q22.67 12 17 20.25A1.25 1.25 0 0 0 19 21.75Q25.25 12 19 2.25Z',
      diagonal(9, 8, 15, 16),
      diagonal(9, 16, 15, 8),
    ],
    'M5.37 4.04Q0.88 12 5.37 19.96Q6 21 6 19.77V4.23Q6 3 5.37 4.04ZM18.63 4.04Q23.12 12 18.63 19.96Q18 21 18 19.77V4.23Q18 3 18.63 4.04Z',
  ),
  dev(
    'code-hash',
    'hash tag number sign pound pagar nomor tanda',
    hash,
    [diagonal(10, 3, 6, 21, 1.5), diagonal(18, 3, 14, 21, 1.5), h(2.5, 8.5, 20, 3), h(1.5, 15.5, 20, 3)],
    'M9.76 9H15.56Q16.66 9 16.42 10.07L15.57 13.93Q15.33 15 14.23 15H8.43Q7.33 15 7.57 13.93L8.42 10.07Q8.66 9 9.76 9Z',
  ),
  dev(
    'command',
    'keyboard mac shortcut modifier tombol perintah pintasan',
    'M9.25 9.25H6A3.25 3.25 0 1 1 9.25 6V18A3.25 3.25 0 1 1 6 14.75H18A3.25 3.25 0 1 1 14.75 18V6A3.25 3.25 0 1 1 18 9.25Z',
    [
      r(7.75, 7.75, 8.5, 8.5, 1.875) + r(10.25, 10.25, 3.5, 3.5, 0.875),
      ...[6, 18].flatMap((x) => [6, 18].map((y) => c(x, y, 4.5) + c(x, y, 2))),
    ],
    r(9, 9, 6, 6),
  ),
  dev(
    'function',
    'math formula fx function fungsi rumus matematika',
    'M15 4Q10.88 1.72 10 7L8 17Q7.12 22.28 3 20M6 11H13M15 14L21 21M15 21L21 14',
    [
      'M15.5 3A1.2 1.2 0 0 1 14.5 5.2Q11.93 3.77 11.25 7.2L9.25 17Q8.17 23.86 2.5 21A1.2 1.2 0 0 1 3.5 18.8Q6.07 20.23 6.75 16.8L8.75 7Q9.83 0.14 15.5 3Z',
      h(5, 11, 9),
      diagonal(15, 14, 21, 21),
      diagonal(21, 14, 15, 21),
    ],
    'M7.1 11H11.77Q13 11 12.26 11.99L7.74 18.01Q7 19 6.85 17.78L6.14 12.09Q6 11 7.1 11Z',
  ),
  dev(
    'extension',
    'plugin add on module puzzle modul ekstensi pengaya sambungan',
    extension,
    extension,
    extension,
  ),
  dev(
    'modules',
    'packages library assemble blocks pustaka komponen modul susun',
    matrix + 'M14 17.5h7M17.5 14v7',
    [
      r(2.25, 2.25, 8, 8, 2.875) + r(13.75, 2.25, 8, 8, 2.875) + r(2.25, 13.75, 8, 8, 2.875),
      v(17.5, 13, 9),
      h(13, 17.5, 9),
    ],
    r(3, 3, 7, 7, 2.375) + r(3, 14, 7, 7, 2.375),
  ),
  dev(
    'state-machine',
    'diagram flowchart cycle nodes graph diagram alur keadaan simpul',
    flow + r(2.5, 3.5, 5, 5, 1.625) + r(16.5, 15.5, 5, 5, 1.625) + c(19, 6, 2.75) + c(5, 18, 2.75),
    [
      r(4, 5, 16, 14, 2.25) + r(6, 7, 12, 10, 1.875),
      r(1.75, 2.75, 6.5, 6.5, 2.375),
      r(15.75, 14.75, 6.5, 6.5, 2.375),
      c(19, 6, 3.5),
      c(5, 18, 3.5),
    ],
    r(2.5, 3.5, 5, 5, 1.625) + r(16.5, 15.5, 5, 5, 1.625),
  ),
  dev(
    'indent-code',
    'hierarchy nested block spaces lekuk kode spasi bertingkat',
    'M3 4h12M5 8v6q0 2 2 2h3M5 10h5M14 10h7M14 16h4M3 21h12',
    [h(2, 4, 14), 'M3.75 8a1.25 1.25 0 0 1 2.5 0v6q0 .75 .75 .75h3a1.25 1.25 0 0 1 0 2.5H7q-3.25 0-3.25-3.25Z', h(4, 10, 7), h(13, 10, 9), h(13, 16, 6), h(2, 21, 14)],
    r(5, 8, 5, 10, 1.625),
  ),
];
