import { c, r, icon } from '../draw.mjs';

const health = (id, ...parts) => icon(id, 'health', ...parts);
const cross = (x, y) =>
  `M${x - 1} ${y - 1}v-1.5a1 1 0 1 1 2 0V${y - 1}h1.5a1 1 0 1 1 0 2H${x + 1}v1.5a1 1 0 1 1 -2 0V${y + 1}h-1.5a1 1 0 1 1 0-2Z`;
const heart =
  'M12 6C8 1.45 2.5 4.05 2.5 9.25C2.5 13 5.9 16.75 11 20.2Q12 20.9 13 20.2C18.1 16.75 21.5 13 21.5 9.25C21.5 4.05 16 1.45 12 6Z';
const half = 'M8.5 8.5L12.5 4.5A4.95 4.95 0 0 1 19.5 11.5L15.5 15.5Z';
const tower = 'M7 21V6Q7 3 10 3H14Q17 3 17 6V21Z';
const bell = c(18.5, 8.5, 2.75);
const caseBody = r(2.5, 6.5, 19, 14, 3.5);
const handle = 'M8.5 6.5V5Q8.5 3 10.5 3H13.5Q15.5 3 15.5 5V6.5';
const barrel = 'M11 6L18 13L11.5 19.5Q10.5 20.5 9 20L4 15Q3.5 13.5 4.5 12.5Z';
const band = 'M3.8 13.8L13.8 3.8A4.53 4.53 0 0 1 20.2 10.2L10.2 20.2A4.53 4.53 0 0 1 3.8 13.8Z';
const pad = 'M6.4 11.2L11.2 6.4L17.6 12.8L12.8 17.6Z';
const vents = c(10.5, 12, 0.875) + c(13.5, 12, 0.875);
const tires = c(6.5, 17.75, 2.25) + c(17.5, 17.75, 2.25);
const van = 'M2.5 15V7Q2.5 4 5.5 4H11.5Q14.5 4 14.5 7V15Z';
const cap = r(6.25, 2.75, 11.5, 4, 1.5);
const jar =
  'M7.5 6.75V8Q4.5 9.25 4.5 12V17.5Q4.5 21 8 21H16Q19.5 21 19.5 17.5V12Q19.5 9.25 16.5 8V6.75Z';
const tooth =
  'M12 4.4C8.8 3 5.8 2.2 4.15 5.65C2.55 9 5.2 11.55 5.85 16.6C6.65 22.6 9.6 22.7 10.15 17.35C10.6 13.35 13.4 13.35 13.85 17.35C14.4 22.7 17.35 22.6 18.15 16.6C18.8 11.55 21.45 9 19.85 5.65C18.4 2.65 15.85 2.3 12 4.4Z';
const leftLung =
  'M9.25 8C9.25 5.3 7.55 5.3 6 7.55C3.9 10.45 2.5 14.35 2.5 18C2.5 21 4.5 21.6 7.8 19.45Q9.25 18.55 9.25 16.6Z';
const rightLung =
  'M14.75 8C14.75 5.3 16.45 5.3 18 7.55C20.1 10.45 21.5 14.35 21.5 18C21.5 21 19.5 21.6 16.2 19.45Q14.75 18.55 14.75 16.6Z';
const mask = 'M5.5 7L11 5Q12 4.65 13 5L18.5 7V13.5Q18.5 16.5 12 19Q5.5 16.5 5.5 13.5Z';
const head = c(10.5, 4.5, 2.25);
const lenses = 'M2.5 11H9.5V14.5Q9.5 18 6 18T2.5 14.5ZM14.5 11H21.5V14.5Q21.5 18 18 18T14.5 14.5Z';
const bloodBag = r(5, 4.5, 14, 14, 3);
const blood = 'M12 8Q15 11.4 15 12.5A3 3 0 0 1 9 12.5Q9 11.4 12 8Z';
const bone =
  'M3.75 13.25Q5 12 7.4 13.1L13.1 7.4C10.9 2.95 17.75.6 18.25 5.75C23.4 6.25 21.05 13.1 16.6 10.9L10.9 16.6C13.1 21.05 6.25 23.4 5.75 18.25C2.95 18 2.05 14.95 3.75 13.25Z';
