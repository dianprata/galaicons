import { c, part, dot, line, plate, group } from './world-parts.mjs';

const wild = group('nature');
const eyes = (span, y, size = 1.1) => [dot(12 - span, y, size), dot(12 + span, y, size)];
const nose = part('M11 16H13L12 17Z', 'M10 15H14L12 18Z');
const cat = 'M3 13L4 4L9 7Q12 6 15 7L20 4L21 13C21 23 3 23 3 13Z';
const dog = 'M7 6Q12 3 17 6L19 15C19 23 5 23 5 15Z';
const rabbit = 'M7 11C-1 0 10-1 11 9H13C14-1 25 0 17 11C26 24 -2 24 7 11Z';
const bear = 'M5 10C-1 6 6 0 9 6Q12 5 15 6C18 0 25 6 19 10C27 25 -3 25 5 10Z';
const panda = 'M3 14C3 2 21 2 21 14C21 23 3 23 3 14Z';
const fox = 'M3 4L10 8H14L21 4L20 14L12 21L4 14Z';
const owl = 'M4 4L9 6Q12 5 15 6L20 4L19 10C23 25 1 25 5 10Z';
const frog = 'M3 10A4 4 0 0 1 10 6H14A4 4 0 0 1 21 10C26 24 -2 24 3 10Z';
const penguin = 'M5 15C5-1 19-1 19 15Q19 21 12 21Q5 21 5 15Z';
const whale = 'M6 14Q9 14 10 10C12 3 22 6 22 13C22 22 6 22 4 13L2 10Q5 9 6 11L9 9Z';
const turtle = 'M3 15A8 8 0 0 1 19 15Z';
const snail = 'M3 17Q3 20 7 20H14Q20 20 20 14V10Q16 10 16 14Q16 17 13 17Z';
const ladybug = 'M12 6C22 6 23 21 12 21C1 21 2 6 12 6Z';
const wing = 'M12 9C-1 1 0 15 12 11C0 13 3 20 12 13Z';
const wingR = 'M12 9C25 1 24 15 12 11C24 13 21 20 12 13Z';
const bat = 'M9 10L10 5L12 7L14 5L15 10Q17 6 22 6L21 14Q18 12 16 16Q14 15 12 20Q10 15 8 16Q6 12 3 14L2 6Q7 6 9 10Z';
const jelly = 'M3 12A9 9 0 0 1 21 12Q19 16 16 13Q12 16 8 13Q5 16 3 12Z';
const octopus = 'M5 14V10A7 7 0 0 1 19 10V14Q19 17 22 15Q21 20 16 17Q16 21 12 19Q8 21 8 17Q3 20 2 15Q5 17 5 14Z';
const crab = 'M5 15C5 8 19 8 19 15C19 22 5 22 5 15Z';
const starfish = 'M10 8Q12-2 14 8Q27 6 17 14Q21 26 12 18Q3 26 7 14Q-3 6 10 8Z';
const coral =
  'M10 21V17Q3 17 3 10H6Q6 14 10 14V9Q5 8 6 3H9Q9 6 12 6Q15 6 15 2.5H18Q18 8 14 9V12Q18 12 18 9H21Q21 15 14 15V21Z';
const lotus = 'M12 19C5 14 8 8 12 4C16 8 19 14 12 19Z';
const clover = 'M12 9C5 0 1 6 5 10C0 13 4 20 12 14Q19 21 21 15Q22 12 19 10C23 4 15 2 12 9Z';
const wheat =
  'M12 18Q6 18 5 13Q11 13 12 18ZM12 13Q6 13 5 8Q11 8 12 13ZM12 18Q18 18 19 13Q13 13 12 18ZM12 13Q18 13 19 8Q13 8 12 13Z';
