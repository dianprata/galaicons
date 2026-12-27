import { c, r, icon } from '../draw.mjs';

const study = (id, ...parts) => icon(id, 'education', ...parts);

const cap =
  'M10.5 4.1Q12 3.4 13.5 4.1L20.5 7.4Q22.5 8.35 20.5 9.3L13.5 12.6Q12 13.3 10.5 12.6L3.5 9.3Q1.5 8.35 3.5 7.4Z';
const school = 'M7 20.5V8Q7 7.1 7.8 6.5L11 4Q12 3.2 13 4L16.2 6.5Q17 7.1 17 8V20.5Z';
const bag = 'M4 12Q4 5 11 5H13Q20 5 20 12V18Q20 21.5 16.5 21.5H7.5Q4 21.5 4 18Z';
const pocket = 'M7.5 21.5V16Q7.5 13.5 10 13.5H14Q16.5 13.5 16.5 16V21.5';
const paper = 'M13 18.5H6Q2.5 18.5 2.5 15V7Q2.5 3.5 6 3.5H18Q21.5 3.5 21.5 7V15Q21.5 18 19 18.4';
const seal = c(16, 13, 3.5);
const board = r(3, 4, 18, 13, 2.5);
const rule =
  'M3.6 14.4L14.4 3.6Q16.2 1.8 18 3.6L20.4 6Q22.2 7.8 20.4 9.6L9.6 20.4Q7.8 22.2 6 20.4L3.6 18Q1.8 16.2 3.6 14.4Z';
const rubber = 'M7.5 20.5L3.7 16.7Q2 15 3.7 13.3L13 4Q14.8 2.2 16.6 4L20 7.4Q21.8 9.2 20 11L10.5 20.5Z';
const triangle = 'M3.5 5.1Q3.5 2.1 5.6 4.2L19.8 18.4Q21.9 20.5 18.9 20.5H5.5Q3.5 20.5 3.5 18.5Z';
const cut = 'M8 10.7L13.3 16H8Z';
const cup = 'M4.5 11H19.5L18.4 19Q18.1 21 16 21H8Q5.9 21 5.6 19Z';
const tools =
  'M6 11L4.7 5.8Q4.4 4.6 5.6 4.3L8.3 3.6Q9.5 3.3 9.8 4.5L11.4 11M13.8 11L15.2 5.7L18 2.7L19.3 6.8L18.2 11';
const beads = [
  [7, 7],
  [13, 7],
  [17, 12],
  [11, 12],
  [7, 17],
  [17, 17],
];
const counters = (width, height) =>
  beads.map(([x, y]) => r(x - width / 2, y - height / 2, width, height, width / 2)).join('');

