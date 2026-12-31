import { c, r, icon } from '../draw.mjs';
const design = (id, ...parts) => icon(id, 'design', ...parts);

const nib = 'M4.2 3.3L16 6.25L18.55 11.99Q19 13 18.22 13.78L13.78 18.22Q13 19 11.99 18.55L6.25 16L3.3 4.2Q3 3 4.2 3.3Z';
const cuff = 'M13.55 19.55L14.52 20.52Q16 22 17.48 20.52L20.52 17.48Q22 16 20.52 14.52L19.55 13.55Q19 13 18.28 13.72L13.72 18.28Q13 19 13.55 19.55Z';
const points = r(2.5, 13.5, 4.5, 4.5, 1.625) + r(17, 13.5, 4.5, 4.5, 1.625);
const handle = r(10, 4, 4, 4, 1.625);
const dots = c(3.25, 6, 1.5) + c(20.75, 6, 1.5);
const bristles = 'M3.33 19.73C5.45 17.21 3.67 13.73 8 13.5Q12.77 13.84 10.3 18.5Q8.55 21.64 3.65 20.75Q2.5 20.5 3.33 19.73Z';
const brush = 'M8.57 12.55Q11.86 7.38 18.6 3.25C20.98 1.79 22.21 3.02 20.75 5.4Q16.62 12.14 11.45 15.43Q10.5 16 9.72 15.22L8.78 14.28Q8 13.5 8.57 12.55Z';
const swatch = r(3, 3, 7, 18, 2.875);
const fan = 'M10 10.5L14.65 5.85Q16.25 4.25 17.85 5.85L19.02 7.02Q20.62 8.62 19.02 10.22L9.52 19.72';
const swatchBase = 'M15.24 14H19.5Q21 14 21 16V19Q21 21 19.5 21H6.5';
const pipette =
  'M5 13.5L11.47 7.03Q12.25 6.25 13.03 7.03L16.97 10.97Q17.75 11.75 16.97 12.53L10.5 19Q9.45 20.05 7.25 19.75L4.5 21Q2.25 22 3 19.5L4.25 16.75Q3.95 14.55 5 13.5Z';
const bulb = 'M14.78 7.22L18 4A2.1 2.1 0 1 1 21 7L17.78 10.22Q17 11 16.22 10.22L14.78 8.78Q14 8 14.78 7.22Z';
const frame = 'M7 3V21M17 3V21M3 7H21M3 17H21';
const board = r(2.5, 5, 19, 14, 4);
const accents = 'M6.25 8.75H9.25M6.25 8.75V11.75M17.75 15.25H14.75M17.75 15.25V12.25';
const align = (position, label, keyword) => {
  const widths = [18, 11, 16, 10.5];
  const lines = widths.map((width, i) => [3 + (18 - width) * position, 4.5 + 5 * i, width]);
  return design(
    'align-' + label,
    'rata ' + keyword + ' teks susunan paragraf perataan tata letak text paragraph alignment layout',
    lines.map(([x, y, w]) => 'M' + x + ' ' + y + 'h' + w).join(''),
    lines.map(([x, y, w]) => r(x - 1.125, y - 1.25, w + 2.25, 2.5, 1.25)),
    lines.filter((_, i) => i % 2 === 0).map(([x, y, w]) => r(x - 1, y - 2, w + 2, 4, 2)),
  );
};
const mirrorLeft = 'M3 18.5V5.5Q3 4.5 4 5L7.58 7.39Q8.5 8 8.5 9.1V14.9Q8.5 16 7.58 16.61L4 19Q3 19.5 3 18.5Z';
const mirrorRight = 'M21 18.5V5.5Q21 4.5 20 5L16.42 7.39Q15.5 8 15.5 9.1V14.9Q15.5 16 16.42 16.61L20 19Q21 19.5 21 18.5Z';
const circle = c(12, 12, 9.75);
const half = 'M12 2.25A9.75 9.75 0 0 1 12 21.75Z';
const shades = [0, 1, 2]
  .flatMap((i) => [0, 1, 2, 3].map((j) => c(10 + 3.75 * i, 6.75 + 3.5 * j, 1.375 - 0.375 * i)))
  .join('');
const pointer =
  'M3 4.5Q2.5 2.5 4.5 3L20.25 9.75Q22.25 10.75 20 11.5L15.92 12.86Q14.75 13.25 15.58 14.08L20.06 18.56Q21 19.5 20.06 20.44L19.44 21.06Q18.5 22 17.56 21.06L13.18 16.68Q12.35 15.85 11.89 16.99L10.5 20.5Q9.75 22.5 9 20.5Z';