const bonsai = 'M6 12C1 12 1 6 6 7C8 1 17 1 18 6C23 6 22 12 18 12Z';
const grass = 'M5 20L2 10Q7 10 9 16Q8 8 14 3Q13 10 15 15Q17 9 22 9L19 20Z';
const lava = 'M3 21L9 10H15L21 21Z';
const island = 'M2 19Q12 11 22 19Z';
const river = 'M5 21C5 13 18 14 12 8C24 15 11 13 16 21Z';
const wood = 'M12 2L6 14H18Z';
const hill = 'M2 20Q4 8 21 14V20Z';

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
    part('M7 6C2 2 0 17 5 14Z'),
    part('M17 6C22 2 24 17 19 14Z'),
  ),
  wild(
    'rabbit',
    'kelinci telinga panjang hewan peliharaan bunny hare pet',
    rabbit,
    plate(rabbit, ...eyes(3, 13.5), dot(12, 17)),
  ),
  wild(
    'bear',
    'beruang madu mamalia hewan liar grizzly teddy animal',
    bear,
    plate(bear, ...eyes(4, 11), part('M9 16Q9 13.5 12 13.5Q15 13.5 15 16Q15 18.5 12 18.5Q9 18.5 9 16Z')),
    dot(12, 15.5, 0.9),
  ),
  wild(
    'panda',
    'panda beruang bambu satwa hitam putih bamboo bear animal',
    panda,
    plate(panda, part(c(8, 12, 2.2) + c(16, 12, 2.2)), dot(12, 16)),
    part('M4 9C-1 4 6 0 9 6', 'M3 8C-1 4 5.5 0 8 5Z'),
    part('M20 9C25 4 18 0 15 6', 'M21 8C25 4 18.5 0 16 5Z'),
    ...eyes(4, 12, 0.85),
  ),
  wild(
    'fox',
    'rubah satwa liar hutan ekor hewan forest wild animal',
    fox,
    plate(fox, ...eyes(3, 12), part('M4 14Q8 13 12 18Q16 13 20 14', 'M6 14Q9 13 12 16Q15 13 18 14L12 19Z')),
  ),
  wild(
    'owl',
    'burung hantu malam satwa hutan night bird wise animal',
    owl,
    plate(owl, part(c(8.5, 11, 2.5) + c(15.5, 11, 2.5)), dot(12, 16)),
    ...eyes(3.5, 11, 0.8),
  ),
  wild(
    'frog',
    'katak kodok hewan amfibi kolam toad pond amphibian',
    frog,
    plate(frog, ...eyes(5, 8, 1.25), part('M7 14Q12 19 17 14', 'M6 14Q12 21 18 14L17 13Q12 17 7 13Z')),
  ),
  wild(
    'penguin',
    'penguin pinguin burung kutub es antarctic ice bird',
    penguin,
    plate(penguin, ...eyes(2.75, 9), part('M8 17Q12 8 16 17', 'M8 17Q12 8 16 17Q12 20 8 17Z')),
    line(5, 12, 2, 16),
    line(19, 12, 22, 16),
    line(9, 20, 7, 21),
    line(15, 20, 17, 21),
  ),
  wild(
    'whale',
    'paus mamalia laut samudra air blue ocean sea marine',
    whale,
    plate(whale, dot(18, 11.5), part('M10 15Q12 17 14 15', 'M9 15Q12 19 15 15L14 14Q12 16 10 14Z')),
    line(14, 6, 11, 3),
    line(14, 6, 17, 3),
  ),
  wild(
    'turtle',
    'kura-kura penyu reptil tempurung laut tortoise shell reptile sea',
    turtle,
    plate(turtle, part('M8 15L10 11H13L15 15', 'M8 14L10 10H13L15 14Z')),
    part(c(19, 10, 2.75)),
    line(6, 15, 4, 19),
    line(16, 15, 18, 19),
  ),
  wild(
    'snail',
    'siput bekicot keong cangkang lambat kebun slug shell slow garden',
    c(9, 11, 6),
    plate(c(9, 11, 6), part('M11 12A2 2 0 1 1 9 9', 'M6 12A3 3 0 1 1 12 11L10 11A1 1 0 1 0 9 12V14Q6 14 6 12Z')),
    part(snail),
    line(18, 10, 17, 6),
    line(20, 10, 22, 6),
  ),
  wild(
    'ladybug',
    'kepik kumbang koksi berbintik serangga ladybird beetle insect',
    ladybug,
    plate(ladybug, line(12, 7.5, 12, 19, 1.6), ...eyes(3.5, 12, 1), ...eyes(4, 16, 1)),
    part('M8 7C8 1 16 1 16 7', 'M8 6C8 1 16 1 16 6Z'),
  ),
  wild(
    'dragonfly',
    'capung serangga sayap terbang kolam flying insect wings pond',
    [wing, wingR],
    part(wing),
    part(wingR),
    line(12, 6, 12, 21, 2.25),
    part(c(12, 5, 2)),
  ),
  wild('bat', 'kelelawar kalong sayap hewan malam gua nocturnal wings cave', bat, plate(bat, ...eyes(1.8, 11, 0.8))),
  wild(
    'jellyfish',
    'ubur-ubur laut tentakel air samudra tentacles ocean sea',
    jelly,
    plate(jelly, line(7, 9, 9, 7)),
    ...[6, 12, 18].map((x) => part('M' + x + ' 14q-2 2 0 4t0 3', 'M' + (x - 1) + ' 14q-2 2 0 4t0 3h2q2-2 0-4t0-3Z')),
  ),
  wild(
    'octopus',
    'gurita laut lengan tentakel samudra kraken tentacles ocean sea',
    octopus,
    plate(octopus, ...eyes(3, 10.5), line(11, 14, 13, 14, 1.6)),
  ),
  wild(
    'crab',
    'kepiting rajungan capit pantai laut claw shellfish beach sea',
    crab,
    plate(crab, ...eyes(3, 14)),
    part('M5 12Q0 9 3 4L5 7L8 5Q9 9 5 12Z'),
    part('M19 12Q24 9 21 4L19 7L16 5Q15 9 19 12Z'),
    line(6, 15, 2.5, 16),
    line(18, 15, 21.5, 16),
    line(7, 18, 4, 20.5),
    line(17, 18, 20, 20.5),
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
    part('M12 19Q3 19 2 9Q5 9 8 12', 'M10 19Q3 19 2 9Q5 9 7 12Q7 16 10 19Z'),
    part('M12 19Q21 19 22 9Q19 9 16 12', 'M14 19Q21 19 22 9Q19 9 17 12Q17 16 14 19Z'),
  ),
  wild(
    'clover',
    'semanggi daun keberuntungan hijau tanaman luck plant leaf shamrock',
    clover,
    plate(clover, part('M9 9L12 12L15 9', 'M8 9L9 8L12 11L15 8L16 9L12 14Z')),
    line(12, 14, 10, 21),
  ),
  wild(
    'wheat',
    'gandum padi bulir panen pertanian biji grain cereal harvest farm',
    wheat,
    part(wheat),
    part('M12 9Q7 6 12 2Q17 6 12 9Z'),
    line(12, 9, 12, 21, 1.6),
  ),
  wild(
    'bonsai',
    'bonsai pohon kecil pot tanaman hias potted plant miniature tree',
    bonsai,
    plate(bonsai, line(11, 7, 15, 7, 1.7)),
    part('M12 12Q16 15 10 17', 'M10 12Q14 15 7 17H12Q17 15 14 12Z'),
    part('M6 17H18L16 21H8Z'),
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
    plate(lava, part('M7 14L10 16L12 13L15 15L17 14', 'M7 15L10 17L12 14L15 16L17 15L15 13L12 12L10 14L9 13Z')),
    line(12, 6, 12, 3),
    line(8, 7, 5, 4),
    line(16, 7, 19, 4),
  ),
  wild(
    'island',
    'pulau pantai tropis pohon kelapa laut tropical beach palm sea',
    island,
    part(island),
    part('M8 16Q12 12 10 7', 'M6 17Q11 12 9 7H12Q13 13 10 17Z'),
    part('M10 7Q6 7 4 10Q3 3 10 5Q14 0 18 5Q14 4 12 7Q17 6 18 11Q14 8 10 7Z'),
    line(6, 22, 18, 22),
  ),
  wild(
    'river',
    'sungai aliran air lembah bukit stream water valley landscape',
    river,
    part(river),
    part('M2 10L8 4L12 8L16 5L22 11', 'M2 11L8 3L12 7L16 4L22 11H19L16 7L12 10L8 6L5 11Z'),
    line(2.5, 15, 5, 15),
    line(19, 17, 22, 17),
  ),
  wild(
    'forest',
    'hutan pepohonan pohon pinus rimba woods trees pine jungle',
    wood,
    part(wood),
    line(12, 14, 12, 21),
    part('M7 8L2 17H9', 'M6.5 7L2 17H10V15H4L7.5 9Z'),
    part('M17 8L22 17H15', 'M17.5 7L22 17H14V15H20L16.5 9Z'),
    line(6, 17, 6, 21),
    line(18, 17, 18, 21),
  ),
  wild(
    'hills',
    'bukit perbukitan padang rumput pemandangan lembah landscape meadow countryside',
    hill,
    part(hill),
    part('M3 10Q8 8 13 13', 'M2 9Q8 6 13 12L10 13Q6 10 2 12Z'),
    part(c(17, 6, 3)),
  ),
];
