import { c, r, part, dot, line, plate, group } from './world-parts.mjs';
import { panel } from './shared-shapes.mjs';

const food = group('food');
const banana = 'M17.44 4H18.56Q20 4 20.28 5.41L21 9C22.08 18.7 12.63 24.31 4 20Q0.58 17.93 4 17C11.52 17 16.39 12.58 16.12 5.4Q16 4 17.44 4Z';
const pear = 'M12 6C6.3 6 9.56 9.58 5 13C0.12 20.59 8.58 22.14 12 21C15.42 22.14 23.88 20.59 19 13C14.44 9.58 17.7 6 12 6Z';
const berry = 'M4 10C4 4.3 20 4.3 20 10C20 15.7 15.42 21 12 21C8.58 21 4 15.7 4 10Z';
const peach = 'M12 7C2.36 2.72 -1.65 15.75 12 21C25.65 15.75 21.64 2.72 12 7Z';
const lemon = 'M18 4Q22 2 20 6C24.31 14.63 14.66 23.25 6 20Q2 22 4 18C-0.31 9.37 9.34 0.75 18 4Z';
const wedge = 'M2.5 11A9.5 9.5 0 0 0 21.5 11Z';
const avocado = 'M17 3C10.34 0.78 11.6 5.64 6 9C-2.59 14.37 4.42 26.39 14 20C18.56 16.58 24.67 5.19 17 3Z';
const pepper = 'M12 7C1.35 2.74 1.72 11.36 5 19Q6.73 22.45 10.68 20.69Q12 20 13.32 20.69Q17.27 22.45 19 19C22.28 11.36 22.65 2.74 12 7Z';
const broccoli = 'M6 13C1.48 13 1.05 7.29 5.05 6.18Q6.5 6 7.15 4.62C9.29 1.46 14.71 1.46 16.85 4.62Q17.5 6 18.95 6.18C22.95 7.29 22.52 13 18 13Z';
const cob = 'M6 11.39V9A6 6 0 0 1 18 9V11.26';
const kernels = c(10, 8, 1) + c(14, 8, 1) + c(12, 12, 1);
const chili = 'M4.48 19.07Q10.11 15.22 11 9C12.12 2.31 22.22 4.34 20 11Q17.19 21.3 4.73 20.2Q3 20 4.48 19.07Z';
const garlic = 'M12.08 3H12.92Q14 3 13.76 3.96C13 8.91 21 8.4 21 15Q21.63 23.77 12 20Q2.37 23.77 3 15C3 9.36 10.07 9.02 10.92 4.02Q11 3 12.08 3Z';
const aubergine = 'M11.36 6.96C9.94 9.03 9.52 9.24 6 11C-2.59 16.37 5.47 26.46 14 19Q17.36 15.64 17.9 11.57Q18 10 16.67 9.11L13.08 6.72Q12 6 11.36 6.96Z';
const leg = 'M9 15C2.37 11.69 5.3 3 14 3C24.7 3 23.69 15.91 15 17Q11 17 9 15Z';
const steak = 'M3 10C3 0.3 21 0.3 21 10Q21.35 14.14 16 16C11.44 17.14 11.65 22.26 6 20Q0.51 18.42 3 10Z';
const shrimp = 'M3.09 11.47C3.72 6.49 7.44 4 12 4C24.59 4 24.05 19.95 13.1 20.04Q12 20 11.64 18.92L11.36 18.08Q11 17 12.03 16.7C18.63 14.46 14.86 9.09 12 11L9 14L4.58 13.26Q3 13 3.09 11.47Z';
const roll = 'M3 8C3 0.3 21 0.3 21 8V16C21 23.7 3 23.7 3 16Z';
const bowl = 'M4.6 12Q12 14.86 19.4 12Q21 12 20.73 13.51Q19.21 20 12 20Q4.79 20 3.27 13.51Q3 12 4.6 12Z';
const dumpling = 'M2.5 15Q2.5 13.36 4.18 12.39Q5 12 4.83 11.11Q4.54 8.64 6.72 8.13Q8 8 8.41 6.79Q9.28 4.88 10.98 5.47Q12 6 13.02 5.47Q14.72 4.88 15.59 6.79Q16 8 17.28 8.13Q19.46 8.64 19.17 11.11Q19 12 19.82 12.39Q21.5 13.36 21.5 15C21.5 20.7 2.5 20.7 2.5 15Z';
const fries = 'M4.62 9.83C9.04 11.72 14.96 11.72 19.38 9.83Q21 9 20.65 10.76L19 19Q19 21 17 21H7Q5 21 5 19L3.35 10.76Q3 9 4.62 9.83Z';
const taco = 'M3 18A9 9 0 0 1 21 18Q12 21.8 3 18Z';
const icing = 'M6 13C2.48 13 2.83 9.13 5.01 8.2Q6 8 5.83 7.06Q5.85 5.32 8.8 5.05Q10 5 10.72 3.92L11.28 3.08Q12 2 13.19 2.3Q16.21 3.26 16.84 5.66Q17 7 18.26 7.38C21.79 8.9 20.72 13 18 13Z';
const choc = 'M6.6 3H17.4Q19 3 19 4.5V18.05Q19 21 16.05 21Q12 22.19 7.95 21Q5 21 5 18.05V4.5Q5 3 6.6 3Z';
const jar = 'M8.6 7H15.4Q17 7 17.82 8.37L20 12V17.05Q20 21 16.05 21Q12 22.19 7.95 21Q4 21 4 17.05V12L6.18 8.37Q7 7 8.6 7Z';
const jarFill = 'M7.5 9H16.5Q18 9 18.9 10.5L20.9 13V16.895Q20.9 21.9 15.895 21.9Q12 23.09 8.105 21.9Q3.1 21.9 3.1 16.895V13L5.1 10.5Q6 9 7.5 9Z';
const honey = 'M9 15Q9 13.36 11.02 11.72Q12 11 12.98 11.72Q15 13.36 15 15A3 3 0 0 1 9 15Z';
const bag = 'M4 10L7 7H12L15 10V18.05Q15 21 12.05 21H6.95Q4 21 4 18.05Z';
const teapot = 'M7 8Q11.5 9.39 16 8Q21.7 14 16 20Q11.5 21.39 7 20Q1.3 14 7 8Z';

