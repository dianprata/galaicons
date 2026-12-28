import { c, r, part, dot, line, plate, group } from './world-parts.mjs';

const learn = group('education');
const books = 'M13 5L18 4L22 19L17 20Z';
const bell = 'M4 17Q6 15 6 12V10A6 6 0 0 1 18 10V12Q18 15 20 17Z';
const card = r(3, 6, 18, 15, 2.5);
const sheet = r(5, 3, 14, 18, 2);
const mark = part('M9 14L11 16L15 12', 'M8 14L9.5 12.5L11 14L14.5 10.5L16 12L11 17Z');
const brush = 'M5 14L10 19L21 8Q22 7 21 6L18 3Q17 2 16 3Z';
const pen = 'M3 21L6 9L14 6L18 10L15 18Z';
const glue = 'M7 10H17V19Q17 21 15 21H9Q7 21 7 19Z';
const protractor = 'M2 17V15A10 10 0 0 1 22 15V17Z';
const globe = c(11, 10, 6.5);
const beaker = 'M5 4H20L18 7V18Q18 21 15 21H9Q6 21 6 18V7Z';
const liquid = 'M6 13Q9 11 12 13T18 13V18Q18 21 15 21H9Q6 21 6 18Z';
const pipette = 'M3 21L4 16L13 7L17 11L8 20Z';
const goggles = 'M2 8Q12 4 22 8L21 15Q20 18 17 18H16Q14 18 12 14Q10 18 8 18H7Q4 18 3 15Z';
const lens = 'M12 6.3A7 7 0 0 1 12 17.7A7 7 0 0 1 12 6.3Z';
const quill = 'M5 17L6 10Q7 3 21 3Q21 9 18 13L13 14L15 16Q11 19 5 17Z';
const scope = 'M3 17V13A9 9 0 0 1 21 13V17Z';
const bulb = 'M9 17C9 14 5 14 5 9A7 7 0 0 1 19 9C19 14 15 14 15 17Z';
const divDots = [dot(12, 6, 2), dot(12, 18, 2)];
const blackboard = r(3, 4, 18, 13, 1.5);
const audiobook = r(8.5, 9, 7, 11.5, 1);

