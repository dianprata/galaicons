import { c, r, icon } from '../draw.mjs';
import { h, v, dots, diagonal, angles, anglesFill } from './studio-common.mjs';
const dev = (id, ...parts) => icon(id, 'developer', ...parts);
const web = (name, terms, outline, cutout) =>
  dev(
    'browser-' + name,
    'web browser peramban jendela ' + terms,
    r(2.5, 3, 19, 18, 3) + 'M2.5 8h19' + outline,
    r(1.75, 2.25, 20.5, 19.5, 3.75) + r(4, 4.25, 16, 2.5, 1.25) + cutout,
    'M2.5 8V6Q2.5 3 5.5 3h13q3 0 3 3v2Z',
    c(6, 5.5, 1) + c(9, 5.5, 1),
  );
const branch = (name, terms, points, outline, connections) =>
  dev(
    'git-' + name,
    'git source control versi repositori cabang kode ' + terms,
    dots(points, 2.25) + outline,
    [...points.map(([x, y]) => c(x, y, 3.125) + c(x, y, 1)), ...connections],
    dots(points, 2.25),
  );
const brackets = 'M9 3H5v18h4M15 3h4v18h-4';
const bracketFill =
  'M9 1.75a1.25 1.25 0 0 1 0 2.5H6.25v15.5H9a1.25 1.25 0 0 1 0 2.5H5q-1.25 0-1.25-1.25V3q0-1.25 1.25-1.25ZM15 1.75a1.25 1.25 0 0 0 0 2.5h2.75v15.5H15a1.25 1.25 0 0 0 0 2.5h4q1.25 0 1.25-1.25V3q0-1.25-1.25-1.25Z';
const parentheses = 'M8.5 3Q.5 12 8.5 21M15.5 3q8 9 0 18';
const parenFill =
  'M7.5 2.2a1.25 1.25 0 0 1 2 1.6q-7 8.2 0 16.4a1.25 1.25 0 0 1-2 1.6q-8.8-9.8 0-19.6ZM16.5 2.2a1.25 1.25 0 0 0-2 1.6q7 8.2 0 16.4a1.25 1.25 0 0 0 2 1.6q8.8-9.8 0-19.6Z';
const box = r(3, 3, 18, 18, 4),
  tile = r(2.25, 2.25, 19.5, 19.5, 4.5);
const bubble = 'M2.5 7Q2.5 3 6.5 3h11q4 0 4 4v7q0 4-4 4H11l-5.5 3.5V18q-3-.6-3-4Z';
const repo = 'M4 18V6q0-3 3-3h12v18H7a3 3 0 0 1 0-6h12';
const prompt = 'M6 9l3 3-3 3',
  promptFill = 'M5.25 9.75a1.06 1.06 0 0 1 1.5-1.5l3 3q.75.75 0 1.5l-3 3a1.06 1.06 0 0 1-1.5-1.5L7.5 12Z';
const rack = r(3, 3, 18, 7, 2.5),
  top = r(2.25, 2.25, 19.5, 8.5, 3) + c(6.5, 6.5, 1.25) + h(12, 6.5, 6, 2);
const lower = 'M10 14H6q-3 0-3 3v1q0 3 3 3h4';
const base = 'M10 13.25H6q-3.75 0-3.75 3.75v1q0 3.75 3.75 3.75h4q1 0 1-1v-6.5q0-1-1-1Z';
const rackLights = c(6.5, 6.5, 1.125) + c(6.5, 17.5, 1.125);
const server = (name, terms, badge, fill) =>
  dev(
    'server-' + name,
    'hosting peladen jaringan network ' + terms,
    rack + 'M13 6.5h4' + lower + badge,
    [top, base + c(6.5, 17.5, 1.25), ...fill],
    rack,
    rackLights,
  );
const diamond = 'M11 5q1-1 2 0l6 6q1 1 0 2l-6 6q-1 1-2 0l-6-6q-1-1 0-2Z';
const matrix = r(3, 3, 7, 7, 1.5) + r(14, 3, 7, 7, 1.5) + r(3, 14, 7, 7, 1.5);
const extension =
  'M3 10V7q0-2 2-2h4a3 3 0 0 1 6 0h3q2 0 2 2v3a2.75 2.75 0 0 0 0 5.5V19q0 2-2 2h-4a3 3 0 0 0-6 0H5q-2 0-2-2v-3a3 3 0 0 0 0-6Z';