export default [
  study(
    'graduation-cap',
    'wisuda toga kelulusan sarjana pendidikan kampus graduation mortarboard degree university college',
    cap + 'M5.5 10.25V16Q5.5 17.4 7 18.2Q12 21 17 18.2Q18.5 17.4 18.5 16V10.25M21.5 8.35V15.5',
    [
      'M10.5 3.5Q12 2.8 13.5 3.5L21.1 7.1Q23 8 21.1 9L13.5 12.6Q12 13.3 10.5 12.6L2.9 9Q1 8 2.9 7.1Z',
      'M5 12L10 14.4Q12 15.35 14 14.4L19 12V16Q19 18 17.2 19Q12 22 6.8 19Q5 18 5 16Z',
      r(20.2, 8, 1.9, 8.5, 0.95),
    ],
    cap,
  ),

  study(
    'school',
    'sekolah gedung pendidikan kelas kampus belajar school campus education building academy',
    school + 'M7 10H4.5Q2.5 10 2.5 12V20.5H21.5V12Q21.5 10 19.5 10H17M10.3 20.5V15H13.7V20.5',
    [
      'M6.5 21V8Q6.5 6.7 7.5 5.9L10.7 3.3Q12 2.3 13.3 3.3L16.5 5.9Q17.5 6.7 17.5 8V21H14V15Q14 14 13 14H11Q10 14 10 15V21Z' +
        c(12, 9, 1.8),
      'M2 21V11Q2 9 4 9H5V21ZM22 21V11Q22 9 20 9H19V21Z',
    ],
    school + 'M10.3 20.5V15H13.7V20.5Z',
    c(12, 9.5, 1.45),
  ),

  study(
    'backpack',
    'tas ransel sekolah pelajar siswa backpack bag satchel student school',
    bag + pocket + 'M9 5.2Q9 2.6 12 2.6T15 5.2M10 9.25H14',
    [
      'M3.25 12Q3.25 4.5 11 4.5H13Q20.75 4.5 20.75 12V18Q20.75 22 16.75 22H7.25Q3.25 22 3.25 18Z' +
        r(9, 8, 6, 2, 1) +
        r(6.5, 12, 11, 8, 2.75) +
        r(8.25, 13.75, 7.5, 4.5, 1.2),
      'M8 5.5Q8 1.8 12 1.8T16 5.5H14Q14 3.45 12 3.45T10 5.5Z',
    ],
    bag + pocket + 'Z',
  ),

  study(
    'diploma',
    'ijazah sertifikat kelulusan piagam penghargaan diploma certificate degree ribbon seal',
    paper + 'M6.5 8H11.5M6.5 12H9' + seal + 'M13.5 15.45V21.5L16 20L18.5 21.5V15.45',
    [
      'M11.6 19H5.5Q2 19 2 15.5V6.5Q2 3 5.5 3H18.5Q22 3 22 6.5V15.5Q22 18.2 20.4 18.7V15.5A5 5 0 1 0 11.6 15.5Z' +
        r(5, 6.5, 7, 1.9, 0.95) +
        r(5, 10.5, 4.5, 1.9, 0.95),
      c(16, 13, 3.25),
      'M13.25 17.25Q16 18.9 18.75 17.25V22L16 20.5L13.25 22Z',
    ],
    seal + 'M13.5 15.45V21.5L16 20L18.5 21.5V15.45Q16 17.55 13.5 15.45Z',
  ),

  study(
    'chalkboard',
    'papan tulis kapur kelas mengajar guru pelajaran chalkboard blackboard classroom teacher lesson',
    board + 'M8 17L5.5 21M16 17L18.5 21M6.5 10.5H11.5M9 8V13M15 9H17.5M15 12H17.5',
    [
      r(2, 3, 20, 14.5, 3) +
        'M8 7H10V9.2H12.2V11.2H10V13.4H8V11.2H5.8V9.2H8Z' +
        r(14, 7.6, 4.5, 1.8, 0.9) +
        r(14, 11, 4.5, 1.8, 0.9),
      'M7 16H10L6.75 21.25Q6 22.4 4.95 21.7Q4 21.1 4.7 19.9ZM17 16H14L17.25 21.25Q18 22.4 19.05 21.7Q20 21.1 19.3 19.9Z',
    ],
    board,
  ),

  study(
    'ruler',
    'penggaris mistar ukur panjang sentimeter ruler length measure stationery',
    rule + 'M6 12L8 14M9 9L10.25 10.25M12 6L14 8',
    'M3 14L5.25 11.75L7.6 14.1Q8.65 15.15 9.4 14.4T9.1 12.6L6.75 10.25L8.25 8.75L9.6 10.1Q10.65 11.15 11.4 10.4T11.1 8.6L9.75 7.25L11.25 5.75L13.6 8.1Q14.65 9.15 15.4 8.4T15.1 6.6L12.75 4.25L14 3Q16.25 .75 18.5 3L21 5.5Q23.25 7.75 21 10L10 21Q7.75 23.25 5.5 21L3 18.5Q.75 16.25 3 14Z',
    rule,
  ),

  study(
    'eraser',
    'penghapus karet hapus alat tulis eraser rubber remove stationery',
    rubber + 'M8 9L15 16M10.5 20.5H21',
    [
      'M8.6 8.2L13 3.8Q15.2 1.6 17.4 3.8L20.6 7Q22.8 9.2 20.6 11.4L16.2 15.8ZM7.3 9.5L14.9 17.1L10.9 21.1H7L3 17.1Q.8 14.9 3 12.7Z',
      r(7, 19.5, 15, 2, 1),
    ],
    'M8 9L13 4Q14.8 2.2 16.6 4L20 7.4Q21.8 9.2 20 11L15 16Z',
  ),

  study(
    'set-square',
    'penggaris siku segitiga geometri sudut set square triangle geometry angle drafting',
    triangle + cut + 'M3.5 10H4.8M3.5 14H4.8',
    'M2.5 4.5Q2.5 1 5 3.5L20.5 19Q23 21.5 19.5 21.5H5Q2.5 21.5 2.5 19Z' + 'M7 10L14 17H7Z',
    triangle + cut,
  ),

  study(
    'pencil-cup',
    'tempat pensil wadah alat tulis meja pena pencil cup holder pen stationery desk',
    cup + tools + 'M15.2 5.7L19.3 6.8',
    [
      'M3.5 11.5Q3.4 10.5 4.5 10.5H19.5Q20.6 10.5 20.5 11.5L19.3 19Q18.9 21.75 16 21.75H8Q5.1 21.75 4.7 19Z' +
        r(9, 14, 6, 2, 1),
      'M5 9L3.9 5.7Q3.4 4.1 5 3.6L8.3 2.7Q10 2.2 10.4 3.9L11.7 9ZM13.3 9L14.5 5.1L17.6 2Q18.5 1.1 18.9 2.4L20.1 6.4L19.4 9Z',
    ],
    cup,
  ),

  study(
    'drawing-compass',
    'jangka geometri lingkaran gambar matematika drawing compass geometry circle math drafting',
    c(12, 7, 3) + 'M12 2.5V4M10.4 9.5L5 21M13.6 9.5L19 21M4 13Q12 19.5 20 13',
    [
      c(12, 7, 4) + c(12, 7, 1.5),
      r(11, 1.8, 2, 3, 1),
      'M9.5 9L12 10L6.25 21.25Q5.6 22.5 4.45 22Q3.3 21.5 4 20ZM14.5 9L12 10L17.75 21.25Q18.4 22.5 19.55 22Q20.7 21.5 20 20Z',
      'M3.6 14Q2.5 13.1 3.2 12.25T5 12Q12 17.9 19 12Q20.1 11.4 20.8 12.25T20.4 14Q12 21 3.6 14Z',
    ],
    c(12, 7, 3) + 'M10.4 9.5L7.75 15.2Q12 17.3 16.25 15.2L13.6 9.5Q12 10.5 10.4 9.5Z',
  ),

  study(
    'abacus',
    'sempoa hitung berhitung angka matematika abacus arithmetic counting numbers math',
    r(2.5, 3, 19, 18, 2.5) + 'M2.5 7H21.5M2.5 12H21.5M2.5 17H21.5',
    [
      r(1.75, 2, 20.5, 20, 3) + r(4, 4.25, 16, 15.5, 1.2),
      counters(3.5, 4.25),
      ...[7, 12, 17].map((y) => r(3, y - 0.8, 18, 1.6, 0.8)),
    ],
    r(2.5, 3, 19, 18, 2.5),
    counters(3, 3.75),
  ),

  study(
    'microscope',
    'mikroskop lensa penelitian biologi laboratorium microscope biology lab lens research science',
    'M10 3L15 5.5L11 13.5L6 11ZM9.25 2.6L15.75 5.85M8.5 12.25L7.75 13.75M13.7 8.1C21.9 8.1 22.5 21 13.4 21M3.5 17H12M7 17V21M3.5 21H20.5',
    [
      'M9.2 2.6Q9.6 1.8 10.5 2.25L15.5 4.75Q16.4 5.2 16 6L12 14Q11.6 14.8 10.7 14.35L5.7 11.85Q4.8 11.4 5.2 10.6Z',
      'M14 7C24 7 24 22 14 22V19.5C20.7 19.5 20.7 9.5 13 9.5ZM7.5 11.5L10 12.75L9 14.75L6.5 13.5Z',
      r(2.5, 16, 10.5, 2, 1),
      r(5.5, 17, 3, 4),
      r(2.5, 19.5, 19, 2.5, 1.25),
    ],
    'M10 3L15 5.5L11 13.5L6 11Z',
  ),

  study(
    'flask',
    'labu erlenmeyer kimia cairan percobaan sains laboratorium flask chemistry experiment liquid science laboratory',
    'M8 3H16M9.5 3V9L4 17.4Q1.5 21 6 21H18Q22.5 21 20 17.4L14.5 9V3M6.5 13.6Q9 12 12 13.5T17.5 13.6',
    'M8 2H16A1 1 0 0 1 16 4H15.5V8.7L21 17Q24 22 18 22H6Q0 22 3 17L8.5 8.7V4H8A1 1 0 0 1 8 2ZM10.6 4V9.3L8.5 12.5Q10.5 12 12.3 12.8T15.8 13L13.4 9.3V4Z' +
      c(9, 17, 1.25) +
      c(14, 18.2, 1),
    'M6.5 13.6Q9 12 12 13.5T17.5 13.6L20 17.4Q22.5 21 18 21H6Q1.5 21 4 17.4Z',
  ),

  study(
    'test-tube',
    'tabung reaksi cairan percobaan sampel kimia test tube vial sample chemistry lab experiment',
    'M14 2.5L21.5 10M15 3.5L4 14.5A3.9 3.9 0 0 0 9.5 20L20.5 9M7 11.5H18M12.5 6L14 7.5',
    [
      'M14.5 3L3.35 14.15A4.6 4.6 0 0 0 9.85 20.65L21 9.5ZM10 10.4L15 5.4L18.6 9L17.2 10.4Z' +
        c(7.3, 16.7, 1.2),
      'M13.25 3.55Q12.55 2.85 13.35 2.05T14.95 2.15L21.85 9.05Q22.75 9.85 21.95 10.65T20.45 10.75Z',
    ],
    'M7 11.5H18L9.5 20A3.9 3.9 0 0 1 4 14.5Z',
  ),

  study(
    'magnet',
    'magnet tapal kuda kutub tarik fisika horseshoe magnet physics attraction magnetic force',
    'M4 3.5H9V13A3 3 0 0 0 15 13V3.5H20V13A8 8 0 0 1 4 13ZM4 8H9M15 8H20',
    'M3 9H9.5V13A2.5 2.5 0 0 0 14.5 13V9H21V13A9 9 0 0 1 3 13ZM3 7V4Q3 2.5 4.5 2.5H8Q9.5 2.5 9.5 4V7ZM14.5 7V4Q14.5 2.5 16 2.5H19.5Q21 2.5 21 4V7Z',
    'M4 8H9V13A3 3 0 0 0 15 13V8H20V13A8 8 0 0 1 4 13Z',
  ),

  study(
    'telescope',
    'teleskop teropong bintang astronomi pengamatan telescope astronomy stargazing observatory lens',
    'M8 7.5L18.5 3L21.5 10L11 14.5ZM9 9.8L2.5 12.6L3.7 15.4L10.2 12.6M15 4.5L18 11.5M12 14L7 21M12 14L17 21',
    [
      'M7.5 8.3Q7 7.1 8.2 6.6L14 4.1L17.5 12.3L11.7 14.8Q10.5 15.3 10 14.1ZM15.7 3.4L18.2 2.3Q19.4 1.8 19.9 3L22.4 8.8Q22.9 10 21.7 10.5L19.2 11.6ZM6.5 9.7L8.3 13.9L4.3 15.6Q3.1 16.1 2.6 14.9L1.8 13.1Q1.3 11.9 2.5 11.4Z',
      'M11.2 13H13L18.1 20Q19 21.2 17.9 21.9T16.1 21.4L12 15.9L7.9 21.4Q7.2 22.6 6.1 21.9T5.9 20Z',
    ],
    'M8 7.5L15 4.5L18 11.5L11 14.5Z',
  ),

  study(
    'atom',
    'atom inti elektron orbit fisika sains nuklir atom nucleus electron orbit physics science nuclear',
    'M4 4C8.4-.4 24.4 15.6 20 20S-.4 8.4 4 4ZM20 4C24.4 8.4 8.4 24.4 4 20S15.6-.4 20 4Z',
    [
      'M3.3 3.3C8.7-2.1 26.1 15.3 20.7 20.7S-2.1 8.7 3.3 3.3ZM5 5C2.5 7.5 16.5 21.5 19 19S7.5 2.5 5 5Z',
      'M20.7 3.3C26.1 8.7 8.7 26.1 3.3 20.7S15.3-2.1 20.7 3.3ZM19 5C21.5 7.5 7.5 21.5 5 19S16.5 2.5 19 5Z',
      c(12, 12, 1.65),
    ],
    'M4 4C8.4-.4 24.4 15.6 20 20S-.4 8.4 4 4Z',
    c(12, 12, 1.7),
  ),

  study(
    'dna',
    'dna gen genetika biologi heliks kromosom gene genetics biology double helix chromosome',
    'M5 3C5 12 19 12 19 21M19 3C19 12 5 12 5 21M5.3 5H18.7M5.3 19H18.7',
    [
      'M3.75 3A1.25 1.25 0 0 1 6.25 3C6.25 11 20.25 11 20.25 21A1.25 1.25 0 0 1 17.75 21C17.75 13 3.75 13 3.75 3Z',
      'M20.25 3A1.25 1.25 0 0 0 17.75 3C17.75 11 3.75 11 3.75 21A1.25 1.25 0 0 0 6.25 21C6.25 13 20.25 13 20.25 3Z',
      r(5, 4, 14, 2, 1) + r(5, 18, 14, 2, 1),
    ],
    'M5.3 5H18.7Q18 8.25 12 12Q6 8.25 5.3 5ZM5.3 19H18.7Q18 15.75 12 12Q6 15.75 5.3 19Z',
  ),

  study(
    'molecule',
    'molekul ikatan unsur struktur senyawa kimia molecule bond chemistry element compound structure',
    c(12, 11.5, 3.1) +
      c(5, 5, 2.5) +
      c(19, 5, 2.5) +
      c(12, 19.1, 2.35) +
      'M6.8 6.7L9.75 9.4M17.2 6.7L14.25 9.4M12 14.6V16.75',
    [
      c(12, 11.5, 4) + c(5, 5, 3.25) + c(19, 5, 3.25) + c(12, 19.25, 2.9),
      'M4 6L6 4L12 10L18 4L20 6L13.25 12.75V20H10.75V12.75Z',
    ],
    c(5, 5, 2.5) + c(19, 5, 2.5) + c(12, 19.1, 2.35),
  ),

  study(
    'planet',
    'planet saturnus cincin antariksa tata surya astronomi planet saturn ring space astronomy solar system',
    c(12, 12, 8) + 'M4.1 13.3C2.6 14.8 1.8 16.1 2.4 17.1C4.5 21.3 24.1 10.5 21.6 6.9Q21 5.9 18 6.7',
    [
      'M3.65 15.3A9 9 0 0 1 19.8 7.5Q14 13.2 3.65 15.3ZM5.7 18.4Q14 16.5 21 11A9 9 0 0 1 5.7 18.4Z',
      'M4.5 13.8Q.5 18.7 9 15.6C17 12.7 24 6.75 18 7.5L17 5.9C27.9 3.2 21.5 12.5 9.8 17.7Q-2 22 3.5 12Z',
    ],
    'M5.3 16.4Q12 15.4 19.7 9.9A8 8 0 0 1 5.3 16.4Z',
  ),
];
