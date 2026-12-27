import { c, r, icon } from '../draw.mjs';

const sport = (id, ...art) => icon(id, 'sports', ...art);
const ball = c(12, 12, 9.5);

// Coordinates rotate around the centre of a ball, beginning at twelve o'clock.
function aroundBall(n, draw) {
  return Array.from({ length: n }, (_, i) => {
    const angle = (2 * Math.PI * i) / n;
    const point = (x, y) =>
      [12 + x * Math.cos(angle) - y * Math.sin(angle), 12 + y * Math.cos(angle) + x * Math.sin(angle)]
        .map((v) => +v.toFixed(2))
        .join(' ');
    return draw(point, i);
  });
}
const patch = aroundBall(5, (p, i) => (i ? 'L' : 'M') + p(0, -3.75)).join('') + 'Z';
const seams = aroundBall(
  5,
  (p) => 'M' + p(0, -3.75) + 'L' + p(0, -7.5) + 'M' + p(-3, -9) + 'L' + p(0, -7.5) + ' ' + p(3, -9),
);
const rimPatches = aroundBall(
  5,
  (p) =>
    'M' +
    p(0, -5.75) +
    'L' +
    p(-2.25, -7.25) +
    ' ' +
    p(-1.5, -8.75) +
    ' ' +
    p(1.5, -8.75) +
    ' ' +
    p(2.25, -7.25) +
    'Z',
).join('');
const hoops = 'M5.75 4.85Q12 12 5.75 19.15M18.25 4.85Q12 12 18.25 19.15';
const weight = r(5, 4, 4.25, 16, 1.75) + r(14.75, 4, 4.25, 16, 1.75);
const tennis = 'M2.75 10.25Q9.5 9.5 10.25 2.75M13.75 21.25Q14.5 14.5 21.25 13.75';
const feathers = 'M5.75 13.5 9.5 4Q10.5 1.25 13 3.25L20.75 11Q22.75 13.5 20 14.5L10.5 18.25Z';
const cork = 'M5.75 13.5 3.75 15.5A3.36 3.36 0 0 0 8.5 20.25L10.5 18.25Z';
const bands = aroundBall(
  3,
  (p) =>
    'M12 12Q' +
    p(-2.1, -4.7) +
    ' ' +
    p(0.75, -9.4) +
    'M' +
    p(3.5, 0.7) +
    'Q' +
    p(2, -4) +
    ' ' +
    p(4.75, -8.23),
);
const cup = 'M6 3H18V9A6 6 0 0 1 6 9Z';
const ribbon = 'M8.5 10 3.5 2.75H10L14.25 9.5M12 5.75 14 2.75H20.5L15.5 10';
const disk = c(12, 15.25, 6.25);
const star =
  'M12 11.35 13.2 13.75 15.85 14.1 13.95 16 14.4 18.6 12 17.4 9.6 18.6 10.05 16 8.15 14.1 10.8 13.75Z';
const whistle = 'M9.25 7.5H12V10.5H16V7.5H21.5V12.5L16 14.5A6.75 6.75 0 1 1 9.25 7.5Z';
const dial = c(12, 13.5, 8);
const ripple = (y) => 'M2.5 ' + y + 'q2.4 2.8 4.75 0 4.75 2.8 9.5 0 2.35 2.8 4.75 0';
const glove =
  'M6.5 16.5H17L19.75 9.5C21.5 5.1 18.9 2.5 15.5 2.5H11.75C8.25 2.5 6.75 4.25 6.75 7.5C4.75 7 3.25 8.5 3.75 10.5Z';
const green = 'M21 17.25A9 4 0 1 1 3 17.25A9 4 0 1 1 21 17.25Z';
const pennant = 'M10 2.5 20 6.5 10 10Z';
const target = 'M19.5 12A8.5 8.5 0 1 1 12 4.5M15.25 13A4.25 4.25 0 1 1 11 8.75';
const pin =
  'M5.25 6.75C3.75 1 11.75 1 10.25 6.75C9.5 9.5 10.75 11.25 11.75 13.25Q13.5 16.75 11 21H4.5Q2 16.75 3.75 13.25C4.75 11.25 6 9.5 5.25 6.75Z';