export default [
  food(
    'banana',
    'pisang buah kuning tropis yellow fruit tropical',
    banana,
    plate(banana, part('M17 12Q15.21 17.28 10 18', 'M16 11Q14.14 16.28 10 17Q8 19 11 19Q16.21 18.35 18 12Q18 10 16 11Z')),
    line(18, 4, 17, 2.5),
  ),
  food(
    'pear',
    'pir buah manis segar green fruit sweet',
    pear,
    plate(pear, line(8, 15, 8.5, 17, 1.7)),
    line(12, 6, 10.5, 2.5),
    part('M13.75 4.05Q15.15 2.59 16.95 2.77Q18 3 17.54 3.95Q16.52 5.46 14.18 5.22Q13 5 13.75 4.05Z'),
  ),
  food(
    'grapes',
    'anggur buah ungu tandan wine fruit vine bunch',
    [c(5, 9.25, 3), c(12, 9.25, 3), c(19, 9.25, 3), c(12, 19.5, 3)],
    ...[
      [5, 9.25],
      [12, 9.25],
      [19, 9.25],
      [8.5, 14.375],
      [15.5, 14.375],
      [12, 19.5],
    ].map(([x, y]) => part(c(x, y, 2.1), c(x, y, 3))),
    part('M12.1 4.67Q11.08 2.54 8 2.34Q6.76 2.4 7.25 3.55Q8.39 5.61 11.33 5.93Q12.89 6.16 12.1 4.67Z'),
    line(12, 6.26, 15, 2.5),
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
    plate(peach, part('M12 7Q17.63 12 13 17', 'M11.85 7.4Q15.84 12.16 12 16Q12 19 14 17Q18.63 12 13 7H12.04Q11.5 7 11.85 7.4Z')),
    part('M10.18 4.72Q8.38 2.53 5.08 2.84Q4 3 4.52 3.98Q5.83 5.67 9.48 5.95Q11 6 10.18 4.72Z'),
    line(12, 7, 14, 3),
  ),
  food(
    'pineapple',
    'nanas buah tropis tropika tropical fruit ananas',
    r(5, 7, 14, 14, 7),
    plate(r(5, 7, 14, 14, 7), dot(9, 12), dot(15, 12), dot(12, 16.5)),
    part('M10 7L7.05 4.05Q6 3 7.44 3.36L9.01 3.75Q10 4 10.72 3.28L11.28 2.72Q12 2 12.72 2.72L13.28 3.28Q14 4 14.99 3.75L16.56 3.36Q18 3 16.95 4.05L14 7Z'),
  ),
  food(
    'lemon',
    'jeruk lemon asam kuning citrus sour fruit lime',
    lemon,
    plate(lemon, part('M7 13Q7.79 8.79 12 8', 'M6 13Q6.72 7.72 12 7Q14 8 12 9Q9 10 8 13Q7 15 6 13Z')),
  ),
  food(
    'orange-slice',
    'jeruk potong buah vitamin citrus fruit tangerine',
    wedge,
    plate(wedge, part('M6 11A6 6 0 0 0 18 11', 'M5 12A7 7 0 0 0 19 12H17A5 5 0 0 1 7 12Z')),
    line(12, 11, 12, 17),
    line(4, 7, 12.67, 7),
    part('M12.7 5.65Q14.73 2.61 19.48 2.85Q21 3 20.51 4.42Q18.95 7.44 13.52 7.14Q12 7 12.7 5.65Z'),
  ),
  food(
    'avocado',
    'alpukat avokad buah mentega biji fruit pit guacamole',
    avocado + c(10, 15, 3.75),
    plate(avocado, part(c(10, 15, 3.75)), line(14.5, 7.5, 16, 6.5, 1.5)),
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
    part('M6 13L10 18V19.92Q10 21 11.08 21H12.92Q14 21 14 19.92V18L18 13', 'M7.08 15.76L9 18V20.56Q9 22 10.44 22H13.56Q15 22 15 20.56V18L16.92 15.76Q18 14.5 16.34 14.5H7.66Q6 14.5 7.08 15.76Z'),
    line(12, 13, 12, 16),
  ),
  food(
    'corn',
    'jagung manis sayur tongkol maize cob grain',
    cob + 'Q14.76 13.13 12.1 16.55Q10.52 13.82 6 11.39Z',
    part(cob, cob + 'Q17.77 14.3 14.06 16.7Q13.11 17.3 12 17.1Z' + kernels, kernels),
    part('M10.48 20.78Q2.81 19.34 2.91 11.54Q3 10 4.42 10.62Q13.49 14.77 12.5 19.58Q12 21 10.48 20.78Z'),
    part('M11.36 20.77Q21.2 20.35 21.09 11.54Q21 10 19.53 10.55Q14.62 12.63 12.11 16.55', 'M15.5 20.71Q21.34 19.16 21.1 11.54Q21 10 19.58 10.64Q15.7 12.59 14 16V19.4Q14 21 15.5 20.71Z'),
  ),
  food(
    'chili-pepper',
    'cabai cabe pedas lombok bumbu spicy hot pepper chilli',
    chili,
    plate(chili, part('M10.87 10Q16.14 8.65 19.19 13.21', 'M12.69 8.86Q16.06 8.38 18.69 11.61Q19 12 18.64 12.36L18.36 12.64Q18 13 17.71 12.6Q15.9 10.31 12.68 10.86Q12 11 12 10.28V9.72Q12 9 12.69 8.86Z')),
    line(16.35, 4.91, 18, 2.5),
  ),
  food(
    'tomato',
    'tomat buah sayur merah segar vegetable fruit red',
    c(12, 13, 8.875),
    plate(c(12, 13, 8.875), part('M7.5 9L12 7L16.5 9M12 7V11', 'M6.72 7.64L12 5L17.28 7.64Q18 8 17.64 8.72L17.36 9.28Q17 10 16.28 9.64L13.97 8.48Q13 8 13 9.08V10.28Q13 11 12.28 11H11.72Q11 11 11 10.28V9.08Q11 8 10.03 8.48L7.72 9.64Q7 10 6.64 9.28L6.36 8.72Q6 8 6.72 7.64Z')),
    line(12, 4.07, 11, 2.5),
  ),
  food(
    'garlic',
    'bawang putih bumbu dapur siung spice clove seasoning',
    garlic,
    plate(
      garlic,
      part('M10 11Q6.58 16.07 10.25 20.58M14 11Q17.42 16.07 13.75 20.58', 'M9 11Q5.58 15 9 19H10.28Q11 19 10.6 18.42Q8.4 15 10.6 11.58Q11 11 10.28 11ZM13.4 11.58Q15.6 15 13.4 18.42Q13 19 13.72 19H15Q18.42 15 15 11H13.72Q13 11 13.4 11.58Z'),
    ),
  ),
  food(
    'eggplant',
    'terong terung sayur ungu aubergine purple vegetable',
    aubergine,
    plate(aubergine, line(7, 15, 9, 14, 1.7)),
    part('M12.2 4.25Q15.46 2.61 18 6Q20.47 7.65 20.23 11.34Q20 13 18.57 11.92L16.91 10.68Q16 10 14.92 10.36L14.08 10.64Q13 11 13.36 9.92L13.64 9.08Q14 8 13.2 7.2L12.08 6.08Q11 5 12.2 4.25Z'),
    line(18, 6, 21, 3),
  ),
  food(
    'drumstick',
    'ayam goreng paha daging tulang chicken leg meat poultry',
    leg,
    plate(leg, line(10, 9, 12, 7)),
    part('M6.67 13.28L5.4 14.28Q4.5 15 3.51 14.87C1.37 14.98 1.29 18 3.05 18.8Q4 19 4.11 19.96C4.75 22.43 7.9 21.95 8.12 19.99Q8 19 8.8 18.2L10.78 16.25', 'M5.92 12.72L4 14C0.48 14 0.83 18.65 3.01 19.76Q4 20 4.35 20.91C5.63 23.28 8.88 22.16 9.12 20.03Q9 19 9.8 18.2L10.92 17.08Q12 16 10.81 15.05L8.01 12.81Q7 12 5.92 12.72Z'),
  ),
  food(
    'steak',
    'bistik daging sapi panggang iga meat beef grill',
    steak,
    plate(steak, part(c(8, 14, 2.5)), line(8, 8, 10, 7, 1.7), line(13, 10, 16, 8, 1.7)),
  ),
  food(
    'shrimp',
    'udang makanan laut prawn seafood shellfish',
    shrimp,
    plate(
      shrimp,
      dot(6.5, 10),
      part('M11 4.09V9', line(11, 5.85, 11, 9, 1.7).solid),
      part('M18.67 6.23L16 10', line(18, 8, 16, 10, 1.7).solid),
      part('M17.5 13H21.28', line(17.5, 13, 19.5, 13, 1.7).solid),
    ),
    part('M10.87 20.16L6.13 20.84Q5 21 5.36 19.92L5.68 18.97Q6 18 5.28 17.28L4.72 16.72Q4 16 5.01 16.14L9.87 16.84Q11 17 11.36 18.08L11.64 18.92Q12 20 10.87 20.16Z'),
  ),
  food(
    'sushi',
    'sushi gulung nasi rumput laut jepang maki roll japanese rice',
    'M3 8C3 15.7 21 15.7 21 8V16C21 23.7 3 23.7 3 16Z',
    plate(roll, part('M3 8C3 15.7 21 15.7 21 8', 'M5 8C5 2.3 19 2.3 19 8C19 13.7 5 13.7 5 8Z')),
    part(c(12, 8, 2.25)),
  ),
  food(
    'noodles',
    'mi mie ramen kuah sup sumpit noodle soup chopsticks',
    bowl,
    part(bowl),
    line(6, 8, 21, 3),
    line(16, 8, 21, 7),
    line(8, 7.38, 8, 12.97),
    line(12, 6.04, 12, 13.38),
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
    plate(fries, part(c(12, 16, 2.5))),
    line(5, 9.93, 4, 5),
    line(9, 10.98, 9, 3),
    line(13, 11.17, 13, 5),
    line(17, 10.58, 19, 3),
  ),
  food(
    'taco',
    'tako tortilla jagung daging meksiko mexican street food',
    taco,
    plate(taco, dot(9, 14), dot(12, 12), dot(16, 15)),
    part('M3.34 15.37Q1.31 10.78 4.6 9.41Q6 9 6.13 7.58Q6.68 4.9 9.62 5.56Q11 6 12.11 5.05Q14.95 3.04 17.24 5.9Q18 7 19.28 7.26Q22.27 8.44 20.66 15.37', 'M1.8 11.66Q1.74 9.44 3.72 8.46Q5 8 5.38 6.69Q6.49 3.88 9.6 4.56Q11 5 12.22 4.14Q16.37 1.62 19 6Q22.41 6.85 22.19 11.34Q22 13 20.85 11.7Q11.9 2.19 2.95 11.91Q2 13 1.8 11.66Z'),
  ),
  food(
    'doughnut',
    'donat kue gula manis donut pastry dessert bakery',
    c(12, 12, 9.75) + c(12, 12, 3.75),
    plate(
      c(12, 12, 9.75) + c(12, 12, 3.75),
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
    part('M6 13L7.61 19.45Q8 21 9.6 21H14.4Q16 21 16.39 19.45L18 13', 'M6.34 16.06L7.16 19.94Q7.5 21.5 9.1 21.5H14.9Q16.5 21.5 16.84 19.94L17.66 16.06Q18 14.5 16.4 14.5H7.6Q6 14.5 6.34 16.06Z'),
    line(12, 13, 12, 17),
  ),
  food(
    'chocolate',
    'cokelat coklat batang manis kakao bar cocoa candy',
    'M6.7 12.57L11 14L17.32 11.63Q19 11 19 12.58V18.05Q19 21 16.05 21H7.95Q5 21 5 18.05V13.55Q5 12 6.7 12.57Z',
    plate(
      choc,
      part('M5 12L11 14L19 11', 'M6.67 11.27L11 13L17.34 10.28Q18 10 18 10.72V11.28Q18 12 17.34 12.28L11 15L6.67 13.27Q6 13 6 12.28V11.72Q6 11 6.67 11.27Z'),
      part('M12 3V13.58M5 8H19', 'M11.72 4H12.28Q13 4 13 4.72V5.92Q13 7 14.08 7H17.28Q18 7 18 7.72V8.28Q18 9 17.28 9H13.72Q13 9 13 9.72V10.28Q13 11 12.28 11H11.72Q11 11 11 10.28V9.72Q11 9 10.28 9H6.72Q6 9 6 8.28V7.72Q6 7 6.72 7H9.92Q11 7 11 5.92V4.72Q11 4 11.72 4Z'),
    ),
  ),
  food(
    'honey-jar',
    'madu toples selai lebah manis jar bee jam sweet',
    jarFill,
    part(jar + honey, jarFill + honey),
    part(r(6, 3, 12, 4, 2), panel(5.1, 2.1, 13.8, 5.8, 2.9)),
  ),
  food(
    'tea-bag',
    'teh celup kantong seduh minuman infuser herbal drink',
    bag,
    plate(bag, line(8, 12, 11, 12)),
    part('M9 7Q9 3 13 3H15.28Q19 3 19 6.72V10', 'M8.03 6.31Q8.36 2 13 2H15.28Q20 2 20 6.72V9.41Q20 10 19.28 10H18.72Q18 10 18 9.41V6.72Q18 4 15.28 4H13Q10.36 4 10.04 6.32Q10 7 9.28 7H8.72Q8 7 8.03 6.31Z'),
    part(r(17, 10, 4.5, 5, 1.625)),
  ),
  food(
    'teapot',
    'teko ceret teh minuman hangat ketel kettle tea brew',
    teapot,
    plate(teapot, line(9, 13, 9, 15)),
    part('M7 8Q12.07 2.3 16 8', 'M7.31 5.42Q11.84 2.12 15.78 5.33Q17 6.5 15.21 6.5H7.79Q6 6.5 7.31 5.42Z'),
    line(12, 5.12, 12, 3),
    part('M4.53 11.69L3.27 10.46Q2 9.25 2.54 10.93L4.94 17.29', 'M4.54 10.35L3.12 9.72Q1.5 9 2.14 10.65L4.74 17.33Q5 18 5.72 18H6.28Q7 18 6.9 17.29L6.23 12.58Q6 11 4.54 10.35Z'),
    part('M17.49 9.77C23.12 7.78 23.51 17 17.95 17.49', 'M17.67 8.84C23.77 7.75 23.78 17.28 17.7 17.96Q17 18 17 17.28V16.72Q17 16 17.68 15.94C20.78 15.34 20.77 10.69 17.66 10.89Q17 11 17 10.28V9.72Q17 9 17.67 8.84Z'),
  ),
];
