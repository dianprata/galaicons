import { c, r, layeredIcon } from '../draw.mjs';
import { sign, tick } from './controls-parts.mjs';
import { search } from './file-symbols.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const study = (id, ...parts) => layeredIcon(id, 'education', ...parts);
const blackboard = 'M5.5 7V6Q5.5 3 8.5 3H18Q21 3 21 6V13Q21 16 18 16H14.5';
const person = c(7.25, 12, 2.5) + 'M2.75 21Q2.75 17 7.25 17T11.75 21Z';
const screen = r(3, 3, 18, 14.5, 4);
const lesson = 'M10 7.25Q10 6 11.1 6.65L15.9 9.5Q17 10.25 15.9 11L11.1 13.85Q10 14.5 10 13.25Z';
const base = 'M8 21H16M12 17.5V21';
const desk = r(2.5, 8, 19, 4, 1.5);
const shelf = 'M4.5 12V21M19.5 12V21M4.5 16H19.5';
const shelfFill = [v(4.5, 11, 11), v(19.5, 11, 11), h(4, 16, 16, 2)];
const locker = r(5, 2.75, 14, 17.25, 3.75);
const vents = 'M9.5 6.5H14.5M9.5 10H14.5';
const slots = h(8.5, 6.5, 7, 1.75) + h(8.5, 10, 7, 1.75) + v(9, 13, 4, 2);
const reading = 'M12 21Q9 18.5 4.5 18.5Q3 18.5 3 17V11Q3 9.5 4.5 9.5Q9 9.5 12 12Q15 9.5 19.5 9.5Q21 9.5 21 11V17Q21 18.5 19.5 18.5Q15 18.5 12 21Z';
const readers = c(7.25, 5, 2.375) + c(16.75, 5, 2.375);

// The same cover and curled page edge as the original closed book.
const book = 'M4.75 18V7.25Q4.75 3 9 3H16Q19.25 3 19.25 6.25V14Q19.25 15.5 17.75 15.5H7.5';
const spine = 'A2.75 2.75 0 0 0 7.5 21H19.25M18 15.5V21';
const cover = book + 'A2.75 2.75 0 0 0 4.75 18.25Z';
const binding = 'M3.75 16.75V7.25Q3.75 2 9 2H16Q20.25 2 20.25 6.25V14Q20.25 16.5 17.75 16.5H7.5A1.75 1.75 0 0 0 7.5 20H19.25A1 1 0 0 1 19.25 22H9Q3.75 22 3.75 16.75Z';
const pages = 'M7.5 15.5a2.75 2.75 0 0 0 0 5.5H19.25M18 15.5V21';
const lens = c(11.25, 8.5, 2.875) + 'M13.3 10.55L15.5 12.75';
const ribbon = 'M10 3V11.75L13 9.5L16 11.75V3';
const shirt = 'M8 3H16L21.25 8Q22.25 9 21.25 10L19 12.25L17.5 11V19Q17.5 21 15.5 21H8.5Q6.5 21 6.5 19V11L5 12.25L2.75 10Q1.75 9 2.75 8Z';
const tie = 'M8 3L12 7.5L16 3M12 7.5L10.25 14L12 16L13.75 14Z';
const paper = r(4, 3, 16, 18, 4);
const sheet = r(3, 2, 18, 20, 5);
const [grade, pass] = sign(tick, 12, 9.25, .95);
const cells = dots([[8, 8], [12, 8], [16, 8], [8, 12], [12, 12], [16, 12], [8, 16], [12, 16], [16, 16]], 1.125);
const choices = c(12, 8, 1.5) + c(8, 12, 1.5) + c(16, 16, 1.5);
const start = c(5, 18.5, 2.5);
const flag = 'M15 8.5V2.75L21.5 5.25L15 8.5Z';
const path = 'M7.5 18.5H15a3.25 3.25 0 0 0 0-6.5H7a3.25 3.25 0 0 1 0-6.5H11';
const memo = 'M3 8Q3 3 8 3H16Q21 3 21 8V13Q21 14 20 15L15 20Q14 21 13 21H8Q3 21 3 16Z';
const fold = 'M21 13H16Q13 13 13 16V21';
const stapler = 'M3 16L3.5 11Q3.75 8.5 6.25 8L17 5.5Q20 4.75 20.75 7.5L21.25 9.5Q21.5 10.5 20.5 10.75L3 15Z';
const foot = 'M3 15V17Q3 19 5 19H21V16H14';
const tape = 'M11 4a8 8 0 1 0 0 16H19Q21 20 21 18V13Q21 11 19 11H18.94A8 8 0 0 0 11 4Z';
const tapeEnd = 'M11 20Q19 20 19 12';
const clamp = 'M3.25 13Q3 11 5 11H19Q21 11 20.75 13L19 19Q18.5 21 16.5 21H7.5Q5.5 21 5 19Z';
const wire = 'M10 11V9C10 7.5 8 7.25 8 5.5C8 .75 16 .75 16 5.5C16 7.25 14 7.5 14 9V11';

