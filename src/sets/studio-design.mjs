import { c, r, icon } from '../draw.mjs';
import { h, v, diagonal } from './studio-common.mjs';
const design = (id, ...parts) => icon(id, 'design', ...parts);
const type = (name, terms, ...paths) =>
  design('text-' + name, 'type font typography teks huruf ' + terms, ...paths);

// The reference axis and two differently sized objects distinguish alignment from text flow.
const align = (name, terms, vertical, side) => {
  const guide = side === 0 ? 12 : side < 0 ? 3 : 21;
  const rail = vertical ? 'M' + guide + ' 3V21' : 'M3 ' + guide + 'H21';
  const bars = [
    [5, 12],
    [14, 8],
  ].map(([p, length]) => {
    const start = side === 0 ? 12 - length / 2 : side < 0 ? 6.5 : 17.5 - length;
    return vertical ? r(start, p, length, 5, 1.25) : r(p, start, 5, length, 1.25);
  });
  return design(
    'align-objects-' + name,
    'shapes placement position posisi objek bentuk susun ' + terms,
    rail + bars.join(''),
    [vertical ? v(guide, 2, 20, 2) : h(2, guide, 20, 2), ...bars],
    bars.join(''),
  );
};
// Layout diagrams leave gutters and true negative space between solid panes.
const layout = (name, terms, ...panes) =>
  design(
    'layout-' + name,
    'panels wireframe tata letak panel ' + terms,
    panes.map(([x, y, w, t]) => r(x, y, w, t, 1.5)).join(''),
    panes.map(([x, y, w, t]) => r(x - 0.625, y - 0.625, w + 1.25, t + 1.25, 1.875)),
    r(...panes[0], 1.5),
  );
const upper = 'M3 19 8.5 5 14 19M5 14h7';
const cap =
  'M2 18.5l5.25-14q1.25-2 2.5 0L15 18.5a1.25 1.25 0 0 1-2.4.8L11.1 15H5.9l-1.5 4.3a1.25 1.25 0 0 1-2.4-.8ZM6.8 12.5h3.4L8.5 7.75Z';
