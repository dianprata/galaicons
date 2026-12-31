import { c, part, dot, line, plate, group } from './world-parts.mjs';

const wild = group('nature');
const eyes = (span, y, size = 1.1) => [dot(12 - span, y, size), dot(12 + span, y, size)];
const snout = 'M11.3 15H12.7Q14 15 13.28 16.08L12.72 16.92Q12 18 11.28 16.92L10.72 16.08Q10 15 11.3 15Z';
const nose = part('', snout, snout);
const cat = 'M3 13L3.8 5.78Q4 4 5.54 4.92L9 7Q12 6 15 7L18.46 4.92Q20 4 20.2 5.78L21 13C21 23.7 3 23.7 3 13Z';
const dog = 'M7 6Q12 2.58 17 6L19 15C19 23.7 5 23.7 5 15Z';
const rabbit =
  'M5 10C-1 0 9.75 0 10.5 7.75Q10.75 8.75 12 8.75Q13.25 8.75 13.5 7.75C14.25 0 25 0 19 10Q18.25 11 19 12.5C23.75 24.5 .25 24.5 5 12.5Q5.75 11 5 10Z';
const muzzle = 'M7.75 15.75C7.75 11 16.25 11 16.25 15.75S7.75 20.5 7.75 15.75Z';
const muzzleHole = 'M9.5 15.75C9.5 13 14.5 13 14.5 15.75S9.5 18.5 9.5 15.75Z';
const bear =
  'M4 9.75C-.75 5.5 5.5 .5 8.25 4.25Q9 5.25 10 5Q12 4.5 14 5Q15 5.25 15.75 4.25C18.5 .5 24.75 5.5 20 9.75Q19.5 10.25 20 11.5C25 24.75 -1 24.75 4 11.5Q4.5 10.25 4 9.75Z';
const panda = 'M3 14C3 1.3 21 1.3 21 14C21 23.7 3 23.7 3 14Z';
const fox = 'M4.56 4.89L10 8H14L19.44 4.89Q21 4 20.82 5.78L20 14L13.2 19.95Q12 21 10.8 19.95L4 14L3.18 5.78Q3 4 4.56 4.89Z';
const owl = 'M5.66 4.67L9 6Q12 5 15 6L18.34 4.67Q20 4 19.71 5.77L19 10C23.18 25.68 0.82 25.68 5 10L4.29 5.77Q4 4 5.66 4.67Z';
const frog = 'M3 10A4 4 0 0 1 10 6H14A4 4 0 0 1 21 10C26.24 24.66 -2.24 24.66 3 10Z';
const penguin = 'M5 15C5 -1.7 19 -1.7 19 15Q19 21 12 21Q5 21 5 15Z';
const whale = 'M7.02 13.87Q9.18 13.28 10 10C12.19 2.33 22 5.3 22 13C22 22.7 6.15 22.68 4 13L2.63 10.95Q2 10 3.02 9.74Q4.7 9.44 5.58 10.38Q6 11 6.67 10.55L7.92 9.72Q9 9 8.33 10.11L6.56 13.07Q6 14 7.02 13.87Z';
const turtle = 'M3 15A8 8 0 0 1 19 15Z';
const snail = 'M3.13 17.98Q3.72 20 7 20H13.05Q20 20 20 13.05V11.1Q20 10 18.69 10.13Q15.88 10.72 15.58 13.77Q15.26 16.25 12.04 16.93L9 17.25L4.08 17Q3 17 3.13 17.98Z';
const ladybug = 'M12 7C22.7 7 23.7 21 12 21C0.3 21 1.3 7 12 7Z';
const ladybugFill = 'M12 6.1C23.9 6.1 24.95 21.9 12 21.9C-.95 21.9 .1 6.1 12 6.1Z';
const spots = c(8.5, 12, 1) + c(15.5, 12, 1) + c(8, 16, 1) + c(16, 16, 1);
const wing = 'M10.82 8.31C-0.35 2.18 0.28 13.08 8.89 11.21Q9.76 11 8.95 11.68C0.42 15.1 3.84 20.12 12 13V10.44Q12 9 10.82 8.31Z';
const wingR = 'M13.18 8.31C24.35 2.18 23.72 13.08 15.11 11.21Q14.24 11 15.05 11.68C23.58 15.1 20.16 20.12 12 13V10.44Q12 9 13.18 8.31Z';
const bat = 'M9.32 8.42L9.8 6Q10 5 10.72 5.72L11.28 6.28Q12 7 12.72 6.28L13.28 5.72Q14 5 14.2 6L14.68 8.42Q15 10 15.82 8.69Q17.49 6.52 20.48 6.1Q22 6 21.8 7.59L21.16 12.71Q21 14 19.95 13.47Q17.89 12.8 16.37 15.33Q16 16 15.28 15.83Q13.97 15.89 12.67 18.5Q12 20 11.33 18.5Q10.03 15.89 8.72 15.83Q8 16 7.63 15.33Q6.11 12.8 4.05 13.47Q3 14 2.84 12.71L2.2 7.59Q2 6 3.52 6.1Q6.51 6.52 8.18 8.69Q9 10 9.32 8.42Z';
const jellyFill = 'M2.1 11C2.1 5.5 6.5 1.85 12 1.85S21.9 5.5 21.9 11Q21.9 15.45 17.1 14Q16 13.6 15 14.35Q12 16 9 14.35Q8 13.6 6.9 14Q2.1 15.45 2.1 11Z';
const jelly =
  'M3 11C3 6 7 2.75 12 2.75S21 6 21 11Q21 14.75 17 13.5Q16 13 15 13.75Q12 15.5 9 13.75Q8 13 7 13.5Q3 14.75 3 11Z';
