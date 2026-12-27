import { c, r, icon } from '../draw.mjs';

const ai = (id, ...parts) => icon(id, 'ai', ...parts);
const head = r(4.5, 7.5, 15, 13, 4);
const eyes = r(8, 11.75, 2.25, 3.75, 1.125) + r(13.75, 11.75, 2.25, 3.75, 1.125);
const left =
  'M12 5.75C12 1.4 5.75 2 5.75 6C2.6 6.5 1.75 10.6 4 12.25C1.1 15 3.4 19 6.3 18.5C7.1 22.5 12 21.9 12 18.25Z';
const right =
  'M12 5.75C12 1.4 18.25 2 18.25 6C21.4 6.5 22.25 10.6 20 12.25C22.9 15 20.6 19 17.7 18.5C16.9 22.5 12 21.9 12 18.25Z';
const neurons = [
  [4.5, 6],
  [4.5, 18],
  [12, 12],
  [19.5, 6],
  [19.5, 18],
];
const network = neurons.map(([x, y]) => c(x, y, 2.25)).join('');
const circuit = r(5.5, 5.5, 13, 13, 3);
const pins = [8.5, 15.5];
const core = 'M12 8Q12.85 11.15 16 12Q12.85 12.85 12 16Q11.15 12.85 8 12Q11.15 11.15 12 8Z';
const scan = 'M3 8V6Q3 3 6 3H8M16 3h2q3 0 3 3v2M21 16v2q0 3-3 3h-2M8 21H6q-3 0-3-3v-2';
const corners = [
  'M2 8V6Q2 2 6 2H8a1 1 0 0 1 0 2H6Q4 4 4 6V8a1 1 0 0 1-2 0Z',
  'M16 2h2q4 0 4 4v2a1 1 0 0 1-2 0V6q0-2-2-2h-2a1 1 0 0 1 0-2Z',
  'M22 16v2q0 4-4 4h-2a1 1 0 0 1 0-2h2q2 0 2-2v-2a1 1 0 0 1 2 0Z',
  'M8 22H6q-4 0-4-4v-2a1 1 0 0 1 2 0v2q0 2 2 2h2a1 1 0 0 1 0 2Z',
];
const bubble = 'M3 10Q3 4 9 4H15Q21 4 21 10V12.5Q21 18.5 15 18.5H10L5 21V17Q3 15.5 3 12.5Z';
const star = 'M17.75 2Q18.5 5.5 22 6.25Q18.5 7 17.75 10.5Q17 7 13.5 6.25Q17 5.5 17.75 2Z';
const landscape =
  'M3 17L8 12Q9 11 10 12L13.5 15.5L15.5 13.5Q16.5 12.5 17.5 13.5L21 17V17.5Q21 21 17.5 21H6.5Q3 21 3 17.5Z';
const levels = [3.5, 6, 13, 18, 10, 5, 2.5];
const translation = 'M11 21L15.3 9.75Q16 7.9 16.7 9.75L21 21M12.5 17.5h7';
const board = r(3, 3, 18, 18, 4);
const arm =
  'M7 16.25L4.5 9Q3.6 6.25 6.5 5.5L15.25 3.25Q18.75 2.5 18.75 6Q18.75 8.5 16.5 8.5H10.25L12.5 16.25Z';
const goggles =
  'M2.5 13.75V10Q2.5 6 6.5 6H17.5Q21.5 6 21.5 10V13.75C21.5 18.3 17.3 19.5 14.6 16.5Q12 13.5 9.4 16.5C6.7 19.5 2.5 18.3 2.5 13.75Z';
const cabin = 'M12 7.5L16.5 12L12 16.5L7.5 12Z';
const panels = 'M2.25 7.5L7.5 2.25L10.75 5.5L5.5 10.75ZM21.75 16.5L16.5 21.75L13.25 18.5L18.5 13.25Z';
const propellers = [
  [5.75, 5.75],
  [18.25, 5.75],
  [5.75, 18.25],
  [18.25, 18.25],
];
const rotors = propellers.map(([x, y]) => c(x, y, 3.25)).join('');
const scope = c(12, 12, 9.5);
const sector = 'M12 12V2.5A9.5 9.5 0 0 1 20.23 7.25Z';
const hexagon =
  'M10.5 3Q12 2.1 13.5 3L19.25 6.25Q20.75 7.1 20.75 8.85V15.15Q20.75 16.9 19.25 17.75L13.5 21Q12 21.9 10.5 21L4.75 17.75Q3.25 16.9 3.25 15.15V8.85Q3.25 7.1 4.75 6.25Z';