const axis = 'M3 12h18';
const handles = [
  [5, 5],
  [19, 5],
  [19, 19],
  [5, 19],
];
const mirror = 'M5 3h14q1 0 .5 1L16 8.5H8L4.5 4Q4 3 5 3ZM5 21h14q1 0 .5-1L16 15.5H8L4.5 20Q4 21 5 21Z';
const sheet = 'M3 7q0-4 4-4h10q4 0 4 4v5q0 2.5-2.5 5L17 18.5Q14.5 21 12 21H7q-4 0-4-4Z';
const curl = 'M13 21v-4q0-4 4-4h4';
// Separate translucent discs darken the overlap where the colors mix.
const blend = [c(9, 15, 6.5), c(15, 9, 6.5)];
const droplet = 'M12 2.5C10 6 4.5 10.5 4.5 14a7.5 7.5 0 1 0 15 0C19.5 10.5 14 6 12 2.5Z';
const pen = 'M3 21l1.5-6L16 3.5q1.5-1.5 3 0L20.5 5q1.5 1.5 0 3L9 19.5Z';
export default [
  type(
    'bold',
    'bold weight tebal format',
    'M7 12h7a4 4 0 0 0 0-8H7v16h8a4 4 0 0 0 0-8h-1',
    'M5 4q0-2 2-2h7a6 6 0 0 1 4.5 10A5.5 5.5 0 0 1 15 22H7q-2 0-2-2ZM9 6v4h5a2 2 0 0 0 0-4ZM9 14v4h6a2 2 0 0 0 0-4Z',
    'M7 12h8a4 4 0 0 1 0 8H7Z',
  ),
  type(
    'italic',
    'italic slant miring format',
    'M10 4h10M4 20h10M15 4 9 20',
    [h(8.5, 4, 13, 3), h(2.5, 20, 13, 3), diagonal(15, 4, 9, 20, 1.75)],
    'M11.5 4H15L9 20H5.5Z',
  ),
  type(
    'underline',
    'underline emphasis garis bawah',
    'M6 3v7a6 6 0 0 0 12 0V3M5 21h14',
    [
      'M4.5 3.5a1.5 1.5 0 1 1 3 0V10a4.5 4.5 0 1 0 9 0V3.5a1.5 1.5 0 1 1 3 0V10a7.5 7.5 0 1 1-15 0Z',
      h(3.5, 21, 17, 2.5),
    ],
    'M6 10a6 6 0 0 0 12 0Z',
  ),
  type(
    'strikethrough',
    'strike delete coret hapus',
    'M17.5 6.5C16 1 6 2 6 7q0 3 6 5t6 5c0 5-10 6-12-1M3 12h18',
    [
      'M19 6q.5 2-2.5 1C15 3.5 7.5 4.25 7.5 7c0 4 12 3.5 12 10 0 6.75-12.75 7.75-15 .25a1.4 1.4 0 0 1 2.75-.75c1.5 4.25 9.25 3.5 9.25.5C16.5 13 4.5 13.5 4.5 7 4.5 1 16.5-.75 19 6Z',
      h(1.75, 12, 20.5),
    ],
    'M12 12q6 2 6 5c0 5-10 6-12-1Z',
  ),
  type(
    'case',
    'uppercase lowercase kapital kecil besar',
    upper + c(18, 16, 3) + 'M21 13v6',
    [cap, c(18, 16, 4) + c(18, 16, 1.875), v(21, 12, 8, 2)],
    c(18, 16, 3),
  ),
  type(
    'size',
    'resize increase decrease besar kecil ukuran',
    'M3 5h11M8.5 5v14M6 19h5M14 11h7M17.5 11v8M15.5 19h4',
    [
      h(1.75, 5, 13.5),
      v(8.5, 4, 16, 3),
      h(4.75, 19, 7.5),
      h(12.75, 11, 9.5),
      v(17.5, 10, 10),
      h(14.25, 19, 6.5),
    ],
    r(3, 5, 11, 4, 1) + r(14, 11, 7, 3, 1),
  ),
  type(
    'line-height',
    'line spacing leading jarak baris spasi',
    'M5 3v18M2.5 5.5 5 3l2.5 2.5M2.5 18.5 5 21l2.5-2.5M11 4h10M11 9h7M11 15h10M11 20h7',
    [
      v(5, 3, 18, 2),
      'M1.5 6q0-.5.5-1l2-2.5q1-1.25 2 0L8 5q1 1.5-.5 1.5h-5Q1.5 6.5 1.5 6ZM1.5 18q0 .5.5 1l2 2.5q1 1.25 2 0L8 19q1-1.5-.5-1.5h-5q-1 0-1 .5Z',
      h(10, 4, 12),
      h(10, 9, 9),
      h(10, 15, 12),
      h(10, 20, 9),
    ],
    r(11, 4, 7, 5, 1) + r(11, 15, 7, 5, 1),
  ),
  type(
    'justify',
    'paragraph alignment paragraf rata kanan kiri penuh',
    'M3 4.5h18M3 9.5h18M3 14.5h18M3 19.5h18',
    [4.5, 9.5, 14.5, 19.5].map((y) => h(2, y, 20, 2.75)),
    h(2, 4.5, 20, 4) + h(2, 14.5, 20, 4),
  ),
  align('left', 'rata kiri', true, -1),
  align('right', 'rata kanan', true, 1),
  align('top', 'rata atas', false, -1),
  align('bottom', 'rata bawah', false, 1),
  align('center', 'horizontal tengah mendatar', true, 0),
  align('middle', 'vertical tengah tegak', false, 0),
  layout('columns', 'split vertical dua kolom', [3, 3, 7.5, 18], [13.5, 3, 7.5, 18]),
  layout('rows', 'split horizontal dua baris', [3, 3, 18, 7.5], [3, 13.5, 18, 7.5]),
  layout('sidebar', 'menu left bilah samping kiri', [3, 3, 5, 18], [11, 3, 10, 18]),
  layout('header', 'navigation navbar navigasi kepala halaman', [3, 3, 18, 5], [3, 11, 18, 10]),
  layout(
    'dashboard',
    'cards widgets dasbor kartu',
    [3, 3, 8, 11],
    [14, 3, 7, 6],
    [3, 17, 8, 4],
    [14, 12, 7, 9],
  ),
  layout(
    'masonry',
    'gallery tiles galeri susun',
    [3, 3, 10, 6],
    [16, 3, 5, 6],
    [3, 12, 5, 9],
    [11, 12, 10, 9],
  ),
  layout(
    'feed',
    'news article list artikel berita daftar',
    [3, 3, 5, 5],
    [11, 3, 10, 5],
    [3, 11, 5, 10],
    [11, 11, 10, 10],
  ),
  layout('split', 'editor workspace ruang kerja terbagi', [3, 3, 8, 18], [14, 3, 7, 7.5], [14, 13.5, 7, 7.5]),
  design(
    'transform',
    'bounding box resize handles ubah ukuran pegangan seleksi',
    handles.map(([x, y]) => r(x - 2, y - 2, 4, 4, 1)).join('') + 'M7 5h10M7 19h10M5 7v10M19 7v10',
    [
      r(4, 4, 16, 16, 1) + r(6, 6, 12, 12, 1),
      ...handles.map(([x, y]) => r(x - 2.75, y - 2.75, 5.5, 5.5, 1.5)),
    ],
    r(5, 5, 14, 14),
  ),
  design(
    'flip-vertical',
    'mirror reflect up down cermin balik vertikal atas bawah',
    mirror + axis,
    [mirror, h(2, 12, 20)],
    'M5 3h14q1 0 .5 1L16 8.5H8L4.5 4Q4 3 5 3Z',
  ),
  design(
    'blend',
    'overlap mix merge color tumpang tindih campur warna',
    blend,
    c(9, 15, 7) + c(15, 9, 7),
    blend,
  ),
  design(
    'opacity',
    'alpha transparency translucent transparansi tembus pandang tetes',
    droplet + 'M12 2.5v19',
    droplet + 'M13 7q4.75 5 4.75 7a5.75 5.75 0 0 1-4.75 5.66Z',
    'M12 2.5C10 6 4.5 10.5 4.5 14a7.5 7.5 0 0 0 7.5 7.5Z',
  ),
  design(
    'sticker',
    'decal label paper corner stiker kertas tempel sudut',
    sheet + curl,
    'M3 7q0-4 4-4h10q4 0 4 4v5h-4q-5 0-5 5v4H7q-4 0-4-4ZM14 21v-4q0-3 3-3h4q-1.25 4.5-7 7Z',
    curl + 'Q19.5 19.5 13 21Z',
  ),
  design(
    'pencil',
    'draw sketch write pensil tulis sketsa gambar',
    pen + 'M13.5 6 18 10.5M4.5 15 9 19.5',
    'M3 21l1.5-6L13 6.5l4.5 4.5L9 19.5ZM14.5 5l2-2q1.5-1.5 3 0L21 4.5q1.5 1.5 0 3l-2 2Z',
    'M4.5 15 13.5 6 18 10.5 9 19.5Z',
  ),
  design(
    'corner-radius',
    'border curve smooth rounded melengkung radius sudut lengkung',
    'M3 3h6Q21 3 21 15v6M3 9v3M3 18v3h3M12 21h3',
    [
      'M3 1.75H9Q22.25 1.75 22.25 15v6a1.25 1.25 0 0 1-2.5 0v-6Q19.75 4.25 9 4.25H3a1.25 1.25 0 0 1 0-2.5Z',
      v(3, 8, 5),
      v(3, 17, 5),
      h(2, 21, 5),
      h(11, 21, 5),
    ],
    'M9 3Q21 3 21 15H9Z',
  ),
  design(
    'text-box',
    'input field type tool ketik kotak teks',
    r(2.5, 3, 19, 18, 3) + 'M8 8h8M12 8v8M10 16h4',
    r(1.75, 2.25, 20.5, 19.5, 3.75) +
      'M8 7h8a1 1 0 0 1 0 2h-3v6h1a1 1 0 0 1 0 2h-4a1 1 0 0 1 0-2h1V9H8a1 1 0 0 1 0-2Z',
    r(2.5, 3, 19, 18, 3),
  ),
];