const octopus = 'M5 14V10A7 7 0 0 1 19 10V14Q19 16.46 21.02 15.56Q22 15 21.68 16.14Q20.55 19.13 17.17 17.62Q16 17 15.87 18.25Q15.28 20.64 12 19Q8.72 20.64 8.13 18.25Q8 17 6.83 17.62Q3.45 19.13 2.32 16.14Q2 15 2.98 15.56Q5 16.46 5 14Z';
const crab = 'M5 15C5 7.3 19 7.3 19 15C19 22.7 5 22.7 5 15Z';
const starfish = 'M10.31 6.55Q12 -0.55 13.69 6.55Q14 8 15.5 7.79Q25.67 6.57 18.16 13.04Q17 14 17.45 15.44Q20.22 24.78 13.14 18.97Q12 18 10.86 18.97Q3.78 24.78 6.55 15.44Q7 14 5.84 13.04Q-1.67 6.57 8.5 7.79Q10 8 10.31 6.55Z';
const coral =
  'M10 19.56V18.44Q10 17 8.63 16.93Q3.48 16.34 3.04 11.04Q3 10 4.08 10H4.92Q6 10 6.07 11.01Q6.44 13.38 8.69 13.87Q10 14 10 12.56V10.6Q10 9 8.58 8.59Q5.59 7.39 5.86 4.01Q6 3 7.08 3H7.92Q9 3 9.1 3.98Q9.54 6 12 6Q14.54 6 14.93 3.5Q15 2.5 16.08 2.5H16.92Q18 2.5 17.96 3.54Q17.66 7.44 14.98 8.66Q14 9 14 10.08V10.92Q14 12 15.01 11.95Q17.38 11.67 17.87 9.98Q18 9 19.08 9H19.92Q21 9 20.94 10.03Q20.44 14.38 15.51 14.92Q14 15 14 16.6V19.56Q14 21 12.56 21H11.44Q10 21 10 19.56Z';
