import { c, r, icon } from '../draw.mjs';
import { chat, chatFill } from './smile-forms.mjs';
import { h, v, dots, diagonal, sparkle, tick } from './studio-common.mjs';
const ai = (id, ...parts) => icon(id, 'ai', ...parts);
const frame = 'M3 8V6.48Q3 3 6.48 3H8M16 3H17.52Q21 3 21 6.48V8M21 16V17.52Q21 21 17.52 21H16M8 21H6.48Q3 21 3 17.52V16';
const corners =
  'M2 8V6.48Q2 2 6.48 2H8A1 1 0 0 1 8 4H6.48Q4 4 4 6.48V8A1 1 0 0 1 2 8ZM16 2H17.52Q22 2 22 6.48V8A1 1 0 0 1 20 8V6.48Q20 4 17.52 4H16A1 1 0 0 1 16 2ZM22 16V17.52Q22 22 17.52 22H16A1 1 0 0 1 16 20H17.52Q20 20 20 17.52V16A1 1 0 0 1 22 16ZM8 22H6.48Q2 22 2 17.52V16A1 1 0 0 1 4 16V17.52Q4 20 6.48 20H8A1 1 0 0 1 8 22Z';
const scan = (name, terms, detail, solid, tone, ink) =>
  ai(
    'scan-' + name,
    'scanner detect pemindai pindai deteksi ' + terms,
    frame + detail,
    [corners, ...[solid].flat()],
    tone,
    ink,
  );
const eye = 'M6.17 11.17Q12 4.33 17.83 11.17Q18.5 12 17.83 12.83Q12 19.67 6.17 12.83Q5.5 12 6.17 11.17Z';
const code = r(7, 7, 3, 3, 0.5) + r(14, 7, 3, 3, 0.5) + r(7, 14, 3, 3, 0.5);
const botFace = r(3, 6.5, 18, 14, 5.25);
const eyes = c(8, 11.5, 1.375) + c(16, 11.5, 1.375);
const bot = (name, terms, mouth, shape, pupils = eyes) =>
  ai(
    'robot-' + name,
    'bot machine assistant mesin asisten robot ' + terms,
    botFace + 'M12 3v3.5' + mouth,
    [r(2.25, 5.75, 19.5, 15.5, 6) + shape + pupils, v(12, 3, 4), c(12, 3, 2.125)],
    botFace,
    c(12, 3, 1.625) + pupils,
  );
const glint = sparkle(17.5, 6.5, 4.125);
const magic = (name, terms, path, solid, shade, ink) =>
  ai(
    name + '-ai',
    'generative AI automatic kecerdasan buatan otomatis ' + terms,
    glint + path,
    [sparkle(17.5, 6.5, 4.75), ...[solid].flat()],
    shade,
    ink,
  );