export default [
  learn(
    'library-books',
    'buku perpustakaan bacaan rak koleksi study reading shelf',
    r(3, 4, 5, 16, 1) + books,
    plate(r(2.5, 4, 5.5, 16, 1), line(4, 15, 6.5, 15, 1.6)),
    part(r(8, 3, 5, 17, 1), r(9, 2.5, 4, 17.5, 1)),
    plate(books, line(15, 8, 18, 7.3, 1.5)),
  ),
  learn(
    'school-bell',
    'bel sekolah lonceng panggilan kelas istirahat class ring break',
    bell,
    plate(bell, line(9, 9, 10, 8, 1.7)),
    line(12, 2.5, 12, 4),
    line(10, 20.5, 14, 20.5),
    line(2.5, 7, 2.5, 10),
    line(21.5, 7, 21.5, 10),
  ),
  learn(
    'student-id',
    'kartu mahasiswa pelajar identitas tanda pengenal identity badge school',
    card,
    plate(
      card,
      part(c(8, 12, 2)),
      part('M5 17Q8 14 11 17', 'M4.5 18Q8 12 11.5 18Z'),
      line(14, 12, 18, 12),
      line(14, 16, 17, 16),
    ),
    part(r(9, 3, 6, 5, 1.5), r(9, 2, 6, 3, 1)),
  ),
  learn(
    'pencil-case',
    'kotak pensil tempat alat tulis sekolah pena stationery pouch writing',
    r(2.5, 6, 19, 12, 4),
    plate(r(2.5, 6, 19, 12, 4), part('M2.5 11H21.5M8 11V14', 'M4 10H20V12H9V15H7V12H4Z')),
    line(16, 6, 19, 3),
  ),
  learn(
    'fountain-pen',
    'pulpen mata pena tinta menulis kaligrafi nib ink writing',
    pen,
    plate(pen, part(c(11, 13, 2)), line(5, 19, 9, 15, 1.5)),
    part('M14 6L17 3L21 7L18 10', 'M15 5L17 2L22 7L19 9Z'),
  ),
  learn(
    'glue',
    'lem perekat botol tempel kertas kerajinan adhesive craft paste',
    glue,
    plate(glue, line(10, 15, 14, 15)),
    part('M9 10V6L12 2L15 6V10M9 6H15', 'M8 9V6L12 2L16 6V9Z'),
  ),
  learn(
    'highlighter',
    'stabilo penanda spidol sorot warna teks marker highlight text',
    brush,
    plate(brush, line(10, 11, 13, 14, 1.8)),
    part('M5 14L2.5 19H9L10 18', 'M4 15L2 19H8Z'),
    line(14, 21, 21, 21),
  ),
  learn(
    'pencil-sharpener',
    'rautan serutan pensil meraut penajam blade stationery school',
    r(5, 3, 14, 18, 3),
    plate(r(5, 3, 14, 18, 3), part(r(9, 6, 6, 9, 1)), line(10, 18, 14, 18, 1.8)),
    dot(12, 10, 1.2),
  ),
  learn(
    'protractor',
    'busur derajat sudut pengukur geometri angle measure geometry',
    protractor,
    plate(
      protractor,
      part('M7 17V15A5 5 0 0 1 17 15V17', 'M7 15A5 5 0 0 1 17 15Z'),
      part('M12 6L12 8', line(12, 6.5, 12, 8.5, 1.7).solid),
      part('M6 8L7.5 9.5', line(6.5, 8.5, 7.75, 10, 1.7).solid),
      part('M18 8L16.5 9.5', line(17.5, 8.5, 16.25, 10, 1.7).solid),
    ),
  ),
  learn(
    'globe-stand',
    'bola dunia globe meja bumi geografi earth geography world',
    globe,
    plate(
      globe,
      part('M4.5 10H17.5M11 3.5Q6 10 11 16.5Q16 10 11 3.5Z', 'M6 9H9L10 5H12L11 9H16V11H11L12 15H10L9 11H6Z'),
    ),
    part('M19 4A10 10 0 0 1 5 18', 'M18 4A9 9 0 0 1 5 17L4 19A11 11 0 0 0 20 3Z'),
    line(11, 20, 11, 22),
    line(7, 22, 15, 22),
  ),
  learn(
    'chemistry-beaker',
    'gelas ukur kimia cairan lab percobaan science laboratory experiment',
    liquid,
    plate(beaker, part('M6 13Q9 11 12 13T18 13', 'M8 12Q10 11 12 12T16 12V6H8Z'), dot(10, 17, 1)),
    line(6, 9, 11, 9, 1.6),
  ),
  learn(
    'test-tube-rack',
    'rak tabung reaksi kimia percobaan science chemistry samples laboratory',
    r(5, 12, 5, 8, 2.5) + r(14, 12, 5, 8, 2.5),
    ...[5, 14].flatMap((x) => [
      part(r(x, 4, 5, 16, 2.5), r(x - 0.5, 4, 6, 17, 2.5) + r(x + 1.25, 6, 2.5, 5, 0.5)),
      line(x - 1, 4, x + 6, 4),
    ]),
    line(2.5, 12, 21.5, 12),
  ),
  learn(
    'pipette',
    'pipet tetes cairan laboratorium kimia dropper chemistry laboratory',
    pipette,
    plate(pipette, line(7, 17, 10, 14, 1.5)),
    part('M13 7L16 4Q18 1 21 4Q23 6 20 8L17 11', 'M14 6L16 3Q19 1 21 3Q23 5 21 8L18 10Z'),
    line(11, 5, 19, 13),
    part('M18 16Q13 21 18 22Q23 21 18 16Z'),
  ),
  learn(
    'safety-goggles',
    'kacamata pelindung mata keselamatan laboratorium lab protection glasses',
    goggles,
    plate(goggles, line(6, 12, 8, 10), line(16, 12, 18, 10)),
    line(2, 8, 3.5, 5),
    line(22, 8, 20.5, 5),
  ),
  learn(
    'square-root',
    'akar kuadrat matematika hitung radical algebra math',
    r(12, 9, 8, 9, 1),
    part('M3 12H6L9 19L12 5H21', 'M2 11H6.5L8.5 16L11 4H22V6.5H13L10 20H8L5 13H2Z'),
    line(14, 13, 19, 18),
    line(14, 18, 19, 13),
  ),
  learn(
    'pi',
    'pi lingkaran matematika konstanta geometri math ratio circle geometry',
    'M3 9Q4 6 7 6H21V9H17V16L20 18L15 19V9H10L8 19H5L8 9Z',
    part(
      'M3 9Q4 6 7 6H21M9 6Q9 16 6 19M16 6V16Q16 20 20 18',
      'M2 9Q3 5 7 5H22V8H17.5V16Q17.5 18 20.5 16V19Q14 22 14 16V8H10.5Q10 17 7 20L4.5 18.5Q7.5 15.5 7.5 8Q5 8 4.5 10Z',
    ),
  ),
  learn(
    'division',
    'bagi pembagian aritmetika matematika operasi hitung divide math calculation',
    c(12, 6, 3.5) + c(12, 18, 3.5) + r(3, 11, 18, 2, 1),
    part(r(3, 11, 18, 2, 1), r(2, 10.5, 20, 3, 1.5)),
    ...divDots,
  ),
  learn(
    'venn-diagram',
    'diagram venn himpunan irisan gabungan matematika intersection overlap set math',
    lens,
    part(c(8.5, 12, 6.5) + c(15.5, 12, 6.5), c(8.5, 12, 6.5) + c(15.5, 12, 6.5)),
  ),
  learn(
    'letter-blocks',
    'balok huruf alfabet belajar anak permainan alphabet abc toy learning',
    r(7, 3, 10, 9, 1.5),
    plate(r(7, 3, 10, 9, 1.5), part('M10 9L12 5.5L14 9M11 8H13', 'M9 10L11.5 5H12.5L15 10H13L12 8L11 10Z')),
    plate(r(2.5, 12, 9.5, 9, 1.5), part(c(7, 16.5, 1.75))),
    plate(r(12, 12, 9.5, 9, 1.5), line(15, 16.5, 18, 16.5)),
  ),
  learn(
    'flashcards',
    'kartu belajar hafalan ujian latihan kosakata revision memory vocabulary study',
    r(7, 6, 14, 15, 2),
    plate(r(7, 6, 14, 15, 2), line(11, 11, 17, 11), line(11, 15, 14, 15)),
    part('M4 17L2.5 6Q2 4 4 4L16 2.5', 'M3 18L1.5 6Q1 3 4 3L16 1.5L16 3.5L4 5L5.5 18Z'),
  ),
  learn(
    'exam',
    'lembar ujian tes nilai tugas jawaban benar assignment test quiz pass',
    sheet,
    plate(sheet, line(9, 8, 15, 8), mark),
  ),
  learn(
    'dictionary',
    'kamus bahasa kata terjemahan buku kosakata vocabulary translate language',
    r(4, 3, 16, 18, 2.5),
    plate(
      r(4, 3, 16, 18, 2.5),
      part('M9 13L12 6L15 13M10 11H14', 'M8 14L11 6H13L16 14H14L13.5 12.5H10.5L10 14ZM11.5 11H12.5L12 9Z'),
      line(6, 17, 18, 17),
    ),
  ),
  learn(
    'book-audio',
    'buku audio dengar narasi cerita audiobook headphones listen',
    audiobook,
    plate(audiobook, part('', r(10, 12.5, 4, 2, 1), r(10.75, 12.75, 2.5, 1.5, 0.75))),
    part('M3 14.5V12A9 9 0 0 1 21 12V14.5', 'M2 14.5V12A10 10 0 0 1 22 12V14.5H20V12A8 8 0 0 0 4 12V14.5Z'),
    part(r(2.5, 14.5, 2, 6, 1), r(2, 14.5, 3, 6, 1.5)),
    part(r(19.5, 14.5, 2, 6, 1), r(19, 14.5, 3, 6, 1.5)),
  ),
  learn(
    'spell-check',
    'koreksi ejaan bahasa huruf benar periksa spelling grammar proofread',
    'M5 12L10 3L15 12Z',
    part('M3 17L10 3L15 13M6 12H14', 'M2 17L9 2H11L16 13H6L4 18ZM7.5 11H12.5L10 6Z'),
    line(11, 18, 14, 21, 2.5),
    line(14, 21, 21, 14, 2.5),
  ),
  learn(
    'quill',
    'pena bulu tulisan sejarah naskah tinta klasik writing feather ink history',
    quill,
    plate(quill, line(7, 15, 15, 8)),
    line(3, 21, 9, 15),
  ),
  learn(
    'observatory',
    'observatorium bintang teropong astronomi langit stars astronomy telescope',
    scope,
    plate(scope, part('M11 4L15 11H21', 'M9 6L14 12H19V10L13 5Z')),
    line(15, 10, 20, 3),
    line(18, 2.5, 21.5, 5),
    line(5, 17, 5, 21),
    line(19, 17, 19, 21),
    line(3, 21, 21, 21),
  ),
  learn(
    'light-bulb',
    'ide gagasan pengetahuan lampu bohlam inspirasi idea inspiration knowledge',
    bulb,
    plate(bulb, part('M12 17V12L9 9M12 12L15 9', 'M11 16V12L8 9L9 8L12 10.5L15 8L16 9L13 12V16Z')),
    line(10, 21, 14, 21),
  ),
  learn(
    'class-schedule',
    'jadwal kelas pelajaran sekolah kalender timetable lesson agenda',
    r(3, 9, 18, 12, 2),
    plate(r(3, 5, 18, 16, 2), line(5, 9, 19, 9), line(8, 13, 11, 13), line(13, 17, 17, 17)),
    line(8, 3, 8, 6),
    line(16, 3, 16, 6),
  ),
  learn(
    'science-fair',
    'pameran sains presentasi proyek ilmiah poster presentation research project',
    blackboard,
    plate(blackboard, part('M8 13L10 10L12 12L16 7', 'M6 13L10 8L12 10L15 6L17 7L12 14L10 12L8 14Z')),
    line(9, 17, 6, 21),
    line(15, 17, 18, 21),
  ),
  learn(
    'ribbon-scroll',
    'gulungan ijazah pita dokumen kelulusan parchment certificate graduation',
    'M3 14L14 3L21 10L10 21Z',
    plate(
      'M3 14L14 3Q16 1 20 5Q23 8 21 10L10 21Q8 23 4 19Q1 16 3 14Z',
      part('M3 14Q6 11 10 21', 'M4 15Q7 14 9 20Q5 19 4 15Z'),
      line(9, 10, 14, 15, 1.8),
    ),
    part('M13 14L19 20V17H22L16 11Z'),
  ),
];