const lotus = 'M10.81 18.06C5.92 13.75 7.75 8.85 10.9 5.18Q12 4 13.1 5.18C16.25 8.85 18.08 13.75 13.19 18.06Q12 19 10.81 18.06Z';
const clover =
  'M11 6C6 .5 1.5 5 4 9Q4.75 10 3.75 11C.75 14 4.5 20 11 15.5Q12 14.75 13 15.5C19.5 20 23.25 14 20.25 11Q19.25 10 20 9C22.5 5 18 .5 13 6Q12 7.25 11 6Z';
const wheat =
  'M10.49 17.91Q6.7 17.44 5.44 14.45Q5 13 6.51 13.09Q10.6 13.18 11.76 16.55Q12 18 10.49 17.91ZM10.49 12.91Q6.7 12.44 5.44 9.45Q5 8 6.51 8.09Q10.3 8.56 11.56 11.55Q12.43 13.39 10.49 12.91ZM13.51 17.91Q17.3 17.44 18.56 14.45Q19 13 17.49 13.09Q13.4 13.18 12.24 16.55Q12 18 13.51 17.91ZM13.51 12.91Q17.3 12.44 18.56 9.45Q19 8 17.49 8.09Q13.7 8.56 12.44 11.55Q11.57 13.39 13.51 12.91Z';
const bonsai = 'M6 12C1.52 12 1.05 7.19 4.6 6.9Q6 7 6.65 5.61C9.14 1.56 15.41 1.4 17.44 4.6Q18 6 19.4 6.19C22.75 7.21 21.57 12 18 12Z';
const grass = 'M4.54 18.47L2.46 11.53Q2 10 3.52 10.15Q6.68 10.82 8.37 14.42Q9 16 8.86 14.26Q8.69 8.32 12.72 4.19Q14 3 13.79 4.74Q13.36 9.51 14.42 13.28Q15 15 15.63 13.42Q17.32 9.82 20.48 9.15Q22 9 21.58 10.54L19.42 18.46Q19 20 17.4 20Q12 21.09 6.6 20Q5 20 4.54 18.47Z';
const lava = 'M3.86 19.43L8.23 11.4Q9 10 10.6 10H13.4Q15 10 15.77 11.4L20.14 19.43Q21 21 19.21 21H4.79Q3 21 3.86 19.43Z';
const island = 'M3.4 17.96Q12 12.04 20.6 17.96Q22 19 20.21 19H3.79Q2 19 3.4 17.96Z';
const river = 'M5.16 19.52C6.54 13.59 16 13.56 13 9.17Q12 8 13.41 8.85C22.29 14.45 12.67 13.51 15.26 19.6Q16 21 14.21 21H6.6Q5 21 5.16 19.52Z';
const wood = 'M11.2 3.6L6.8 12.4Q6 14 7.79 14H16.21Q18 14 17.2 12.4L12.8 3.6Q12 2 11.2 3.6Z';
const hill = 'M2.33 18.5Q4.99 8.87 19.52 13.5Q21 14 21 15.6V18.4Q21 20 19.4 20H3.6Q2 20 2.33 18.5Z';

