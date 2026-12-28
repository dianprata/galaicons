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
  'M-3 -8L-9 -2L-3 4M-9 -2L2 -2Q9 -2 9 5L9 8',
  'M-4 -9C-2.5 -10.5 -.5 -8.5 -2 -7L-5.5 -3.5L2 -3.5Q10.5 -3.5 10.5 5L10.5 8C10.5 10 7.5 10 7.5 8L7.5 5Q7.5 -.5 2 -.5L-5.5 -.5L-2 3C-.5 4.5 -2.5 6.5 -4 5L-10 -1Q-11 -2 -10 -3Z',
];
const reply = [
  'M-9 0L-1 -8L-1 -3C6 -3 9 1 9 8Q6 3 -1 3L-1 8Z',
  'M-10 -1L-2 -9Q0 -11 0 -8L0 -4C7 -4 10 1 10 8Q10 11 8 9Q5 4 0 4L0 8Q0 11 -2 9L-10 1Q-11 0 -10 -1Z',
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
const sheet = r(7.5, 7.5, 13.5, 13.5, 3.5);
const duplicate = (id, words, [line, fill]) =>
  act(
    'copy-' + id,
    'duplicate salin ' + words,
    'M4 15Q2.5 14.5 2.5 12V6Q2.5 2.5 6 2.5H12Q14.5 2.5 15 4' + sheet + line,
    ['M5.5 16Q1.5 16 1.5 12V6Q1.5 1.5 6 1.5H12Q16 1.5 16 5.5H10Q5.5 5.5 5.5 10Z', sheet + fill],
    sheet,
  );
const tray = 'M3 12H8L10 15H14L16 12H21V18Q21 21 18 21H6Q3 21 3 18Z';
const box = (id, words, d) => {
  const [line, fill] = sign(arrow, 12, 6.5, 0.8, d);
  return act(
    'inbox-' + id,
    'tray kotak ' + words,
    tray + 'M3 12L5 6M21 12L19 6' + line,
    [tray, 'M2.5 13L4 6Q5 3 6 6L5.5 12Z', 'M21.5 13L20 6Q19 3 18 6L18.5 12Z', fill],
    tray,
  );
};
const cuts = cross(13.5, 12, 1.05);
const erase = 'M2.5 12L8 5H18Q21.5 5 21.5 8.5V15.5Q21.5 19 18 19H8Z';
const tack =
  'M5 3H19Q21 3 20 5L18 7L17 12L20 15Q21 16.5 19 16.5H5Q3 16.5 4 15L7 12L6 7L4 5Q3 3 5 3Z';
const cutLink = 'M8 15H6a4 4 0 0 1 0-8h2M16 7h2a4 4 0 0 1 0 8h-2M11 18l-2 3M13 4l2-2';
const anchors = 'M3 8V6Q3 3 6 3H8M16 3H18Q21 3 21 6V8M21 16V18Q21 21 18 21H16M8 21H6Q3 21 3 18V16';
const grip = (id, word, rows, cols) => {
  const points = rows.flatMap((y) => cols.map((x) => [x, y]));
  const art = (rad) => points.map(([x, y]) => c(x, y, rad)).join('');
  return act(
    'grip-' + id,
    'drag move handle seret geser pegangan ' + word,
    art(0.7),
    art(2.1),
    r(cols[0] - 3.5, rows[0] - 3.5, cols.at(-1) - cols[0] + 7, rows.at(-1) - rows[0] + 7, 3),
  );
};

export default [
  ...shape('circle', 'lingkaran', c(12, 12, 9.5)),
  ...shape('square', 'kotak', r(3, 3, 18, 18, 4)),
  turn('undo', 'reverse revert urungkan batal kembali', back, false),
  turn('redo', 'repeat ulangi kembalikan', back, true),
  turn('reply', 'respond answer balas jawab', reply, false),
  turn('forward', 'pass along teruskan pesan', reply, true),
  duplicate('check', 'copied success tersalin berhasil', sign(tick, 14.25, 14.25, 0.85)),
  duplicate('x', 'failed gagal batal', cross(14.25, 14.25, 0.93)),
  act(
    'inbox',
    'tray received kotak masuk',
    tray + 'M3 12L5.5 5Q6.25 3 8.5 3H15.5Q17.75 3 18.5 5L21 12',
    [tray, 'M3 10L5 4Q6 2 8.5 2H15.5Q18 2 19 4L21 10H15L13 13H11L9 10Z'],
    tray,
  ),
  box('in', 'receive import terima masuk impor', 90),
  box('out', 'export send keluar ekspor', 270),
  act('backspace', 'delete key erase hapus mundur', ...inset(erase, cuts)),
  act(
    'enter',
    'return submit line break masuk baris baru',
    'M20 4V12Q20 14 18 14H4M9 9L4 14L9 19',
    'M18.5 4C18.5 2 21.5 2 21.5 4V12Q21.5 15.5 18 15.5H7.5L10 18C11.5 19.5 9.5 21.5 8 20L3 15Q2 14 3 13L8 8C9.5 6.5 11.5 8.5 10 10L7.5 12.5H18Q18.5 12.5 18.5 12Z',
    'M9 9L4 14L9 19Z',
  ),
  act(
    'pin',
    'pushpin attach sematkan paku payung',
    tack + 'M12 16.5V22',
    [tack, 'M10.5 15H13.5L12 23Z'],
    tack,
  ),
  act(
    'unlink',
    'broken link disconnect putus tautan',
    cutLink,
    [
      'M8 5.5H6a5.5 5.5 0 0 0 0 11H8V13.5H6a2.5 2.5 0 0 1 0-5H8Z',
      'M16 5.5H18a5.5 5.5 0 0 1 0 11H16V13.5H18a2.5 2.5 0 0 0 0-5H16Z',
      'M10 17L12 19L10 22L8 20ZM12 4L14 6L16 3L14 1Z',
    ],
    r(2, 7, 20, 8, 4),
  ),
  act(
    'check-check',
    'double check read centang dua dibaca',
    'M2 13L6.5 17.5L14 6.5M12.75 15.75L14.5 17.5L22 6.5',
    [
      'M1 13C-.2 11.5 1.7 9.7 3 11L7 15L15 6C16.3 4.5 18.4 6.5 17 8L8 18Q7 19 6 18Z',
      'M10.5 16L12.8 18Q13.5 18.6 14.2 17.8L23 8C24 6.5 21.9 4.8 20.8 6.2L13.3 14.9L12.3 14Z',
    ],
    r(2, 2, 20, 20, 7),
  ),
  act(
    'focus',
    'target center fokus tengah',
    anchors + c(12, 12, 3.5),
    [
      c(12, 12, 4.5),
      ...Array.from(
        { length: 4 },
        (_, i) =>
          sign(
            ['M-10 -4L-10 -6Q-10 -10 -6 -10L-4 -10L-4 -7L-6 -7Q-7 -7 -7 -6L-7 -4Z'],
            12,
            12,
            1,
            90 * i,
          )[0],
      ),
    ],
    c(12, 12, 3.5),
  ),
  act(
    'plus-minus',
    'adjust tolerance tambah kurang',
    'M5 8H19M12 2V14M5 20H19',
    [sign(plus, 12, 8, 1.4)[1], r(4, 18.5, 16, 3, 1.5)],
    r(2, 2, 20, 20, 6),
  ),
  act(
    'equal',
    'same compare sama dengan setara',
    'M4 8H20M4 16H20',
    [r(3, 6.5, 18, 3, 1.5), r(3, 14.5, 18, 3, 1.5)],
    r(2, 2, 20, 20, 6),
  ),
  act(
    'more-vertical',
    'options kebab menu opsi lainnya tegak',
    [5, 12, 19].map((y) => c(12, y, 1)),
    [5, 12, 19].map((y) => c(12, y, 2.35)),
    r(8.4, 1.8, 7.2, 20.4, 3.6),
  ),
  grip('vertical', 'tegak', [5.5, 12, 18.5], [8.75, 15.25]),
  grip('horizontal', 'mendatar', [8.75, 15.25], [5.5, 12, 18.5]),
];