export default [
  study('teacher', 'guru pengajar dosen kelas mengajar lecturer tutor chalkboard class professor',
    person + blackboard + 'M11 7H17M15 11H17',
    [c(7.25, 12, 3.25), 'M1.75 21Q2 16.5 7.25 16.5T12.75 21Q12.75 22 11.75 22H2.75Q1.75 22 1.75 21Z',
      'M4.5 7.5V6Q4.5 2 8.5 2H18Q22 2 22 6V13Q22 17 18 17H13Q11 14.5 12 13Q12 7.5 7.25 7.5Z' + h(10.75, 6, 7.5, 1.75) + h(14, 10.5, 4.25, 1.75)],
    { light: r(5.5, 3, 15.5, 13, 3), dark: person, darkStroke: 'M11 7H17M15 11H17' }),
  study('online-class', 'kelas daring pembelajaran jarak jauh kursus video virtual course lesson webinar elearning',
    screen + lesson + base,
    [r(2, 2, 20, 16.5, 5) + lesson, v(12, 17, 5, 3), h(7, 21, 10, 2)],
    { light: screen, dark: lesson, darkStroke: base }),
  study('school-desk', 'meja sekolah murid kelas belajar student classroom furniture study',
    desk + shelf + 'M7 8V4Q7 3 8 3H16Q17 3 17 4V8',
    [r(1.5, 7.5, 21, 5, 2), ...shelfFill, r(6, 2, 12, 4, 1.5)],
    { light: [desk, r(7, 3, 10, 5, 1)], darkStroke: shelf }),
  study('school-locker', 'loker sekolah lemari siswa penyimpanan cabinet storage campus',
    locker + vents + 'M9 14V16M8 20V21.5M16 20V21.5',
    [r(4, 1.75, 16, 18.75, 4.75) + slots, v(8, 19, 3.5), v(16, 19, 3.5)],
    { light: locker, dark: slots, darkStroke: 'M8 20V21.5M16 20V21.5' }),
  study('book-club', 'kelompok membaca komunitas buku literasi diskusi reading group literature discussion',
    reading + 'M12 12V21' + readers,
    [c(7.25, 5, 3), c(16.75, 5, 3), 'M11 11Q8.5 9 4 9Q2 9 2 11V17Q2 19.5 4 19.5Q8 19.5 11 22ZM13 11Q15.5 9 20 9Q22 9 22 11V17Q22 19.5 20 19.5Q16 19.5 13 22Z'],
    { light: reading, dark: readers, darkStroke: 'M12 12V21' }),
  study('book-search', 'cari buku pustaka referensi lookup read find library lens',
    book + spine + lens, binding + sign([search], 12.5, 9.25, 1)[0],
    { light: cover, darkStroke: pages + lens }),
  study('book-bookmark', 'buku dengan pembatas penanda halaman pita reading ribbon save page',
    book + spine + ribbon, binding + 'M10 2V12Q10 13 11 12.25L13 10.75L15 12.25Q16 13 16 12V2Z',
    { light: cover, darkStroke: pages, dark: ribbon + 'Z' }),
  study('school-uniform', 'seragam sekolah dasi baju pelajar student tie clothes shirt',
    shirt + tie, shirt + 'M8 3L12 7L16 3Z' + 'M12 7L9.75 14L12 16.5L14.25 14Z',
    { light: shirt, darkStroke: 'M8 3L12 7.5L16 3', dark: 'M12 7.5L10.25 14L12 16L13.75 14Z' }),
  study('report-card', 'rapor nilai hasil ujian grade student assessment school marks',
    paper + grade + 'M8.5 16H15.5', sheet + pass + h(7.5, 16, 9, 2),
    { light: paper, darkStroke: grade + 'M8.5 16H15.5' }),
  study('answer-sheet', 'lembar jawaban pilihan ganda soal ujian exam quiz multiple choice test bubble',
    paper + choices, sheet + cells + c(12, 8, .625) + c(8, 12, .625) + c(16, 16, .625),
    { light: paper, dark: cells, darkStroke: choices },
    dots([[8, 8], [16, 8], [12, 12], [16, 12], [8, 16], [12, 16]], .875)),
  study('learning-path', 'jalur belajar peta kurikulum tahapan roadmap curriculum course progress',
    path + start + flag,
    [c(5, 18.5, 3.5), flag, 'M6 17.5H15a2.25 2.25 0 0 0 0-4.5H7a4.25 4.25 0 0 1 0-8.5H11a1 1 0 0 1 0 2H7a2.25 2.25 0 0 0 0 4.5H15a4.25 4.25 0 0 1 0 8.5H6Z'],
    { lightStroke: path, dark: start + flag }),
  study('sticky-note', 'catatan tempel memo pengingat kertas reminder paper message',
    memo + fold + 'M7.5 8H14', [memo + h(6.5, 8, 8.5, 2) + 'M12 21V16Q12 12 16 12H21V13Q21 14 20 15L15 20Q14 21 13 21Z',
      'M14 20V16Q14 14 16 14H20Z'],
    { light: memo, dark: fold + 'Z', darkStroke: 'M7.5 8H14' }),
  study('stapler', 'stapler hekter staples penjepit kertas office stationery fastener paper',
    stapler + foot, [stapler, 'M2 14H5V16Q5 17 6 17H20Q22 17 22 19T20 21H6Q2 21 2 17Z', v(18, 11, 3.25, 2)],
    { light: stapler, dark: 'M3 15V17Q3 19 5 19H21V16H14L3 16Z' }),
  study('adhesive-tape', 'selotip perekat gulungan isolasi dispenser roll sticky glue stationery',
    tape + tapeEnd + c(11, 12, 3.25),
    [c(11, 12, 9) + c(11, 12, 3.25), 'M21.5 12Q21.5 17.5 17 21H20Q22 21 22 19V12Z'],
    { light: tape + c(11, 12, 3.25), dark: 'M11 20Q19 20 19 11Q21 11 21 13V18Q21 20 19 20Z' }),
  study('binder-clip', 'klip binder penjepit kertas hitam stationery paper clamp office',
    clamp + wire + 'M4 15H20',
    [clamp + h(6, 15, 12, 1.75), 'M9 12V9C9 7.75 7 7.5 7 5.5C7-.5 17-.5 17 5.5C17 7.5 15 7.75 15 9V12H13V9C13 7 15 6.75 15 5.5C15 2 9 2 9 5.5C9 6.75 11 7 11 9V12Z'],
    { light: clamp, darkStroke: wire + 'M4 15H20' }),
];