const clip = r(8, 2.5, 8, 4.5, 1.75);
const mattress = 'M10.5 16V10H18.5Q21 10 21 12.5V16Z';
const outerEar = 'M5 10C5 .5 19 .5 19 10Q19 13.3 15.65 15.75C13.5 17.3 14 21 10 21Q6 21 6 17';
const loop = 'M8 4.25Q6.25 6.25 6.25 8.5T9 13.75L16 21.25L19.25 18.5L12 10Z';

export default [
  health(
    'heartbeat',
    'detak jantung denyut nadi kardiologi kesehatan pulse heart rate ecg ekg cardiology',
    heart + 'M6 12h3l1.75-3.5 2.5 7 1.8-3.5H18',
    'M12 5.1C7 0 1.75 4 1.75 9.15C1.75 13.35 5.15 17.35 11 21Q12 21.7 13 21C18.85 17.35 22.25 13.35 22.25 9.15C22.25 4 17 0 12 5.1Z' +
      'M5.6 11H8.4L10 7.9Q11 6.4 11.85 8L13.55 12.65L14.2 11.5Q14.5 11 15 11H18.4a1 1 0 0 1 0 2H15.65L14 16Q13 17.6 12.25 15.9L10.55 11.2L9.8 12.5Q9.55 13 9 13H5.6a1 1 0 0 1 0-2Z',
    heart,
  ),
  health(
    'pill',
    'pil obat kapsul suplemen vitamin apotek capsule medicine tablet medication supplement pharmacy',
    half + 'M15.5 15.5L11.5 19.5A4.95 4.95 0 0 1 4.5 12.5L8.5 8.5M14.5 6.75Q16 5.25 17.5 6.75',
    [
      'M9.05 7.55L12.6 4A5.23 5.23 0 0 1 20 11.4L16.45 14.95ZM13.15 6.4C14.7 4.4 17.5 4.4 19 6.4A.95.95 0 0 1 17.55 7.6Q16 6.15 14.65 7.6A.95.95 0 0 1 13.15 6.4Z',
      'M7.55 9.05L14.95 16.45L11.4 20A5.23 5.23 0 0 1 4 12.6Z',
    ],
    half,
  ),
  health(
    'hospital',
    'rumah sakit klinik puskesmas gedung medis clinic medical healthcare emergency',
    tower + 'M7 9H5Q2.5 9 2.5 11.5V21H21.5V11.5Q21.5 9 19 9H17M12 6.5v5M9.5 9h5M10 21v-5h4v5',
    [
      'M7 21.5V5.5Q7 2 10.5 2H13.5Q17 2 17 5.5V21.5H14V16.5Q14 15.5 13 15.5H11Q10 15.5 10 16.5V21.5Z' +
        cross(12, 9),
      'M2 21.5V11.5Q2 9 4.5 9H5.5V21.5ZM22 21.5V11.5Q22 9 19.5 9H18.5V21.5Z',
    ],
    tower + r(10, 16, 4, 5),
  ),
  health(
    'stethoscope',
    'stetoskop dokter perawat periksa pemeriksaan kesehatan doctor nurse checkup diagnosis',
    'M5 3H3V8A4.5 4.5 0 0 0 12 8V3H10M7.5 12.5V15.5A5.5 5.5 0 0 0 18.5 15.5V11.25' + bell,
    [
      'M2 3.5Q2 2 3.5 2H5a1.25 1.25 0 0 1 0 2.5H4.25V8A3.25 3.25 0 0 0 10.75 8V4.5H10A1.25 1.25 0 0 1 10 2H11.5Q13 2 13 3.5V8A5.5 5.5 0 0 1 2 8Z',
      'M6.25 12H8.75V15.5A4.25 4.25 0 0 0 17.25 15.5V11H19.75V15.5A6.75 6.75 0 0 1 6.25 15.5Z',
      c(18.5, 8.5, 3.5) + c(18.5, 8.5, 1.25),
    ],
    ['M3 7H12V8A4.5 4.5 0 0 1 3 8Z', bell],
  ),
  health(
    'first-aid',
    'kotak p3k obat tas pertolongan pertama darurat kit medicine case emergency rescue',
    caseBody + handle + 'M12 10v7M8.5 13.5h7',
    [
      r(2, 6, 20, 15, 4) + cross(12, 13.5),
      'M7.5 6.5V5Q7.5 2 10.5 2H13.5Q16.5 2 16.5 5V6.5H14.5V5Q14.5 4 13.5 4H10.5Q9.5 4 9.5 5V6.5Z',
    ],
    caseBody,
  ),
  health(
    'syringe',
    'jarum suntik injeksi vaksin imunisasi injection vaccine shot needle immunization',
    barrel + 'M10 5L19 14M14.5 9.5l5-5M17.5 2.5l4 4M6.5 17.5l-4 4M8.5 8.5l2 2M6 11l1.5 1.5',
    [
      'M3.25 15.5Q2.25 14 3.75 12.5L5.25 11L7.5 13.25a1 1 0 0 0 1.45-1.4L6.7 9.6 8.4 7.9l2.4 2.4a1 1 0 0 0 1.4-1.4L9.8 6.5 11 5.3 18.7 13 11.5 20.25Q10 21.75 8.5 20.75Z',
      'M10.6 4.3l9.1 9.1a1 1 0 0 1-1.4 1.4L9.2 5.7a1 1 0 0 1 1.4-1.4Z',
      'M13.2 9.4l5.5-5.5 1.4 1.4-5.5 5.5Z',
      'M16.9 3.6a1 1 0 0 1 1.4-1.4l3.5 3.5a1 1 0 0 1-1.4 1.4Z',
      'M1.95 20.65L6.5 16.1l1.4 1.4-4.55 4.55a1 1 0 0 1-1.4-1.4Z',
    ],
    'M7 10L14 17L11.5 19.5Q10.5 20.5 9 20L4 15Q3.5 13.5 4.5 12.5Z',
  ),
  health(
    'bandage',
    'plester perban luka perawatan cedera wound plaster adhesive injury healing dressing',
    band + 'M6.4 11.2l6.4 6.4M11.2 6.4l6.4 6.4',
    [
      'M2.9 13.75L5 11.65L12.35 19L10.25 21.1A5.2 5.2 0 0 1 2.9 13.75Z',
      'M6.25 10.4L10.4 6.25L17.75 13.6L13.6 17.75Z' + c(10.6, 10.6, 1) + c(13.4, 13.4, 1),
      'M13.75 2.9L11.65 5L19 12.35L21.1 10.25A5.2 5.2 0 0 0 13.75 2.9Z',
    ],
    pad,
    vents,
  ),
  health(
    'ambulance',
    'ambulans ambulan mobil darurat pertolongan medis igd paramedic rescue emergency vehicle',
    'M4.25 17.75Q2.5 17.75 2.5 16V7Q2.5 4 5.5 4H11.5Q14.5 4 14.5 7V17.75M8.75 17.75H15.25M14.5 8H17Q18.5 8 19.5 10L21.5 13.5V16Q21.5 17.75 19.75 17.75M14.5 13.5H21.5M6 10h5M8.5 7.5v5' +
      tires,
    [
      'M1.75 17V6Q1.75 3.25 4.75 3.25H10.75Q13.5 3.25 13.5 6V17H10.5Q9.5 14.25 6.5 14.25T2.5 17Z' +
        cross(7.75, 9),
      'M15 7.25H17Q19.3 7.25 20.3 9.25L22.25 13V16Q22.25 17 21.5 17Q20 13.25 15 14.5ZM16.5 9.25V12.25H19.65L18.5 10Q18.1 9.25 17.25 9.25Z',
      c(6.5, 18.5, 2.75) + c(17.5, 18.5, 2.75),
    ],
    van,
  ),
  health(
    'medicine-bottle',
    'botol obat resep sirup farmasi apotek pharmacy prescription medication vitamin drug',
    cap + jar + 'M12 11.5v6M9 14.5h6',
    [
      r(5.5, 2, 13, 4, 1.5),
      'M6.75 7.5H17.25Q20.25 9 20.25 12V18Q20.25 21.75 16.5 21.75H7.5Q3.75 21.75 3.75 18V12Q3.75 9 6.75 7.5Z' +
        cross(12, 14.5),
    ],
    jar,
  ),
  health(
    'tooth',
    'gigi dokter gigi mulut perawatan gigi dentist dental oral care molar',
    tooth + 'M7.5 8.75Q7.5 6 10.25 7',
    tooth + 'M6.5 8.75Q6.5 4.75 10.5 6.1a.95.95 0 0 1-.5 1.8Q8.5 7.5 8.5 8.75a1 1 0 0 1-2 0Z',
    tooth,
  ),
  health(
    'lungs',
    'paru paru-paru napas pernapasan oksigen saluran nafas breaths oxygen respiratory breathing',
    leftLung + rightLung + 'M12 2.5V10L6.5 14M12 10L17.5 14',
    [
      'M9.75 8.2Q9.75 3.4 6.5 5.9Q1.75 11.25 1.75 18Q1.75 24.1 8.5 20Q9.75 19.15 9.75 17V13.1L7 15.1a1 1 0 0 1-1.2-1.6l3.95-2.85Z',
      'M14.25 8.2Q14.25 3.4 17.5 5.9Q22.25 11.25 22.25 18Q22.25 24.1 15.5 20Q14.25 19.15 14.25 17V13.1L17 15.1a1 1 0 0 0 1.2-1.6l-3.95-2.85Z',
      'M11 3a1 1 0 0 1 2 0V9.5L15 11L13.8 12.6 12 11.25 10.2 12.6 9 11 11 9.5Z',
    ],
    [leftLung, rightLung],
  ),
  health(
    'face-mask',
    'masker wajah medis perlindungan bedah surgical medical protection hygiene',
    mask +
      'M5.5 8Q2.5 6.5 2.5 9.5V12Q2.5 14 5.5 14M18.5 8Q21.5 6.5 21.5 9.5V12Q21.5 14 18.5 14M9 10h6M10 13.5h4',
    [
      'M7 6.25L11 4.5Q12 4.1 13 4.5L17 6.25Q19.25 4.7 21 6Q22.5 7 22.5 9.5V12Q22.5 15.5 18.5 15.75Q16.75 18.2 12 19.8Q7.25 18.2 5.5 15.75Q1.5 15.5 1.5 12V9.5Q1.5 7 3 6Q4.75 4.7 7 6.25ZM5 7.8Q3.5 7.5 3.5 9.5V12Q3.5 13.5 5 13.5ZM19 7.8Q20.5 7.5 20.5 9.5V12Q20.5 13.5 19 13.5Z' +
        r(8.25, 9, 7.5, 2, 1) +
        r(9.5, 12.75, 5, 2, 1),
    ],
    mask,
  ),
  health(
    'wheelchair',
    'kursi roda disabilitas aksesibilitas difabel disabled accessible mobility access',
    head +
      'M10.5 6.75V14H16.5L19.5 20L21.5 19M10.5 10H15M7 10Q2.5 11.75 3 16Q3.75 21 8.5 21Q12.5 21 13.75 17.5',
    [
      c(10.5, 4.25, 2.75),
      'M9 9Q9 7.75 10.5 7.75Q11.75 7.75 12 8.75H15.25a1.1 1.1 0 0 1 0 2.2H12V12.75H16.5Q17.4 12.75 18 13.75L20 18.3L20.75 17.95a1.15 1.15 0 0 1 1 2.1L20 20.95Q18.7 21.5 18 20.1L15.7 15.5H10.5Q9 15.5 9 14Z',
      'M7.5 8.75C.25 10 .15 20.25 7 21.85C11 22.8 14 20 15 17H12.5C9.65 22.6 1.35 17.6 6 12.15Q6.6 11.5 7.5 11.25Z',
    ],
    [head, 'M7 10Q2.5 11.75 3 16Q3.75 21 8.5 21Q12.5 21 13.75 17.5L10.5 14Z'],
  ),
  health(
    'glasses',
    'kacamata lensa mata penglihatan baca optik eyewear spectacles lens reading vision',
    lenses + 'M9.5 13Q12 11 14.5 13M2.5 11L5 6.5Q5.8 5 7.5 6M21.5 11L19 6.5Q18.2 5 16.5 6',
    [
      'M2 11Q2 10.25 3 10.25H9.5Q10.5 10.25 10.5 11V14.25Q10.5 18.75 6.25 18.75T2 14.25ZM13.5 11Q13.5 10.25 14.5 10.25H21Q22 10.25 22 11V14.25Q22 18.75 17.75 18.75T13.5 14.25Z',
      'M2 11Q2 10 4.25 5.8Q5.5 3.75 8 5a1 1 0 0 1-.85 1.8Q6.35 6.35 6 7L4 11.25ZM22 11Q22 10 19.75 5.8Q18.5 3.75 16 5a1 1 0 0 0 .85 1.8Q17.65 6.35 18 7L20 11.25ZM9.5 11.75Q12 10 14.5 11.75V14Q12 12.5 9.5 14Z',
    ],
    lenses,
  ),
  health(
    'blood-bag',
    'darah donor transfusi kantong infus donasi transfusion donation iv drip',
    bloodBag + blood + 'M12 2.5V4.5M9.5 18.5v2M14.5 18.5v3',
    [
      r(4.5, 4, 15, 15, 3.5) + blood,
      r(11, 1.5, 2, 3.5, 1),
      r(8.5, 17, 2, 4, 1),
      r(13.5, 17, 2, 5.5, 1),
    ],
    'M5 11.5Q8.5 13 12 11.5T19 11.5V15.5Q19 18.5 16 18.5H8Q5 18.5 5 15.5Z',
  ),
  health(
    'bone',
    'tulang rangka sendi ortopedi skeleton joint orthopedic fracture',
    bone,
    'M3.2 12.5Q4.45 11.25 7 12L12 7C10.5 2 17.75-.5 18.75 5.25C24.5 6.25 22 13.5 17 12L12 17C13.5 22 6.25 24.5 5.25 18.75C1.95 18.25 1 14.7 3.2 12.5Z',
    bone,
  ),
  health(
    'medical-record',
    'rekam medis catatan riwayat pasien resep kesehatan clipboard chart history prescription patient',
    clip + 'M8 5H6.5Q4 5 4 7.5V18Q4 21 7 21H17Q20 21 20 18V7.5Q20 5 17.5 5H16M12 10.5v7M8.5 14h7',
    [
      r(8, 2, 8, 5, 1.75),
      'M6.5 4.5V5.75Q6.5 8.5 9.5 8.5H14.5Q17.5 8.5 17.5 5.75V4.5Q20.75 4.5 20.75 8V18.5Q20.75 22 17.25 22H6.75Q3.25 22 3.25 18.5V8Q3.25 4.5 6.5 4.5Z' +
        cross(12, 15),
    ],
    'M8 5H6.5Q4 5 4 7.5V18Q4 21 7 21H17Q20 21 20 18V7.5Q20 5 17.5 5H16Q16 7 14.25 7H9.75Q8 7 8 5Z',
  ),
  health(
    'hospital-bed',
    'tempat tidur ranjang pasien opname rawat inap perawatan ward patient inpatient clinic',
    mattress + c(6.5, 10.5, 2.25) + 'M2.5 7V19.5M2.5 16H21V19.5M15.5 2.75V7.25M13.25 5H17.75',
    [
      c(6.75, 10, 2.875),
      'M11 14V10.5Q11 9.25 12.25 9.25H18.5Q22 9.25 22 12.75V19.5a1.25 1.25 0 0 1-2.5 0V17H3.75V19.5a1.125 1.125 0 0 1-2.25 0V6a1.125 1.125 0 0 1 2.25 0V14Z',
      cross(15.5, 4.75),
    ],
    mattress,
  ),
  health(
    'ear',
    'telinga pendengaran dengar suara hearing listen auditory audio',
    outerEar + 'M9 10C9 6 15 6 15 10Q15 12 13 13T11 16',
    'M4.5 10C4.5 -.5 19.5 -.5 19.5 10Q19.5 13.5 16.5 16Q15.25 17 14.75 18.5Q13.5 22 10 22Q5.5 22 5.5 17ZM8 10C8 4.6 16 4.6 16 10Q16 12.5 13.75 13.7Q12 14.35 12 16a1 1 0 0 1-2 0Q10 13.3 12.25 12.25Q14 11.55 14 10A2 2 0 0 0 10 10a1 1 0 0 1-2 0Z',
    outerEar + 'Z',
  ),
  health(
    'awareness-ribbon',
    'pita kanker solidaritas dukungan peduli kesadaran cancer support charity solidarity',
    'M6.25 8.5Q6.75 2.75 12 2.75T17.75 8.5Q17.75 10.5 15 13.75M12 17L8 21.25L4.75 18.5L9 13.75M6.25 8.5Q6.25 10.5 9 13.75L16 21.25L19.25 18.5L12 10L8 4.25M12 10L16 4.25',
    [
      'M7.75 3.75Q12 0 16.25 3.75L14.5 6.5Q12 5.5 9.5 6.5Z',
      'M6.5 5L19.85 18Q20.5 18.6 19.75 19.25L16.75 21.75Q16 22.45 15.25 21.6L8 13.9Q4 9.5 6.5 5Z',
      'M13 9.25L17.5 5Q19.65 8.5 16.25 12.5ZM8.15 15.75L11 18.6L8.75 21.6Q8 22.45 7.25 21.75L4.25 19.25Q3.5 18.6 4.15 18Z',
    ],
    loop,
  ),
];