export default [
  wild(
    'cat',
    'kucing anabul hewan peliharaan meong kitten kitty pet feline',
    cat,
    plate(cat, ...eyes(4, 12), nose),
    line(5, 15, 2, 14),
    line(19, 15, 22, 14),
  ),
  wild(
    'dog',
    'anak anjing hewan peliharaan puppy canine pet',
    dog,
    plate(dog, ...eyes(3, 11.5), nose),
    part('M7 6C1.99 1.88 0.26 16.41 5.17 13.97', 'M7 6C1.99 1.88 0.26 16.41 5.17 13.97L6.25 14.4L8 7Z'),
    part('M17 6C22.01 1.88 23.74 16.41 18.83 13.97', 'M17 6C22.01 1.88 23.74 16.41 18.83 13.97L17.75 14.4L16 7Z'),
  ),
  wild(
    'rabbit',
    'kelinci telinga panjang hewan peliharaan bunny hare pet',
    rabbit,
    plate(rabbit, ...eyes(3.25, 13.25, 1.25), nose),
  ),
  wild(
    'bear',
    'beruang madu mamalia hewan liar grizzly teddy animal',
    bear,
    plate(
      bear,
      ...eyes(4, 10.5, 1.25),
      part('', muzzle, muzzle + muzzleHole),
    ),
    dot(12, 15.5, 0.9),
  ),
  wild(
    'panda',
    'panda beruang bambu satwa hitam putih bamboo bear animal',
    panda,
    plate(panda, part(c(8, 12, 2.375) + c(16, 12, 2.375)), dot(12, 16)),
    part('M4.1 9.07C-1.49 3.51 5.69 -0.2 8.57 5.07', 'M2.14 6.88C0.4 3.7 4.65 1.08 7.19 3.81Q8 5 6.63 5.82L4.37 7.18Q3 8 2.14 6.88Z'),
    part('M19.9 9.07C25.49 3.51 18.31 -0.2 15.43 5.07', 'M21.86 6.88C23.6 3.7 19.35 1.08 16.81 3.81Q16 5 17.37 5.82L19.63 7.18Q21 8 21.86 6.88Z'),
    ...eyes(4, 12, 0.85),
  ),
  wild(
    'fox',
    'rubah satwa liar hutan ekor hewan forest wild animal',
    fox,
    plate(fox, ...eyes(3, 12), part('M4 14Q7.5 13.12 11 16.84Q12 18 13 16.84Q16.5 13.12 20 14', 'M7.08 13.77Q9 13.59 10.92 15.05Q12 16 13.08 15.05Q15 13.59 16.92 13.77Q18 14 17.13 14.73L13.23 17.98Q12 19 10.77 17.98L6.87 14.73Q6 14 7.08 13.77Z')),
  ),
  wild(
    'owl',
    'burung hantu malam satwa hutan night bird wise animal',
    owl,
    plate(owl, part(c(8.5, 11, 2.75) + c(15.5, 11, 2.75)), dot(12, 16)),
    ...eyes(3.5, 11, 0.8),
  ),
  wild(
    'frog',
    'katak kodok hewan amfibi kolam toad pond amphibian',
    frog,
    plate(frog, ...eyes(5, 8, 1.25), part('M7 14Q12 19.7 17 14', 'M6.33 14.38Q12 20.62 17.67 14.38Q18 14 17.64 13.64L17.36 13.36Q17 13 16.6 13.31Q12 16.69 7.4 13.31Q7 13 6.64 13.36L6.36 13.64Q6 14 6.33 14.38Z')),
  ),
  wild(
    'penguin',
    'penguin pinguin burung kutub es antarctic ice bird',
    penguin,
    plate(penguin, ...eyes(2.75, 9), part('M8 17Q12 6.74 16 17', 'M8.65 15.66Q12 9.34 15.35 15.66Q16 17 14.72 17.81Q12 19.19 9.28 17.81Q8 17 8.65 15.66Z')),
    line(5, 12, 2, 16),
    line(19, 12, 22, 16),
    line(8.31, 20.47, 6.5, 21.39),
    line(15.69, 20.47, 17.5, 21.39),
  ),
  wild(
    'whale',
    'paus mamalia laut samudra air blue ocean sea marine',
    whale,
    plate(whale, dot(18, 11.5), part('M10 15Q12 17.28 14 15', 'M9.31 15.39Q12 18.61 14.69 15.39Q15 15 14.64 14.64L14.36 14.36Q14 14 13.64 14.33Q12 15.67 10.36 14.33Q10 14 9.64 14.36L9.36 14.64Q9 15 9.31 15.39Z')),
    line(14, 6, 11, 3),
    line(14, 6, 17, 3),
  ),
  wild(
    'turtle',
    'kura-kura penyu reptil tempurung laut tortoise shell reptile sea',
    turtle,
    plate(turtle, part('M8 15L9.52 11.97Q10 11 11.08 11H11.92Q13 11 13.48 11.97L15 15', 'M8.72 12.56L9.52 10.97Q10 10 11.08 10H11.92Q13 10 13.48 10.97L14.28 12.56Q15 14 13.39 14H9.61Q8 14 8.72 12.56Z')),
    part(c(19, 10, 3)),
    line(6, 15, 4, 19),
    line(16, 15, 18, 19),
  ),
  wild(
    'snail',
    'siput bekicot keong cangkang lambat kebun slug shell slow garden',
    c(9, 11, 6.25),
    plate(c(9, 11, 6.25), part('M11 12A2 2 0 1 1 9 9', 'M6 12A3 3 0 1 1 12 11H10A1 1 0 1 0 9 12V13.28Q9 14 8.32 13.97Q6 13.76 6 12Z')),
    part(snail),
    line(18.07, 10.26, 17, 6),
    line(19.76, 10.31, 22, 6),
  ),
  wild(
    'ladybug',
    'kepik kumbang koksi berbintik serangga ladybird beetle insect',
    ladybugFill,
    part(ladybug + 'M12 7V21', ladybugFill + line(12, 8.6, 12, 19.4, 1.6).solid + spots, spots),
    part('M8 7.8C8 .93 16 .93 16 7.8', 'M8.1 4.2C9.1 1.1 14.9 1.1 15.9 4.2Q16.1 5 14.9 5H9.1Q7.9 5 8.1 4.2Z'),
  ),
  wild(
    'dragonfly',
    'capung serangga sayap terbang kolam flying insect wings pond',
    [wing, wingR],
    part(wing),
    part(wingR),
    line(12, 7.29, 12, 21, 2.25),
    part(c(12, 5, 2.25)),
  ),
  wild('bat', 'kelelawar kalong sayap hewan malam gua nocturnal wings cave', bat, plate(bat, ...eyes(1.8, 11, 0.8))),
  wild(
    'jellyfish',
    'ubur-ubur laut tentakel air samudra tentacles ocean sea',
    jellyFill,
    part(jelly + 'M7.25 9.5Q8 7.5 10 7', jellyFill + 'M6.25 9Q7 6.75 9.75 6a1 1 0 0 1 .5 2Q8.75 8.5 8.25 10a1 1 0 0 1 -2-1Z'),
    ...[6, 12, 18].map(x => part(
      'M' + x + (x === 12 ? ' 14.6q-2 1.6 0 3.2t0 3.2' : ' 13.75q-2 1.8 0 3.6t0 3.65'),
      'M' + (x - 1) + ' 13.65q-2 1.84 0 3.68t0 3.67a1 1 0 0 0 2 0q2-1.84 0-3.67t0-3.68Z',
    )),
  ),
  wild(
    'octopus',
    'gurita laut lengan tentakel samudra kraken tentacles ocean sea',
    octopus,
    plate(octopus, ...eyes(3, 9.75, 1.25), part('M10 13.5Q12 15.75 14 13.5', 'M9.25 14.25a1 1 0 0 1 1.5-1.5Q12 14.25 13.25 12.75a1 1 0 0 1 1.5 1.5Q12 17.25 9.25 14.25Z')),
  ),
  wild(
    'crab',
    'kepiting rajungan capit pantai laut claw shellfish beach sea',
    crab,
    plate(crab, ...eyes(3, 14)),
    part('M3.78 11.14Q0.85 8.68 2.43 5.09Q3 4 3.72 5.08L4.28 5.92Q5 7 6.08 6.28L6.92 5.72Q8 5 8.19 6.23Q8.34 8.86 6.15 11.01Q5 12 3.78 11.14Z'),
    part('M20.22 11.14Q23.15 8.68 21.57 5.09Q21 4 20.28 5.08L19.72 5.92Q19 7 17.92 6.28L17.08 5.72Q16 5 15.81 6.23Q15.66 8.86 17.85 11.01Q19 12 20.22 11.14Z'),
    line(4.96, 15, 2.5, 16),
    line(19.04, 15, 21.5, 16),
    line(6.26, 18.57, 4, 20.5),
    line(17.74, 18.57, 20, 20.5),
  ),
  wild(
    'starfish',
    'bintang laut pantai terumbu satwa sea star reef beach',
    starfish,
    plate(starfish, dot(12, 8), dot(9, 12), dot(15, 12), dot(12, 15)),
  ),
  wild('coral', 'terumbu karang laut cabang samudra ocean reef sea', coral, part(coral), line(6, 21, 18, 21)),
  wild(
    'lotus',
    'teratai seroja bunga air kolam kelopak lily flower water bloom',
    lotus,
    part(lotus),
    part('M12 18.57Q3.48 19 2.13 10.05Q2 9 3.08 9.1Q5.54 9.54 7.76 11.87', 'M8.54 18.88Q3.23 17.97 2.12 10.05Q2 9 3.05 9.1Q5.36 9.54 7 12Q7 15.28 9.02 17.89Q10 19 8.54 18.88Z'),
    part('M12 18.57Q20.52 19 21.87 10.05Q22 9 20.92 9.1Q18.46 9.54 16.24 11.87', 'M15.46 18.88Q20.77 17.97 21.88 10.05Q22 9 20.95 9.1Q18.64 9.54 17 12Q17 15.28 14.98 17.89Q14 19 15.46 18.88Z'),
  ),
  wild(
    'clover',
    'semanggi daun keberuntungan hijau tanaman luck plant leaf shamrock',
    clover,
    plate(clover, part('M8 9Q12 14.25 16 9', 'M7.25 9.75a1 1 0 0 1 1.5-1.5Q12 12.5 15.25 8.25a1 1 0 0 1 1.5 1.5Q12 15.5 7.25 9.75Z')),
    part('M12 15.17Q12 19 9.5 21', 'M10.75 15Q10.75 18.5 8.75 20a1.25 1.25 0 0 0 1.5 2Q13.25 19.5 13.25 15Z'),
  ),
  wild(
    'wheat',
    'gandum padi bulir panen pertanian biji grain cereal harvest farm',
    wheat,
    part(wheat),
    part('M10.82 8.16Q8.14 5.84 10.91 2.98Q12 2 13.09 2.98Q15.86 5.84 13.18 8.16Q12 9 10.82 8.16Z'),
    line(12, 8.62, 12, 21, 1.6),
  ),
  wild(
    'bonsai',
    'bonsai pohon kecil pot tanaman hias potted plant miniature tree',
    bonsai,
    plate(bonsai, line(11, 7, 15, 7, 1.7)),
    part('M12 12Q16.7 15.07 10 17', 'M10.92 12.84Q12.69 14.94 8.56 16.49Q7 17 8.79 17H12Q17.56 15.07 14 12H11.44Q10 12 10.92 12.84Z'),
    part('M7.61 17H16.39Q18 17 17.28 18.44L16.72 19.57Q16 21 14.4 21H9.6Q8 21 7.28 19.57L6.72 18.44Q6 17 7.61 17Z'),
  ),
  wild(
    'grass',
    'rumput halaman taman tumbuhan hijau lawn blades garden green',
    grass,
    plate(grass, line(12, 16, 12, 18, 1.6)),
  ),
  wild(
    'volcano',
    'gunung berapi letusan lava magma bencana alam eruption mountain',
    lava,
    plate(lava, part('M7 14L8.92 15.28Q10 16 10.72 14.92L11.28 14.08Q12 13 13.08 13.72L14.33 14.55Q15 15 15.72 14.64L17 14', 'M7.85 15.56L8.92 16.28Q10 17 10.72 15.92L11.28 15.08Q12 14 13.08 14.72L14.33 15.55Q15 16 15.72 15.64L16.28 15.36Q17 15 16.43 14.43L15 13L12.97 12.32Q12 12 11.28 12.72L10.36 13.64Q10 14 9.64 13.64L9.36 13.36Q9 13 8.64 13.36L7.72 14.28Q7 15 7.85 15.56Z')),
    line(12, 6, 12, 3),
    line(8, 7, 5, 4),
    line(16, 7, 19, 4),
  ),
  wild(
    'island',
    'pulau pantai tropis pohon kelapa laut tropical beach palm sea',
    island,
    part(island),
    part('M8 16Q12.42 12.07 10 7', 'M6.95 15.98Q10.37 11.99 9.33 8Q9 7 10.08 7H10.92Q12 7 12.15 8.05Q12.73 13.36 10 17H7.44Q6 17 6.95 15.98Z'),
    part('M10 7Q6.72 7 4.78 9.02Q4 10 3.88 8.79Q3.67 3.86 8.56 4.67Q10 5 11 3.91Q14.04 1.06 17.07 3.98Q18 5 16.62 4.77Q14.3 4.59 12.78 6.05Q12 7 13.21 6.84Q16.34 6.68 17.53 9.43Q18 11 16.57 9.99Q13.28 7.82 10 7Z'),
    line(6, 22, 18, 22),
  ),
  wild(
    'river',
    'sungai aliran air lembah bukit stream water valley landscape',
    river,
    part(river),
    part('M2 10L6.87 5.13Q8 4 9.13 5.13L10.87 6.87Q12 8 13.28 7.04L14.72 5.96Q16 5 17.13 6.13L22 11', 'M2.65 10.14L7.04 4.28Q8 3 9.13 4.13L10.87 5.87Q12 7 13.28 6.04L14.72 4.96Q16 4 17.04 5.21L21.3 10.18Q22 11 20.92 11H19L16.96 8.28Q16 7 14.72 7.96L13.28 9.04Q12 10 10.87 8.87L9.13 7.13Q8 6 7.18 7.37L5.56 10.07Q5 11 3.92 11H3.08Q2 11 2.65 10.14Z'),
    line(2.5, 15, 5, 15),
    line(19, 17, 22, 17),
  ),
  wild(
    'forest',
    'hutan pepohonan pohon pinus rimba woods trees pine jungle',
    wood,
    part(wood),
    line(12, 14, 12, 21),
    part('M6.31 8L2.72 15.43Q2 17 3.79 17H9', 'M6.17 7.73L2.74 15.37Q2 17 3.79 17H9.28Q10 17 10 16.28V15.72Q10 15 9.28 15H5.79Q4 15 4.9 13.45L7.09 9.7Q7.5 9 7.14 8.28L6.86 7.72Q6.5 7 6.17 7.73Z'),
    part('M17.69 8L21.28 15.43Q22 17 20.21 17H15', 'M17.83 7.73L21.26 15.37Q22 17 20.21 17H14.72Q14 17 14 16.28V15.72Q14 15 14.72 15H18.21Q20 15 19.1 13.45L16.91 9.7Q16.5 9 16.86 8.28L17.14 7.72Q17.5 7 17.83 7.73Z'),
    line(6, 17, 6, 21),
    line(18, 17, 18, 21),
  ),
  wild(
    'hills',
    'bukit perbukitan padang rumput pemandangan lembah landscape meadow countryside',
    hill,
    part(hill),
    part('M3 10Q7.73 7.65 12.04 11.97', 'M2.96 8.58Q7.97 6.65 12.27 11.17Q13 12 11.92 12.36L11.08 12.64Q10 13 9.09 12.38Q6.03 10.52 2.97 11.59Q2 12 2 10.92V10.08Q2 9 2.96 8.58Z'),
    part(c(17, 6, 3.25)),
  ),
];
