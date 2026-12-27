import { c, r, icon } from '../draw.mjs';
const design = (id, ...parts) => icon(id, 'design', ...parts);

const nib = 'M3 3 16 6.25 19 13 13 19 6.25 16Z';
const cuff = 'M13 19 15 21Q16 22 17 21L21 17Q22 16 21 15L19 13Z';
const points = r(2.5, 13.5, 4.5, 4.5, 1) + r(17, 13.5, 4.5, 4.5, 1);
const handle = r(10, 4, 4, 4, 1);
const dots = c(3.25, 6, 1.375) + c(20.75, 6, 1.375);
const bristles = 'M2.5 20.5C5.9 18 3.2 13.75 8 13.5Q12.5 14 10.3 18.5Q8.35 22 2.5 20.5Z';
const brush = 'M8 13.5Q11.25 7.75 18.6 3.25C20.8 1.9 22.1 3.2 20.75 5.4Q16.25 12.75 10.5 16Z';
const swatch = r(3, 3, 7, 18, 2);
const fan = 'M10 10.5 15.25 5.25Q16.25 4.25 17.25 5.25L20 8Q21 9 20 10L10 20';
const swatchBase = 'M16 14H19.5Q21 14 21 16V19Q21 21 19.5 21H6.5';
const pipette =
  'M5 13.5 12.25 6.25 17.75 11.75 10.5 19Q9.45 20.05 7.25 19.75L4.5 21Q2.25 22 3 19.5L4.25 16.75Q3.95 14.55 5 13.5Z';
const bulb = 'M14 8 18 4A2.1 2.1 0 1 1 21 7L17 11Z';
const frame = 'M7.5 3V21M16.5 3V21M3 7.5H21M3 16.5H21';
const board = r(2.5, 5, 19, 14, 2.75);
const accents = 'M6.25 8.75H9.25M6.25 8.75V11.75M17.75 15.25H14.75M17.75 15.25V12.25';
const align = (position, label, keyword) => {
  const widths = [18, 12, 16, 9];
  const lines = widths.map((width, i) => [3 + (18 - width) * position, 4.5 + 5 * i, width]);
  return design(
    'align-' + label,
    'rata ' + keyword + ' teks susunan paragraf perataan tata letak text paragraph alignment layout',
    lines.map(([x, y, w]) => 'M' + x + ' ' + y + 'h' + w).join(''),
    lines.map(([x, y, w]) => r(x - 1.125, y - 1.25, w + 2.25, 2.5, 1.25)),
    lines.filter((_, i) => i % 2 === 0).map(([x, y, w]) => r(x - 1, y - 2, w + 2, 4, 2)),
  );
};
const mirrorLeft = 'M3 18.5V5.5Q3 4.5 4 5L8.5 8V16L4 19Q3 19.5 3 18.5Z';
const mirrorRight = 'M21 18.5V5.5Q21 4.5 20 5L15.5 8V16L20 19Q21 19.5 21 18.5Z';
const circle = c(12, 12, 9.25);
const half = 'M12 2.75A9.25 9.25 0 0 1 12 21.25Z';
const shades = [0, 1, 2]
  .flatMap((i) => [0, 1, 2, 3].map((j) => c(10 + 3.75 * i, 6.75 + 3.5 * j, 1.375 - 0.375 * i)))
  .join('');
const pointer =
  'M3 4.5Q2.5 2.5 4.5 3L20.25 9.75Q22.25 10.75 20 11.5L14.75 13.25 20.35 18.85Q21 19.5 20.35 20.15L19.15 21.35Q18.5 22 17.85 21.35L12.35 15.85 10.5 20.5Q9.75 22.5 9 20.5Z';
const hex =
  'M10.5 3Q12 2 13.5 3L19.5 6.5Q21 7.4 21 9V15Q21 16.6 19.5 17.5L13.5 21Q12 22 10.5 21L4.5 17.5Q3 16.6 3 15V9Q3 7.4 4.5 6.5Z';
const facets = 'M12 2.5V12L20.65 16.9M12 12 3.35 16.9';
const triangle = 'M11.2 3.25Q12 1.75 12.8 3.25L16.5 9.5Q17 10.5 15.75 10.5H8.25Q7 10.5 7.5 9.5Z';
const square = r(3, 13.75, 7, 7, 1.25);
const blade = 'M8.5 8.5 20.5 20.5M8.5 15.5 20.5 3.5';
const eyes = (radius) => c(6, 6.5, radius) + c(6, 17.5, radius);
const bucket =
  'M3.25 11.25 10.25 4.25 18.75 12.75 11.75 19.75Q10 21.5 8.25 19.75L3.25 14.75Q1.5 13 3.25 11.25Z';
