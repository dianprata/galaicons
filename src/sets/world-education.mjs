import { c, r, part, dot, line, plate, group } from './world-parts.mjs';

const learn = group('education');
const books = 'M14.08 4.78L16.92 4.22Q18 4 18.28 5.06L21.72 17.94Q22 19 20.92 19.22L18.08 19.78Q17 20 16.72 18.94L13.28 6.06Q13 5 14.08 4.78Z';
const bell = 'M4.66 16.25Q6 14.46 6 12V10A6 6 0 0 1 18 10V12Q18 14.46 19.34 16.25Q20 17 18.98 17Q12 18.58 5.02 17Q4 17 4.66 16.25Z';
const card = r(3, 6, 18, 15, 3.75);
const sheet = r(5, 3, 14, 18, 3.25);
const mark = part('M9 14L10.28 15.28Q11 16 11.72 15.28L15 12', 'M8.54 13.46L8.96 13.04Q9.5 12.5 10.04 13.04L10.46 13.46Q11 14 11.54 13.46L13.96 11.04Q14.5 10.5 15.04 11.04L15.46 11.46Q16 12 15.46 12.54L11.78 16.22Q11 17 10.22 16.22L8.54 14.54Q8 14 8.54 13.46Z');
const brush = 'M5.78 14.78L9.22 18.22Q10 19 10.74 18.26L20.4 8.6Q22 7 20.4 5.4L18.6 3.6Q17 2 15.4 3.6L5.74 13.26Q5 14 5.78 14.78Z';
const pen = 'M3.3 19.8L5.73 10.07Q6 9 7.03 8.61L12.97 6.39Q14 6 14.78 6.78L17.22 9.22Q18 10 17.61 11.03L15.39 16.97Q15 18 13.93 18.27L4.2 20.7Q3 21 3.3 19.8Z';
const glue = 'M8.1 10H15.9Q17 10 17 10.98V18.05Q17 21 14.05 21H9.95Q7 21 7 18.05V10.98Q7 10 8.1 10Z';
const protractor = 'M2 16.28V15A10 10 0 0 1 22 15V16.28Q22 17 21.28 17H2.72Q2 17 2 16.28Z';
const globe = c(11, 10, 6.75);
const beaker = 'M6.14 4H18.77Q20 4 19.32 5.03L18 7V17.05Q18 21 14.05 21H9.95Q6 21 6 17.05V7L5.36 5.08Q5 4 6.14 4Z';
const liquid = 'M6.92 12.48Q9.46 11.31 12 13Q14.49 14.66 16.97 13.57Q18 13 18 14V17.05Q18 21 14.05 21H9.95Q6 21 6 17.05V13.89Q6 13 6.92 12.48Z';
const pipette = 'M3.24 19.79L4 16L12.22 7.78Q13 7 13.78 7.78L16.22 10.22Q17 11 16.22 11.78L8 20L4.21 20.76Q3 21 3.24 19.79Z';
const goggles = 'M3.02 7.61Q12 4.39 20.98 7.61Q22 8 21.84 9.09L21 15Q20.11 18.16 17 18H16Q14.28 18 12.55 15.03Q12 14 11.45 15.03Q9.72 18 8 18H7Q3.9 18.16 3 15L2.16 9.09Q2 8 3.02 7.61Z';
const lens = 'M12 6.3A7 7 0 0 1 12 17.7A7 7 0 0 1 12 6.3Z';
const quill = 'M5.16 15.91L6 10Q6.96 3.27 19.92 3.01Q21 3 20.97 4.08Q20.73 9.37 18 13L14 13.8Q13 14 13.72 14.72L14.28 15.28Q15 16 14.16 16.56Q10.75 18.58 6.03 17.31Q5 17 5.16 15.91Z';
const scope = 'M3 14V13A9 9 0 0 1 21 13V14Q21 16 19 16.5Q12 18 5 16.5Q3 16 3 14Z';
const bulb = 'M8 16C7 13.75 4.75 13.5 4.75 9C4.75 .25 19.25 .25 19.25 9C19.25 13.5 17 13.75 16 16Q15.5 17.5 12 17.5Q8.5 17.5 8 16Z';
const divDots = [dot(12, 6, 2.25), dot(12, 18, 2.25)];
const blackboard = r(3, 4, 18, 13, 2.75);
const audiobook = 'M8.25 12Q8.25 9 11.25 9H12.75Q15.75 9 15.75 12V17.5Q15.75 20.5 12 20.5Q8.25 20.5 8.25 17.5Z';

