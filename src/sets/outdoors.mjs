import { c, layeredIcon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { sign } from './controls-parts.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const nature = (id, words, ...art) => layeredIcon(id, 'nature', words, ...art);
const turn = (path, x, y, angle, scale = 1) => sign([path], x, y, scale, angle)[0];
const around = (count, draw) => Array.from({ length: count }, (_, i) => draw(i * 360 / count));

// Carry the edge of one petal into the next, leaving no radial divider at its base.
function corolla(count, start, edge, scale = 1) {
  return 'M' + turn(start, 12, 12, 0, scale) + around(count, angle => turn(edge, 12, 12, angle, scale)).join('') + 'Z';
}
const sunPetals = scale => corolla(12, '-1.625 -6.06',
  'Q-1.6 -8.05 -.55 -9.125Q0 -9.875 .55 -9.125Q1.6 -8.05 1.625 -6.06', scale);
const sunflower = sunPetals(1);
const sunflowerSeeds = dots([[10.5, 11], [13.5, 11], [12, 13.875]], .875);
const bud = 'M6.25 5.75C10 6 16 7.25 17 10.25C18 14.25 8 17 6.5 10.25Q5.75 8 5.5 6.625Q5.375 5.75 6.25 5.75Z';
const rolled = 'M8 5.75C9 1.25 17 1.75 16.5 5.5M12.75 7.25Q15 5.25 18 5Q19 4.875 18.75 6L17.25 11';
const stem = 'M12 14V21.5M12 20Q13.5 15.5 19.5 15Q19 19.75 12 20Z';
const roseTop = 'M7 4.25Q11 -1 16 3.5L12.25 5.625ZM14.5 6.625Q16.25 4.75 19.25 4.5Q20.25 4.5 20 5.75L18 11Q17.25 8.5 14.5 6.625Z';
const roseFront = 'M5.5 5.625Q13.25 6.5 16 10Q18 12.75 14.25 14C9 16 5.5 12.5 4.5 6.75Q4.25 5.5 5.5 5.625Z';
const roseLeaf = 'M12 20Q13.5 15.5 19.5 15Q19 19.75 12 20Z';

// A moth orchid has wide lateral petals and a smaller, folded lip.
const dorsal = 'M8.625 6.75C9.5 1.25 14.5 1.25 15.375 6.75';
const petals = 'M12 11.25C12 5 2.5 3 2.5 9.75Q2.5 16.5 9.5 13.25M12 11.25C12 5 21.5 3 21.5 9.75Q21.5 16.5 14.5 13.25';
const sepals = 'M5 14.25Q3.75 21.25 10 18.5M19 14.25Q20.25 21.25 14 18.5';
const lip = 'M9.25 14.5Q10 11.5 12 11.5Q14 11.5 14.75 14.5L14 16.25Q13.5 17.25 14 18.5C15 22.25 9 22.25 10 18.5Q10.5 17.25 10 16.25Z';
const orchidWings = 'M11 9.75C9.25 4.75 1.75 4 1.75 9.875C1.75 13.625 5 14.625 7.625 13Q8.375 10.625 11 9.75Z' +
  'M13 9.75C14.75 4.75 22.25 4 22.25 9.875C22.25 13.625 19 14.625 16.375 13Q15.625 10.625 13 9.75Z';
const orchidBack = 'M8.625 4.25Q12 -1.125 15.375 4.25Q13 5.25 12 7Q11 5.25 8.625 4.25Z' +
  'M4 15.75Q5.75 16 7.875 15Q9 17 8.25 19.5Q3 21.25 4 15.75ZM20 15.75Q18.25 16 16.125 15Q15 17 15.75 19.5Q21 21.25 20 15.75Z';
const hibiscus = 'M14.5 8.5C16 2 7.5 1 7 7C.75 6.25 1 14 5.25 14.5C1.75 20.25 10 23.75 11.5 18.75C16 24 21 17 17 14.5C20.5 14.25 21.5 10.25 18.25 9.25';
const hibiscusFill = hibiscus + 'Q16.5 9.75 13.75 13.125C11.5 15.75 8.25 12.75 10.875 10.5Z';
const filament = 'M11.375 12.5Q15.125 9 18.625 5.5';
const pollen = c(17.5, 3.125, .95) + c(20.75, 4.5, 1.125) + c(20.625, 7.5, .875);
const rafflesia = scale => corolla(5, '-3.7 -5.09', 'C-5.875 -11.25 5.875 -11.25 3.7 -5.09', scale);
const blotches = around(5, angle => turn(
  'M-2.375 -7C-2.375 -8.25 -.5 -8.25 -.5 -7C-.5 -5.75 -2.375 -5.75 -2.375 -7Z' +
  'M.75 -6.25C.75 -7.25 2.25 -7.25 2.25 -6.25C2.25 -5.25 .75 -5.25 .75 -6.25Z', 12, 12, angle,
)).join('');
const bloom = rafflesia(1);
const seeds = [[9, 3], [13.5, 4.5], [15.125, 9], [13.25, 13.5], [4.5, 13.25], [2.75, 9], [4.5, 4.5]];
const spokes = 'M9 9V3M9 9L13.5 4.5M9 9H15.125M9 9L13.25 13.5M9 9L4.5 13.25M9 9H2.75M9 9L4.5 4.5';
const stalk = 'M9 9C7.5 14 8.5 18.25 12 21.25';
const stalkFill = 'M8 9C6.5 14 7.25 18.5 11.25 22a1.125 1.125 0 0 0 1.5-1.625Q8 16 10 9Z';
const drift = 'M18 5L19.75 3.25M17.5 13.5L20.5 12M15.75 17.25L18.5 18.25';
const driftFill = [diagonal(18, 5, 19.75, 3.25, .875), diagonal(17.5, 13.5, 20.5, 12, .875), diagonal(15.75, 17.25, 18.5, 18.25, .875)];
const wisps = c(19.75, 3.25, 1.25) + c(20.5, 12, 1.25) + c(18.5, 18.25, 1.25);

const monstera = 'M5 18C-.25 15.5 1.5 9 5.5 7L6 11Q7.25 4.25 12 3.25L11.5 7Q15 2 20 3.25Q22 7 17 11.5L21.25 10Q21 15.25 13 17.25L18.25 17C15.375 22.5 9.25 23 6.5 19Z';
const jungle = 'M5.5 18.5C-.5 16.5 1 8.25 5.75 6.25L5.25 10.5Q6 12.75 7.25 10.5C7.5 5 9.5 3.25 13 2.75L11.25 6Q11.5 8 13.25 7Q16.25 1.25 20.5 2.5Q22.75 6.75 17.25 10.5Q16.5 12.5 18.25 12.375L22 10.75Q21.25 15.5 14 16Q12.25 17.25 14.25 18L18 17.75C15.5 23.5 8 22.75 5.5 18.5Z';
const vein = 'M3 21L15.5 8.5';
const shoot = 'M4.5 21.5Q10.5 11.5 17.5 7.5';
const frond = 'M0 0Q-3.125 -1.875 -.5 -6.375Q0 -7.25 .5 -6.375Q3.125 -1.875 0 0Z';
const fernLeaves = [[7.5, 17.25, -52, .975], [8.5, 16.875, 104, 1.1], [10.5, 13, -28, 1.125],
  [12, 12.5, 95, 1.15], [14.125, 9.75, -10, 1], [16.125, 8.5, 42, 1]].map(([x, y, angle, scale]) => turn(frond, x, y, angle, scale));
const maple = 'M12 2.5L15 8L17.25 6.75L16.5 11L20 9.5L19.75 12L21.5 13L16.5 16.5L17 18.75L12 18L7 18.75L7.5 16.5L2.5 13L4.25 12L4 9.5L7.5 11L6.75 6.75L9 8Z';
const mapleVein = 'M12 11V21.5M9.5 13L12 15L14.5 13';
const cone = 'M12 2.75C19 2.75 21 9 17.25 15.5Q15 20 12 21.25Q9 20 6.75 15.5C3 9 5 2.75 12 2.75Z';
const coneFill = 'M12 1.85C19.75 1.85 22.25 8.85 18 15.95Q15.55 20.75 12 22.15Q8.45 20.75 6 15.95C1.75 8.85 4.25 1.85 12 1.85Z';
const scales = 'M5 8Q8.75 9 12 6Q15.25 9 19 8M5.65 13Q9 13 12 10.75Q15 13 18.35 13M8 17.75Q10.25 17 12 15.5Q13.75 17 16 17.75';
const coneScales = 'M4.35 6.75Q5.6 1.85 12 1.85Q18.4 1.85 19.65 6.75Q15.5 7.4 12 4.5Q8.5 7.4 4.35 6.75ZM4 8.5Q8.75 9.4 12 6.75Q15.25 9.4 20 8.5L19.35 11.75Q15.5 12.1 12 9.25Q8.5 12.1 4.65 11.75Z' +
  'M5.25 13.5Q9 13.5 12 11.5Q15 13.5 18.75 13.5L16.5 17Q14 16.25 12 14.5Q10 16.25 7.5 17ZM8.5 18.5Q10.5 18 12 16.5Q13.5 18 15.5 18.5Q12 25.8 8.5 18.5Z';
const logEnd = 'M2.625 15C2.625 7.5 12 7.5 12 15C12 22.875 2.625 22.875 2.625 15Z';
const wood = 'M4.25 10.5L13.5 3.75C19.5 -.75 25 10 19.25 14L9.75 20';
const woodFill = 'M7.25 7.75L13 3C19.375 -1.5 26 10.25 19.75 14.875L13 19.25C15 13.375 12.625 8 7.25 7.75Z';
const bark = 'M12.75 9L16.5 6.25M15 12.25L18.5 10';
const logCore = 'M6.125 15C6.125 11.875 8.5 11.875 8.5 15C8.5 18.125 6.125 18.125 6.125 15Z';
const stump = 'M5.25 6.5V12Q5.25 16.5 2.75 18Q1.25 19.25 3.25 19.5L7.5 19L9.25 20.5Q12 22.5 14.75 20.5L16.5 19L20.75 19.5Q22.75 19.25 21.25 18Q18.75 16.5 18.75 12V6.5';
const cutTop = 'M5.25 6.5C5.25 1.5 18.75 1.5 18.75 6.5C18.75 11.5 5.25 11.5 5.25 6.5Z';
const stumpFill = 'M4.625 9.5Q12 14.25 19.375 9.5Q19.375 16 22 18.5Q23.5 20.75 21 20.5L16.5 20Q12 24.25 7.5 20L3 20.5Q.5 20.75 2 18.5Q4.625 16 4.625 9.5Z';
const rings = 'M2.75 12C3.5 6 4.5 2.75 11.75 2.75C18 2.75 22.5 8 21.25 13Q20 21.5 12 21.5Q2 21.5 2.75 12Z';
const grain = 'M6.25 12Q6 6 11.75 6.25C19.25 6 20.5 17.75 12.5 18Q6.75 18 6.25 12Z';
const kernel = 'M10 12Q9.5 9.25 12.25 9.75Q14 10.25 14 12.5Q13.75 14.5 11.75 14.25Q10.25 14 10 12Z';
const root = 'M9 3V8Q9 11 6.25 12.5L2.75 14.5M15 3V8Q15 11 17.75 12.5L21.25 14.5M12 11.5V21.25M12 13L7.25 16L5 20M12 13L16.75 16L19 20M7.25 16L3 17.5M16.75 16L21 17.5';
const rootFill = 'M7.75 3Q7.75 2 9 2H15Q16.25 2 16.25 3V8Q16.25 10.25 18.5 11.5L21.75 13.5a1.125 1.125 0 0 1-1.125 2L16 13L13 12V20.75a1 1 0 0 1-2 0V12L8 13L3.375 15.5a1.125 1.125 0 0 1-1.125-2L5.5 11.5Q7.75 10.25 7.75 8Z';
const crown = 'M6.5 12C1.5 12 1.75 5.75 6.75 6Q7.75 6 8.25 5C10 1.5 15 1.75 16.25 5.5Q16.5 6.25 17.5 6.25C22.75 6 22.25 12 17.5 12Q12 13.125 6.5 12Z';
const stilts = 'M12 9V19M5 19Q6 14 12 14Q18 14 19 19';
const ripple = 'M2.5 20.25Q5 22 7.25 20.25Q9.5 18.5 12 20.25Q14.5 22 16.75 20.25Q19 18.5 21.5 20.25';
const rippleFill = 'M2.875 19.25Q5 20.625 6.875 19.25Q9.375 17.375 12.5 19.25Q14.75 20.625 16.375 19.25Q19 17.375 22 19.25A1.125 1.125 0 0 1 21 21.25Q19 20 17.375 21.25Q14.5 23.25 11.5 21.25Q9.5 19.875 7.75 21.25Q4.75 23.25 1.875 21.25A1.125 1.125 0 0 1 2.875 19.25Z';

const hills = 'M2.75 12Q7.5 7 12.5 8.25Q17 9.5 21.25 6.75M2.75 16Q6 13 11 13Q16 13 21.25 10.75M2.75 20.5Q7.5 17 13 17Q18.5 17 21.25 14.75M15 21Q18.25 20 21.25 18.75';
const terraces = 'M2 11Q7 5.5 12 7Q16 8.125 20.5 5.75Q22.5 5 22 8.5Q17.25 11 11.75 10.25Q6.75 9.5 2 13.5Z' +
  'M2 16Q6.75 11.25 12 12Q17.5 12.75 22 10.25V13Q18 15.5 12.5 15.25Q6.5 15 2 18.75ZM2.5 21Q6.75 16.75 12.5 17Q18 17.25 22 15V18Q17 18.75 14 22H3Q1.5 22 2.5 21Z';
const hilltop = 'M3 6.75Q6 -.75 12 2.875Q13 3.5 13.5 5.25Q8 3.75 3 6.75Z';
const reeds = 'M7.25 16V8M7.25 14Q6.75 11 3 10.5M7.25 13Q8.75 9.5 11.25 9.5';
const rush = r(5.75, 2.75, 3, 5.5, 1.5);
const water = 'M4 15C.5 16.25 2.5 21.25 10 21.25C14.5 21.25 14 19.25 17.5 19.25C23 19.25 23.5 12.5 17 12.5Q13.75 12.5 11 14.5';
const pondFill = 'M3.5 14C-2 17.5 4 22 10 22Q13.5 22 15.5 20.75Q22.75 20.75 22.5 16C22.5 10 15 10.5 10 14Q8 15 8 16Q6.25 18 5 16L5 15Q5 13 3.5 14Z';
const palm = 'M3 7C3.5 3.75 7 3 10.25 5C12.5 2 16 2 17 5.25Q14 5.5 12.75 6.5Q17 6.75 17.5 10.5Q13.75 8.25 10.5 8C7.25 8.25 6 9.75 4.5 12Q3.5 9 6 7Z';
const trunk = 'M10 8Q13 11.75 11 17M12.5 8.5Q16 13.5 14.5 17';
const oasis = 'M7 14.5C-1 14.5 1.75 21 12 21C22.25 21 25 14.5 18 14.5';
const pool = 'M4.5 14Q7.75 13.25 8.75 14.5L8.25 16Q7.75 18 10 18H15.5Q17.25 18 17 16.5L16.75 14.5Q17 13.125 20 14C26 16 21 22 12 22C3 22 -2 16 4.5 14Z';
const dunes = 'M2.5 14Q9 7.25 16 13M5.5 19C9.5 15 15.5 11.25 21.5 11M11.5 15Q16.75 15.25 21.5 20';
const wind = 'M2.125 13.5Q7.5 7 14.25 11.875Q9.5 13.875 4 19.875Q2 22 2 19.5ZM7 20.125Q10.5 16 13.5 15Q18 15.5 22 20Q23.25 21.75 21 21.75H8Q6 21.75 7 20.125ZM15.75 13.25Q18.375 10.75 21 10Q22 9.75 22 11.25V16.5Q19.75 14.25 15.75 13.25Z';
const cave = 'M3.75 20.25Q2 20.25 2.75 18.5L5.25 9Q6.125 6 9.5 4.375Q14 2 17.25 6.25Q19 8 19.5 11.25L21.5 18.5Q22 20.25 20.25 20.25H16.25Q15.25 20.25 15.25 19V15Q15.25 11 12 11Q8.75 11 8.75 15V19Q8.75 20.25 7.5 20.25Z';
const cliffA = 'M3 4H7Q9 4 9 6V11Q9 12 10 12L11 12.25L9 20H3Z';
const cliffB = 'M15.25 9V6.5Q15.25 5 16.75 5H21V20H14L13 13.25Q12.75 12 14 12Q15.25 12 15.25 9Z';
const cliffLine = 'M3 10.5H6M18.5 14.5H21';
const ice = 'M3 9L6.5 6Q8 5 9 6L11 7.5L14.75 3.5Q16 2.25 16.75 3.75L18.25 7L20.25 6.5Q21.5 6.25 21.5 7.75V16Q21.5 18 19.75 17L17.5 15.75L13 17.5L9.5 16L4 17.5Q2.5 18 2.5 16V10Z';
const iceWall = 'M3 9L7.75 11L11 7.5M7.75 11V16.5M12.75 17.25V10.5L15.75 8M18.25 7L17.5 15.75';
const iceRidge = 'M2 8.5L7 5L10.5 6.5L15 2Q16 1 16.75 2.5L18.25 5.75L21 5Q22 5 22 6.25V7.75L17.5 9.25L13 7L7.75 10.25Z';
const iceSlabs = 'M2 10.5L6.75 11.875V16.25L2 17.5ZM8.5 11.875L12 9.5V17.5L8.5 16.125ZM13.875 9.5L16.875 11V15.5L13.875 17.25ZM18.625 11L22 9.75V17.375L18.625 15.375Z';
const iceberg = 'M5 12L9.25 6.5Q10.25 5.25 11.5 6.75L12 7.25L14 3.75Q15 2 16 4L19.5 12Z';
const bergBase = 'M4.25 15.5L8.25 19Q9.25 20 10 18.75L11 17.75L13.5 20.75Q14.25 21.75 15.25 20.75L19.75 15.5Z';
const stone = 'M3 9L7 4Q8 2.75 10 2.75H15Q16 2.75 17 3.75L21 9Q22 10.5 21.25 12L18.25 19Q17.5 20.75 15.5 21L9 21.25Q7.25 21.25 6.5 19.75L2.75 12Q2 10.5 3 9Z';
const gem = 'M6.5 11L10 6.5H14.5L17.75 11L15 17.5H9.5Z';
const glint = 'M10.75 11.25L12.25 9.875L13.625 11.5L12.25 14Z';

const tent = 'M2.75 18.75L11 5Q12 3.5 13 5L21.25 18.75Q22.25 20.25 20.5 20.25H3.5Q1.75 20.25 2.75 18.75Z';
const entry = 'M7.5 20L12 12L16.5 20';
const tentFill = 'M2.875 21.25Q.875 21 2 18.75L11 4Q12 2.25 13 4L22 18.75Q23.125 21 21.125 21.25H17.5L13 12.5Q12 10.5 11 12.5L6.5 21.25Z';
const wire = 'M8.25 6.75Q8.25 2.5 12 2.5Q15.75 2.5 15.75 6.75';
const lamp = 'M6.5 8L5.75 17.25H18.25L17.5 8Z';
const cap = r(5.25, 6.75, 13.5, 1.25, .625);
const foot = r(4.5, 17.25, 15, 4, 1.875);
const flame = 'M12 10.25C9.875 12.5 9.375 14.625 12 14.625C14.625 14.625 14.125 12.5 12 10.25Z';
const glass = 'M5.5 8.95L4.95 15.25H19.05L18.5 8.95Z';
const trail = 'M5 5.25Q5 4 6.25 4H17.25Q18.25 4 19 4.75L21.25 7L19 9.25Q18.25 10 17.25 10H6.25Q5 10 5 8.75Z';
const path = 'M19 14.25Q19 13 17.75 13H6.75Q5.75 13 5 13.75L2.75 16L5 18.25Q5.75 19 6.75 19H17.75Q19 19 19 17.75Z';
const post = 'M12 2.5V4M12 10V13M12 19V21.5';
const binoculars = 'M2.75 14.75L5.5 6Q6 4.5 7.5 4.5H8.75Q10.75 4.5 10.75 6.5V16.25M21.25 14.75L18.5 6Q18 4.5 16.5 4.5H15.25Q13.25 4.5 13.25 6.5V16.25M10.75 9H13.25M10.75 12H13.25';
const lenses = c(6.625, 16.25, 4.125) + c(17.375, 16.25, 4.125);
const barrels = 'M3 11.75L4.75 5.75Q5.25 3.75 7.5 3.75H8.75Q11.25 3.75 11.25 6V8H12.75V6Q12.75 3.75 15.25 3.75H16.5Q18.75 3.75 19.25 5.75L21 11.75Q17.5 8.25 12.75 12H11.25Q6.5 8.25 3 11.75Z';
// Rotate three identical chasing arrows around a softly rounded triangle.
const recycle = (edge) => around(3, angle => turn(edge, 12, 13.75, angle, .91)).join('');
const shafts = recycle('M-4.25 -5L-1.25 -10.25Q0 -12.25 1.25 -10.25L4.5 -4.75');
const tips = recycle('M.875 -5.75L4.5 -4.75L5.5 -8.375');
const loopFill = 'M-5.25 -5.5L-2.125 -10.875Q0 -14.25 2.125 -10.875L4.375 -7L5 -8.875Q6.875 -10.125 6.875 -7.875L5.5 -4Q5.25 -3.25 4.375 -3.5L.5 -4.75Q-1 -6.75 1.25 -6.875L2.5 -6.5L0 -10.125L-3.25 -4.5Q-5.25 -3.125 -5.25 -5.5Z';
const compost = 'M4.5 10.5L6 18Q6.5 21 9.5 21H14.5Q17.5 21 18 18L19.5 10.5Z';
const shoots = 'M11.75 10Q6 10 5.5 4.75Q11.25 4.5 11.75 10ZM12 9Q12 2.75 18.5 2.75Q18.75 8.75 12 9Z';
const soil = dots([[9, 14], [12, 17.25], [15, 14]], 1.125);

export default [
  nature('sunflower', 'bunga matahari sunflower seeds petals bloom flower biji kelopak mekar',
    sunflower + c(12, 12, 4), sunPetals(1.1) + c(12, 12, 5) + c(12, 12, 3.5) + sunflowerSeeds,
    { light: sunflower, dark: c(12, 12, 4.125) + sunflowerSeeds }, sunflowerSeeds),
  nature('rose-bud', 'kuncup mawar rose bud romantic flower petal leaf bunga kelopak cinta',
    bud + rolled + stem, [roseTop, roseFront, roseLeaf, v(12, 13, 9, 2.125)],
    { light: [roseFront, roseLeaf], dark: roseTop, darkStroke: 'M12 14V21.5' }),
  nature('orchid', 'anggrek moth orchid phalaenopsis tropical flower bunga bulan tropis kelopak',
    dorsal + petals + sepals + lip, [orchidBack, orchidWings, lip + c(12, 14.375, 1.125)],
    { light: [orchidWings, orchidBack], dark: lip + c(12, 14.375, 1.125) }),
  nature('hibiscus', 'kembang sepatu hibiscus tropical flower petals stamen bunga tropis benang sari',
    hibiscus + filament, [hibiscusFill, diagonal(11.375, 12.5, 18.625, 5.5, 1), pollen],
    { light: hibiscusFill, darkStroke: filament, dark: pollen }, pollen),
  nature('rafflesia', 'bunga rafflesia arnoldii giant flower spotted petals padma raksasa kelopak berbintik sumatra',
    bloom + c(12, 12, 4), rafflesia(1.065) + c(12, 12, 4.25) + c(12, 12, 2.375) + blotches,
    { light: bloom, dark: c(12, 12, 4.125) + c(12, 12, 2) + blotches }, blotches + c(12, 12, 1.625)),
  nature('dandelion', 'dandelion seeds flower wind meadow bunga biji angin terbang',
    spokes + stalk + drift, [stalkFill, ...seeds.map(([x, y]) => diagonal(9, 9, x, y, .95)), dots(seeds, 1.875), c(9, 9, 2.75), ...driftFill, wisps],
    { lightStroke: spokes + drift, dark: dots(seeds, 1.375) + wisps, darkStroke: stalk }, dots(seeds, 1.25) + wisps),
  nature('monstera', 'daun monstera tropical leaf split plant indoor tanaman tropis hias',
    monstera + vein, [jungle + diagonal(7.5, 16.5, 15.25, 8.75, 1), diagonal(3, 21, 6, 18, 1.125)],
    { light: jungle, darkStroke: vein }),
  nature('fern', 'paku-pakuan fern frond leaves forest plant tumbuhan pakis daun hutan',
    shoot + fernLeaves.join(''), [...fernLeaves, diagonal(4.5, 21.5, 17.5, 7.5, 1.125)],
    { light: fernLeaves, darkStroke: shoot }),
  nature('maple-leaf', 'daun maple autumn leaf fall canada tree pohon gugur kanada',
    maple + mapleVein, [maple + v(12, 10, 6.5, 2), v(12, 17.5, 5, 2.25)],
    { light: maple, darkStroke: mapleVein }),
  nature('pine-cone', 'kerucut pinus pinecone fir seeds evergreen tree biji buah cemara pohon',
    cone + scales, coneScales, { light: coneFill, darkStroke: scales }),
  nature('wood-log', 'gelondongan kayu timber trunk log firewood bark batang pohon kayu bakar',
    wood + logEnd + bark + logCore, [woodFill + diagonal(12.75, 8.625, 16, 6.25, .875), logEnd + logCore],
    { light: woodFill, dark: logEnd + logCore, darkStroke: bark }),
  nature('tree-stump', 'tunggul pohon stump wood timber cut akar batang kayu tebangan',
    stump + cutTop + 'M9.5 6.5H14.5M10 13.5L9 16.5M15 13.75V15.75',
    [stumpFill + diagonal(10, 14, 9.25, 17, 1) + v(15, 13, 4, 2), cutTop + h(8.5, 6.5, 7, 2.125)],
    { light: stumpFill, dark: cutTop + h(8.5, 6.5, 7, 2.125), darkStroke: 'M10 13.5L9 16.5M15 13.75V15.75' }),
  nature('tree-rings', 'lingkaran tahun pohon age growth rings timber grain wood umur serat kayu batang',
    rings + grain + kernel + 'M15.5 7.25L18.125 4.625', rings + grain + kernel, { light: rings, dark: grain + kernel }),
  nature('tree-root', 'akar pohon roots trunk soil branches ground tanah cabang batang',
    root, [rootFill, diagonal(12, 13, 7, 16, 1.25), diagonal(12, 13, 17, 16, 1.25), diagonal(7, 16, 5, 20), diagonal(17, 16, 19, 20)],
    { light: rootFill, darkStroke: 'M12 13L7.25 16L5 20M12 13L16.75 16L19 20' }),
  nature('mangrove', 'bakau mangrove coastal forest tree roots wetland hutan pesisir akar air',
    crown + stilts + ripple, [crown, v(12, 11, 7), rippleFill, 'M3.75 18Q6 9 12 13Q18 9 20.25 18H17.75Q16 13 12 15Q8 13 6.25 18Z'],
    { light: crown, darkStroke: stilts + ripple }),
  nature('rice-terraces', 'sawah terasering paddy rice field hillside landscape bali padi ladang lereng pertanian',
    hills + 'M4.75 7Q6 1 12 4Q13.125 4.625 13.5 6',
    terraces + hilltop,
    { light: terraces, dark: hilltop }),
  nature('pond', 'kolam alami pond pool freshwater reeds lake water air danau rawa tumbuhan',
    reeds + rush + water, [pondFill + h(12, 15.75, 6, 2), rush, v(7.25, 7, 9), diagonal(3, 10.5, 7, 14, 1), diagonal(7, 13, 11.25, 9.5, 1)],
    { light: water + 'Z', darkStroke: reeds, dark: rush }),
  nature('oasis', 'oasis desert palm tree pool spring gurun air mata air palem',
    palm + trunk + oasis, [palm, pool, 'M9 8Q12 12 10 17H15Q16.5 12 13 7.75Z'],
    { light: pool, dark: palm, darkStroke: trunk }),
  nature('sand-dunes', 'gumuk pasir sand dunes desert hills sun gurun bukit matahari',
    dunes + c(7, 6, 3), wind + c(7, 5.5, 3.25),
    { light: wind, dark: c(7, 5.5, 3.25) }),
  nature('cave', 'gua cave cavern mountain rock entrance goa batu gunung pintu masuk',
    cave + 'M9 7.5L11.75 6', cave + diagonal(9, 7.5, 11.75, 6, .875),
    { light: cave, darkStroke: 'M9 7.5L11.75 6M8.75 19V15Q8.75 11 12 11Q15.25 11 15.25 15V19' }),
  nature('canyon', 'ngarai canyon cliff rock valley gorge tebing jurang lembah batu',
    cliffA + cliffB + cliffLine, cliffA + cliffB + h(4, 9.75, 3.25, 2) + h(16.25, 15, 3.25, 2),
    { light: cliffB, dark: cliffA + h(4, 9.75, 3.25, 2), darkStroke: 'M18 14.5H21' }),
  nature('glacier', 'gletser glacier snow ice frozen cliff wall es salju beku tebing',
    ice + iceWall + ripple, [iceRidge + iceSlabs, rippleFill], { light: iceSlabs, dark: [iceRidge, rippleFill] }),
  nature('iceberg', 'gunung es iceberg floating ice ocean sea arctic polar laut terapung kutub',
    iceberg + bergBase + 'M2.5 12H21.5M12 7.25L14 9.5', [iceberg + diagonal(14.75, 7.75, 15.75, 9.5, .875), bergBase, h(1.75, 12, 20.5, 2)],
    { light: bergBase, dark: iceberg, darkStroke: 'M2.5 12H21.5' }),
  nature('geode', 'batu geode gemstone crystal mineral rock quartz kristal kuarsa permata',
    stone + gem, stone + gem + glint, { light: stone, dark: gem + glint }, glint),
  nature('tent', 'tenda kemah camping tent shelter adventure berkemah perkemahan petualangan',
    tent + entry + 'M10 2.5L14 6.5M14 2.5L10 6.5', [tentFill, diagonal(10, 2.5, 14, 6.5), diagonal(14, 2.5, 10, 6.5)],
    { light: tent, dark: entry + 'Z', darkStroke: 'M10 2.5L14 6.5M14 2.5L10 6.5' }),
  nature('camp-lantern', 'lentera kemah camping lantern lamp light fire lampu api penerangan',
    wire + cap + lamp + foot,
    [glass + flame, panel(3.6, 16.35, 16.8, 5.8, 2.775), panel(4.35, 4.9, 15.3, 3.05, 1.525),
      panel(7, 1.6, 10, 5.5, 2.75) + r(9, 3.25, 6, 3, 1.5)],
    { light: glass, dark: [cap, foot, flame], darkStroke: 'M8.25 6Q8.25 2.5 12 2.5Q15.75 2.5 15.75 6' }, flame),
  nature('trail-marker', 'tanda jalur pendakian trail marker hiking signpost directions guide arah penunjuk jalan gunung',
    trail + path + post, [trail + c(8, 7, 1.125), path + c(16, 16, 1.125), v(12, 1.5, 21, 2.5)],
    { light: path, dark: trail, darkStroke: post }),
  nature('binoculars', 'teropong binokular binoculars lens observation bird watching scouting pengamatan lensa jauh',
    binoculars + lenses, [barrels, c(6.625, 16.75, 4.75) + c(6.625, 16.75, 2.5) + c(17.375, 16.75, 4.75) + c(17.375, 16.75, 2.5)],
    { light: barrels, dark: lenses }),
  nature('recycle', 'daur ulang recycling reuse sustainability arrows environment sampah lingkungan pakai kembali',
    shafts + tips, recycle(loopFill), { lightStroke: shafts, darkStroke: tips }),
  nature('compost', 'kompos compost organic waste soil fertilizer gardening sampah organik tanah pupuk kebun',
    compost + shoots + 'M3 10.5H21', [compost + soil, shoots, h(2, 10.5, 20, 2.125)],
    { light: compost, dark: shoots + soil, darkStroke: 'M3 10.5H21' }, soil),
];