const projection = 'M5.5 6.25L12 2.5L18.5 6.25V13.75L12 17.5L5.5 13.75Z';
const hand =
  'M8.5 13L7.25 11.75C6 10.5 4.5 12.2 5.25 13.5L7.5 17Q8.2 18 10 18H14Q17.5 18 17.5 14.5V11a1.5 1.5 0 0 0-3 0V9.5a1.5 1.5 0 0 0-3 0v-3a1.5 1.5 0 0 0-3 0Z';
const watch = r(5.5, 5.5, 13, 13, 4.25);
const strap = 'M8 6l.75-3.5h6.5L16 6M8 18l.75 3.5h6.5L16 18';
const memory = 'M6.25 8.5H17.75V16A5.75 5.75 0 0 1 6.25 16Z';

export default [
  ai(
    'robot',
    'robotika teknologi technology bot kecerdasan buatan mesin asisten ai robotics machine assistant automation android',
    head + 'M2.25 12v4M21.75 12v4M12 7.5V4.75',
    [
      r(4, 6.75, 16, 14.5, 4.5) + eyes,
      r(1.25, 11, 2, 6, 1),
      r(20.75, 11, 2, 6, 1),
      r(11, 3, 2, 5, 1),
      c(12, 3.5, 2),
    ],
    head,
    eyes + c(12, 3.5, 1.625),
  ),
  ai(
    'brain',
    'otak pikiran berpikir kecerdasan buatan pembelajaran mesin ai intelligence thought mind learning reasoning',
    left +
      right +
      'M5.75 6Q5.75 8.5 8 8.5M18.25 6Q18.25 8.5 16 8.5M4 12.25Q5.25 11.5 6.75 12.25M20 12.25Q18.75 11.5 17.25 12.25M6.3 18.5Q6 16 8.5 15M17.7 18.5Q18 16 15.5 15',
    [
      'M11 5C11 1.1 6.5 1.3 6.5 5Q6.5 7.3 8.4 7.6A1 1 0 0 1 8 9.55Q4.7 9 4.5 5.9Q1 7.75 2.85 11.65Q5.2 10.35 7.1 11.45A1 1 0 0 1 6.2 13.25C2.8 12 1.25 16.5 4.75 18Q5 15 8 14A1 1 0 0 1 8.8 15.85C4.25 17.9 7.9 24.8 11 20.5Z',
      'M13 5C13 1.1 17.5 1.3 17.5 5Q17.5 7.3 15.6 7.6A1 1 0 0 0 16 9.55Q19.3 9 19.5 5.9Q23 7.75 21.15 11.65Q18.8 10.35 16.9 11.45A1 1 0 0 0 17.8 13.25C21.2 12 22.75 16.5 19.25 18Q19 15 16 14A1 1 0 0 0 15.2 15.85C19.75 17.9 16.1 24.8 13 20.5Z',
    ],
    right,
  ),
  ai(
    'neural-network',
    'jaringan saraf neuron simpul koneksi kecerdasan buatan ai model machine learning nodes connections deep learning',
    network +
      'M4.5 8.25v7.5M19.5 8.25v7.5M6.25 7.4l4 3.2M6.25 16.6l4-3.2M17.75 7.4l-4 3.2M17.75 16.6l-4-3.2',
    [
      ...neurons.map(([x, y]) => c(x, y, 3)),
      r(3.5, 7, 2, 10),
      r(18.5, 7, 2, 10),
      'M4 7l1.25-1.75L20 17l-1.25 1.75Z',
      'M4 17l1.25 1.75L20 7l-1.25-1.75Z',
    ],
    'M4.5 6L12 12L4.5 18ZM19.5 6L12 12L19.5 18Z',
  ),
  ai(
    'ai-chip',
    'cip chip pintar teknologi technology prosesor akselerator kecerdasan buatan gpu ai processor npu machine learning compute',
    circuit +
      core +
      pins.map((p) => 'M' + p + ' 2.5v3M' + p + ' 18.5v3M2.5 ' + p + 'h3M18.5 ' + p + 'h3').join(''),
    [
      r(4.5, 4.5, 15, 15, 3.5) + 'M12 6.75Q13 11 17.25 12Q13 13 12 17.25Q11 13 6.75 12Q11 11 12 6.75Z',
      ...pins.map(
        (p) =>
          r(p - 1.25, 1.5, 2.5, 4, 1.25) +
          r(p - 1.25, 18.5, 2.5, 4, 1.25) +
          r(1.5, p - 1.25, 4, 2.5, 1.25) +
          r(18.5, p - 1.25, 4, 2.5, 1.25),
      ),
    ],
    circuit + core,
  ),
  ai(
    'face-scan',
    'wajah pindai pengenalan identitas biometrik verifikasi pemindai face id recognition unlock biometrics security',
    scan + 'M8.25 8.75v1.5M15.75 8.75v1.5M8.75 15Q12 18 15.25 15',
    [
      ...corners,
      c(12, 12, 6.75) +
        r(8.25, 8.5, 2, 3, 1) +
        r(13.75, 8.5, 2, 3, 1) +
        'M9 14.75a.9.9 0 0 1 1.25-1.3q1.75 1.8 3.5 0a.9.9 0 0 1 1.25 1.3q-3 3-6 0Z',
    ],
    c(12, 12, 7),
  ),
  ai(
    'chatbot',
    'asisten percakapan pesan tanya jawab kecerdasan buatan bot ai chat assistant help support conversation prompt',
    bubble + 'M8.75 9v1.25M15.25 9v1.25M10 13.25q2 1.5 4 0',
    'M2 10Q2 3 9 3H15Q22 3 22 10V12.5Q22 19.5 15 19.5H10.25L5.25 22Q4 22.6 4 21.25V17.5Q2 15.5 2 12.5Z' +
      r(7.5, 8, 2.25, 3, 1.125) +
      r(14.25, 8, 2.25, 3, 1.125) +
      'M9.25 14a1 1 0 0 1 1.25-1.5Q12 13.75 13.5 12.5a1 1 0 0 1 1.25 1.5Q12 16.25 9.25 14Z',
    bubble,
  ),
  ai(
    'image-ai',
    'gambar foto buat generatif kecerdasan buatan ilustrasi ai generate generative image photo magic picture',
    star + 'M10 4H6.5Q3 4 3 7.5V17M21 12.5V17' + landscape,
    [
      'M17.75 1.25Q18.8 5.2 22.75 6.25Q18.8 7.3 17.75 11.25Q16.7 7.3 12.75 6.25Q16.7 5.2 17.75 1.25Z',
      'M2 17.5V7.5Q2 3 6.5 3H10a1.125 1.125 0 0 1 0 2.25H6.5Q4.25 5.25 4.25 7.5V14.5L7.5 11.25Q9 9.75 10.5 11.25L13.5 14.25L15 12.75Q16.5 11.25 18 12.75L19.75 14.5V12.75a1.125 1.125 0 0 1 2.25 0v4.75Q22 22 17.5 22H6.5Q2 22 2 17.5Z',
    ],
    landscape + star,
    c(8, 7.75, 1.125),
  ),
  ai(
    'voice-wave',
    'gelombang suara audio rekaman bicara pengenalan ucapan transkripsi ai speech waveform sound voice recognition',
    levels.map((h, i) => 'M' + (3 * i + 3) + ' ' + (12 - h / 2) + 'v' + h).join(''),
    levels.map((h, i) => r(3 * i + 1.875, 11 - h / 2, 2.25, h + 2, 1.125)),
    'M3 10.25L6 9L9 5.5L12 3L15 7L18 9.5L21 10.75V13.25L18 14.5L15 17L12 21L9 18.5L6 15L3 13.75Z',
  ),
  ai(
    'language',
    'bahasa terjemahan penerjemah terjemahkan multibahasa translate translation multilingual locale text localization',
    translation + 'M2.5 6h11M8 3v3M11.5 6Q11 12.5 3 16M5 9Q6 12.5 10 14.5',
    [
      'M9.75 20.5L14.35 9.4Q16 5.25 17.65 9.4L22.25 20.5a1.25 1.25 0 0 1-2.35.95l-1.1-2.8H13.2l-1.1 2.8a1.25 1.25 0 0 1-2.35-.95ZM16 11.5l-1.9 4.8h3.8Z',
      r(1.5, 4.75, 13, 2.25, 1.125),
      r(6.75, 1.75, 2.5, 4, 1.25),
      'M10.25 6H12.75Q12 13.5 3.5 17a1.125 1.125 0 0 1-1-2Q9.5 12 10.25 6Z',
      'M4 9.5a1.125 1.125 0 0 1 2-.95q1.25 3.25 4.5 4.95a1.125 1.125 0 0 1-1 2Q5.25 13.25 4 9.5Z',
    ],
    'M11 21L15.3 9.75Q16 7.9 16.7 9.75L21 21ZM4.25 6H11.5Q11 10.25 8 12.5Q5 10.25 4.25 6Z',
  ),
  ai(
    'circuit-board',
    'papan sirkuit teknologi technology jalur elektronik komponen perangkat keras pcb electronics motherboard hardware integrated',
    board + 'M8 3v6l4 4v8M15 3v5M3 15h4M21 14h-4',
    r(2, 2, 20, 20, 5) +
      'M7 3.5h2v5l4 4v8h-2v-7l-4-4Z' +
      r(14, 3.5, 2, 5.5, 1) +
      r(3.5, 14, 4.5, 2, 1) +
      r(16, 13, 4.5, 2, 1),
    board,
    c(15, 8, 1.75) + c(7, 15, 1.75) + c(17, 14, 1.75),
  ),
  ai(
    'automation',
    'otomasi otomatisasi lengan robot pabrik mesin produksi industri ai robotics mechanical arm factory manufacturing',
    arm +
      'M16.5 8.5v2.25L14.5 13l1.75 2M16.5 10.75l3.25 1.5-.75 2.5M4 21l1-3.5q.35-1.25 2-1.25h5.5q1.5 0 2 1.25L15.5 21Z',
    [
      'M6 15L3.5 9Q2.5 5.5 6.25 4.5L15 2.25Q19.75 1.25 19.75 6Q19.75 9.5 16 9.5H11.5L13 15Z' +
        c(7.25, 8.25, 1.5) +
        c(16, 6, 1.25),
      'M3 21L4 17.75Q4.5 16.5 6.25 16.5H13Q14.75 16.5 15.25 17.75L16.25 21Q16.5 22 15.25 22H4Q2.75 22 3 21Z',
      'M15.5 9H17.5V10.25L20.25 11.5Q21 11.85 20.75 12.5L19.9 15a1 1 0 0 1-1.9-.6l.55-1.5-1.8-.85-.95 1.05 1.2 1.35a1 1 0 0 1-1.5 1.3L13.75 13.75Q13.15 13.1 13.75 12.4L15.5 10.4Z',
    ],
    arm,
    c(7.25, 8.25, 1.25) + c(16, 6, 1.125),
  ),
  ai(
    'vr-headset',
    'kacamata realitas virtual teknologi technology imersif metaverse gim augmented mixed reality goggles headset vr ar gaming',
    goggles + 'M6 10h4M15 10h2',
    'M1.5 13.75V10Q1.5 5 6.5 5H17.5Q22.5 5 22.5 10V13.75C22.5 19 17.5 21.15 13.75 17.2Q12 15.25 10.25 17.2C6.5 21.15 1.5 19 1.5 13.75Z' +
      r(5.25, 9, 5.75, 2.25, 1.125) +
      r(14, 9, 4.75, 2.25, 1.125),
    goggles,
  ),
  ai(
    'satellite',
    'satelit orbit komunikasi antariksa sinyal ruang angkasa pemancar gps space orbital transmission signal',
    cabin +
      panels +
      'M8.125 8.125l1.625 1.625M14.25 14.25l1.625 1.625M14.25 9.75l5.5-5.5M5.75 14.25a4 4 0 0 0 4 4M2.25 14.25a7.5 7.5 0 0 0 7.5 7.5',
    [
      cabin,
      'M1.5 7.5L7.5 1.5L11.25 5.25L5.25 11.25ZM22.5 16.5L16.5 22.5L12.75 18.75L18.75 12.75Z',
      'M14 8.5l5-5 1.5 1.5-5 5Z',
      c(19.75, 4.25, 2.25),
      'M4.75 14.25a1 1 0 0 1 2 0 3 3 0 0 0 3 3 1 1 0 0 1 0 2 5 5 0 0 1-5-5ZM1.25 14.25a1 1 0 0 1 2 0 6.5 6.5 0 0 0 6.5 6.5 1 1 0 0 1 0 2 8.5 8.5 0 0 1-8.5-8.5Z',
    ],
    panels,
    c(19.75, 4.25, 1.875),
  ),
  ai(
    'drone',
    'pesawat nirawak baling baling udara kamera terbang kendali jarak jauh uav quadcopter aerial flight remote',
    rotors + 'M6 6l12 12M6 18L18 6',
    [
      ...propellers.map(([x, y]) => c(x, y, 4) + c(x, y, 2.125)),
      'M6.5 5L19 17.5a1.125 1.125 0 0 1-1.5 1.5L5 6.5A1.125 1.125 0 0 1 6.5 5Z',
      'M5 17.5L17.5 5A1.125 1.125 0 0 1 19 6.5L6.5 19A1.125 1.125 0 0 1 5 17.5Z',
      r(9, 9, 6, 6, 2.25),
    ],
    rotors,
    c(12, 12, 2.5),
  ),
  ai(
    'radar',
    'radar deteksi gelombang sinyal sensor lacak pemantauan target scan signal detection tracking proximity',
    scope + 'M12 12L20.23 7.25M17 12A5 5 0 1 1 12 7',
    scope +
      'M16 12A4 4 0 1 1 12 8a1 1 0 0 0 0-2 6 6 0 1 0 6 6 1 1 0 0 0-2 0Z' +
      'M11.5 11.1L18 7.35a1 1 0 0 1 1 1.75l-6.5 3.75a1 1 0 0 1-1-1.75Z',
    sector,
    c(12, 12, 1.375),
  ),
  ai(
    'token',
    'unit teks kata bahasa model konteks ai llm tokenizer artificial intelligence context',
    hexagon + core,
    hexagon + 'M12 6Q13.25 10.75 18 12Q13.25 13.25 12 18Q10.75 13.25 6 12Q10.75 10.75 12 6Z',
    hexagon + core,
  ),
  ai(
    'hologram',
    'hologram proyeksi kubus dimensi tiga visual ruang proyektor projection cube volumetric spatial 3d display',
    projection +
      'M5.5 6.25L12 10l6.5-3.75M12 10v7.5M5 17Q2.5 17.75 2.5 19C2.5 22.75 21.5 22.75 21.5 19Q21.5 17.75 19 17',
    [
      'M12 1.5L18.5 5.25L12 9L5.5 5.25ZM4.75 7L11 10.65V18L4.75 14.35ZM19.25 7L13 10.65V18L19.25 14.35Z',
      'M5 16.5a1 1 0 0 1 .75 1.85L4 19Q12 22 20 19L18.25 18.35A1 1 0 0 1 19 16.5C28.5 20.75 16.75 22.5 12 22.5S-4.5 20.75 5 16.5Z',
    ],
    'M5.5 6.25L12 10V17.5L5.5 13.75Z',
  ),
  ai(
    'hand-tracking',
    'tangan sentuh gerakan sensor gestur jari pemindai pengenalan tracking gesture touch finger recognition motion',
    scan + hand,
    [...corners, hand],
    hand,
  ),
  ai(
    'smartwatch',
    'jam tangan pintar waktu perangkat sandang arloji watch wearable time clock digital',
    watch + strap + 'M12 8.75V12l2.25 1.75M20.75 11v2',
    [
      r(4.5, 5, 15, 14, 4.5) + 'M11 8.5a1 1 0 0 1 2 0V11.5L15 13a1 1 0 0 1-1.2 1.6L11 12.5Z',
      'M7 4l.5-1.5q.25-.75 1.25-.75h6.5q1 0 1.25.75L17 4ZM7 20l.5 1.5q.25.75 1.25.75h6.5q1 0 1.25-.75L17 20Z',
      r(20.5, 10, 2, 4, 1),
    ],
    watch,
  ),
  ai(
    'usb-stick',
    'diska lepas penyimpanan portabel flashdisk memori data perangkat usb flash drive storage memory portable',
    memory + 'M8.25 8.5v-6h7.5v6M10.5 5.5h.1M13.5 5.5h.1',
    [
      'M5.5 8.75H18.5V16A6.5 6.5 0 0 1 5.5 16Z' + c(12, 16, 2.25),
      r(7.5, 1.5, 9, 6, 1) + r(9.25, 3.25, 1.75, 2.5, 0.5) + r(13, 3.25, 1.75, 2.5, 0.5),
    ],
    memory,
    c(12, 16, 1.875),
  ),
];