export default [
  learn(
    'library-books',
    'buku perpustakaan bacaan rak koleksi study reading shelf',
    r(2.5, 4, 5.5, 16, 1.625) + books,
    plate(r(2.5, 4, 5.5, 16, 1.625), part('M2.55 15H7.95', line(4, 15, 6.5, 15, 1.6).solid)),
    part(r(8, 3, 5, 17, 1.625), r(9, 2.5, 4, 17.5, 1.625)),
    plate(books, part('M13.87 8.2L18.8 7.16', line(15, 8, 17.65, 7.4, 1.5).solid)),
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
      part(c(8, 12, 2.25)),
      part('M5 17Q8 13.69 11 17', 'M5.12 17.03Q8 12.97 10.88 17.03Q11.5 18 10.27 18H5.73Q4.5 18 5.12 17.03Z'),
      line(14, 12, 18, 12),
      line(14, 16, 17, 16),
    ),
    part(r(9, 3, 6, 5, 2.125), r(9, 2, 6, 3, 1)),
  ),
  learn(
    'pencil-case',
    'kotak pensil tempat alat tulis sekolah pena stationery pouch writing',
    r(2.5, 6, 19, 12, 5.25),
    plate(r(2.5, 6, 19, 12, 5.25), part('M2.5 11H21.5M8 11V14', 'M4.72 10H19.28Q20 10 20 10.72V11.28Q20 12 19.28 12H10.08Q9 12 9 13.08V14.28Q9 15 8.28 15H7.72Q7 15 7 14.28V13.08Q7 12 5.92 12H4.72Q4 12 4 11.28V10.72Q4 10 4.72 10Z')),
    line(16, 6, 19, 3),
  ),
  learn(
    'fountain-pen',
    'pulpen mata pena tinta menulis kaligrafi nib ink writing',
    pen,
    plate(
      pen,
      part(
        c(11, 13, 2.25) + 'M3.44 20.56L9.38 14.62',
        'M6.03 19.03L10.03 15.03A2.25 2.25 0 1 0 8.97 13.97L4.97 17.97A.75 .75 0 0 0 6.03 19.03Z',
      ),
    ),
    part('M13.78 6.22L16.22 3.78Q17 3 17.78 3.78L20.22 6.22Q21 7 20.22 7.78L17.78 10.22', 'M15.61 4.08L16.39 2.92Q17 2 17.78 2.78L21.22 6.22Q22 7 21.08 7.61L19.92 8.39Q19 9 18.22 8.22L15.78 5.78Q15 5 15.61 4.08Z'),
  ),
  learn(
    'glue',
    'lem perekat botol tempel kertas kerajinan adhesive craft paste',
    glue,
    plate(glue, line(10, 15, 14, 15)),
    part('M9 10V6L11.34 2.88Q12 2 12.66 2.88L15 6V10M9 6H15', 'M8 7.92V6L11.22 2.78Q12 2 12.78 2.78L16 6V7.92Q16 9 14.92 9H9.08Q8 9 8 7.92Z'),
  ),
  learn(
    'highlighter',
    'stabilo penanda spidol sorot warna teks marker highlight text',
    brush,
    plate(brush, line(10, 11, 13, 14, 1.8)),
    part('M5.32 14L3.05 17.9Q2.5 19 3.73 19H8.75Q9.38 19 9.63 18.62', 'M3.45 16.1L2.55 17.9Q2 19 3.23 19H6.77Q8 19 7.13 18.13L4.87 15.87Q4 15 3.45 16.1Z'),
    line(14, 21, 21, 21),
  ),
  learn(
    'pencil-sharpener',
    'rautan serutan pensil meraut penajam blade stationery school',
    r(5, 3, 14, 18, 4.25),
    plate(r(5, 3, 14, 18, 4.25), part(r(9, 6, 6, 9, 1.625)), line(10, 18, 14, 18, 1.8)),
    dot(12, 10, 1.2),
  ),
  learn(
    'protractor',
    'busur derajat sudut pengukur geometri angle measure geometry',
    protractor,
    plate(
      protractor,
      part('M7 17V15A5 5 0 0 1 17 15V17', 'M7 15A5 5 0 0 1 17 15Z'),
      part('M12 5.05V8', line(12, 6.5, 12, 8.5, 1.7).solid),
      part('M5.54 7.44L7.5 9.5', line(6.5, 8.5, 7.75, 10, 1.7).solid),
      part('M18.46 7.44L16.5 9.5', line(17.5, 8.5, 16.25, 10, 1.7).solid),
    ),
  ),
  learn(
    'globe-stand',
    'bola dunia globe meja bumi geografi earth geography world',
    globe,
    plate(
      globe,
      part('M4.3 10H17.7M11 3.3Q5.63 10 11 16.7Q16.37 10 11 3.3Z', 'M6.72 9H7.92Q9 9 9.26 7.95L9.83 5.7Q10 5 10.72 5H11.28Q12 5 11.83 5.7L11.27 7.93Q11 9 12.1 9H15.28Q16 9 16 9.72V10.28Q16 11 15.28 11H12.1Q11 11 11.27 12.07L11.83 14.3Q12 15 11.28 15H10.72Q10 15 9.83 14.3L9.26 12.05Q9 11 7.92 11H6.72Q6 11 6 10.28V9.72Q6 9 6.72 9Z'),
    ),
    part('M19 4A10 10 0 0 1 5 18', 'M18 4A9 9 0 0 1 5 17L4 19A11 11 0 0 0 20 3Z'),
    line(11, 20, 11, 22),
    line(7, 22, 15, 22),
  ),
  learn(
    'chemistry-beaker',
    'gelas ukur kimia cairan lab percobaan science laboratory experiment',
    liquid,
    plate(beaker, part('M6 13Q9 10.79 12 13Q15 15.21 18 13', 'M8.72 11.7Q10.36 11.18 12 12Q13.64 12.82 15.28 12.3Q16 12 16 11.2V7.1Q16 6 14.9 6H9.1Q8 6 8 7.1V11.2Q8 12 8.72 11.7Z'), dot(10, 17, 1)),
    line(6, 9, 11, 9, 1.6),
  ),
  learn(
    'test-tube-rack',
    'rak tabung reaksi kimia percobaan science chemistry samples laboratory',
    r(5, 12, 5, 8, 2.5) + r(14, 12, 5, 8, 2.5),
    ...[5, 14].flatMap((x) => [
      part(r(x, 4, 5, 16.5, 2.5), r(x - 0.5, 4, 6, 17.5, 3) + r(x + 1.25, 6, 2.5, 5, 0.5)),
      line(x - 1, 4, x + 6, 4),
    ]),
    line(2.5, 12, 21.5, 12),
  ),
  learn(
    'pipette',
    'pipet tetes cairan laboratorium kimia dropper chemistry laboratory',
    pipette,
    plate(pipette, line(7, 17, 10, 14, 1.5)),
    part('M13 7L16 4Q17.95 0.69 21 4Q23.26 6 20 8L17 11', 'M14.61 5.08L16 3Q19.05 0.79 21 3Q23.21 4.95 21 8L18.92 9.39Q18 10 17.22 9.22L14.78 6.78Q14 6 14.61 5.08Z'),
    line(11, 5, 19, 13),
    part('M17.28 16.75Q13.39 21.08 18 22Q22.61 21.08 18.72 16.75Q18 16 17.28 16.75Z'),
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
    r(12, 9, 8, 9, 1.875),
    part('M3 12H4.92Q6 12 6.43 12.99L8.51 17.87Q9 19 9.26 17.8L11.77 6.08Q12 5 13.1 5H21', 'M2.72 11H5.4Q6.5 11 6.91 12.02L8.04 14.86Q8.5 16 8.75 14.79L10.78 5.08Q11 4 12.1 4H21.1Q22 4 22 4.9V5.6Q22 6.5 21.1 6.5H14.1Q13 6.5 12.76 7.57L10.16 19.3Q10 20 9.28 20H8.72Q8 20 7.72 19.34L5.43 13.99Q5 13 3.92 13H2.72Q2 13 2 12.28V11.72Q2 11 2.72 11Z'),
    line(14, 13, 19, 18),
    line(14, 18, 19, 13),
  ),
  learn(
    'pi',
    'pi lingkaran matematika konstanta geometri math ratio circle geometry',
    'M3.42 8.02Q4.54 6 7 6H19.92Q21 6 21 7.08V7.92Q21 9 19.92 9H18.1Q17 9 17 10.1V14.9Q17 16 17.92 16.61L18.97 17.32Q20 18 18.79 18.24L16.08 18.78Q15 19 15 17.9V10.1Q15 9 13.9 9H11.1Q10 9 9.78 10.08L8.21 17.94Q8 19 6.92 19H6.08Q5 19 5.31 17.97L7.68 10.05Q8 9 6.9 9H4.14Q3 9 3.42 8.02Z',
    part(
      'M3 9Q3.9 5.84 7 6H21M9 6Q9.16 16.37 6 19M16 6V16Q15.79 20.32 20 18',
      'M2.28 8.11Q3.47 5 7 5H20.92Q22 5 22 6.08V6.92Q22 8 20.92 8H18.6Q17.5 8 17.5 9.1V16Q17.5 17.7 19.67 16.51Q20.5 16 20.5 17.08V17.92Q20.5 19 19.56 19.4Q14 21.55 14 16V9.1Q14 8 12.9 8H11.6Q10.5 8 10.43 9.08Q9.9 16.12 7.7 19.17Q7 20 6.1 19.46L5.4 19.04Q4.5 18.5 5.2 17.69Q7.34 14.79 7.49 8.88Q7.5 8 6.66 8.06Q5.3 8.3 4.74 9.34Q4.5 10 3.81 9.72L2.9 9.36Q2 9 2.28 8.11Z',
    ),
  ),
  learn(
    'division',
    'bagi pembagian aritmetika matematika operasi hitung divide math calculation',
    c(12, 6, 3.75) + c(12, 18, 3.75) + r(3, 11, 18, 2, 1),
    part('M3 12H21', r(2, 10.5, 20, 3, 1.5)),
    ...divDots,
  ),
  learn(
    'venn-diagram',
    'diagram venn himpunan irisan gabungan matematika intersection overlap set math',
    lens,
    part(c(8.5, 12, 6.75) + c(15.5, 12, 6.75), c(8.5, 12, 6.75) + c(15.5, 12, 6.75)),
  ),
  learn(
    'letter-blocks',
    'balok huruf alfabet belajar anak permainan alphabet abc toy learning',
    r(7, 3, 10, 9, 2.375),
    plate(r(7, 3, 10, 9, 2.375), part('M10 9L11.39 6.57Q12 5.5 12.61 6.57L14 9M10.62 8H13.38', 'M9.32 9.36L11.5 5H12.5L14.68 9.36Q15 10 14.28 10H13.72Q13 10 12.68 9.36L12.36 8.72Q12 8 11.64 8.72L11.32 9.36Q11 10 10.28 10H9.72Q9 10 9.32 9.36Z')),
    plate(r(2.5, 12, 9.5, 9, 2.375), part(c(7, 16.5, 2))),
    plate(r(12, 12, 9.5, 9, 2.375), line(15, 16.5, 18, 16.5)),
  ),
  learn(
    'flashcards',
    'kartu belajar hafalan ujian latihan kosakata revision memory vocabulary study',
    r(7, 6, 14, 15, 3.25),
    plate(r(7, 6, 14, 15, 3.25), line(11, 11, 17, 11), line(11, 15, 14, 15)),
    part('M4 17L2.5 6Q2 4 4 4L16 2.5', 'M2.89 17.11L1.5 6Q0.82 2.84 4 3L15.29 1.59Q16 1.5 16 2.22V2.78Q16 3.5 15.29 3.59L5.09 4.86Q4 5 4.13 6.09L5.4 17.11Q5.5 18 4.6 18H3.9Q3 18 2.89 17.11Z'),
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
    r(4, 3, 16, 18, 3.75),
    plate(
      r(4, 3, 16, 18, 3.75),
      part('M9 13L11.51 7.13Q12 6 12.49 7.13L15 13M10 11H14', 'M8.25 13.33L10.75 6.67Q11 6 11.72 6H12.28Q13 6 13.25 6.67L15.75 13.33Q16 14 15.28 14H14.57Q14 14 13.82 13.46L13.68 13.04Q13.5 12.5 12.93 12.5H11.07Q10.5 12.5 10.32 13.04L10.18 13.46Q10 14 9.43 14H8.72Q8 14 8.25 13.33ZM10.875 11H13.125L12.25 8.375Q12 7.625 11.75 8.375Z'),
      line(6, 17, 18, 17),
    ),
  ),
  learn(
    'book-audio',
    'buku audio dengar narasi cerita audiobook headphones listen',
    audiobook,
    plate(audiobook, part('', 'M10.5 14A1 1 0 0 1 11 12.25Q12 12.75 13 12.25A1 1 0 0 1 13.5 14Q12 14.75 10.5 14Z', 'M10.5 14A1 1 0 0 1 11 12.25Q12 12.75 13 12.25A1 1 0 0 1 13.5 14Q12 14.75 10.5 14Z')),
    part('M3 13.64V12A9 9 0 0 1 21 12V13.64', 'M2 13.78V12A10 10 0 0 1 22 12V13.78Q22 14.5 21.28 14.5H20.72Q20 14.5 20 13.78V12A8 8 0 0 0 4 12V13.78Q4 14.5 3.28 14.5H2.72Q2 14.5 2 13.78Z'),
    part(r(2.5, 13.5, 2.25, 7, 1.125), r(1.75, 13, 3.75, 8, 1.875)),
    part(r(19.25, 13.5, 2.25, 7, 1.125), r(18.5, 13, 3.75, 8, 1.875)),
  ),
  learn(
    'spell-check',
    'koreksi ejaan bahasa huruf benar periksa spelling grammar proofread',
    'M5.6 10.92L9.4 4.08Q10 3 10.6 4.08L14.4 10.92Q15 12 13.77 12H6.23Q5 12 5.6 10.92Z',
    part('M3 17L9.45 4.1Q10 3 10.55 4.1L15 13M5.54 12H14.46', 'M2.34 16.27L8.7 2.65Q9 2 9.72 2H10.28Q11 2 11.3 2.66L15.49 11.88Q16 13 14.77 13H7.1Q6 13 5.59 14.02L4.3 17.25Q4 18 3.28 17.64L2.72 17.36Q2 17 2.34 16.27ZM8.73 11H11.27Q12.5 11 11.95 9.9L10.55 7.1Q10 6 9.45 7.1L8.05 9.9Q7.5 11 8.73 11Z'),
    line(11, 18, 14, 21, 2.5),
    line(14, 21, 21, 14, 2.5),
  ),
  learn(
    'quill',
    'pena bulu tulisan sejarah naskah tinta klasik writing feather ink history',
    quill,
    plate(quill, part('', line(8, 15.5, 15, 8, 1.8).solid)),
    part('M3 21L15 8', line(3, 21, 6.28, 17.44).solid),
  ),
  learn(
    'observatory',
    'observatorium bintang teropong astronomi langit stars astronomy telescope',
    scope,
    plate(scope, part('M11 4.1L14.45 10.04Q15 11 16.1 11H20.73', 'M9.79 6.95L14 12H18.28Q19 12 19 11.28V10L13 5L10.2 5.7Q9 6 9.79 6.95Z')),
    line(14.91, 10.45, 19.72, 3.8),
    line(18, 2.5, 21.5, 5),
    line(5, 16.5, 5, 21),
    line(19, 16.5, 19, 21),
    line(3, 21, 21, 21),
  ),
  learn(
    'light-bulb',
    'ide gagasan pengetahuan lampu bohlam inspirasi idea inspiration knowledge',
    bulb,
    plate(bulb, part('M12 17.5V11.25M8.75 9.25Q12 13.25 15.25 9.25', 'M11 15V12Q9.25 11.75 8 10A1 1 0 0 1 9.5 8.5Q12 11.75 14.5 8.5A1 1 0 0 1 16 10Q14.75 11.75 13 12V15A1 1 0 0 1 11 15Z')),
    line(9.75, 21, 14.25, 21),
  ),
  learn(
    'class-schedule',
    'jadwal kelas pelajaran sekolah kalender timetable lesson agenda',
    r(3, 9, 18, 12, 3.25),
    plate(r(3, 5, 18, 16, 3.25), line(5, 9, 19, 9), line(8, 13, 11, 13), line(13, 17, 17, 17)),
    line(8, 3, 8, 5),
    line(16, 3, 16, 5),
  ),
  learn(
    'science-fair',
    'pameran sains presentasi proyek ilmiah poster presentation research project',
    blackboard,
    plate(blackboard, part('M8 13L9.44 10.85Q10 10 10.72 10.72L11.28 11.28Q12 12 12.64 11.2L16 7', 'M6.5 12.37L9.36 8.8Q10 8 10.72 8.72L11.28 9.28Q12 10 12.61 9.19L14.52 6.64Q15 6 15.72 6.36L16.28 6.64Q17 7 16.53 7.66L12.59 13.17Q12 14 11.28 13.28L10.72 12.72Q10 12 9.28 12.72L8.57 13.43Q8 14 7.28 13.64L6.72 13.36Q6 13 6.5 12.37Z')),
    line(9, 17, 6, 21),
    line(15, 17, 18, 21),
  ),
  learn(
    'ribbon-scroll',
    'gulungan ijazah pita dokumen kelulusan parchment certificate graduation',
    'M3.78 13.22L13.22 3.78Q14 3 14.78 3.78L20.22 9.22Q21 10 20.22 10.78L10.78 20.22Q10 21 9.22 20.22L3.78 14.78Q3 14 3.78 13.22Z',
    plate(
      'M3 14L14 3Q15.89 0.69 20 5Q23.26 8.05 21 10L10 21Q8.11 23.32 4 19Q0.74 15.95 3 14Z',
      part('M3 14Q5.95 10.32 10 21', 'M5.01 14.86Q7.07 15.02 8.6 18.9Q9 20 7.87 19.63Q5.32 18.6 4.32 16.01Q4 15 5.01 14.86Z'),
      line(9, 10, 14, 15, 1.8),
    ),
    part('M13.78 14.78L18.24 19.24Q19 20 19 18.92V18.08Q19 17 20.08 17H20.92Q22 17 21.24 16.24L16.78 11.78Q16 11 15.22 11.78L13.78 13.22Q13 14 13.78 14.78Z'),
  ),
];
