import { c, r, icon } from '../draw.mjs';
import { sign, inset, tick, plus, minus, cross, warning, dots, arrow } from './controls-parts.mjs';

const act = (id, ...args) => icon(id, 'actions', ...args);
const shape = (suffix, word, body) =>
  [
    ['plus', 'add create tambah baru', sign(plus, 12, 12, 1.2)],
    ['minus', 'remove reduce hapus kurangi', sign(minus, 12, 12, 1.2)],
    ['x', 'close cancel silang tutup batal', cross(12, 12, 1.25)],
    ['more', 'options menu opsi lainnya', sign(dots, 12, 12, 1.3)],
    suffix === 'circle'
      ? ['alert', 'warning caution peringatan penting', sign(warning, 12, 12, 1.2)]
      : ['check', 'checkbox done centang selesai', sign(tick, 12, 12, 1.2)],
  ].map(([name, keywords, mark]) =>
    act(name + '-' + suffix, word + ' ' + keywords, ...inset(body, mark)),
  );

const back = [
  'M-3 -8L-8.22 -2.78Q-9 -2 -8.22 -1.22L-3 4M-8.5 -2L1.28 -2Q9 -2 9 5.72L9 8',
  'M-4 -9C-2.5 -10.5 -0.5 -8.5 -2 -7L-4.63 -4.37Q-5.5 -3.5 -4.39 -3.5L1.28 -3.5Q10.5 -3.5 10.5 5.72L10.5 8C10.5 10.16 7.5 10.16 7.5 8L7.5 5.72Q7.5 -0.5 1.28 -0.5L-4.39 -0.5Q-5.5 -0.5 -4.63 0.37L-2 3C-0.5 4.5 -2.5 6.5 -4 5L-9.4 -0.4Q-11 -2 -9.4 -3.6Z',
];
const reply = [
  'M-8.9 -0.8L-1.85 -8.5Q-0.9 -9.5 -0.9 -8L-0.9 -4.4Q-0.9 -3.3 0.2 -3.25C6.6 -2.8 8.85 1.75 9.1 8.15Q9.15 9.65 8.25 8.35Q5.1 3.8 0.2 3.35Q-0.9 3.25 -0.9 4.4L-0.9 8Q-0.9 9.5 -1.85 8.5L-8.9 0.8Q-9.7 0 -8.9 -0.8Z',
  'M-9.4 -1.6L-2 -9Q0 -11 0 -8L0 -5.1Q0 -4 1.07 -3.96C7.31 -3.47 10 1.37 10 8Q10 11 8 9Q5.33 4.55 1.08 4.06Q0 4 0 5.1L0 8Q0 11 -2 9L-9.4 1.6Q-11 0 -9.4 -1.6Z',
];
function mirror([a, b]) {
  const flip = (d) => d.replace(/([-\d.]+) ([-\d.]+)/g, (_, x, y) => -x + ' ' + y);
  return [flip(a), flip(b)];
}
const turn = (id, words, shape, flip) => {
  const [line, fill] = sign(flip ? mirror(shape) : shape);
  return act(
    id,
    words,
    line,
    fill,
    line.endsWith('Z') ? line : line.slice(0, line.indexOf('M', 1)) + 'Z',
  );
};
const sheet = r(7.5, 7.5, 13.5, 13.5, 4.75);
const duplicate = (id, words, [line, fill]) =>
  act(
    'copy-' + id,
    'duplicate salin ' + words,
    'M4 15Q2.5 14.5 2.5 12L2.5 6.95Q2.5 2.5 6.95 2.5L12 2.5Q14.5 2.5 15 4' + sheet + line,
    ['M4.48 15.92Q1.5 15.45 1.5 12L1.5 6.95Q1.5 1.5 6.95 1.5L12 1.5Q15.45 1.5 15.92 4.48Q16 5.5 15.07 5.5L10.95 5.5Q5.5 5.5 5.5 10.95L5.5 15.07Q5.5 16 4.48 15.92Z', sheet + fill],
    sheet,
  );