const paddle =
  'M7 14.25C4 9 8.75 2.5 14.25 2.5A7.25 7.25 0 0 1 21.5 9.75C21.5 15.25 15 20 9.75 17L6.25 21Q5.25 22 4.25 21L3 19.75Q2 18.75 3 17.75Z';
const board = 'M2.5 8Q4.5 10 7 10H17Q19.5 10 21.5 8';
const field = r(2.5, 4.5, 19, 15, 2);

export default [
  sport(
    'football',
    'bola sepak sepakbola lapangan pertandingan gol futsal soccer ball goal match',
    ball + patch + seams.join(''),
    c(12, 12, 10.5) + patch + rimPatches,
    patch,
  ),
  sport(
    'basketball',
    'bola basket ring lapangan pertandingan basket court hoop dribble ball',
    ball + 'M12 2.5V21.5M2.5 12H21.5' + hoops,
    [
      'M4.5 5Q7.5 8.25 7.8 11.25H1.75A10.25 10.25 0 0 1 4.5 5ZM4.5 19Q7.5 15.75 7.8 12.75H1.75A10.25 10.25 0 0 0 4.5 19Z',
      'M19.5 5Q16.5 8.25 16.2 11.25H22.25A10.25 10.25 0 0 0 19.5 5ZM19.5 19Q16.5 15.75 16.2 12.75H22.25A10.25 10.25 0 0 1 19.5 19Z',
      'M5.75 3.85Q9 7.25 9.5 11.25H11.25V1.75Q8 2 5.75 3.85ZM18.25 3.85Q15 7.25 14.5 11.25H12.75V1.75Q16 2 18.25 3.85Z',
      'M5.75 20.15Q9 16.75 9.5 12.75H11.25V22.25Q8 22 5.75 20.15ZM18.25 20.15Q15 16.75 14.5 12.75H12.75V22.25Q16 22 18.25 20.15Z',
    ],
    'M5.75 4.85Q12 12 5.75 19.15A9.5 9.5 0 0 1 6 4.75ZM18.25 4.85Q12 12 18.25 19.15A9.5 9.5 0 0 0 18 4.75Z',
  ),
  sport(
    'running',
    'lari pelari joging jogging maraton atlet olahraga gerak cepat run sprint race athlete fitness',
    c(15.5, 4.5, 2) + 'M5 10 7.5 6.5 13 8 10 14 15 16.5 17 21M13 8 16.5 12 21 10M10 14 7.5 18H2.5',
    [
      c(15.5, 4.25, 2.5),
      'M4.25 9.25 6.5 5.75Q7 5 8 5.25L13.25 6.75Q14.25 7 14.75 7.75L17 10.5 20.5 8.9A1.2 1.2 0 0 1 21.5 11.1L17 13.25Q16.25 13.6 15.5 12.85L13.75 10.75 12.25 13.5 15.75 15.5Q16.25 15.75 16.5 16.5L18.25 20.5A1.35 1.35 0 0 1 15.75 21.5L14 17.5 9.25 15.25Q7.75 14.5 8.5 13L10.75 8.75 8 8 6 10.75A1.15 1.15 0 0 1 4.25 9.25Z',
      'M8.75 13 11 14.5 8.5 18.5Q8 19.25 7 19.25H2.75a1.25 1.25 0 0 1 0-2.5H6.5Z',
    ],
    [c(15.5, 4.5, 2), 'M13 8 16.5 12 10 14Z'],
  ),
  sport(
    'dumbbell',
    'halter beban angkat barbel latihan kekuatan gym fitnes otot dumbel workout lifting weights strength fitness',
    weight + 'M5 8H2.5v8H5M19 8H21.5v8H19M9.25 12H14.75',
    [
      r(5.5, 3.75, 4.5, 16.5, 2) + r(14, 3.75, 4.5, 16.5, 2),
      r(1.5, 7, 2.5, 10, 1.25) + r(20, 7, 2.5, 10, 1.25),
      r(9, 10.25, 6, 3.5, 1),
    ],
    weight,
  ),
  sport(
    'tennis-ball',
    'tenis bola lapangan raket pertandingan court ball racket match',
    ball + tennis,
    [
      'M1.9 9.75Q2.5 3.25 9.75 1.9Q9.5 9.5 1.9 9.75ZM14.25 22.1Q14.5 14.5 22.1 14.25Q21.5 20.75 14.25 22.1Z',
      'M1.75 11.75Q11.25 11.25 11.75 1.75A10.25 10.25 0 0 1 22.25 12.25Q12.75 12.75 12.25 22.25A10.25 10.25 0 0 1 1.75 11.75Z',
    ],
    'M2.75 10.25Q9.5 9.5 10.25 2.75A9.5 9.5 0 0 1 21.25 13.75Q14.5 14.5 13.75 21.25A9.5 9.5 0 0 1 2.75 10.25Z',
  ),
  sport(
    'shuttlecock',
    'bulu tangkis bulutangkis kok badminton raket bola tepok bulu feather birdie racquet',
    feathers + cork + 'M8.25 15.75 16.75 7.25M7 10 14 17',
    [
      'M4.75 12 8.75 3Q9.75 .75 12 2.5L16 6.5 7.5 14.75ZM9.25 16.5 17.5 8 21.5 12Q23.25 14.25 21 15.25L12 19.25Z',
      'M3.75 13.5 10.5 20.25 9.75 21A4.77 4.77 0 0 1 3 14.25Z',
    ],
    [cork, 'M7 10 14 17 10.5 18.25 5.75 13.5Z'],
  ),
  sport(
    'volleyball',
    'bola voli pantai pertandingan tim lapangan ball beach volley court team',
    ball + bands.join(''),
    aroundBall(
      3,
      (p) =>
        'M' +
        p(0.55, -0.75) +
        'Q' +
        p(-1.25, -5) +
        ' ' +
        p(1.45, -10.15) +
        'A10.25 10.25 0 0 1 ' +
        p(4.6, -9.15) +
        'Q' +
        p(1.25, -4.5) +
        ' ' +
        p(2.5, -0.55) +
        'Z' +
        'M' +
        p(4.25, -0.05) +
        'Q' +
        p(3, -4.25) +
        ' ' +
        p(5.95, -8.35) +
        'A10.25 10.25 0 0 1 ' +
        p(9.4, 4.1) +
        'Q' +
        p(7, 1.5) +
        ' ' +
        p(4.25, -0.05) +
        'Z',
    ),
    aroundBall(
      3,
      (p) =>
        'M12 12Q' +
        p(-2.1, -4.7) +
        ' ' +
        p(0.75, -9.4) +
        'A9.5 9.5 0 0 1 ' +
        p(4.75, -8.23) +
        'Q' +
        p(2, -4) +
        ' ' +
        p(3.5, 0.7) +
        'Z',
    ),
  ),
  sport(
    'baseball',
    'bola bisbol kasti sofbol jahitan pertandingan softball ball stitch league',
    ball +
      'M4.5 6Q12 12 4.5 18M19.5 6Q12 12 19.5 18M5.75 10 8.75 9M5.75 14 8.75 15M18.25 10 15.25 9M18.25 14 15.25 15',
    [
      'M3.5 6.25Q10.75 12 3.5 17.75A10.25 10.25 0 0 1 3.5 6.25ZM20.5 6.25Q13.25 12 20.5 17.75A10.25 10.25 0 0 0 20.5 6.25Z',
      'M4.75 4.75Q12-1.25 19.25 4.75Q17.5 6.25 16.5 8L14 7.25 13.5 9.25 15.75 10Q15.25 12 15.75 14L13.5 14.75 14 16.75 16.5 16Q17.5 17.75 19.25 19.25Q12 25.25 4.75 19.25Q6.5 17.75 7.5 16L10 16.75 10.5 14.75 8.25 14Q8.75 12 8.25 10L10.5 9.25 10 7.25 7.5 8Q6.5 6.25 4.75 4.75Z',
    ],
    'M4.5 6Q12 12 4.5 18A9.5 9.5 0 0 1 4.5 6ZM19.5 6Q12 12 19.5 18A9.5 9.5 0 0 0 19.5 6Z',
  ),
  sport(
    'trophy',
    'piala juara lomba kemenangan kompetisi hadiah penghargaan winner champion cup prize tournament award',
    cup + 'M6 5H2.5Q2 11.5 6.5 11.5M18 5H21.5Q22 11.5 17.5 11.5M12 15V21M8 21H16',
    [
      'M5.25 3.25Q5.25 2 6.5 2H17.5Q18.75 2 18.75 3.25V9A6.75 6.75 0 0 1 5.25 9ZM8 6a1 1 0 0 1 2 0V8.5a1 1 0 0 1-2 0Z',
      'M5.5 4H2.75Q1.5 4 1.5 5.25Q1.5 13 8 13V10.75Q3.75 10.75 3.75 6.25H5.5ZM18.5 4H21.25Q22.5 4 22.5 5.25Q22.5 13 16 13V10.75Q20.25 10.75 20.25 6.25H18.5Z',
      'M10.75 15H13.25Q13.25 19.5 15.5 19.5H8.5Q10.75 19.5 10.75 15Z',
      r(6.75, 19.25, 10.5, 2.75, 1.375),
    ],
    cup,
  ),
  sport(
    'medal',
    'medali emas kemenangan juara penghargaan pemenang prestasi lomba pita gold winner champion award achievement',
    disk + ribbon,
    [
      'M8 9.5 3 3.5Q2 2 3.75 2H9.5Q10.25 2 10.75 2.75L14 7.5Q10.25 6.75 8 9.5ZM13 3.25 13.5 2.5Q14 2 15 2H20.25Q22 2 21 3.5L16.75 9Z',
      c(12, 15.5, 6.75) + star,
    ],
    disk,
    star,
  ),
  sport(
    'whistle',
    'peluit wasit tiup pertandingan aba-aba suara referee coach blow sound match',
    whistle + c(9.25, 14.25, 2.5) + 'M6.75 5 5.75 3M10.75 4.5 11.75 2.5',
    [
      'M9.25 7H12.5V10H15.5V7H21.25Q22.25 7 22.25 8V12.25Q22.25 13 21.5 13.25L16.75 15A7.5 7.5 0 1 1 9.25 7Z' +
        c(9.25, 14.5, 3),
      'M5 3.5a1 1 0 0 1 1.75-1l1 2a1 1 0 0 1-1.75 1ZM10 4l1-2a1 1 0 0 1 1.75 1l-1 2A1 1 0 0 1 10 4Z',
    ],
    whistle + c(9.25, 14.25, 2.5),
  ),
  sport(
    'stopwatch',
    'pengukur waktu durasi detik penghitung kecepatan lomba pewaktu timer seconds speed race training',
    dial + 'M9.5 2.5H14.5M12 2.5V5.5M18 7.75 20 5.75M12 9.25V13.5L15 15.5',
    [
      c(12, 13.5, 8.75) +
        'M10.75 9.5a1.25 1.25 0 0 1 2.5 0V13L15.75 14.5a1.25 1.25 0 0 1-1.25 2.25L11.5 15Q10.75 14.5 10.75 13.5Z',
      r(8.5, 1.5, 7, 2, 1),
      r(10.75, 2.5, 2.5, 4, 1),
      'M17 7 19 5a1.25 1.25 0 0 1 1.75 1.75l-2 2Z',
    ],
    'M12 5.5A8 8 0 0 1 18.65 17.95L12 13.5Z',
  ),
  sport(
    'swimming',
    'renang berenang perenang kolam air gaya bebas swim swimmer water pool freestyle',
    c(18, 8.5, 2.5) + 'M4 14 10.5 9 7 5 12.5 2.5M10.5 9 15 14' + ripple(14) + ripple(19),
    [
      c(18.25, 8.25, 3),
      'M2.5 14 8.75 9 6 5.75Q5 4.5 6.5 3.75L12 1.5a1.2 1.2 0 0 1 1 2.25l-4 1.75L16 14.25Q12 17 7.25 14.25Q5 17 2.5 14Z',
      'M1.75 18.25Q2.5 17.5 3.25 18.25Q4.9 20 6.5 18.25Q7 17.75 7.75 18Q12 20.5 16.25 18Q17 17.75 17.5 18.25Q19.1 20 20.75 18.25A1.1 1.1 0 0 1 22.25 19.85Q19.25 23 16.5 20.5Q12 22.75 7.5 20.5Q4.75 23 1.75 19.85A1.1 1.1 0 0 1 1.75 18.25Z',
    ],
    [c(18, 8.5, 2.5), 'M4 14 10.5 9 15 14Q12 16.25 7.25 14Q5.5 15.5 4 14Z'],
  ),
  sport(
    'boxing-glove',
    'sarung tangan tinju petinju pukul beladiri arena boxer fight punch fist training',
    glove + 'M6.75 7.5Q9.25 8 9.25 11M6.5 16.5V20Q6.5 21.5 8 21.5H15.5Q17 21.5 17 20V16.5',
    [
      'M6 15.75 3 10.5Q1.75 7.25 5.25 7.5Q7.75 7.75 8.25 11a1 1 0 0 0 2-.25Q10 7 6.75 5.75Q7.25 1.75 11.75 1.75H15.75Q23 1.75 20.75 9.75L18 15.75Z',
      'M5.75 17.5H17.75V20Q17.75 22 15.75 22H7.75Q5.75 22 5.75 20Z',
    ],
    glove,
  ),
  sport(
    'golf',
    'golf bola tiang bendera lapangan lubang hijau olahraga tee putt course green flag ball',
    green + pennant + 'M10 10V17',
    [
      'M12 12.5C25.5 12.5 25.5 22 12 22S-1.5 12.5 12 12.5ZM12 14.5C2 14.5 2 19.75 12 19.75S22 14.5 12 14.5Z',
      'M8.75 3.25Q8.75 1.25 10.5 2L20.5 5.5Q22.5 6.25 20.5 7.25L11.25 10.75V17a1.25 1.25 0 0 1-2.5 0Z',
      c(16, 17.25, 1.25),
    ],
    green + pennant,
    c(16, 17.25, 1.25),
  ),
  sport(
    'archery',
    'panahan sasaran target anak panah akurasi bidik tembak arrow aim accuracy bullseye bow',
    target + 'M11 13 17 7M16 8V5L19 2.25V5H21.75L19 8Z',
    [
      'M20.25 11.75A9 9 0 1 1 12.25 3.75a1.125 1.125 0 0 1-.25 2.25A6.75 6.75 0 1 0 18 12a1.125 1.125 0 0 1 2.25-.25Z',
      'M16 13A4.75 4.75 0 1 1 11 8a1 1 0 0 1 0 2A2.75 2.75 0 1 0 14 13a1 1 0 0 1 2 0Z',
      'M10.25 12.25 15 7.5V5.25Q15 4.75 15.5 4.25L18.5 1.75Q19.75 .75 19.75 2.5V4.25H21.5Q23.25 4.25 22.25 5.5L19.75 8.5Q19.25 9 18.75 9H16.5L11.75 13.75a1.06 1.06 0 0 1-1.5-1.5Z',
    ],
    c(11, 13, 8.5) + c(11, 13, 4.25),
  ),
  sport(
    'bowling',
    'boling pin bola jalur gelinding strike alley pins lane ball',
    pin + 'M5.5 9H10' + c(17.25, 16.75, 4.5),
    [
      'M4.25 7.5C1.75-.25 13.75-.25 11.25 7.5ZM4.75 9.25H10.75L11.75 12.25Q8.75 16.75 11.25 21.75H5Q4 21.75 3.5 20.75Q1 16 4.75 9.25Z',
      c(17, 16.75, 5.5) + c(16, 14.5, 1) + c(19, 15.5, 1),
    ],
    pin,
    c(16.25, 15, 1) + c(19, 16, 1),
  ),
  sport(
    'table-tennis',
    'tenis meja pingpong ping pong bet pemukul bola paddle racket ball indoor',
    paddle + 'M6.5 10 14 17.5' + c(3.95, 3.95, 1.95),
    [
      'M6 8Q9 1 15 1.75C23.5 2.5 25.25 13.75 16 18Z',
      'M5.5 10.25 13.75 18.5Q11.75 19 10 18L6.75 21.75Q5.5 23 4 21.75L2.25 20Q1 18.5 2.25 17.25L6 14Q5 12.25 5.5 10.25Z',
      c(4.25, 4.25, 2.5),
    ],
    'M6.5 10Q8.25 2.5 14.25 2.5A7.25 7.25 0 0 1 21.5 9.75Q21.5 15.75 14 17.5Z',
  ),
  sport(
    'skateboard',
    'papan luncur roda seluncur skate taman jalan wheels skating park board street',
    board +
      'M2.5 8V4.75Q5 7 7 7H17Q19 7 21.5 4.75V8M7 10V13.5M17 10V13.5' +
      c(7, 16.25, 2.75) +
      c(17, 16.25, 2.75),
    [
      'M1.5 5Q1.5 3 3 4Q5 5.75 7 5.75H17Q19 5.75 21 4Q22.5 3 22.5 5V8Q20 11 17 11H7Q4 11 1.5 8Z',
      r(5.75, 9, 2.5, 5, 1.25) + r(15.75, 9, 2.5, 5, 1.25),
      c(7, 16.5, 3.75) + c(7, 16.5, 1.375) + c(17, 16.5, 3.75) + c(17, 16.5, 1.375),
    ],
    c(7, 16.25, 2.75) + c(17, 16.25, 2.75),
  ),
  sport(
    'soccer-field',
    'lapangan sepak bola futsal sepakbola stadion rumput tim pertandingan stadium pitch football match court',
    field + 'M12 4.5V9M12 15V19.5M2.5 9H5.75V15H2.5M21.5 9H18.25V15H21.5' + c(12, 12, 3),
    [
      'M11 3.5V8Q8 8.75 8 12Q8 15.25 11 16V20.5H4.5Q1.5 20.5 1.5 17.5V16H5.25Q6.25 16 6.25 15V9Q6.25 8 5.25 8H1.5V6.5Q1.5 3.5 4.5 3.5ZM13 3.5V8Q16 8.75 16 12Q16 15.25 13 16V20.5H19.5Q22.5 20.5 22.5 17.5V16H18.75Q17.75 16 17.75 15V9Q17.75 8 18.75 8H22.5V6.5Q22.5 3.5 19.5 3.5Z',
      c(12, 12, 2.25) + r(1.5, 9.75, 2.75, 4.5, 0.5) + r(19.75, 9.75, 2.75, 4.5, 0.5),
    ],
    field + c(12, 12, 3) + 'M2.5 9H5.75V15H2.5ZM21.5 9H18.25V15H21.5Z',
  ),
];
