import { c, r, icon } from '../draw.mjs';
import { h, v, dots, diagonal, sparkle, tick } from './studio-common.mjs';
const ai = (id, ...parts) => icon(id, 'ai', ...parts);
const frame = 'M3 8V6q0-3 3-3h2M16 3h2q3 0 3 3v2M21 16v2q0 3-3 3h-2M8 21H6q-3 0-3-3v-2';
const corners =
  'M2 8V6q0-4 4-4h2a1 1 0 0 1 0 2H6q-2 0-2 2v2a1 1 0 0 1-2 0ZM16 2h2q4 0 4 4v2a1 1 0 0 1-2 0V6q0-2-2-2h-2a1 1 0 0 1 0-2ZM22 16v2q0 4-4 4h-2a1 1 0 0 1 0-2h2q2 0 2-2v-2a1 1 0 0 1 2 0ZM8 22H6q-4 0-4-4v-2a1 1 0 0 1 2 0v2q0 2 2 2h2a1 1 0 0 1 0 2Z';
const scan = (name, terms, detail, solid, tone, ink) =>
  ai(
    'scan-' + name,
    'scanner detect pemindai pindai deteksi ' + terms,
    frame + detail,
    [corners, ...[solid].flat()],
    tone,
    ink,
  );
const eye = 'M5.5 12Q12 3.5 18.5 12Q12 20.5 5.5 12Z';
const code = r(7, 7, 3, 3, 0.5) + r(14, 7, 3, 3, 0.5) + r(7, 14, 3, 3, 0.5);
const botFace = r(3, 6.5, 18, 14, 4);
const eyes = c(8, 11.5, 1.25) + c(16, 11.5, 1.25);
const bot = (name, terms, mouth, shape, pupils = eyes) =>
  ai(
    'robot-' + name,
    'bot machine assistant mesin asisten robot ' + terms,
    botFace + 'M12 3v3.5' + mouth,
    [r(2.25, 5.75, 19.5, 15.5, 4.75) + shape + pupils, v(12, 3, 4), c(12, 3, 1.875)],
    botFace,
    c(12, 3, 1.5) + pupils,
  );
const glint = sparkle(17.5, 6.5, 4.5);
const magic = (name, terms, path, solid, shade, ink) =>
  ai(
    name + '-ai',
    'generative AI automatic kecerdasan buatan otomatis ' + terms,
    glint + path,
    [sparkle(17.5, 6.5, 5), ...[solid].flat()],
    shade,
    ink,
  );