const forkRight = 'M13 11.5h2q3.5 0 3.5-3.5V7';
const hash = 'M10 3 6 21M18 3l-4 18M4 9h17M3 15h17';
const flow = 'M7.5 6h9M19 8.5v7M16.5 18h-9M5 15.5v-7';
const compareLeft = 'M6 7.25V16q0 3 3 3h2m-2.5-2.5L11 19l-2.5 2.5';
const compareRight = 'M18 16.75V8q0-3-3-3h-2m2.5 2.5L13 5l2.5-2.5';
export default [
  web(
    'code',
    'web development HTML source kode sumber pengembang',
    'M9.5 11.75 6.75 14.5l2.75 2.75M14.5 11.75l2.75 2.75-2.75 2.75',
    'M8.8 11.05a1 1 0 0 1 1.4 1.4L8.15 14.5l2.05 2.05a1 1 0 0 1-1.4 1.4l-2.75-2.75q-.7-.7 0-1.4ZM15.2 11.05a1 1 0 0 0-1.4 1.4l2.05 2.05-2.05 2.05a1 1 0 0 0 1.4 1.4l2.75-2.75q.7-.7 0-1.4Z',
  ),
  web(
    'search',
    'inspect find cari telusuri situs',
    c(11, 13.5, 2.75) + 'M13 15.5l2.75 2.75',
    'M14.3 15.4a3.8 3.8 0 1 0-1.4 1.4l2.3 2.3a1 1 0 0 0 1.4-1.4Z' + c(11, 13.5, 1.875),
  ),
  web(
    'check',
    'success verified online situs terverifikasi berhasil',
    'M8 14.5l2.75 2.75L16 12',
    'M7.3 15.2a1 1 0 0 1 1.4-1.4l2.05 2.05 4.55-4.55a1 1 0 0 1 1.4 1.4l-5.25 5.25q-.7.7-1.4 0Z',
  ),
  web(
    'lock',
    'secure private certificate https aman sertifikat gembok',
    r(8.5, 14, 7, 4, 1) + 'M10 14v-1a2 2 0 1 1 4 0v1',
    'M9 13.4V13a3 3 0 1 1 6 0v.4q1.5 0 1.5 1.6v2.25Q16.5 19 15 19H9q-1.5 0-1.5-1.75V15q0-1.6 1.5-1.6ZM11 13.5h2V13a1 1 0 0 0-2 0Z',
  ),
  web(
    'plus',
    'new tab add baru tambah tab',
    'M9 14.5h6M12 11.5v6',
    'M11 11.5a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2H9a1 1 0 0 1 0-2h2Z',
  ),
  web(
    'error',
    'close tab fail offline galat tutup gagal',
    'M9.5 12l5 5m0-5-5 5',
    'M8.8 12.7a1 1 0 0 1 1.4-1.4l1.8 1.8 1.8-1.8a1 1 0 0 1 1.4 1.4l-1.8 1.8 1.8 1.8a1 1 0 0 1-1.4 1.4L12 15.9l-1.8 1.8a1 1 0 0 1-1.4-1.4l1.8-1.8Z',
  ),
  dev('brackets', 'square array list kurung siku larik daftar', brackets, bracketFill, r(5, 3, 14, 18)),
  dev(
    'parentheses',
    'group expression round brackets tanda kurung bulat ekspresi',
    parentheses,
    parenFill,
    'M8.5 3Q.5 12 8.5 21h7q8-9 0-18Z',
  ),
  dev('code-square', 'snippet script source potongan kode program', box + angles, tile + anglesFill, box),
  dev(
    'code-comment',
    'review feedback discussion komentar tinjau kode',
    bubble + 'M9 8l-2.5 2.5L9 13M15 8l2.5 2.5L15 13',
    bubble +
      'M8.3 7.3a1 1 0 0 1 1.4 1.4l-1.8 1.8 1.8 1.8a1 1 0 0 1-1.4 1.4l-2.5-2.5q-.7-.7 0-1.4ZM15.7 7.3a1 1 0 0 0-1.4 1.4l1.8 1.8-1.8 1.8a1 1 0 0 0 1.4 1.4l2.5-2.5q.7-.7 0-1.4Z',
    bubble,
  ),
  dev(
    'code-diff',
    'change compare version differences tambah kurang perubahan selisih versi',
    box + 'M8 6v5M5.5 8.5h5M13 16h5M7 17 17 7',
    tile +
      'M7 6a1 1 0 0 1 2 0v1.5h1.5a1 1 0 0 1 0 2H9V11a1 1 0 0 1-2 0V9.5H5.5a1 1 0 0 1 0-2H7Z' +
      h(12, 16.5, 7, 2) +
      diagonal(7, 17, 17, 7, 1),
    'M3 7q0-4 4-4h10q3 0 3 1L4 20q-1-1-1-3Z',
  ),
  branch(
    'fork',
    'duplicate clone salin percabangan',
    [
      [5, 5],
      [19, 5],
      [12, 19],
    ],
    'M5 7.25V9q0 3 3 3h8q3 0 3-3V7.25M12 12v4.75',
    ['M4 7h2v2q0 2 2 2h8q2 0 2-2V7h2v2q0 4-4 4H8Q4 13 4 9Z', v(12, 11, 6.5)],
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
      'M5 7h2v9q0 2 2 2h1v2H9q-4 0-4-4ZM19 17h-2V8q0-2-2-2h-1V4h1q4 0 4 4Z',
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
    'M5.5 7.25v9.5M5.5 15q.5-3.5 5-3.5H13' + forkRight + 'M14 18.5h7m-3.5-3.5v7',
    [
      v(5.5, 7, 10),
      'M4.5 15Q5 10.5 10.5 10.5H15q2.5 0 2.5-2.5V7h2v1q0 4.5-4.5 4.5h-4.5q-3.5 0-4 2.5Z',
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
    'M5.5 7.25v9.5M18 16.75V13M15 3l6 6m0-6-6 6',
    [v(5.5, 7, 10), v(18, 12, 5.5), diagonal(15, 3, 21, 9), diagonal(21, 3, 15, 9)],
  ),
  dev(
    'server-rack',
    'host data storage hardware rak peladen pusat data',
    r(4.5, 2.125, 15, 19.75, 3),
    [4.25, 12, 19.75].map((y) => r(4, y - 3, 16, 6, 1.5) + c(7.5, y, 1.5) + h(11, y, 5.5, 2.25)),
    r(4.5, 8.625, 15, 6.75),
    // Keep dividers and indicators separate even at the thickest frame setting.
    r(4.5, 7.75, 15, 1.75) +
      r(4.5, 14.5, 15, 1.75) +
      [5.5, 12, 18.5].map((y) => c(8.25, y, 1.0625) + h(11, y, 5, 1.875)).join(''),
  ),
  server('check', 'online available healthy aktif terhubung berhasil', 'M13.5 17.5l2.75 2.75L21.5 15', [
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
      'M3.25 15V6q0-3.75 3.75-3.75h12q.75 0 .75.75v11.25H7q-2 0-3.75.75Z' +
        h(7, 6.5, 8, 2) +
        h(7, 10.5, 5, 2),
      'M19.75 16v5.75H7q-3.5 0-3.5-2.9T7 16ZM7 18q-1.5 0-1.5.875T7 19.75h10.5V18Z',
    ],
    'M4 18V6q0-3 3-3h12v12H7a3 3 0 0 0-3 3Z',
  ),
  dev(
    'pipeline',
    'integration ci cd process stages alur proses tahapan',
    c(5, 6, 2.5) + c(19, 18, 2.5) + 'M7.5 6H18a3 3 0 0 1 0 6H6a3 3 0 0 0 0 6h10.5',
    [
      c(5, 6, 3.25),
      c(19, 18, 3.25),
      'M7 5H18a4 4 0 0 1 0 8H6a2 2 0 1 0 0 4H17v2H6a4 4 0 1 1 0-8h12a2 2 0 1 0 0-4H7Z',
    ],
    c(5, 6, 2.5) + c(19, 18, 2.5),
  ),
  dev(
    'breakpoint',
    'debug pause stop testing titik henti jeda uji',
    diamond + 'M2.5 12h2M19.5 12h2' + c(12, 12, 2.25),
    [diamond + c(12, 12, 2.75), h(1.5, 12, 4), h(18.5, 12, 4)],
    diamond,
  ),
  dev(
    'terminal-split',
    'shell console panes divide command layar terpisah konsol perintah',
    r(2.5, 4, 19, 16, 3) + 'M13 4v16M16 9h2.5M16 13h1.5' + prompt,
    r(1.75, 3.25, 20.5, 17.5, 3.75) +
      v(13, 5, 14, 1.75) +
      h(15, 9, 5, 1.75) +
      h(15, 13, 3.75, 1.75) +
      promptFill,
    'M13 4h5.5q3 0 3 3v10q0 3-3 3H13Z',
  ),
  dev(
    'variable',
    'parameter algebra x value nilai parameter peubah',
    'M6 3Q.25 12 6 21M18 3q5.75 9 0 18M9 8l6 8M9 16l6-8',
    [
      'M5 2.25a1.25 1.25 0 0 1 2 1.5q-5.25 8.25 0 16.5a1.25 1.25 0 0 1-2 1.5q-6.25-9.75 0-19.5ZM19 2.25a1.25 1.25 0 0 0-2 1.5q5.25 8.25 0 16.5a1.25 1.25 0 0 0 2 1.5q6.25-9.75 0-19.5Z',
      diagonal(9, 8, 15, 16),
      diagonal(9, 16, 15, 8),
    ],
    'M6 3Q.25 12 6 21ZM18 3q5.75 9 0 18Z',
  ),
  dev(
    'code-hash',
    'hash tag number sign pound pagar nomor tanda',
    hash,
    [diagonal(10, 3, 6, 21, 1.5), diagonal(18, 3, 14, 21, 1.5), h(2.5, 9, 20, 3), h(1.5, 15, 20, 3)],
    'M8.66 9h8l-1.33 6h-8Z',
  ),
  dev(
    'command',
    'keyboard mac shortcut modifier tombol perintah pintasan',
    'M9 9H6a3 3 0 1 1 3-3v12a3 3 0 1 1-3-3h12a3 3 0 1 1-3 3V6a3 3 0 1 1 3 3Z',
    [
      r(7.75, 7.75, 8.5, 8.5, 1) + r(10.25, 10.25, 3.5, 3.5, 0.25),
      ...[6, 18].flatMap((x) => [6, 18].map((y) => c(x, y, 4.25) + c(x, y, 1.75))),
    ],
    r(9, 9, 6, 6),
  ),
  dev(
    'function',
    'math formula fx function fungsi rumus matematika',
    'M15 4q-4-2-5 3L8 17q-1 5-5 3M6 11h7M15 14l6 7m-6 0 6-7',
    [
      'M15.5 3a1.2 1.2 0 0 1-1 2.2q-2.5-1.25-3.25 2L9.25 17Q8 23.5 2.5 21a1.2 1.2 0 0 1 1-2.2q2.5 1.25 3.25-2l2-9.8Q10 .5 15.5 3Z',
      h(5, 11, 9),
      diagonal(15, 14, 21, 21),
      diagonal(21, 14, 15, 21),
    ],
    'M6 11h7L7 19Z',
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
      r(2.25, 2.25, 8, 8, 2) + r(13.75, 2.25, 8, 8, 2) + r(2.25, 13.75, 8, 8, 2),
      v(17.5, 13, 9),
      h(13, 17.5, 9),
    ],
    r(3, 3, 7, 7, 1.5) + r(3, 14, 7, 7, 1.5),
  ),
  dev(
    'state-machine',
    'diagram flowchart cycle nodes graph diagram alur keadaan simpul',
    flow + r(2.5, 3.5, 5, 5, 1) + r(16.5, 15.5, 5, 5, 1) + c(19, 6, 2.5) + c(5, 18, 2.5),
    [
      r(4, 5, 16, 14, 1) + r(6, 7, 12, 10, 1),
      r(1.75, 2.75, 6.5, 6.5, 1.75),
      r(15.75, 14.75, 6.5, 6.5, 1.75),
      c(19, 6, 3.25),
      c(5, 18, 3.25),
    ],
    r(2.5, 3.5, 5, 5, 1) + r(16.5, 15.5, 5, 5, 1),
  ),
  dev(
    'indent-code',
    'hierarchy nested block spaces lekuk kode spasi bertingkat',
    'M3 4h12M5 8v8M5 10h5M5 16h5M14 10h7M14 16h4M3 21h12',
    [h(2, 4, 14), v(5, 7, 10), h(4, 10, 7), h(4, 16, 7), h(13, 10, 9), h(13, 16, 6), h(2, 21, 14)],
    r(5, 8, 5, 10, 1),
  ),
];