const tray = 'M3 12H6Q7.5 12 8.5 13Q12 16.75 15.5 13Q16.5 12 18 12H21V16.75Q21 21 16.75 21H7.25Q3 21 3 16.75Z';
const trayFill = 'M2 13H6Q7 13 7.8 13.9Q12 18 16.2 13.9Q17 13 18 13H22V16.75Q22 22 16.75 22H7.25Q2 22 2 16.75Z';
const box = (id, words, d) => {
  const [line, fill] = sign(arrow, 12, 6.5, 0.8, d);
  return act(
    'inbox-' + id,
    'tray kotak ' + words,
    tray + 'M3 12L4.25 7Q4.5 6 5.5 5.25M21 12L19.75 7Q19.5 6 18.5 5.25' + line,
    [
      trayFill,
      'M2 13Q2 11.5 3.25 7Q3.75 5 5 4.5A1 1 0 0 1 6.25 6Q5.5 6.5 5.25 7.5L4 14H2Z',
      'M22 13Q22 11.5 20.75 7Q20.25 5 19 4.5A1 1 0 0 0 17.75 6Q18.5 6.5 18.75 7.5L20 14H22Z',
      fill,
    ],
    tray,
  );
};
const cuts = cross(13.5, 12, 1.05);
const erase = 'M3.18 11.14L8 5L17.05 5Q21.5 5 21.5 9.45L21.5 14.55Q21.5 19 17.05 19L8 19L3.18 12.86Q2.5 12 3.18 11.14Z';
const tack =
  'M6 3H18Q21 3 19.5 5.25L18.25 7Q17 8.75 17 11Q17 12 18.25 13L19.5 14.25Q21.25 16 18.75 16.5Q12 17.75 5.25 16.5Q2.75 16 4.5 14.25L5.75 13Q7 12 7 11Q7 8.75 5.75 7L4.5 5.25Q3 3 6 3Z';
const cutLink = 'M8.5 14.75h-2a4.25 4.25 0 0 1 0-8.5h2M15.5 6.25h2a4.25 4.25 0 0 1 0 8.5h-2M11 17.5l-2.5 3.75M13 5l2.5-2.75';
const anchors = 'M3 8L3 6.48Q3 3 6.48 3L8 3M16 3L17.52 3Q21 3 21 6.48L21 8M21 16L21 17.52Q21 21 17.52 21L16 21M8 21L6.48 21Q3 21 3 17.52L3 16';
const grip = (id, word, rows, cols) => {
  const points = rows.flatMap((y) => cols.map((x) => [x, y]));
  const art = (rad) => points.map(([x, y]) => c(x, y, rad)).join('');
  return act(
    'grip-' + id,
    'drag move handle seret geser pegangan ' + word,
    art(0.875),
    art(2.375),
    r(cols[0] - 3.5, rows[0] - 3.5, cols.at(-1) - cols[0] + 7, rows.at(-1) - rows[0] + 7, 3),
    art(0.875),
  );
};