const note = 'M4 16h6M4 11h5M4 6h5M4 21h15M14 16h5';
const monitor = 'M10 4H6q-3 0-3 3v10q0 3 3 3h12q3 0 3-3v-4';
const tablet = 'M10 3H6Q2 3 2 7v10q0 4 4 4h12q4 0 4-4v-4q0-1-1.5-.5Q12 14 11.5 4q0-1-1.5-1Z';
const pencil = 'M3 21l1-5.5 7-7 4.5 4.5-7 7Z';
const orbs = [
  [6, 6],
  [18, 6],
  [12, 18],
];
const star = sparkle(12, 12, 5);
const shell = 'M12 2.5 20.5 7v10L12 21.5 3.5 17V7Z';
const walls = 'M3.5 7 12 11.5 20.5 7M12 11.5v10';
const plane = 'M3.5 7 12 2.5 20.5 7 12 11.5Z';
const pixels = [
  [4.5, 4.5],
  [12, 4.5],
  [19.5, 4.5],
  [4.5, 12],
  [12, 12],
  [19.5, 12],
  [4.5, 19.5],
  [12, 19.5],
  [19.5, 19.5],
];
const lens = c(12, 12, 9.25);
export default [
  scan('line', 'area read garis baca', 'M3 12h18', h(1.75, 12, 20.5, 3), r(3, 6, 18, 6, 2)),
  scan(
    'barcode',
    'barcode product price kode batang produk',
    'M7 8v8M10 8v8M14 8v8M17 8v8',
    [v(6.5, 7, 10, 1.75), v(10, 7, 10, 2.5), v(14, 7, 10, 1.75), v(17.5, 7, 10, 2.25)],
    r(7, 8, 10, 8),
  ),
  scan(
    'qr',
    'code matrix kode qr pembayaran',
    code + 'M14 14h3v3',
    r(6, 6, 5, 5, 1) + r(13, 6, 5, 5, 1) + r(6, 13, 5, 5, 1) + 'M13 13h5v5h-2v-3h-3Z',
    r(7, 7, 10, 10, 0.5),
  ),
  scan(
    'text',
    'OCR character document pengenalan karakter teks dokumen',
    'M7 8h10M7 12h10M7 16h6',
    [h(6, 8, 12, 2.25), h(6, 12, 12, 2.25), h(6, 16, 8, 2.25)],
    r(7, 8, 10, 8),
  ),
  scan(
    'eye',
    'retina vision recognition iris penglihatan mata biometrik',
    eye,
    'M4.5 12Q12 1.25 19.5 12Q12 22.75 4.5 12Z' + c(12, 12, 2.75) + c(12, 12, 1.25),
    eye,
    c(12, 12, 1.75),
  ),
  scan(
    'check',
    'verification valid success berhasil verifikasi',
    tick,
    [diagonal(8, 12, 10.75, 14.75, 1.5), diagonal(10.75, 14.75, 16, 9.5, 1.5)],
    c(12, 12, 6),
  ),
  scan(
    'object',
    'recognition target benda sasaran objek identifikasi',
    'M12 6 17.5 9v6L12 18l-5.5-3V9ZM6.5 9 12 12l5.5-3M12 12v6',
    'M12 5 17.75 8.25 12 11 6.25 8.25ZM5.75 9.75l5.5 3v6l-5.5-3ZM12.75 12.75l5.5-3v6l-5.5 3Z',
    'M12 6 17.5 9 12 12 6.5 9Z',
  ),
  bot(
    'happy',
    'friendly smile senyum gembira ramah',
    'M9 15.5q3 3 6 0',
    'M8.25 16.25a1 1 0 0 1 1.5-1.5q2.25 2.25 4.5 0a1 1 0 0 1 1.5 1.5q-3.75 3.75-7.5 0Z',
  ),
  bot(
    'sad',
    'failed frown kecewa sedih gagal',
    'M9 17q3-3 6 0',
    'M8.25 16.25a1 1 0 0 0 1.5 1.5q2.25-2.25 4.5 0a1 1 0 0 0 1.5-1.5q-3.75-3.75-7.5 0Z',
  ),
  bot(
    'sleep',
    'standby idle tidur diam siaga',
    'M6 12h3M15 12h3M11 16h2',
    h(5.25, 12, 4.5, 2) + h(14.25, 12, 4.5, 2) + h(10, 16, 4, 2),
    '',
  ),
  bot(
    'typing',
    'loading thinking mengetik berpikir memuat',
    '',
    '',
    dots(
      [
        [7.5, 13.5],
        [12, 13.5],
        [16.5, 13.5],
      ],
      1.375,
    ),
  ),
  bot(
    'error',
    'broken disabled fault rusak galat mati',
    'M6.5 10l3 3m-3 0 3-3M14.5 10l3 3m-3 0 3-3M9 17h6',
    h(8, 17, 8, 2) +
      [8, 16]
        .map(
          (x) =>
            'M' +
            (x - 2.25) +
            ' 10.75q-.75-.75 0-1.5t1.5 0l.75.75.75-.75q.75-.75 1.5 0t0 1.5l-.75.75.75.75q.75.75 0 1.5t-1.5 0L' +
            x +
            ' 13l-.75.75q-.75.75-1.5 0t0-1.5l.75-.75Z',
        )
        .join(''),
    '',
  ),
  magic(
    'text',
    'writing assistant summarize tulis teks ringkas',
    note,
    [h(3, 6, 7), h(3, 11, 7), h(3, 16, 8), h(13, 16, 7), h(3, 21, 17)],
    r(4, 6, 5, 10, 1),
  ),
  magic(
    'video',
    'create movie edit buat film putar',
    monitor + 'M8 10l6 4-6 4Z',
    tablet + 'M7 10q0-1.5 1.25-.75l6 4q1.25.75 0 1.5l-6 4Q7 19.5 7 18Z',
    monitor + 'Q12 14 10 4Z',
  ),
  magic(
    'code',
    'generate script coding programming buat kode program',
    'M7 8l-4.5 5L7 18M17 14l3 3-3 3M13 10l-3 11',
    [
      diagonal(7, 8, 2.5, 13),
      diagonal(2.5, 13, 7, 18),
      diagonal(17, 14, 20, 17),
      diagonal(17, 20, 20, 17),
      diagonal(13, 10, 10, 21),
    ],
    glint,
  ),
  magic(
    'write',
    'pencil compose edit pensil sunting tulis',
    pencil + 'M5 15l4 4',
    ['M2.25 21.75l1.25-6.5L10 8.75 15.25 14l-6.5 6.5Z' + diagonal(5.5, 15.75, 8.25, 18.5, 0.75)],
    pencil,
  ),
  magic(
    'music',
    'compose song melody lagu musik nada',
    c(6, 17.5, 3.25) + 'M9.25 17.5V4l-5 1.5M18 14v3.5' + c(15.25, 17.5, 2.75),
    [c(6, 17.5, 4), v(9.25, 3, 15), diagonal(4, 5.5, 9.25, 4), c(15.5, 17.5, 3.25), v(18, 13, 5)],
    glint,
  ),
  magic(
    'voice',
    'audio speech synthesis sintesis suara bicara',
    'M3 10v6M7.5 5v14M12 12v9M16.5 15v3M21 14v5',
    [v(3, 9, 8), v(7.5, 4, 16), v(12, 11, 11), v(16.5, 14, 5), v(21, 13, 7)],
    glint,
  ),
  magic(
    'prompt',
    'terminal command input masukan perintah instruksi',
    'M3 6l7 7-7 7M12 20h8',
    [diagonal(3, 6, 10, 13, 1.5), diagonal(10, 13, 3, 20, 1.5), h(11, 20, 10, 3)],
    'M3 6l7 7-7 7Z',
  ),
  magic(
    'magnifier',
    'smart search find pencarian pintar telusuri',
    'M9.5 4A8 8 0 1 0 17.5 15M16 17l5 5',
    ['M10 2.75a9.25 9.25 0 1 0 9.25 10.5h-2.5a6.75 6.75 0 1 1-6.75-8Z', diagonal(16, 17, 21, 21.5, 1.5)],
    'M9.5 4A8 8 0 1 0 17.5 15Q10 14 9.5 4Z',
  ),
  ai(
    'magic-wand',
    'auto effects enhance tool tongkat ajaib efek otomatis',
    'M3 17.5 14 6.5l3.5 3.5-11 11Q5 22.5 3 21q-1.75-1.75 0-3.5ZM10 10.5l3.5 3.5' +
      sparkle(6, 5, 3) +
      sparkle(19, 17, 3),
    [
      'M2.5 17.5 9.5 10.5l4 4-7 7q-1.5 1.5-4 0-1.5-2 0-4ZM11 9 14 6l4 4-3 3Z',
      sparkle(6, 5, 3.75) + sparkle(19, 17, 3.75),
    ],
    'M10 10.5l4-4 3.5 3.5-4 4Z' + sparkle(6, 5, 3) + sparkle(19, 17, 3),
  ),
  ai(
    'robot-vacuum',
    'smart cleaner sweeping household penyedot debu otomatis pembersih',
    lens + c(12, 8, 2.25) + 'M3 14h18M9 17.5h6',
    c(12, 12, 10) + c(12, 8, 3) + c(12, 8, 1.25) + h(4.5, 14, 15, 2) + h(9, 18, 6, 1.75),
    'M3 14h18a9.25 9.25 0 0 1-18 0Z',
  ),
  ai(
    'ai-model',
    '3d model training machine learning pelatihan mesin kubus',
    shell + walls + sparkle(16.25, 14, 2.5),
    [
      'M12 1.75 20.75 6 12 10.5 3.25 6ZM2.75 7.75l8.25 4.5v10l-8.25-4.5ZM13 12.25l8.25-4.5v10L13 22.25Z' +
        sparkle(17, 15, 3),
    ],
    plane,
  ),
  ai(
    'training-data',
    'dataset samples learning matrix sampel kumpulan data pelatihan',
    pixels.map(([x, y], i) => (i % 2 ? c(x, y, 2) : r(x - 2, y - 2, 4, 4, 1))).join(''),
    pixels.map(([x, y], i) => (i % 2 ? c(x, y, 2.75) : r(x - 2.75, y - 2.75, 5.5, 5.5, 1.5))),
    dots(
      pixels.filter((_, i) => i % 2),
      2,
    ),
  ),
  ai(
    'smart-sensor',
    'detector waves wireless sensor pintar gelombang nirkabel',
    r(3, 4, 18, 11, 4) + c(12, 9.5, 2.5) + 'M8 18.5q4 4 8 0',
    [
      r(2.25, 3.25, 19.5, 12.5, 4.75) + c(12, 9.5, 3.5) + c(12, 9.5, 1.5),
      'M7.25 19.25a1.125 1.125 0 0 1 1.5-1.5q3.25 3.25 6.5 0a1.125 1.125 0 0 1 1.5 1.5q-4.75 4.75-9.5 0Z',
    ],
    r(3, 4, 18, 11, 4),
  ),
  ai(
    'ai-assistant',
    'smart assistant chat helper asisten cerdas percakapan',
    'M21 11.5A9 9 0 1 0 4.25 16L3 21l5.5-1.25A9 9 0 0 0 21 11.5Z' + star,
    'M22 11.5A10 10 0 1 0 3.25 16.25L2 22l6.5-1.25A10 10 0 0 0 22 11.5Z' + sparkle(12, 11.5, 6),
    star,
  ),
  ai(
    'smart-speaker',
    'audio voice assistant smart home pengeras suara asisten pintar',
    r(4.5, 3, 15, 18, 5) + 'M7 11v3M10.25 8v9M13.75 10.5v4M17 8v9',
    r(3.75, 2.25, 16.5, 19.5, 5.75) +
      v(7, 10, 5, 1.75) +
      v(10.25, 7, 11, 1.75) +
      v(13.75, 9.5, 6, 1.75) +
      v(17, 7, 11, 1.75),
    r(4.5, 3, 15, 18, 5),
  ),
  ai(
    'vision',
    'computer sight recognition artificial intelligence mata penglihatan komputer',
    'M2 12Q12-3 22 12Q12 27 2 12Z' + star,
    'M1 12Q12-5 23 12Q12 29 1 12Z' + sparkle(12, 12, 6.25),
    star,
  ),
  ai(
    'connected-nodes',
    'graph network triangle hubungan koneksi simpul jaringan',
    dots(orbs, 3) + 'M9 6h6M7.5 8.75l3 6.5M16.5 8.75l-3 6.5',
    [dots(orbs, 3.75), h(7, 6, 10), diagonal(6, 6, 12, 18), diagonal(18, 6, 12, 18)],
    'M6 6h12l-6 12Z',
  ),
  ai(
    'model-routing',
    'decision tree branching flow model pilihan percabangan alur keputusan',
    'M12 2.5 16.5 7 12 11.5 7.5 7ZM12 11.5V14M5 16v-2h14v2' + r(2.5, 16, 5, 5, 1) + r(16.5, 16, 5, 5, 1),
    [
      'M12 1.5 17.5 7 12 12.5 6.5 7Z',
      v(12, 10, 5),
      h(4, 14, 16, 2),
      v(5, 13, 5, 2),
      v(19, 13, 5, 2),
      r(1.75, 15.75, 6.5, 6.5, 1.5),
      r(15.75, 15.75, 6.5, 6.5, 1.5),
    ],
    'M12 2.5 16.5 7 12 11.5 7.5 7Z',
  ),
];