const note = 'M4 16h6M4 11h5M4 6h5M4 21h15M14 16h5';
const monitor = 'M10 4H6.95Q3 4 3 7.95V16.05Q3 20 6.95 20H17.05Q21 20 21 16.05V13';
const tablet = 'M10 3H6.95Q2 3 2 7.95V16.05Q2 21 6.95 21H17.05Q22 21 22 16.05V13Q22 12 20.5 12.5Q11.58 14.6 11.5 4Q11.5 3 10 3Z';
const pencil = 'M3.22 19.79L4 15.5L10.22 9.28Q11 8.5 11.78 9.28L14.72 12.22Q15.5 13 14.72 13.78L8.5 20L4.21 20.78Q3 21 3.22 19.79Z';
const orbs = [
  [6, 6],
  [18, 6],
  [12, 18],
];
const star = sparkle(12, 12, 5);
const shell = 'M12.97 3.01L19.53 6.49Q20.5 7 20.5 8.1V15.9Q20.5 17 19.53 17.51L12.97 20.99Q12 21.5 11.03 20.99L4.47 17.51Q3.5 17 3.5 15.9V8.1Q3.5 7 4.47 6.49L11.03 3.01Q12 2.5 12.97 3.01Z';
const walls = 'M3.76 7.15L11.03 10.99Q12 11.5 12.97 10.99L20.24 7.15M12 11.25V21.24';
const plane = 'M4.59 6.42L11.03 3.01Q12 2.5 12.97 3.01L19.41 6.42Q20.5 7 19.41 7.58L12.97 10.99Q12 11.5 11.03 10.99L4.59 7.58Q3.5 7 4.59 6.42Z';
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
const lens = c(12, 12, 9.75);
export default [
  scan('line', 'area read garis baca', 'M3 12h18', h(1.75, 12, 20.5, 3), r(3, 6, 18, 6, 2.625)),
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
    code + 'M14 14H15.92Q17 14 17 15.08V17',
    r(6, 6, 5, 5, 1.625) + r(13, 6, 5, 5, 1.625) + r(6, 13, 5, 5, 1.625) + 'M13.72 13H16.9Q18 13 18 14.1V17.28Q18 18 17.28 18H16.72Q16 18 16 17.28V16.08Q16 15 14.92 15H13.72Q13 15 13 14.28V13.72Q13 13 13.72 13Z',
    r(7, 7, 10, 10, 1.375),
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
    'M5.13 11.14Q12 2.11 18.87 11.14Q19.5 12 18.87 12.86Q12 21.89 5.13 12.86Q4.5 12 5.13 11.14Z' + c(12, 12, 3) + c(12, 12, 1.375),
    eye,
    c(12, 12, 2),
  ),
  scan(
    'check',
    'verification valid success berhasil verifikasi',
    tick,
    [diagonal(8, 12, 10.75, 14.75, 1.5), diagonal(10.75, 14.75, 16, 9.5, 1.5)],
    c(12, 12, 6.25),
  ),
  scan(
    'object',
    'recognition target benda sasaran objek identifikasi',
    'M12.97 6.53L16.53 8.47Q17.5 9 17.5 10.1V13.9Q17.5 15 16.53 15.53L12.97 17.47Q12 18 11.03 17.47L7.47 15.53Q6.5 15 6.5 13.9V10.1Q6.5 9 7.47 8.47L11.03 6.53Q12 6 12.97 6.53ZM6.76 9.15L11.03 11.47Q12 12 12.97 11.47L17.24 9.15M12 11.74V17.73',
    'M12.96 5.54L16.68 7.64Q17.75 8.25 16.64 8.78L12 11L7.36 8.78Q6.25 8.25 7.32 7.64L11.04 5.54Q12 5 12.96 5.54ZM6.83 10.34L10.28 12.22Q11.25 12.75 11.25 13.85V17.52Q11.25 18.75 10.17 18.16L6.72 16.28Q5.75 15.75 5.75 14.65V10.98Q5.75 9.75 6.83 10.34ZM13.72 12.22L17.17 10.34Q18.25 9.75 18.25 10.98V14.65Q18.25 15.75 17.28 16.28L13.83 18.16Q12.75 18.75 12.75 17.52V13.85Q12.75 12.75 13.72 12.22Z',
    'M12.97 6.53L16.42 8.41Q17.5 9 16.42 9.59L12.97 11.47Q12 12 11.03 11.47L7.58 9.59Q6.5 9 7.58 8.41L11.03 6.53Q12 6 12.97 6.53Z',
  ),
  bot(
    'happy',
    'friendly smile senyum gembira ramah',
    'M9 15.5Q12 18.82 15 15.5',
    'M8.25 16.25A1 1 0 0 1 9.75 14.75Q12 17.24 14.25 14.75A1 1 0 0 1 15.75 16.25Q12 20.39 8.25 16.25Z',
  ),
  bot(
    'sad',
    'failed frown kecewa sedih gagal',
    'M9 17Q12 13.69 15 17',
    'M8.25 16.25A1 1 0 0 0 9.75 17.75Q12 15.26 14.25 17.75A1 1 0 0 0 15.75 16.25Q12 12.11 8.25 16.25Z',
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
    'M9 17h6',
    h(8, 17, 8, 2),
    [8.5, 15.5]
      .map(
        (x) =>
          'M' +
          (x - 2.25) +
          ' 10.75q-.75-.75 0-1.5t1.5 0l.75.75.75-.75q.75-.75 1.5 0t0 1.5l-.75.75.75.75q.75.75 0 1.5t-1.5 0L' +
          x +
          ' 13l-.75.75q-.75.75-1.5 0t0-1.5l.75-.75Z',
      )
      .join(''),
  ),
  magic(
    'text',
    'writing assistant summarize tulis teks ringkas',
    note,
    [h(3, 6, 7), h(3, 11, 7), h(3, 16, 8), h(13, 16, 7), h(3, 21, 17)],
    r(4, 6, 5, 10, 1.625),
  ),
  magic(
    'video',
    'create movie edit buat film putar',
    monitor + 'M9.03 10.68L12.97 13.32Q14 14 12.97 14.68L9.03 17.32Q8 18 8 16.77V11.23Q8 10 9.03 10.68Z',
    tablet + 'M7 10q0-1.5 1.25-.75l6 4q1.25.75 0 1.5l-6 4Q7 19.5 7 18Z',
    monitor + 'Q12 14 10 4Z',
  ),
  magic(
    'code',
    'generate script coding programming buat kode program',
    'M7 8L3.24 12.18Q2.5 13 3.24 13.82L7 18M17 14L19.22 16.22Q20 17 19.22 17.78L17 20M13 10L10 21',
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
    pencil + 'M4.76 14.76L9.24 19.24',
    ['M2.48 20.54L3.5 15.25L9.22 9.53Q10 8.75 10.78 9.53L14.47 13.22Q15.25 14 14.47 14.78L8.75 20.5L3.46 21.52Q2.25 21.75 2.48 20.54Z' + diagonal(5.5, 15.75, 8.25, 18.5, 0.75)],
    pencil,
  ),
  magic(
    'music',
    'compose song melody lagu musik nada',
    c(6, 17.5, 3.5) + 'M9.5 17.5V5.1Q9.5 4 8.45 4.32L4.25 5.5M18.25 14V17.5' + c(15.25, 17.5, 3),
    [c(6, 17.5, 4.25), v(9.25, 3, 15), diagonal(4, 5.5, 9.25, 4), c(15.5, 17.5, 3.5), v(18, 13, 5)],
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
    'M3 6L9.22 12.22Q10 13 9.22 13.78L3 20M12 20H20',
    [diagonal(3, 6, 10, 13, 1.5), diagonal(10, 13, 3, 20, 1.5), h(11, 20, 10, 3)],
    'M3.87 6.87L9.22 12.22Q10 13 9.22 13.78L3.87 19.13Q3 20 3 18.77V7.23Q3 6 3.87 6.87Z',
  ),
  magic(
    'magnifier',
    'smart search find pencarian pintar telusuri',
    'M9.5 4A8 8 0 1 0 17.5 15M16.19 17.17L21 22',
    ['M10 2.75a9.25 9.25 0 1 0 9.25 10.5h-2.5a6.75 6.75 0 1 1-6.75-8Z', diagonal(16, 17, 21, 21.5, 1.5)],
    'M9.5 4A8 8 0 1 0 17.5 15Q9.63 14.47 9.5 4Z',
  ),
  ai(
    'magic-wand',
    'auto effects enhance tool tongkat ajaib efek otomatis',
    'M3 17.5L13.22 7.28Q14 6.5 14.78 7.28L16.72 9.22Q17.5 10 16.72 10.78L6.5 21Q5.03 22.66 3 21Q1.07 19.25 3 17.5ZM10 10.5L13.5 14' +
      sparkle(6, 5, 3) +
      sparkle(19, 17, 3),
    [
      'M2.5 17.5L8.72 11.28Q9.5 10.5 10.28 11.28L12.72 13.72Q13.5 14.5 12.72 15.28L6.5 21.5Q5.05 23.16 2.5 21.5Q0.84 19.5 2.5 17.5ZM11.78 8.22L13.22 6.78Q14 6 14.78 6.78L17.22 9.22Q18 10 17.22 10.78L15.78 12.22Q15 13 14.22 12.22L11.78 9.78Q11 9 11.78 8.22Z',
      sparkle(6, 5, 3.75) + sparkle(19, 17, 3.75),
    ],
    'M10.78 9.72L13.22 7.28Q14 6.5 14.78 7.28L16.72 9.22Q17.5 10 16.72 10.78L14.28 13.22Q13.5 14 12.72 13.22L10.78 11.28Q10 10.5 10.78 9.72Z' + sparkle(6, 5, 3) + sparkle(19, 17, 3),
  ),
  ai(
    'robot-vacuum',
    'smart cleaner sweeping household penyedot debu otomatis pembersih',
    lens + c(12, 8, 2.5) + 'M2.46 14H21.54M9 17.5h6',
    c(12, 12, 10.5) + c(12, 8, 3.25) + c(12, 8, 1.375) + h(4.5, 14, 15, 2) + h(9, 18, 6, 1.75),
    'M2.457 14H21.543A9.75 9.75 0 0 1 2.457 14Z',
  ),
  ai(
    'ai-model',
    '3d model training machine learning pelatihan mesin kubus',
    shell + walls,
    [
      'M12 1.75L19.64 5.46Q20.75 6 19.65 6.56L12 10.5L4.35 6.56Q3.25 6 4.36 5.46ZM3.83 8.34L10.03 11.72Q11 12.25 11 13.35V21.02Q11 22.25 9.92 21.66L3.72 18.28Q2.75 17.75 2.75 16.65V8.98Q2.75 7.75 3.83 8.34ZM13.97 11.72L20.17 8.34Q21.25 7.75 21.25 8.98V16.65Q21.25 17.75 20.28 18.28L14.08 21.66Q13 22.25 13 21.02V13.35Q13 12.25 13.97 11.72Z' +
        sparkle(17, 15, 3),
    ],
    plane,
    sparkle(16.25, 14, 2.625),
  ),
  ai(
    'training-data',
    'dataset samples learning matrix sampel kumpulan data pelatihan',
    pixels.map(([x, y], i) => (i % 2 ? c(x, y, 2.25) : r(x - 2, y - 2, 4, 4, 1))).join(''),
    pixels.map(([x, y], i) => (i % 2 ? c(x, y, 3) : r(x - 2.75, y - 2.75, 5.5, 5.5, 1.5))),
    dots(
      pixels.filter((_, i) => i % 2),
      2,
    ),
  ),
  ai(
    'smart-sensor',
    'detector waves wireless sensor pintar gelombang nirkabel',
    r(3, 4, 18, 11, 5.25) + c(12, 9.5, 2.75) + 'M8 18.5Q12 22.92 16 18.5',
    [
      r(2.25, 3.25, 19.5, 12.5, 6) + c(12, 9.5, 3.75) + c(12, 9.5, 1.625),
      'M7.25 19.25A1.125 1.125 0 0 1 8.75 17.75Q12 21.34 15.25 17.75A1.125 1.125 0 0 1 16.75 19.25Q12 24.5 7.25 19.25Z',
    ],
    r(3, 4, 18, 11, 5.25),
  ),
  ai(
    'ai-assistant',
    'smart assistant chat helper asisten cerdas percakapan',
    chat + sparkle(12, 10.75, 4.25),
    chatFill + sparkle(12, 10.75, 5.75),
    chat + sparkle(12, 10.75, 4.25),
  ),
  ai(
    'smart-speaker',
    'audio voice assistant smart home pengeras suara asisten pintar',
    r(3.5, 3, 17, 18, 5.75) + 'M7 11v3M10.33 8v8.5M13.67 10.5v4M17 8v8.5',
    r(2.75, 2.25, 18.5, 19.5, 6.5) +
      v(7, 10, 5, 1.75) +
      v(10.33, 7, 10.5, 1.75) +
      v(13.67, 9.5, 6, 1.75) +
      v(17, 7, 10.5, 1.75),
    r(3.5, 3, 17, 18, 5.75),
  ),
  ai(
    'vision',
    'computer sight recognition artificial intelligence mata penglihatan komputer',
    'M2.61 11.11Q12 -2.11 21.39 11.11Q22 12 21.39 12.89Q12 26.11 2.61 12.89Q2 12 2.61 11.11Z' + star,
    'M1.6 11.1Q12 -4.1 22.4 11.1Q23 12 22.4 12.9Q12 28.1 1.6 12.9Q1 12 1.6 11.1Z' + sparkle(12, 12, 6.25),
    star,
  ),
  ai(
    'connected-nodes',
    'graph network triangle hubungan koneksi simpul jaringan',
    dots(orbs, 3.25) + 'M9.25 6H14.75M7.46 8.92L10.54 15.08M16.54 8.92L13.46 15.08',
    [dots(orbs, 4.125), h(7, 6, 10), diagonal(6, 6, 12, 18), diagonal(18, 6, 12, 18)],
    'M9.25 6H14.75A3.25 3.25 0 0 0 16.547 8.907L13.453 15.093A3.25 3.25 0 0 0 10.547 15.093L7.453 8.907A3.25 3.25 0 0 0 9.25 6Z',
  ),
  ai(
    'model-routing',
    'decision tree branching flow model pilihan percabangan alur keputusan',
    'M12.78 3.28L15.72 6.22Q16.5 7 15.72 7.78L12.78 10.72Q12 11.5 11.22 10.72L8.28 7.78Q7.5 7 8.28 6.22L11.22 3.28Q12 2.5 12.78 3.28ZM12 11.12V14M5 16V14.72Q5 14 5.72 14H18.28Q19 14 19 14.72V16' + r(2.5, 16, 5, 5, 1.625) + r(16.5, 16, 5, 5, 1.625),
    [
      'M12.78 2.28L16.72 6.22Q17.5 7 16.72 7.78L12.78 11.72Q12 12.5 11.22 11.72L7.28 7.78Q6.5 7 7.28 6.22L11.22 2.28Q12 1.5 12.78 2.28Z',
      v(12, 10, 5),
      h(4, 14, 16, 2),
      v(5, 13, 5, 2),
      v(19, 13, 5, 2),
      r(1.75, 15.75, 6.5, 6.5, 2.125),
      r(15.75, 15.75, 6.5, 6.5, 2.125),
    ],
    'M12.78 3.28L15.72 6.22Q16.5 7 15.72 7.78L12.78 10.72Q12 11.5 11.22 10.72L8.28 7.78Q7.5 7 8.28 6.22L11.22 3.28Q12 2.5 12.78 3.28Z',
  ),
];