export default [
  ...shape('circle', 'lingkaran', c(12, 12, 9.75)),
  ...shape('square', 'kotak', r(3, 3, 18, 18, 5.25)),
  turn('undo', 'reverse revert urungkan batal kembali', back, false),
  turn('redo', 'repeat ulangi kembalikan', back, true),
  turn('reply', 'respond answer balas jawab', reply, false),
  turn('forward', 'pass along teruskan pesan', reply, true),
  duplicate('check', 'copied success tersalin berhasil', sign(tick, 14.25, 14.25, 0.85)),
  duplicate('x', 'failed gagal batal', cross(14.25, 14.25, 0.93)),
  act(
    'inbox',
    'tray received kotak masuk',
    tray + 'M3 12L5 6Q6 3 9 3H15Q18 3 19 6L21 12',
    [trayFill, 'M2.5 11L4 6Q5 2 9 2H15Q19 2 20 6L21.5 11H18Q16 11 14.8 12.3Q12 15.25 9.2 12.3Q8 11 6 11Z'],
    tray,
  ),
  box('in', 'receive import terima masuk impor', 90),
  box('out', 'export send keluar ekspor', 270),
  act('backspace', 'delete key erase hapus mundur', ...inset(erase, cuts)),
  act(
    'enter',
    'return submit line break masuk baris baru',
    'M20 4L20 11.05Q20 14 17.05 14L4.5 14M9 9L4.78 13.22Q4 14 4.78 14.78L9 19',
    'M18.5 4C18.5 1.84 21.5 1.84 21.5 4L21.5 11.05Q21.5 15.5 17.05 15.5L8.62 15.5Q7.5 15.5 8.37 16.37L10 18C11.5 19.5 9.5 21.5 8 20L3.6 15.6Q2 14 3.6 12.4L8 8C9.5 6.5 11.5 8.5 10 10L8.37 11.63Q7.5 12.5 8.73 12.5L18 12.5Q18.5 12.5 18.5 12Z',
    'M9 9L4.78 13.22Q4 14 4.78 14.78L9 19Z',
  ),
  act(
    'pin',
    'pushpin attach sematkan paku payung',
    tack + 'M12 17.125V22',
    [tack, 'M11.58 15L12.42 15Q13.5 15 13.3 16.06L12.23 21.79Q12 23 11.77 21.79L10.7 16.06Q10.5 15 11.58 15Z'],
    tack,
  ),
  act(
    'unlink',
    'broken link disconnect putus tautan',
    cutLink,
    [
      'M7.28 5.5L6 5.5A5.5 5.5 0 0 0 6 16.5L7.28 16.5Q8 16.5 8 15.78L8 14.22Q8 13.5 7.28 13.5L6 13.5A2.5 2.5 0 0 1 6 8.5L7.28 8.5Q8 8.5 8 7.78L8 6.22Q8 5.5 7.28 5.5Z',
      'M16.72 5.5L18 5.5A5.5 5.5 0 0 1 18 16.5L16.72 16.5Q16 16.5 16 15.78L16 14.22Q16 13.5 16.72 13.5L18 13.5A2.5 2.5 0 0 0 18 8.5L16.72 8.5Q16 8.5 16 7.78L16 6.22Q16 5.5 16.72 5.5Z',
      'M10.72 17.72L11.28 18.28Q12 19 11.44 19.85L10.56 21.15Q10 22 9.28 21.28L8.72 20.72Q8 20 8.56 19.15L9.44 17.85Q10 17 10.72 17.72ZM12.72 4.72L13.28 5.28Q14 6 14.56 5.15L15.44 3.85Q16 3 15.28 2.28L14.72 1.72Q14 1 13.44 1.85L12.56 3.15Q12 4 12.72 4.72Z',
    ],
    r(2, 7, 20, 8, 4),
  ),
  act(
    'check-check',
    'double check read centang dua dibaca',
    'M2 13L5.72 16.72Q6.5 17.5 7.12 16.59L14 6.5M12.75 15.75L13.87 16.87Q14.5 17.5 15 16.76L22 6.5',
    [
      'M1.29 13.96L5.37 18.04Q6.63 19.3 7.75 17.65L14.9 7.25A1.35 1.35 0 0 0 12.67 5.72L6.45 14.77Q6.26 15.05 6 14.79L3.2 11.99A1.372 1.372 0 0 0 1.29 13.96Z',
      'M11.79 16.46L13.37 18.04Q14.63 19.3 15.75 17.65L22.9 7.25A1.35 1.35 0 0 0 20.67 5.72L14.45 14.77Q14.26 15.05 14 14.79L13.7 14.49A1.372 1.372 0 0 0 11.79 16.46Z',
    ],
    r(2, 2, 20, 20, 8.25),
  ),
  act(
    'focus',
    'target center fokus tengah',
    anchors + c(12, 12, 3.75),
    [
      c(12, 12, 4.75),
      ...Array.from(
        { length: 4 },
        (_, i) =>
          sign(
            ['M-10 -4.55L-10 -5.52Q-10 -10 -5.52 -10L-4.55 -10Q-4 -10 -4 -9.28L-4 -7.72Q-4 -7 -4.55 -7L-5.52 -7Q-7 -7 -7 -5.52L-7 -4.55Q-7 -4 -7.72 -4L-9.28 -4Q-10 -4 -10 -4.55Z'],
            12,
            12,
            1,
            90 * i,
          )[0],
      ),
    ],
    c(12, 12, 3.75),
  ),
  act(
    'plus-minus',
    'adjust tolerance tambah kurang',
    'M6.15 8H17.85M12 2.15V13.85M4.9 20.225H19.1',
    [sign(plus, 12, 8, 1.35)[1], r(4, 17.875, 16, 3.25, 1.625)],
    r(2, 2, 20, 20, 7.25),
  ),
  act(
    'equal',
    'same compare sama dengan setara',
    'M4.5 8.5H19.5M4.5 15.5H19.5',
    [r(3, 6.875, 18, 3.25, 1.625), r(3, 13.875, 18, 3.25, 1.625)],
    r(2, 2, 20, 20, 7.25),
  ),
  act(
    'more-vertical',
    'options kebab menu opsi lainnya tegak',
    [5, 12, 19].map((y) => c(12, y, 1.125)),
    [5, 12, 19].map((y) => c(12, y, 2.5)),
    r(8.4, 1.8, 7.2, 20.4, 3.6),
    [5, 12, 19].map((y) => c(12, y, 1.125)),
  ),
  grip('vertical', 'tegak', [5.5, 12, 18.5], [8.75, 15.25]),
  grip('horizontal', 'mendatar', [8.75, 15.25], [5.5, 12, 18.5]),
];