const spill = 'M3 12.75H18.75L11.75 19.75Q10 21.5 8.25 19.75L3.25 14.75Q2.5 14 3 12.75Z';
const paint = 'M20 16.25Q24 21.25 20 21.25Q16 21.25 20 16.25Z';
const diamond = (x, y, size) =>
  'M' +
  x +
  ' ' +
  (y - size) +
  'l' +
  size +
  ' ' +
  size +
  '-' +
  size +
  ' ' +
  size +
  '-' +
  size +
  '-' +
  size +
  'Z';
const diamonds = (size) =>
  [
    [12, 6],
    [6, 12],
    [18, 12],
    [12, 18],
  ].map(([x, y]) => diamond(x, y, size));
export default [
  design(
    'pen-tool',
    'alat pena ujung pulpen gambar kurva ilustrasi desain nib fountain bezier path draw vector',
    nib + cuff + 'M3 3 9.5 9.5' + c(11, 11, 2.125),
    [
      nib + c(11, 11, 2.375) + 'M3 3 5 3.5 10.5 9 9 10.5 3.5 5Z',
      'M14 20 20 14 21.75 15.75Q22.5 16.5 21.75 17.25L17.25 21.75Q16.5 22.5 15.75 21.75Z',
    ],
    nib + c(11, 11, 2.125),
  ),
  design(
    'vector',
    'vektor simpul garis kurva titik jangkar kendali bezier path nodes drawing anchor handles curve',
    points + handle + 'M4 6H10M14 6H20M4.75 13.5Q5 7.5 10 6.5M14 6.5Q19 7.5 19.25 13.5',
    [
      r(3, 5, 18, 2, 1),
      c(3.25, 6, 1.875),
      c(20.75, 6, 1.875),
      r(9.25, 3.25, 5.5, 5.5, 1.25),
      'M3.5 14Q4 6 11 5V7.25Q6 8 5.75 14ZM20.5 14Q20 6 13 5V7.25Q18 8 18.25 14Z',
      r(2, 13, 5.5, 5.5, 1.25),
      r(16.5, 13, 5.5, 5.5, 1.25),
    ],
    points + handle,
    dots,
  ),
  design(
    'brush',
    'kuas melukis cat lukisan menggambar pelukis sapuan paint painter art artist draw stroke illustration',
    brush + bristles + 'M11.25 9 15 12.75',
    [
      bristles,
      'M8.9 12.2 11 9.5 14.5 13 11.9 15.2Z',
      'M12.25 8.25Q19.75 1 21.25 2.75Q23 4.25 15.75 11.75Z',
    ],
    bristles + 'M8 13.5 11.25 9 15 12.75 10.5 16Z',
  ),
  design(
    'color-swatch',
    'warna contoh kartu palet sampel cat panduan paint palette shades sample hue',
    swatch + fan + swatchBase + 'M3 8H10M3 13H10M10 15.5 12.25 17.75',
    [
      swatch + c(6.5, 17.125, 1.25) + r(4, 7.5, 5, 1.75, 0.875) + r(4, 12, 5, 1.75, 0.875),
      'M11.5 10 16 5.5Q17.25 4.25 18.5 5.5L20.5 7.5Q21.75 8.75 20.5 10L11.5 19Z',
      'M17.75 15H20Q22 15 22 17V19.25Q22 21 20 21H11.75Z',
    ],
    swatch,
    c(6.5, 17.125, 1),
  ),
  design(
    'eyedropper',
    'pipet ambil warna pemilih sampel tetes ukur color picker sample dropper drop',
    pipette + bulb + 'M10.5 4.5 19.5 13.5M6 12.5H14.75',
    [
      pipette + 'M6 13 12.25 6.75 16.25 10.75 14 13Z',
      'M9.75 5.25Q9.25 3.25 11.25 3.75L14 6.5 17.75 2.75A2.5 2.5 0 1 1 21.25 6.25L17.5 10 20.25 12.75Q20.75 14.75 18.75 14.25Z',
    ],
    'M6 12.5H14.75L10.5 19Q9.45 20.05 7.25 19.75L4.5 21Q2.25 22 3 19.5L4.25 16.75Q3.95 14.55 5 13.5Z',
  ),
  design(
    'typography',
    'tipografi huruf teks jenis font ukuran tulisan text type serif typeface type size',
    'M3 8V5H15V8M9 5V19M5.5 19H12.5M14 13V11H21V13M17.5 11V19M15.5 19H19.5',
    [
      'M2 4H16V9H13.75L13 6.25H10.5V18H13V20.25H4.75V18H7.5V6.25H5L4.25 9H2Z',
      'M13 10H22V14H20V12.25H18.75V18H20.75V20.25H14.25V18H16.25V12.25H15V14H13Z',
    ],
    'M3 5H15V8H11V19H7V8H3Z',
  ),
  design(
    'frame',
    'bingkai kanvas desain kisi tata letak tanda pagar garis canvas hash layout guides grid',
    frame,
    [r(6, 2, 3, 20, 1.5), r(15, 2, 3, 20, 1.5), r(2, 6, 20, 3, 1.5), r(2, 15, 20, 3, 1.5)],
    r(7.5, 7.5, 9, 9),
  ),
  design(
    'artboard',
    'papan gambar area kerja bidang desain kanvas ukuran karya canvas drawing workspace board design',
    board + accents,
    board + 'M5.25 7.75H10.25V9.75H7.25V12.75H5.25ZM18.75 16.25H13.75V14.25H16.75V11.25H18.75Z',
    board,
  ),
  align(0, 'left', 'kiri'),
  align(0.5, 'center', 'tengah'),
  align(1, 'right', 'kanan'),
  design(
    'flip-horizontal',
    'balik cermin pantul mendatar simetri transformasi mirror reflect symmetry transform horizontal',
    mirrorLeft + mirrorRight + 'M12 2.75V6.25M12 10.25V13.75M12 17.75V21.25',
    [
      mirrorLeft,
      mirrorRight + 'M17 9 19.5 7.5V16.5L17 15Z',
      ...[2, 9, 16].map((y) => r(10.875, y, 2.25, 5.75, 1.125)),
    ],
    mirrorLeft,
  ),
  design(
    'contrast',
    'kontras gelap terang cahaya kecerahan tema hitam putih light dark theme brightness mode',
    circle + 'M12 2.75V21.25',
    c(12, 12, 10) + 'M12 4.5A7.5 7.5 0 0 0 12 19.5Z',
    'M12 2.75A9.25 9.25 0 0 0 12 21.25Z',
    half,
  ),
  design(
    'gradient',
    'gradasi warna transparansi pudar tekstur opasitas corak tint opacity fade halftone gradient',
    r(2.75, 3.5, 18.5, 17, 2.75),
    r(2, 2.75, 20, 18.5, 3.25) + shades,
    'M5.5 3.5H10V20.5H5.5Q2.75 20.5 2.75 17.75V6.25Q2.75 3.5 5.5 3.5Z',
    shades,
  ),
  design(
    'cursor',
    'kursor penunjuk tetikus klik pilih seleksi panah mouse pointer select click arrow',
    pointer,
    pointer,
    pointer,
  ),
  design(
    'polygon',
    'poligon segi enam heksagon geometri bidang bentuk ruang kubus dimensi hexagon 3d cube mesh geometry',
    hex + facets,
    hex + 'M11 3.25H13V11.4L20.5 15.55 19.5 17.4 12 13.1 4.5 17.4 3.5 15.55 11 11.4Z',
    'M12 2.5 20.75 7.5V16.9L12 21.5 3.35 16.9 12 12Z',
  ),
  design(
    'shapes',
    'bentuk bangun lingkaran persegi segitiga geometri kotak objek dasar circle square triangle geometry objects',
    triangle + square + c(17.5, 17.25, 3.75),
    [triangle, r(2, 13, 8.75, 8.75, 1.75), c(17.5, 17.25, 4.5)],
    triangle + c(17.5, 17.25, 3.75),
  ),
  design(
    'scissors',
    'gunting potong pangkas pisahkan menggunting belah potongan cut trim split snip',
    eyes(3.25) + blade,
    [
      eyes(4.25) + eyes(2.125),
      'M7.25 8.5 9 6.75 21.5 19.25Q22.75 22.75 19.5 21Z',
      'M7.25 15.5 19.5 3Q22.75 1.25 21.5 4.75L9 17.25Z',
    ],
    eyes(3.25),
  ),
  design(
    'paint-bucket',
    'ember cat isi warna tuang pewarnaan tumpah tetesan fill color tool tint spill',
    bucket + 'M3 12.75H18.75M5 2.5 11.5 9' + paint,
    [
      bucket + 'M4.75 11.75 10.25 6.25 15.75 11.75Z',
      'M4.25 3.25Q3.75 1.25 5.75 1.75L12.25 8.25Q12.75 10.25 10.75 9.75Z',
      'M19.5 15.25Q20 14.5 20.5 15.25C26.25 23.75 13.75 23.75 19.5 15.25Z',
    ],
    spill + paint,
  ),
  design(
    'component',
    'komponen simbol elemen desain antarmuka sistem berlian perpustakaan varian design system library diamond symbol variant ui',
    diamonds(3.5),
    diamonds(4.375),
    [diamond(12, 6, 3.5), diamond(12, 18, 3.5)],
  ),
];
