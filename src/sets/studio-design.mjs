import { c, r, icon } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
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
    return vertical ? r(start, p, length, 5, 2.25) : r(p, start, 5, length, 2.25);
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
    panes.map(([x, y, w, t]) => r(x, y, w, t, 2.5)).join(''),
    panes.map(([x, y, w, t]) => r(x - 0.625, y - 0.625, w + 1.25, t + 1.25, 3.125)),
    r(...panes[0], 2.5),
  );
const upper = 'M2.5 19L7.55 6.15Q8 5 8.45 6.15L13.5 19M4.47 14H11.53';
const cap =
  'M1.5 18.5L6.75 4.5Q8 2.5 9.25 4.5L14.5 18.5A1.25 1.25 0 0 1 12.1 19.3L10.96 16.04Q10.6 15 9.5 15H6.5Q5.4 15 5.04 16.04L3.9 19.3A1.25 1.25 0 0 1 1.5 18.5ZM7.52 12.5H8.48Q9.7 12.5 9.29 11.35L8.42 8.91Q8 7.75 7.58 8.91L6.71 11.35Q6.3 12.5 7.52 12.5Z';
const axis = 'M3 12h18';
const handles = [
  [5, 5],
  [19, 5],
  [19, 19],
  [5, 19],
];
const mirror = 'M6 3H18Q21 3 19 5.25L16.75 8Q16 8.75 14.5 8.75H9.5Q8 8.75 7.25 8L5 5.25Q3 3 6 3ZM6 21H18Q21 21 19 18.75L16.75 16Q16 15.25 14.5 15.25H9.5Q8 15.25 7.25 16L5 18.75Q3 21 6 21Z';
const sheet = 'M3 7.95Q3 3 7.95 3H16.05Q21 3 21 7.95V12Q21 14.5 18.5 17L17 18.5Q14.5 21 12 21H7.95Q3 21 3 16.05Z';
const curl = 'M13 20.9V17.95Q13 13 17.95 13H20.9';
// Separate translucent discs darken the overlap where the colors mix.
const blend = [c(9, 15, 6.75), c(15, 9, 6.75)];
const droplet = 'M11.29 3.6C8.94 6.91 4.5 10.86 4.5 14A7.5 7.5 0 1 0 19.5 14C19.5 10.86 15.06 6.91 12.71 3.6Q12 2.5 11.29 3.6Z';
const pen = 'M3.3 19.8L4.5 15L15.64 3.86Q17.5 1.85 19.36 3.86L20.14 4.64Q22.15 6.5 20.14 8.36L9 19.5L4.2 20.7Q3 21 3.3 19.8Z';
export default [
  type(
    'bold',
    'bold weight tebal format',
    'M5.9 12H14.5A4.55 4.55 0 0 0 14.5 2.9H8Q5.9 2.9 5.9 5V19Q5.9 21.1 8 21.1H15.4A4.55 4.55 0 0 0 15.4 12H14.5',
    'M5 4.95Q5 2 7.95 2H14A6 6 0 0 1 18.5 12A5.5 5.5 0 0 1 15 22H7.95Q5 22 5 19.05ZM9 7.1V8.9Q9 10 10.1 10H14A2 2 0 0 0 14 6H10.1Q9 6 9 7.1ZM9 15.1V16.9Q9 18 10.1 18H15A2 2 0 0 0 15 14H10.1Q9 14 9 15.1Z',
    'M8.1 12H15A4 4 0 0 1 15 20H8.1Q7 20 7 18.9V13.1Q7 12 8.1 12Z',
  ),
  type(
    'italic',
    'italic slant miring format',
    'M9.4 3.4h11.2M3.4 20.6h11.2M15 3.4L9 20.6',
    [h(8.5, 4, 13, 3), h(2.5, 20, 13, 3), diagonal(14.8, 4.65, 9.2, 19.35, 2)],
    'M12.6 4H13.77Q15 4 14.57 5.15L9.39 18.97Q9 20 7.9 20H6.73Q5.5 20 5.93 18.85L11.11 5.03Q11.5 4 12.6 4Z',
  ),
  type(
    'underline',
    'underline emphasis garis bawah',
    'M5.5 3v6.5a6.5 6.5 0 0 0 13 0V3M5 20.25Q12 22.25 19 20.25',
    [
      'M4.5 3.5a1.5 1.5 0 1 1 3 0V10a4.5 4.5 0 1 0 9 0V3.5a1.5 1.5 0 1 1 3 0V10a7.5 7.5 0 1 1-15 0Z',
      'M4.75 19Q12 20.75 19.25 19a1.25 1.25 0 0 1 .5 2.5Q12 23.5 4.25 21.5A1.25 1.25 0 0 1 4.75 19Z',
    ],
    'M5.5 9.5a6.5 6.5 0 0 0 13 0Q12 13 5.5 9.5Z',
  ),
  type(
    'strikethrough',
    'strike delete coret hapus',
    'M17.5 6.5C15.89 0.61 6 1.6 6 7Q5.76 10.04 12 12Q18.24 13.96 18 17C18 22.4 8.11 23.38 6 16M3 12H21',
    [
      'M19 6Q19.5 8 16.5 7C14.88 3.22 7.5 4.03 7.5 7C7.5 11.32 19.5 10.1 19.5 17C19.5 24.15 6.86 25.13 4.5 17.25A1.4 1.4 0 0 1 7.25 16.5C8.87 21.09 16.5 20.24 16.5 17C16.5 12.68 4.5 13.9 4.5 7C4.5 0.6 16.36 -1.13 19 6Z',
      h(1.75, 12, 20.5),
    ],
    'M12 12Q18.24 13.96 18 17C18 21.75 8.98 22.89 6.36 17Q6 16 6.92 15.39Z',
  ),
  type(
    'case',
    'uppercase lowercase kapital kecil besar',
    upper + c(18.5, 16, 3) + 'M21.5 13v6',
    [cap, c(18.5, 16, 4) + c(18.5, 16, 2), v(21.5, 12, 8, 2)],
    c(18.5, 16, 3),
  ),
  type(
    'size',
    'resize increase decrease besar kecil ukuran',
    'M3 5h11M8.5 5v14M5.5 19h6M14 10h7M17.5 10v9M15 19h5',
    [
      h(1.75, 5, 13.5),
      v(8.5, 4, 16, 3),
      h(4.75, 19, 7.5),
      h(12.75, 10, 9.5),
      v(17.5, 10, 10),
      h(14.25, 19, 6.5),
    ],
    r(3, 5, 11, 4, 1.625) + r(14, 11, 7, 3, 1),
  ),
  type(
    'line-height',
    'line spacing leading jarak baris spasi',
    'M5 3.5V20.5M2.5 5.5L4.22 3.78Q5 3 5.78 3.78L7.5 5.5M2.5 18.5L4.22 20.22Q5 21 5.78 20.22L7.5 18.5M11 4H21M11 9H18M11 15H21M11 20H18',
    [
      v(5, 3, 18, 2),
      'M1.5 6q0-.5.5-1l2-2.5q1-1.25 2 0L8 5q1 1.5-.5 1.5h-5Q1.5 6.5 1.5 6ZM1.5 18q0 .5.5 1l2 2.5q1 1.25 2 0L8 19q1-1.5-.5-1.5h-5q-1 0-1 .5Z',
      h(10, 4, 12),
      h(10, 9, 8.25),
      h(10, 15, 12),
      h(10, 20, 9),
    ],
    r(11, 4, 7, 5, 1.625) + r(11, 15, 7, 5, 1.625),
  ),
  type(
    'justify',
    'paragraph alignment paragraf rata kanan kiri penuh',
    'M3.5 4.5h17M3.5 9.5h17M3.5 14.5h17M3.5 19.5h17',
    [4.5, 9.5, 14.5, 19.5].map((y) => h(2, y, 20, 2.5)),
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
    handles.map(([x, y]) => r(x - 2, y - 2, 4, 4, 1.75)).join('') + 'M7 5h10M7 19h10M5 7v10M19 7v10',
    [
      r(4, 4, 16, 16, 2.25) + r(6, 6, 12, 12, 2.25),
      ...handles.map(([x, y]) => panel(x - 2.9, y - 2.9, 5.8, 5.8, 2.65)),
    ],
    'M7 5H17V5.25A1.75 1.75 0 0 0 18.75 7H19V17H18.75A1.75 1.75 0 0 0 17 18.75V19H7V18.75A1.75 1.75 0 0 0 5.25 17H5V7H5.25A1.75 1.75 0 0 0 7 5.25Z',
  ),
  design(
    'flip-vertical',
    'mirror reflect up down cermin balik vertikal atas bawah',
    mirror + axis,
    [mirror, h(2, 12, 20)],
    mirror.slice(0, mirror.indexOf('Z') + 1),
  ),
  design(
    'blend',
    'overlap mix merge color tumpang tindih campur warna',
    blend,
    c(9, 15, 7.25) + c(15, 9, 7.25),
    blend,
  ),
  design(
    'opacity',
    'alpha transparency translucent transparansi tembus pandang tetes',
    droplet + 'M12 3.05V21.5',
    droplet + 'M13.81 7.87Q17.75 12.18 17.75 14A5.75 5.75 0 0 1 13 19.66V8.23Q13 7 13.81 7.87Z',
    'M11.29 3.6C8.94 6.91 4.5 10.86 4.5 14A7.5 7.5 0 0 0 12 21.5V3.05Q11.645 3.05 11.29 3.6Z',
  ),
  design(
    'sticker',
    'decal label paper corner stiker kertas tempel sudut',
    sheet + curl,
    'M3 7.95Q3 3 7.95 3H16.05Q21 3 21 7.95V11.11Q21 12 20.16 12H17.95Q12 12 12 17.95V20.16Q12 21 11.11 21H7.95Q3 21 3 16.05ZM14 20.06V17.95Q14 14 17.95 14H20.16Q21 14 20.64 15.03Q19.25 18.38 15.09 20.49Q14 21 14 20.06Z',
    curl + 'Q20.5 15 18.5 17L17 18.5Q15 20.5 13 20.9Z',
  ),
  design(
    'pencil',
    'draw sketch write pensil tulis sketsa gambar',
    pen + 'M13.5 6 18 10.5M4.5 15 9 19.5',
    'M3.3 19.8L4.5 15L12.22 7.28Q13 6.5 13.78 7.28L16.72 10.22Q17.5 11 16.72 11.78L9 19.5L4.2 20.7Q3 21 3.3 19.8ZM15.09 4.41L16.14 3.36Q18 1.35 19.86 3.36L20.64 4.14Q22.65 6 20.64 7.86L19.59 8.91Q19 9.5 18.28 8.78L15.22 5.72Q14.5 5 15.09 4.41Z',
    'M5.28 14.22L12.72 6.78Q13.5 6 14.28 6.78L17.22 9.72Q18 10.5 17.22 11.28L9.78 18.72Q9 19.5 8.22 18.72L5.28 15.78Q4.5 15 5.28 14.22Z',
  ),
  design(
    'corner-radius',
    'border curve smooth rounded melengkung radius sudut lengkung',
    'M3 3H8.05Q21 3 21 15.95V21M3 9V12M3 18V19.92Q3 21 4.08 21H6M12 21H15',
    [
      'M3 1.75H8.05Q22.25 1.75 22.25 15.95V21A1.25 1.25 0 0 1 19.75 21V15.95Q19.75 4.25 8.05 4.25H3A1.25 1.25 0 0 1 3 1.75Z',
      v(3, 8, 5),
      v(3, 17, 5),
      h(2, 21, 5),
      h(11, 21, 5),
    ],
    'M10.07 3.03Q20.48 3.52 20.97 13.93Q21 15 19.9 15H10.1Q9 15 9 13.9V4.1Q9 3 10.07 3.03Z',
  ),
  design(
    'text-box',
    'input field type tool ketik kotak teks',
    r(2.5, 3, 19, 18, 4.25) + 'M8 8h8M12 8v8M10 16h4',
    r(1.75, 2.25, 20.5, 19.5, 5) +
      'M8 7H16A1 1 0 0 1 16 9H14.08Q13 9 13 10.08V15H14A1 1 0 0 1 14 17H10A1 1 0 0 1 10 15H11V10.08Q11 9 9.92 9H8A1 1 0 0 1 8 7Z',
    r(2.5, 3, 19, 18, 4.25),
  ),
];