const hex =
  'M10.5 3Q12 2 13.5 3L19.5 6.5Q21 7.4 21 9V15Q21 16.6 19.5 17.5L13.5 21Q12 22 10.5 21L4.5 17.5Q3 16.6 3 15V9Q3 7.4 4.5 6.5Z';
const facets = 'M12 2.5V10.9Q12 12 12.96 12.54L20.4 16.73M12.22 11.87L3.6 16.73';
const triangle = 'M11.2 3.25Q12 1.75 12.8 3.25L16.5 9.5Q17 10.5 15.75 10.5H8.25Q7 10.5 7.5 9.5Z';
const square = r(3, 13.75, 7, 7, 2.125);
const blade = 'M8.73 8.73L20.5 20.5M8.73 15.27L20.5 3.5';
const eyes = (radius) => c(6, 6.5, radius) + c(6, 17.5, radius);
const bucket =
  'M3.92 10.58L9.55 4.95Q10.25 4.25 11.03 5.03L17.97 11.97Q18.75 12.75 18.05 13.45L12.42 19.08Q10 21.69 7.58 19.08L3.92 15.42Q1.31 13 3.92 10.58Z';
const bucketFill = 'M3.28 9.94L8.92 4.32Q10.25 3 11.67 4.39L18.61 11.33Q20 12.75 18.68 14.08L13.06 19.72Q10 22.85 6.94 19.72L3.28 16.06Q.15 13 3.28 9.94Z';
const dropFill = 'M19.1 16.2Q20 15.3 20.9 16.2C22 17.45 22.9 18.4 22.9 19.45C22.9 23.05 17.1 23.05 17.1 19.45C17.1 18.4 18 17.45 19.1 16.2Z';
const paint = 'M20.63 17.07Q23.66 21.25 20 21.25Q16.34 21.25 19.37 17.07Q20 16.25 20.63 17.07Z';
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
    nib + cuff + 'M3.39 3.39L9.31 9.31' + c(11, 11, 2.375),
    [
      'M5.25 3.5L15 6Q16 6.25 16.5 7.5L18.5 12Q19 13 18.25 13.75L13.75 18.25Q13 19 12 18.5L7.5 16.5Q6.25 16 6 15L3.5 5.25L8.5 10.25A2.6 2.6 0 1 0 10.25 8.5Z',
      'M14.63 19.37L19.37 14.63Q20 14 20.48 14.48L21.33 15.33Q22.5 16.5 21.33 17.67L17.67 21.33Q16.5 22.5 15.33 21.33L14.48 20.48Q14 20 14.63 19.37Z',
    ],
    nib + c(11, 11, 2.375),
  ),
  design(
    'vector',
    'vektor simpul garis kurva titik jangkar kendali bezier path nodes drawing anchor handles curve',
    points + handle + 'M4 6H10M14 6H20M4.75 13.5Q4.81 7.3 10 6.5M14 6.5Q19.19 7.3 19.25 13.5',
    [
      r(3, 5, 18, 2, 1),
      c(3.25, 6, 2.125),
      c(20.75, 6, 2.125),
      r(9.25, 3.25, 5.5, 5.5, 1.875),
      'M3.57 13.21Q4.31 6.39 10.22 5.14Q11 5 11 5.81V6.44Q11 7.25 10.23 7.4Q6.29 8.4 5.81 13.21Q5.75 14 4.94 14H4.31Q3.5 14 3.57 13.21ZM20.43 13.21Q19.69 6.39 13.78 5.14Q13 5 13 5.81V6.44Q13 7.25 13.77 7.4Q17.71 8.4 18.19 13.21Q18.25 14 19.06 14H19.69Q20.5 14 20.43 13.21Z',
      r(2, 13, 5.5, 5.5, 1.875),
      r(16.5, 13, 5.5, 5.5, 1.875),
    ],
    points + handle,
    dots,
  ),
  design(
    'brush',
    'kuas melukis cat lukisan menggambar pelukis sapuan paint painter art artist draw stroke illustration',
    brush + bristles + 'M11.31 9.06L14.94 12.69',
    [
      bristles,
      'M9.58 11.33L10.32 10.37Q11 9.5 11.78 10.28L13.72 12.22Q14.5 13 13.66 13.71L12.74 14.49Q11.9 15.2 11.12 14.42L9.68 12.98Q8.9 12.2 9.58 11.33Z',
      'M13.02 7.51Q19.83 1.09 21.25 2.75Q22.91 4.17 16.49 10.98Q15.75 11.75 14.97 10.97L13.03 9.03Q12.25 8.25 13.02 7.51Z',
    ],
    bristles + 'M8.64 12.61L10.61 9.89Q11.25 9 12.03 9.78L14.22 11.97Q15 12.75 14.11 13.39L11.39 15.36Q10.5 16 9.72 15.22L8.78 14.28Q8 13.5 8.64 12.61Z',
  ),
  design(
    'color-swatch',
    'warna contoh kartu palet sampel cat panduan paint palette shades sample hue',
    swatch + fan + swatchBase + 'M3 8H10M3 13H10M10 15.5L11.87 17.37',
    [
      swatch + c(6.5, 17.125, 1.375) + r(4, 7.5, 5, 1.75, 0.875) + r(4, 12, 5, 1.75, 0.875),
      'M11.5 10L15.52 5.98Q17.25 4.25 18.98 5.98L20.02 7.02Q21.75 8.75 20.02 10.48L12.32 18.18Q11.5 19 11.5 17.77Z',
      'M17.75 15H19.46Q22 15 22 17.54V19.25Q22 21 20 21H12.98Q11.75 21 12.62 20.13Z',
    ],
    swatch,
    c(6.5, 17.125, 1.125),
  ),
  design(
    'eyedropper',
    'pipet ambil warna pemilih sampel tetes ukur color picker sample dropper drop',
    pipette + bulb + 'M10.5 4.5 19.5 13.5M6 12.5H14.75',
    [
      pipette + 'M8.87 12.13L11.72 9.28Q12.5 8.5 13.28 9.28L14.96 10.96Q15.5 11.5 14.96 12.04L14 13H9.23Q8 13 8.87 12.13Z',
      'M9.75 5.25Q9.25 3.25 11.25 3.75L13.22 5.72Q14 6.5 14.78 5.72L17.75 2.75A2.5 2.5 0 1 1 21.25 6.25L18.28 9.22Q17.5 10 18.28 10.78L20.25 12.75Q20.75 14.75 18.75 14.25Z',
    ],
    'M6 12.5H13.52Q14.75 12.5 14.08 13.53L10.5 19Q9.45 20.05 7.25 19.75L4.5 21Q2.25 22 3 19.5L4.25 16.75Q3.95 14.55 5 13.5Z',
  ),
  design(
    'typography',
    'tipografi huruf teks jenis font ukuran tulisan text type serif typeface type size',
    'M3 8V6.08Q3 5 4.08 5H13.92Q15 5 15 6.08V8M9 5V19M5.5 19H12.5M14 13V11.72Q14 11 14.72 11H20.28Q21 11 21 11.72V13M17.5 11V19M15.5 19H19.5',
    [
      'M3.1 4H14.9Q16 4 16 5.1V8.19Q16 9 15.19 9H14.56Q13.75 9 13.54 8.22L13.24 7.12Q13 6.25 12.1 6.25H11.4Q10.5 6.25 10.5 7.15V17.1Q10.5 18 11.4 18H12.19Q13 18 13 18.81V19.44Q13 20.25 12.19 20.25H5.56Q4.75 20.25 4.75 19.44V18.81Q4.75 18 5.56 18H6.51Q7.5 18 7.5 17.01V7.15Q7.5 6.25 6.6 6.25H5.9Q5 6.25 4.76 7.12L4.46 8.22Q4.25 9 3.44 9H2.81Q2 9 2 8.19V5.1Q2 4 3.1 4Z',
      'M14.1 10H20.9Q22 10 22 11.1V13.28Q22 14 21.28 14H20.63Q20 14 20 13.37V12.25H18.75V17.28Q18.75 18 19.47 18H20.03Q20.75 18 20.75 18.72V19.44Q20.75 20.25 19.94 20.25H15.06Q14.25 20.25 14.25 19.44V18.72Q14.25 18 14.97 18H15.53Q16.25 18 16.25 17.28V12.25H15V13.37Q15 14 14.37 14H13.72Q13 14 13 13.28V11.1Q13 10 14.1 10Z',
    ],
    'M4.08 5H13.92Q15 5 15 6.08V6.92Q15 8 13.92 8H12.1Q11 8 11 9.1V17.9Q11 19 9.9 19H8.1Q7 19 7 17.9V9.1Q7 8 5.9 8H4.08Q3 8 3 6.92V6.08Q3 5 4.08 5Z',
  ),
  design(
    'frame',
    'bingkai kanvas desain kisi tata letak tanda pagar garis canvas hash layout guides grid',
    frame,
    [r(5.5, 2, 3, 20, 1.5), r(15.5, 2, 3, 20, 1.5), r(2, 5.5, 20, 3, 1.5), r(2, 15.5, 20, 3, 1.5)],
    r(7, 7, 10, 10, 2.5),
  ),
  design(
    'artboard',
    'papan gambar area kerja bidang desain kanvas ukuran karya canvas drawing workspace board design',
    board + accents,
    board + 'M6.35 7.75H9.53Q10.25 7.75 10.25 8.47V9.03Q10.25 9.75 9.53 9.75H8.33Q7.25 9.75 7.25 10.83V12.03Q7.25 12.75 6.53 12.75H5.97Q5.25 12.75 5.25 12.03V8.85Q5.25 7.75 6.35 7.75ZM17.65 16.25H14.47Q13.75 16.25 13.75 15.53V14.97Q13.75 14.25 14.47 14.25H15.67Q16.75 14.25 16.75 13.17V11.97Q16.75 11.25 17.47 11.25H18.03Q18.75 11.25 18.75 11.97V15.15Q18.75 16.25 17.65 16.25Z',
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
      mirrorRight + 'M17.9 8.46L18.6 8.04Q19.5 7.5 19.5 8.55V15.45Q19.5 16.5 18.6 15.96L17.9 15.54Q17 15 17 13.95V10.05Q17 9 17.9 8.46Z',
      ...[2, 9, 16].map((y) => r(10.875, y, 2.25, 5.75, 1.125)),
    ],
    mirrorLeft,
  ),
  design(
    'contrast',
    'kontras gelap terang cahaya kecerahan tema hitam putih light dark theme brightness mode',
    circle + 'M12 2.25V21.75',
    c(12, 12, 10.5) + 'M12 4.5A7.5 7.5 0 0 0 12 19.5Z',
    'M12 2.25A9.75 9.75 0 0 0 12 21.75Z',
    half,
  ),
  design(
    'gradient',
    'gradasi warna transparansi pudar tekstur opasitas corak tint opacity fade halftone gradient',
    r(2.75, 3.5, 18.5, 17, 4),
    r(2, 2.75, 20, 18.5, 4.5) + shades,
    'M6.75 3.5H9.13Q10 3.5 10 4.6V19.4Q10 20.5 9.13 20.5H6.75A4 4 0 0 1 2.75 16.5V7.5A4 4 0 0 1 6.75 3.5Z',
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
    hex + 'M11.72 3.25H12.28Q13 3.25 13 3.97V10.3Q13 11.4 13.96 11.93L19.84 15.18Q20.5 15.55 20.14 16.22L19.86 16.73Q19.5 17.4 18.84 17.02L12.95 13.65Q12 13.1 11.05 13.65L5.16 17.02Q4.5 17.4 4.14 16.73L3.86 16.22Q3.5 15.55 4.16 15.18L10.04 11.93Q11 11.4 11 10.3V3.97Q11 3.25 11.72 3.25Z',
    'M13.07 3.11L19.79 6.95Q20.75 7.5 20.75 8.6V15.8Q20.75 16.9 19.78 17.41L12.97 20.99Q12 21.5 11.03 20.98L4.44 17.48Q3.35 16.9 4.42 16.29L11.04 12.54Q12 12 12 10.9V3.73Q12 2.5 13.07 3.11Z',
  ),
  design(
    'shapes',
    'bentuk bangun lingkaran persegi segitiga geometri kotak objek dasar circle square triangle geometry objects',
    triangle + square + c(17.5, 17.25, 3.75),
    [triangle, r(2, 13, 8.75, 8.75, 2.625), c(17.5, 17.25, 4.75)],
    triangle + c(17.5, 17.25, 3.75),
  ),
  design(
    'scissors',
    'gunting potong pangkas pisahkan menggunting belah potongan cut trim split snip',
    eyes(3.5) + blade,
    [
      eyes(4.25) + eyes(2.125),
      'M7.88 7.87L8.37 7.38Q9 6.75 9.63 7.38L21.5 19.25Q22.75 22.75 19.5 21L7.87 9.14Q7.25 8.5 7.88 7.87Z',
      'M7.87 14.86L19.5 3Q22.75 1.25 21.5 4.75L9.63 16.62Q9 17.25 8.37 16.62L7.88 16.13Q7.25 15.5 7.87 14.86Z',
    ],
    eyes(3.5),
  ),
  design(
    'paint-bucket',
    'ember cat isi warna tuang pewarnaan tumpah tetesan fill color tool tint spill',
    bucket + 'M2.64 12.75H18.37M5 2.5 11.5 9' + paint,
    [
      bucketFill + 'M5.62 10.88L9.47 7.03Q10.25 6.25 11.03 7.03L14.88 10.88Q15.75 11.75 14.52 11.75H5.98Q4.75 11.75 5.62 10.88Z',
      'M4.25 3.25Q3.75 1.25 5.75 1.75L12.25 8.25Q12.75 10.25 10.75 9.75Z',
      dropFill,
    ],
    bucketFill,
  ),
  design(
    'component',
    'komponen simbol elemen desain antarmuka sistem berlian perpustakaan varian design system library diamond symbol variant ui',
    diamonds(3.25),
    diamonds(4.125),
    [diamond(12, 6, 3.25), diamond(12, 18, 3.25)],
  ),
];
