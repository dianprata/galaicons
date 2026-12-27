import { c, r, part, dot, line, plate, group } from './world-parts.mjs';

const food = group('food');
const banana = 'M16 4H20L21 9C22 18 12 24 4 20Q1 18 4 17C12 17 17 12 16 4Z';
const pear = 'M12 6C7 6 9 10 5 13C.5 20 9 22 12 21C15 22 23.5 20 19 13C15 10 17 6 12 6Z';
const berry = 'M4 10C4 5 20 5 20 10C20 15 15 21 12 21S4 15 4 10Z';
const peach = 'M12 7C3 3 -1 16 12 21C25 16 21 3 12 7Z';
const lemon = 'M18 4Q22 2 20 6C24 14 14 23 6 20Q2 22 4 18C0 10 10 1 18 4Z';
const wedge = 'M2.5 11A9.5 9.5 0 0 0 21.5 11Z';
const avocado = 'M17 3C11 1 11 6 6 9C-2 14 5 26 14 20C18 17 24 5 17 3Z';
const pepper = 'M12 7C2 3 2 12 5 19Q7 23 12 20Q17 23 19 19C22 12 22 3 12 7Z';
const broccoli = 'M6 13C1 13 1 6 6.5 6C8 1 16 1 17.5 6C23 6 23 13 18 13Z';
const cob = 'M6 12V9A6 6 0 0 1 18 9V12L12 18Z';
const chili = 'M3 20Q10 16 11 9C12 3 22 5 20 11Q17 22 3 20Z';
const garlic = 'M11 3H14C12 9 21 8 21 15Q21 23 12 20Q3 23 3 15C3 9 11 9 11 3Z';
const aubergine = 'M12 6C10 9 10 9 6 11C-2 16 6 26 14 19Q18 15 18 10Z';
const leg = 'M9 15C3 12 6 3 14 3C24 3 23 16 15 17Q11 17 9 15Z';
const steak = 'M3 10C3 1 21 1 21 10Q21 14 16 16C12 17 11 22 6 20Q1 18 3 10Z';
const shrimp = 'M3 13C3 7 7 4 12 4C25 4 24 21 12 20L11 17C19 15 15 9 12 11L9 14Z';
const roll = 'M3 8C3 1 21 1 21 8V16C21 23 3 23 3 16Z';
const bowl = 'M3 12H21Q20 20 12 20Q4 20 3 12Z';
const dumpling = 'M2.5 15Q2.5 13 5 12Q4 8 8 8Q9 4 12 6Q15 4 16 8Q20 8 19 12Q21.5 13 21.5 15C21.5 20 2.5 20 2.5 15Z';
const fries = 'M3 9C8 12 16 12 21 9L19 19Q19 21 17 21H7Q5 21 5 19Z';
const taco = 'M3 18A9 9 0 0 1 21 18Z';
const icing = 'M6 13C2 13 3 8 6 8Q5 5 10 5L12 2Q17 3 17 7C22 8 21 13 18 13Z';
const choc = 'M5 3H19V19Q19 21 17 21H7Q5 21 5 19Z';
const jar = 'M7 7H17L20 12V18Q20 21 17 21H7Q4 21 4 18V12Z';
const bag = 'M4 10L7 7H12L15 10V19Q15 21 13 21H6Q4 21 4 19Z';
const teapot = 'M7 8H16Q21 14 16 20H7Q2 14 7 8Z';

export default [
  food(
    'banana',
    'pisang buah kuning tropis yellow fruit tropical',
    banana,
    plate(banana, part('M17 12Q15 17 10 18', 'M16 11Q14 16 10 17Q8 19 11 19Q16 18 18 12Q18 10 16 11Z')),
    line(18, 4, 17, 2.5),
  ),
  food(
    'pear',
    'pir buah manis segar green fruit sweet',
    pear,
    plate(pear, line(8, 15, 8.5, 17, 1.7)),
    line(12, 6, 10.5, 2.5),
    part('M13 5Q15 2 18 3Q17 6 13 5Z'),
  ),
  food(
    'grapes',
    'anggur buah ungu tandan wine fruit vine bunch',
    [c(5, 9, 2.7), c(12, 9, 2.7), c(19, 9, 2.7), c(12, 20, 2)],
    ...[
      [5, 9],
      [12, 9],
      [19, 9],
      [8.5, 14.5],
      [15.5, 14.5],
      [12, 20],
    ].map(([x, y]) => part(c(x, y, y === 20 ? 2 : 2.7))),
    part('M12 6Q11 2 6 2.5Q7 6 12 6Z'),
    line(12, 6, 15, 2.5),
  ),
  food(
    'strawberry',
    'stroberi arbei buah beri merah berry fruit red',
    berry,
    plate(berry, dot(9, 11), dot(15, 11), dot(12, 15.5)),
    line(8, 3.5, 12, 6.5),
    line(12, 2.5, 12, 6.5),
    line(16, 3.5, 12, 6.5),
  ),
  food(
    'peach',
    'persik buah manis segar fruit juicy stonefruit',
    peach,
    plate(peach, part('M12 7Q17 12 13 17', 'M11.5 7Q16 12 12 16Q12 19 14 17Q18 12 13 7Z')),
    part('M11 6Q9 2 4 3Q5 6 11 6Z'),
    line(12, 7, 14, 3),
  ),
  food(
    'pineapple',
    'nanas buah tropis tropika tropical fruit ananas',
    r(5, 7, 14, 14, 6),
    plate(r(5, 7, 14, 14, 6), dot(9, 12), dot(15, 12), dot(12, 16.5)),
    part('M10 7L6 3L10 4L12 2L14 4L18 3L14 7Z'),
  ),
  food(
    'lemon',
    'jeruk lemon asam kuning citrus sour fruit lime',
    lemon,
    plate(lemon, part('M7 13Q8 9 12 8', 'M6 13Q7 8 12 7Q14 8 12 9Q9 10 8 13Q7 15 6 13Z')),
  ),
  food(
    'orange-slice',
    'jeruk potong buah vitamin citrus fruit tangerine',
    wedge,
    plate(wedge, part('M6 11A6 6 0 0 0 18 11', 'M5 12A7 7 0 0 0 19 12H17A5 5 0 0 1 7 12Z')),
    line(12, 11, 12, 17),
    line(4, 7, 12, 7),
    part('M12 7Q14 2 21 3Q20 8 12 7Z'),
  ),
  food(
    'avocado',
    'alpukat avokad buah mentega biji fruit pit guacamole',
    avocado + c(10, 15, 3.5),
    plate(avocado, part(c(10, 15, 3.5))),
    line(14.5, 7.5, 16, 6.5, 1.5),
  ),
  food(
    'bell-pepper',
    'paprika cabai besar sayur capsicum vegetable',
    pepper,
    plate(pepper, line(9, 12, 9.5, 17, 1.7), line(15, 12, 14.5, 17, 1.7)),
    line(12, 7, 14, 3),
  ),
  food(
    'broccoli',
    'brokoli sayur hijau sehat green vegetable organic',
    broccoli,
    part(broccoli),
    part('M6 13L10 18V21H14V18L18 13', 'M6 14.5L9 18V22H15V18L18 14.5Z'),
    line(12, 13, 12, 16),
  ),
  food(
    'corn',
    'jagung manis sayur tongkol maize cob grain',
    cob,
    plate(cob, dot(10, 8), dot(14, 8), dot(12, 12)),
    part('M12 21Q2 20 3 10Q15 15 12 21Z'),
    part('M12 21Q22 20 21 10Q15 12 12 17', 'M14 21Q22 20 21 10Q16 12 14 16Z'),
  ),
  food(
    'chili-pepper',
    'cabai cabe pedas lombok bumbu spicy hot pepper chilli',
    chili,
    plate(chili, part('M11 10Q16 9 19 13', 'M12 9Q16 8 19 12L18 13Q16 10 12 11Z')),
    line(16, 6, 18, 2.5),
  ),
  food(
    'tomato',
    'tomat buah sayur merah segar vegetable fruit red',
    c(12, 13, 8.5),
    plate(c(12, 13, 8.5), part('M7 8L12 6L17 8M12 6V11', 'M6 8L12 5L18 8L17 10L13 8V11H11V8L7 10Z')),
    line(12, 5, 11, 2.5),
  ),
  food(
    'garlic',
    'bawang putih bumbu dapur siung spice clove seasoning',
    garlic,
    plate(
      garlic,
      part('M10 11Q7 16 10 20M14 11Q17 16 14 20', 'M9 11Q6 15 9 19H11Q8 15 11 11ZM13 11Q16 15 13 19H15Q18 15 15 11Z'),
    ),
  ),
  food(
    'eggplant',
    'terong terung sayur ungu aubergine purple vegetable',
    aubergine,
    plate(aubergine, line(7, 15, 9, 14, 1.7)),
    part('M11 5Q15 2 18 6Q21 8 20 13L16 10L13 11L14 8Z'),
    line(18, 6, 21, 3),
  ),
  food(
    'drumstick',
    'ayam goreng paha daging tulang chicken leg meat poultry',
    leg,
    plate(leg, line(10, 9, 12, 7)),
    part('M7 13L4.5 15C1 14 1 19 4 19C4 23 9 22 8 19L11 16', 'M7 12L4 14C0 14 1 20 4 20C5 24 10 22 9 19L12 16Z'),
  ),
  food(
    'steak',
    'bistik daging sapi panggang iga meat beef grill',
    steak,
    plate(steak, part(c(8, 14, 2.25)), line(8, 8, 10, 7, 1.7), line(13, 10, 16, 8, 1.7)),
  ),
  food(
    'shrimp',
    'udang makanan laut prawn seafood shellfish',
    shrimp,
    plate(shrimp, dot(6.5, 10), line(11, 5, 11, 9, 1.7), line(18, 7, 16, 10, 1.7), line(17.5, 13, 20, 13, 1.7)),
    part('M12 20L5 21L6 18L4 16L11 17Z'),
  ),
  food(
    'sushi',
    'sushi gulung nasi rumput laut jepang maki roll japanese rice',
    'M3 8C3 15 21 15 21 8V16C21 23 3 23 3 16Z',
    plate(roll, part('M3 8C3 15 21 15 21 8', 'M5 8C5 3 19 3 19 8C19 13 5 13 5 8Z')),
    part(c(12, 8, 2)),
  ),
  food(
    'noodles',
    'mi mie ramen kuah sup sumpit noodle soup chopsticks',
    bowl,
    part(bowl),
    line(6, 8, 21, 3),
    line(16, 8, 21, 7),
    line(8, 8, 8, 12),
    line(12, 6, 12, 12),
    line(9, 21, 15, 21),
  ),
  food(
    'dumpling',
    'pangsit siomai dimsum kukus gyoza steamed snack',
    dumpling,
    plate(dumpling, line(8, 9, 9, 12, 1.6), line(16, 9, 15, 12, 1.6), line(12, 8, 12, 11, 1.6)),
  ),
  food(
    'french-fries',
    'kentang goreng camilan cepat saji potato fast food chips',
    fries,
    plate(fries, part(c(12, 16, 2.25))),
    line(5, 9, 4, 5),
    line(9, 10, 9, 3),
    line(13, 10, 13, 5),
    line(17, 10, 19, 3),
  ),
  food(
    'taco',
    'tako tortilla jagung daging meksiko mexican street food',
    taco,
    plate(taco, dot(9, 14), dot(12, 12), dot(16, 15)),
    part('M3 15Q1 10 6 9Q6 4 11 6Q15 2 18 7Q22 7 21 15', 'M2 13Q1 9 5 8Q6 3 11 5Q16 1 19 6Q23 7 22 13Q12 1 2 13Z'),
  ),
  food(
    'doughnut',
    'donat kue gula manis donut pastry dessert bakery',
    c(12, 12, 9.5) + c(12, 12, 3.5),
    plate(
      c(12, 12, 9.5) + c(12, 12, 3.5),
      line(7, 8, 8, 9, 1.75),
      line(14, 6, 15, 5.5, 1.75),
      line(18, 12, 18, 13, 1.75),
      line(12, 18, 13, 18, 1.75),
      line(6, 14, 7, 15, 1.75),
    ),
  ),
  food(
    'cupcake',
    'kue mangkuk krim manis bolu muffin frosting sweet dessert',
    icing,
    plate(icing, line(8, 8, 12, 8)),
    part('M6 13L8 21H16L18 13', 'M6 14.5L7.5 21.5H16.5L18 14.5Z'),
    line(12, 13, 12, 17),
  ),
  food(
    'chocolate',
    'cokelat coklat batang manis kakao bar cocoa candy',
    'M5 12L11 14L19 11V19Q19 21 17 21H7Q5 21 5 19Z',
    plate(
      choc,
      part('M5 12L11 14L19 11', 'M6 11L11 13L18 10V12L11 15L6 13Z'),
      part('M12 3V13M5 8H19', 'M11 4H13V7H18V9H13V11H11V9H6V7H11Z'),
    ),
  ),
  food(
    'honey-jar',
    'madu toples selai lebah manis jar bee jam sweet',
    jar,
    plate(jar, part('M9 14Q9 12 12 10Q15 12 15 14A3 3 0 0 1 9 14Z')),
    part(r(6, 3, 12, 4, 1.5), r(5.5, 2, 13, 3.5, 1.5)),
  ),
  food(
    'tea-bag',
    'teh celup kantong seduh minuman infuser herbal drink',
    bag,
    plate(bag, line(8, 12, 11, 12)),
    part('M9 7Q9 3 13 3H16Q19 3 19 6V10', 'M8 7Q8 2 13 2H16Q20 2 20 6V10H18V6Q18 4 16 4H13Q10 4 10 7Z'),
    part(r(17, 10, 4.5, 5, 1)),
  ),
  food(
    'teapot',
    'teko ceret teh minuman hangat ketel kettle tea brew',
    teapot,
    plate(teapot, line(9, 13, 9, 15)),
    part('M7 8Q12 3 16 8', 'M6 6.5Q12 1 17 6.5Z'),
    line(12, 5, 12, 3),
    part('M5 12L2.5 10L5.5 17', 'M6 11L1.5 9L5 18H7Z'),
    part('M17 10C23 8 23 17 17 17', 'M17 9C24 7 24 18 17 18V16C21 16 21 10 17 11Z'),
  ),
];
