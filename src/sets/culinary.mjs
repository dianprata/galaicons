import { c, layeredIcon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const food = (id, ...parts) => layeredIcon(id, 'food', ...parts);
const kitchen = (id, words, ...art) => food(id, words + ' kitchen dapur', ...art);
const drink = (id, words, ...art) => food(id, words + ' drink beverage minuman', ...art);

// Indonesian dishes. The two sets of leaves cross on the face of the ketupat.
const diamond = 'M4.75 9.25L10.75 3.25Q12 2 13.25 3.25L19.25 9.25Q20.5 10.5 19.25 11.75L13.25 17.75Q12 19 10.75 17.75L4.75 11.75Q3.5 10.5 4.75 9.25Z';
const weave = 'M6.5 8L14.5 16M9.5 5L17.5 13M6.5 13L14.5 5M9.5 16L17.5 8';
const leaves = 'M8.5 15.5L5 21M15.5 15.5L19 21';
const tails = [diagonal(8.5, 15.5, 5, 21, 1.375), diagonal(15.5, 15.5, 19, 21, 1.375)];
const rhombus = 'M3.5 9.25L10.75 2Q12 .75 13.25 2L20.5 9.25Q21.75 10.5 20.5 11.75L13.25 19Q12 20.25 10.75 19L3.5 11.75Q2.25 10.5 3.5 9.25Z';
const inlay = [[12, 5.5], [7, 10.5], [12, 10.5], [17, 10.5], [12, 15.5]]
  .map(([x, y]) => 'M' + x + ' ' + (y - 1.875) + 'l1.875 1.875-1.875 1.875-1.875-1.875Z').join('');
const cone = 'M6.5 15L11 4Q12 1.5 13 4L17.5 15Q18.25 16.75 16.5 17Q12 17.75 7.5 17Q5.75 16.75 6.5 15Z';
const rice = 'M5.5 14.75L10 3.5Q12-.5 14 3.5L18.5 14.75Q19.5 17.5 16.5 18Q12 18.75 7.5 18Q4.5 17.5 5.5 14.75Z';
const platter = 'M7.5 12.5C-.5 12.5 1.25 21 12 21S24.5 12.5 16.5 12.5';
const garnish = 'M3 13Q4 12.5 3.75 14C3 21.5 21 21.5 20.25 14Q20 12.5 21 13C25.5 16.5 20 22 12 22S-1.5 16.5 3 13Z';
const grains = dots([[10.75, 13.25], [13.625, 11.5]], .875);
const skewers = 'M2.5 16.5L6.75 12.25M7.5 21.5L11.75 17.25M15 4L16.5 2.5M20 9L21.5 7.5';
const satay = 'M5.75 10L12.5 3.25Q13.5 2.25 14.5 3.25L16.25 5Q17.25 6 16.25 7L9.5 13.75Q8.5 14.75 7.5 13.75L5.75 12Q4.75 11 5.75 10ZM10.75 15L17.5 8.25Q18.5 7.25 19.5 8.25L21.25 10Q22.25 11 21.25 12L14.5 18.75Q13.5 19.75 12.5 18.75L10.75 17Q9.75 16 10.75 15Z';
const grill = 'M9.25 6.5L13 10.25M14.25 11.5L18 15.25';
const kebabs = [[8.625, 10.375], [13.25, 5.75], [13.625, 15.375], [18.25, 10.75]].map(([x, y]) =>
  'M' + (x - 3.25) + ' ' + (y - .75) + 'l2.5-2.5q.75-.75 1.5 0l2.5 2.5q.75.75 0 1.5l-2.5 2.5q-.75.75-1.5 0l-2.5-2.5q-.75-.75 0-1.5Z');
const skewersFill = [diagonal(2.5, 16.5, 16.5, 2.5, .875), diagonal(7.5, 21.5, 21.5, 7.5, .875)];
const lemper = 'M3.5 12.5L14 3.5C18 0 24 9 20.5 12L10 21C6 24.5-.5 16 3.5 12.5Z';
const bananaLeaf = 'M2.75 11.75L13.25 2.75C18.75-1.75 25.25 9.25 21.25 12.75L10.75 21.75C5.75 25.5-2 15.75 2.75 11.75Z';
const riceEnd = 'M3.5 12.5C7 9.5 14 17.5 10 21C6 24.5-.5 16 3.5 12.5Z';
const riceCut = 'M4.5 13.25C7.25 11 12.25 18 9.25 20C6.5 22 1.75 15.5 4.5 13.25Z';
const fold = 'M10.25 6.75L16.75 15';
const lapis = 'M3 9Q3 7.5 4.5 7L15 3.75Q16.5 3.25 17.5 4.5L21 8.5V16Q21 17.75 19.25 18.25L10.5 21Q9 21.5 7.75 20.5L3.75 17.25Q3 16.5 3 15.25Z';
const frosting = 'M3 8.5L8 12.5Q9 13.5 10.5 13L21 9.5M9.25 13V21';
const layer = 'M3 12.5L8 16.5Q9 17.5 10.5 17L21 13.5';
const cake = 'M2 8.5Q2 7 3.75 6.25L14.75 2.75Q16.75 2 18.5 4L21.25 7.25Q22.75 9 20.5 9.5L10.5 12.5Q9 13 7.5 12L2.5 9Z';
const slices = 'M2 11L8 15Q9 15.75 10.5 15.25L22 11.5V14L10.5 17.5Q9 18 8 17.25L2 13.25ZM2 15.5L8 19.5Q9 20.25 10.5 19.75L22 16Q22 18.5 19.75 19.25L10.5 22Q9 22.5 7.5 21.5L3.5 18.5Q2 17.5 2 15.5Z';
const pukis = 'M2.5 13.5C2.5 1.75 21.5 1.75 21.5 13.5Q21.5 19 16 19.5Q12 20 8 19.5Q2.5 19 2.5 13.5Z';
const crust = 'M2.5 13.5Q12 16.5 21.5 13.5';
const base = 'M1.75 14.5Q12 17.5 22.25 14.5Q22 20 16 20.5Q12 21 8 20.5Q2 20 1.75 14.5Z';
const sponge = 'M1.75 12.5C2.5 1 21.5 1 22.25 12.5Q12 15.5 1.75 12.5Z';
const sprinkles = diagonal(7.5, 10, 8.5, 11, .875) + diagonal(11, 9, 12, 8, .875) + diagonal(15.5, 9.5, 16.5, 10.5, .875);
const glass = 'M4.75 6.5H19.25L18 17.5Q17.75 21 14 21.5Q12 21.75 10 21.5Q6.25 21 6 17.5Z';
const cup = 'M3.75 7Q3.5 5.5 5 5.5H19Q20.5 5.5 20.25 7L19 17.75Q18.5 22.5 12 22.5T5 17.75Z';
const straw = 'M14 6.5L15.25 3.5Q15.75 2.5 16.75 2.5H19';
const strawFill = 'M12.75 6.5L14.25 3Q14.75 1.5 16.5 1.5H19a1 1 0 0 1 0 2H16.5Q16.25 3.5 16 4L15 6.5Z';
const syrup = 'M5.25 11Q8.75 9 12 11T18.75 11';
const milk = 'M6 10Q9 8 12.5 10T18 10a.875 .875 0 0 1 .75 1.5Q15.5 14 11.5 11.5Q9 10 6.75 11.5A.875 .875 0 0 1 6 10Z';
const jelly = diagonal(9, 14, 10, 15, .875) + diagonal(14.5, 15.75, 15.5, 14.75, .875) + diagonal(11.25, 18.75, 12.25, 17.75, .875);
const coconut = 'M7 7.5H17L20.5 12Q21.5 13.5 20.75 15L18.5 19Q17.75 20.5 15.75 20.75Q12 21.25 8.25 20.75Q6.25 20.5 5.5 19L3.25 15Q2.5 13.5 3.5 12Z';
const shell = 'M6 7.25Q6.75 6.5 8 6.5H16Q17.25 6.5 18 7.25L21.5 12Q22.75 13.5 21.5 16L19.5 19.5Q18.5 21.5 16 21.75Q12 22.25 8 21.75Q5.5 21.5 4.5 19.5L2.5 16Q1.25 13.5 2.5 12Z';
const husk = 'M3 13Q12 16.5 21 13M8.25 14.5L9.5 20.75';
const seam = 'M5 13Q12 15.5 19 13a1 1 0 0 0-.5-2Q12 13.25 5.5 11a1 1 0 0 0-.5 2Z';
const frond = 'M10.5 7.5Q5 7.5 4 3Q9 2.5 10.5 7.5Z';
const juice = 'M14 7.5L15.5 3H19.5';
const strawBend = 'M12.75 7.25L14.5 2.75Q14.75 2 15.5 2H19.5a1 1 0 0 1 0 2H16.25L15 7.75Z';

// Cooking and serving.
const carton = 'M2.5 12H21.5L20.5 17Q20 19.5 17.5 19.5H6.5Q4 19.5 3.5 17Z';
const crate = 'M1.5 12H22.5L21.5 17.25Q20.75 20.5 17.5 20.5H6.5Q3.25 20.5 2.5 17.25Z';
const eggs = [6, 12, 18].map(x => 'M' + (x - 3) + ' 12C' + (x - 3.5) + ' 3.5 ' + (x + 3.5) + ' 3.5 ' + (x + 3) + ' 12').join('');
const yolks = [6, 12, 18].map(x => 'M' + (x - 2.5) + ' 10.5c-1-7.5 6-7.5 5 0Z').join('');
const divides = 'M9 12V15M15 12V15';
const dome = 'M3.5 16.5Q3.5 6.5 12 6.5T20.5 16.5Z';
const cover = 'M2.5 15.75C2.5 2.25 21.5 2.25 21.5 15.75Q21.5 17 20.25 17H3.75Q2.5 17 2.5 15.75Z';
const knob = r(10, 2.75, 4, 3.75, 1.875);
const shine = 'M6.25 13Q6.75 10 9.25 9.25a1 1 0 0 1 .75 2Q8.5 11.75 8.25 13.25a1 1 0 0 1-2-.25Z';
const tray = 'M2.5 16.5H21.5M5 20Q12 21.5 19 20';
const plate = 'M3.75 20a1.125 1.125 0 0 1 1.5-1Q12 20.25 18.75 19a1.125 1.125 0 0 1 .5 2.25Q12 22.75 4.75 21.25Q3.75 21 3.75 20Z';
const bento = r(2.5, 5, 19, 16, 4);
const dividers = 'M11 5V21M11 12.75H21.5';
const bentoFill = panel(1.6, 4.1, 8.4, 17.8, 4.9, 1, 1, 4.9) +
  panel(12, 4.1, 10.4, 7.65, 1, 4.9, 1, 1) + panel(12, 13.75, 10.4, 8.15, 1, 1, 4.9, 1);
const sushi = c(6.75, 13, 2.125);
const pan = 'M3 12Q10 14 17 12Q16 19.75 10 19.75T3 12Z';
const skillet = 'M1.75 12Q1.5 10.5 3.25 11Q10 13 16.75 11Q18.5 10.5 18.25 12Q17 20.75 10 20.75T1.75 12Z';
const handle = 'M17 12L21.25 8.25';
const smoke = 'M6.5 8C8.5 6 5 5 7 3M11.5 8C13.5 6 10 5 12 3';
const steam = [6.5, 11.5].map(x => 'M' + (x - .75) + ' 7.25c1.25-1.25-1.5-3.25 .5-5a1 1 0 0 1 1.5 1.5c-1.25 1.25 1.5 3-.5 5a1 1 0 0 1-1.5-1.5Z');
const blade = 'M13.5 6.5L17.5 10.5L11 17C8.75 19.25 5.5 20.5 2.5 20Q4 16 7 13Z';
const knife = 'M13.25 5.25L18.75 10.75L11.75 17.75Q8 21.5 2.75 21.25Q.75 21.25 1.75 19.25Q3.25 15.5 6 12.75Z';
const grip = 'M13.5 6.5L17 3C19 1 23 5 21 7L17.5 10.5';
const knifeGrip = 'M14.75 3.75L16.25 2.25C19.5-1 25 4.5 21.75 7.75L20.25 9.25Z';
const knifePin = c(18.75, 5.25, 1);
const board = 'M9 5.75C9 .75 15 .75 15 5.75V7H16Q20 7 20 11V17Q20 21 16 21H8Q4 21 4 17V11Q4 7 8 7H9Z';
const chopping = 'M8 6C8-.125 16-.125 16 6Q21 6 21 11V17Q21 22 16 22H8Q3 22 3 17V11Q3 6 8 6Z';
const groove = diagonal(8, 14, 11, 11, 1) + diagonal(10, 17, 16, 11, 1);
const eye = c(12, 5.5, 1);
const roller = 'M5.5 13L13 5.5Q14.5 4 16 5.5L18.5 8Q20 9.5 18.5 11L11 18.5Q9.5 20 8 18.5L5.5 16Q4 14.5 5.5 13Z';
const barrel = 'M4.75 12.25L12.25 4.75Q14.5 2.5 16.75 4.75L19.25 7.25Q21.5 9.5 19.25 11.75L11.75 19.25Q9.5 21.5 7.25 19.25L4.75 16.75Q2.5 14.5 4.75 12.25Z';
const ends = 'M2.75 21.25L6.75 17.25M17.25 6.75L21.25 2.75';
const pins = [diagonal(2.75, 21.25, 6.75, 17.25, 1.375), diagonal(17.25, 6.75, 21.25, 2.75, 1.375)];
const loop = 'M15 9C11.75 7 6 9 3.75 12C-.75 18.75 7.5 25 12.75 19.5Q17.25 14 15 9Z';
const wires = 'M16 8C11.5 5 5 8.5 2.75 11.5C-1.75 18.5 6.75 26.5 13.5 20Q19.25 14 16 8Z';
const strand = 'M4.5 19.5Q5.75 11 15 9Q13 18.25 4.5 19.5Z';
const coils = 'M4.5 17Q5 11.5 12 10Q6.5 13.5 4.5 17ZM7 19.5Q12 16 14 12Q13.5 19 7 19.5Z';
const whiskGrip = diagonal(15.25, 8.75, 20.75, 3.25, 1.5);
const turner = 'M3 13L7.75 8.25Q9.5 6.5 12 8L16 12Q17.5 14.5 15.75 16.25L11 21Q9.75 22.25 8.5 21L3 15.5Q1.75 14.25 3 13Z';
const paddle = 'M2.5 12L7 7.5Q9.75 4.75 12.75 7.25L16.75 11.25Q19.25 14.25 16.5 17L12 21.5Q9.75 23.75 7.75 21.75L2.25 16.25Q.25 14.25 2.5 12Z';
const slots = diagonal(7, 14, 10, 11, .875) + diagonal(10, 17, 13, 14, .875);
const scoop = 'M3 13Q9 15.5 15 13C15 23.75 3 23.75 3 13Z';
const ladle = 'M2 13.5Q2 12 3.5 12.5Q9 14.25 14.5 12.5Q16 12 16 13.5C16 25 2 25 2 13.5Z';
const spoon = 'M15 13L19.25 4.25Q20 2.75 21.25 3.5';
const shank = 'M13.75 12.75L18 4Q19.5 1 21.75 2.5a1.25 1.25 0 0 1-1 2.25Q20.5 4.5 20.25 5L15.5 15Z';
const grate = 'M6.5 6.5H17.5L20 19Q20.5 21 18.25 21H5.75Q3.5 21 4 19Z';
const grater = 'M5.5 5.5H18.5L21 18.75Q21.75 22 18.25 22H5.75Q2.25 22 3 18.75Z';
const handlebar = 'M8 6V5Q8 2.5 10.5 2.5H13.5Q16 2.5 16 5V6';
const gripBar = r(7, 1.5, 10, 6.25, 3) + r(9, 3.5, 6, 4, 1);
const holes = dots([[10, 10.5], [14, 10.5], [9.5, 14], [14.5, 14], [9, 17.5], [15, 17.5]], 1.125);
const salt = 'M8 7.5H16L18 17Q18.75 21 15 21H9Q5.25 21 6 17Z';
const shaker = 'M7 8.5H17L19 17Q20 22 15 22H9Q4 22 5 17Z';
const lid = 'M8 7.5C5 1 19 1 16 7.5';
const cap = 'M6.75 6.75C5.25 0 18.75 0 17.25 6.75Z';
const crystals = dots([[10, 12], [14, 12], [12, 15.5]], 1.125);
const sauce = 'M9 6H15V9Q19 12 19 16V18Q19 21 15.5 21H8.5Q5 21 5 18V16Q5 12 9 9Z';
const cruet = 'M8 7H16V8.5Q20 11.5 20 16V18Q20 22 15.5 22H8.5Q4 22 4 18V16Q4 11.5 8 8.5Z';
const nozzle = 'M7.5 3H18.5Q19.5 3 18.5 4L15 6H9Q7 6 7.5 3Z';
const spout = 'M7 2H19.5Q22 2 20 3.5L16 5.5H9Q5.75 5.5 7 2Z';
const drop = 'M12 11.5Q7 18 12 18.5Q17 18 12 11.5Z';
const cork = 'M7 3H17Q20 3 20 5.25T17 7.5H7Q4 7.5 4 5.25T7 3Z';
const spiral = 'M12 7.5V9C1 12.5 23 12.5 12 16Q7 17.75 12 21';
const screw = 'M10.75 7V9.25C3 12.25 11 13.75 13.25 14.75Q15 15.5 11 16C5 17.25 10.5 23.75 12.75 21.75Q14 20.75 11.75 19.5Q10.25 18.5 12.5 18C22 15.25 14 13 10.75 12Q9.5 11.5 13 10.5Q13.25 10.25 13.25 9.25V7Z';

// Drinks and frozen treats.
const bottle = 'M9 6H15Q15 8 16.5 9.5Q18 11 17 14Q18 21.5 14 21.5H10Q6 21.5 7 14Q6 11 7.5 9.5Q9 8 9 6Z';
const flask = 'M8 7H16Q16 8 17.5 9.25Q19 11 18 14Q19.25 22.5 14 22.5H10Q4.75 22.5 6 14Q5 11 6.5 9.25Q8 8 8 7Z';
const ridges = h(8.5, 12.25, 7, 1.75) + h(8.5, 16, 7, 1.75);
const screwCap = r(8.75, 2.5, 6.5, 3.5, 1.25);
const can = 'M7 3Q8 5 6.5 6.5Q5.5 7.5 5.5 9V17Q5.5 21 8 21H16Q18.5 21 18.5 17V9Q18.5 7.5 17.5 6.5Q16 5 17 3Z';
const aluminum = 'M5.5 2.75Q5.5 2 6.5 2H17.5Q19 2 18 4Q17 5 18.5 6.5Q19.5 7.5 19.5 9V17Q19.5 22 16 22H8Q4.5 22 4.5 17V9Q4.5 7.5 5.5 6.5Q7 5 5.5 2.75Z';
const fizz = 'M5.5 16C13 16 11 10 18.5 10';
const wave = 'M7 15C11 15 12 9 17 9a1 1 0 0 1 0 2C13 11 12 17 7 17a1 1 0 0 1 0-2Z';
const sodaTop = h(8.25, 5.5, 7.5, 1.5);
const pearls = dots([[9, 12.5], [13, 11], [15, 14.5], [10, 17], [13.5, 18]], 1.25);
const seal = 'M3.5 6.5H20.5';
const ice = 'M5.5 9C5.5.5 18.5.5 18.5 9V15Q18.5 17.5 16 17.5H8Q5.5 17.5 5.5 15Z';
const frost = 'M4.5 9C4.5-1 19.5-1 19.5 9V15Q19.5 18.5 16 18.5H8Q4.5 18.5 4.5 15Z';
const popsicle = v(10, 7, 7, 1.875) + v(14, 7, 7, 1.875);
const stick = 'M10 17.5V19.5a2 2 0 0 0 4 0V17.5';

// Bakery and snacks.
const crescent = 'M6 7C.5 9 1.5 18 7 20Q8.5 20.5 8 19Q6.5 13 12 13T16 19Q15.5 20.5 17 20C22.5 18 23.5 9 18 7';
const centre = 'M6.5 9Q5 6 7.5 5Q12 3 16.5 5Q19 6 17.5 9L15 14Q12 12.5 9 14Z';
const pastry = 'M6 8Q4.5 5 7.5 4Q12 2 16.5 4Q19.5 5 18 8L15.5 14Q12 12.5 8.5 14Z';
const flaky = 'M4 8Q-.75 11 3.5 17.5Q5 20 7.5 21Q9 21.5 8.5 19.5L7 15ZM20 8Q24.75 11 20.5 17.5Q19 20 16.5 21Q15 21.5 15.5 19.5L17 15Z';
const pretzel = 'M3.5 12.5C-.5 4.75 6.75 1.25 12 8C17.25 1.25 24.5 4.75 20.5 12.5L16.75 18Q12 23.5 7.25 18Z';
const knots = 'M12 8Q16 14 20.5 12.5M12 8Q8 14 3.5 12.5M6 16L14.5 10.75M18 16L9.5 10.75';
const knotFill = 'M6 18L2.5 13Q-1 6 5 3.75Q8 2.75 12 6.5Q16 2.75 19 3.75Q25 6 21.5 13L18 18Q12 25 6 18Z';
const loops = 'M10.25 8.625C6.25 4.125 2.625 6.125 4.875 10.5Q6.25 12.625 10.25 8.625Z' +
  'M13.75 8.625C17.75 4.125 21.375 6.125 19.125 10.5Q17.75 12.625 13.75 8.625Z' +
  'M7.75 16.75L12 14L16.25 16.75Q12 21.25 7.75 16.75Z' +
  'M6 13Q8.75 12.5 11.375 9.625A.8 .8 0 0 1 12.625 10.625Q9.875 13.875 6.5 14.5A.8 .8 0 0 1 6 13Z' +
  'M14.625 11.75Q16.5 12.75 18 13A.8 .8 0 0 1 17.5 14.5Q15.625 14.25 13.75 13A.775 .775 0 0 1 14.625 11.75Z';
const grid = 'M8.25 3.375V20.625M12 2.5V21.5M15.75 3.375V20.625M3.375 8.25H20.625M2.5 12H21.5M3.375 15.75H20.625';
const pockets = [6, 10.5, 15].flatMap(x => [6, 10.5, 15].map(y => r(x, y, 3, 3, .75))).join('');
const batter = 'M3 9C3 3.75 21 3.75 21 9S3 14.25 3 9Z';
const butter = r(9.25, 3, 5.5, 4.5, 1.25);
const pancakes = 'M3.5 11Q.5 13.5 5 15.25Q12 17.75 19 15.25Q23.5 13.5 20.5 11M3.5 14.75C-2.5 23.5 26.5 23.5 20.5 14.75';
const syrupStack = 'M2 9C2 3 22 3 22 9S2 15 2 9ZM2 12.5C6 16 18 16 22 12.5C24 19.5 0 19.5 2 12.5ZM2 16.75C6 20.25 18 20.25 22 16.75C24 24 0 24 2 16.75Z';
const tub = 'M4.25 9.5Q12 11.5 19.75 9.5L18 19Q17.75 21 15.75 21H8.25Q6.25 21 6 19Z';
const bucket = 'M3.5 10.5Q12 12.5 20.5 10.5L19 19Q18.5 22 15.75 22H8.25Q5.5 22 5 19Z';
const kernels = 'M4.25 9.5C1 7.5 3.25 3.25 7 5C7 2.5 10 1 12 3.75C14 1 17 2.5 17 5C20.75 3.25 23 7.5 19.75 9.5';
const corn = kernels + 'Q12 10.75 4.25 9.5Z';
const stripes = v(10, 12.75, 7, 1.875) + v(14, 12.75, 7, 1.875);
const sausage = diagonal(5, 19, 19, 5, 2.25);
const frank = 'M3.5 17.5L17.5 3.5C19.75 1.25 22.75 4.25 20.5 6.5L6.5 20.5C4.25 22.75 1.25 19.75 3.5 17.5Z';
const bun = 'M5 16C-1 13 13-1 16 5M8 19C11 25 25 11 19 8';
const bread = 'M3.25 15C-1 12 12-1 15 3.25ZM9 20.75C12 25 25 12 20.75 9Z';
const candy = c(12, 12, 5.25);
const twist = 'M6.75 10L3.25 7.5Q2 6.75 2.5 8.75L3.25 12L2.5 15.25Q2 17.25 3.25 16.5L6.75 14M17.25 10L20.75 7.5Q22 6.75 21.5 8.75L20.75 12L21.5 15.25Q22 17.25 20.75 16.5L17.25 14';
const wrappers = 'M5.75 9Q4 12 5.75 15L3 17Q1 18 1.5 15.5L2.25 12L1.5 8.5Q1 6 3 7ZM18.25 9Q20 12 18.25 15L21 17Q23 18 22.5 15.5L21.75 12L22.5 8.5Q23 6 21 7Z';
const swirl = 'M14.5 9.5C14.5 6.75 10.25 8.25 11.5 11C13.5 15 19.75 11.5 17.75 6.25';
const sugar = 'M13.5 9.5C13.5 8.5 11.5 9 12.5 10.5C14.5 12.75 18.25 10.5 16.75 7Q16.25 5 18 5.25C21.75 10.5 15 17 11 12C8 8.25 14 4 15.5 9Q15.75 11 13.5 9.5Z';

// Shells, fruit and vegetables.
const peanut = 'M9.25 6.75C11.25-.25 23 2.25 21.25 10Q20.5 14 16 15Q14.75 15.25 14.25 17.25C11.75 24.25.75 21.25 2.75 13.75Q3.75 10 7.5 9.25Q9 9 9.25 6.75Z';
const nut = 'M8.25 6.5C10.25-1.75 24.5 1.75 22.25 10.25Q21.25 15 16.25 16Q15.5 16.25 15.25 17.5C12.75 25.75-.5 22.5 1.75 13.5Q3 9.25 7.25 8.25Q8 8 8.25 6.5Z';
const dimples = dots([[7, 14], [10, 16], [14, 8], [17, 10]], 1.25);
const pitaya = 'M6 20Q1.5 16 3 8L6.5 10Q5.75 6 8.5 2.5L12 6L15.5 2.5Q18.25 6 17.5 10L21 8Q22.5 16 18 20';
const dragon = 'M4.5 20Q.25 15 2 7Q2.25 6 3.5 7L5 8Q5 5 7.5 2Q8.25 1 9.25 2L12 4.75L14.75 2Q15.75 1 16.5 2Q19 5 19 8L20.5 7Q21.75 6 22 7Q23.75 15 19.5 20Q12 24.75 4.5 20Z';
const flesh = 'M6 16C6 7.5 18 7.5 18 16C18 23.25 6 23.25 6 16Z';
const seeds = dots([[10, 14.75], [14, 14.75], [12, 17.75]], .875);
const spikes = 'M12 5.5L15 4.5L16.5 7.5L20 7.25L19.75 11L21.75 13L19.75 15.25L20 18L16.75 18.5L15.5 21L12 20L8.5 21L7.25 18.5L4 18L4.25 15.25L2.25 13L4.25 11L4 7.25L7.5 7.5L9 4.5Z';
const pod = 'M7.25 15C7.25 11 11 7.75 12.75 8.5C15.25 9.5 10.5 15.5 9.25 16.75Q7.25 18.5 7.25 15ZM13.5 16Q15 11 16.25 12C19.25 15 13 19.5 13.5 16Z';
const durianStem = 'M12 5.5L13.25 2.5';
const rind = 'M7 7.75C.25 11 2.75 21.25 12 21.25S23.75 11 17 7.75';
const fruit = 'M5.5 9.75C-.5 15 3.5 22.25 12 22.25S24.5 15 18.5 9.75Q18 10.25 16.5 10.25C15.75 14 8.25 14 7.5 10.25Q6 10.25 5.5 9.75Z';
const calyx = 'M12 5C9 1.25 4 4 5 6.75Q5.5 8.5 9 8.5C7.5 12.25 16.5 12.25 15 8.5Q18.5 8.5 19 6.75C20 4 15 1.25 12 5Z';
const segments = 'M9 14.25Q9 17 11.25 18M15 14.25Q15 17 12.75 18';
const bloom = 'M7.75 14.75C7.75 13.25 9.5 13.25 9.5 14.75Q9.5 16.25 11 17.5a1 1 0 0 1-1 1.75Q7.75 17.75 7.75 14.75ZM16.25 14.75C16.25 13.25 14.5 13.25 14.5 14.75Q14.5 16.25 13 17.5a1 1 0 0 0 1 1.75Q16.25 17.75 16.25 14.75Z';
const bulb = 'M12 4.75C10.5 8.25 3.5 8 3.5 14.75C3.5 23.75 20.5 23.75 20.5 14.75C20.5 8 13.5 8.25 12 4.75Z';
const onion = 'M12 4C10.5 7 2.5 7.25 2.5 14.75C2.5 25 21.5 25 21.5 14.75C21.5 7.25 13.5 7 12 4Z';
const shoots = 'M9.75 2.75L12 4.75L14.25 2.75';
const shootsFill = 'M8.5 3.75a1 1 0 0 1 1-1.75L12 3.75L14.5 2a1 1 0 0 1 1 1.75L12 6.25Z';
const skin = 'M10.25 10Q6 14.5 9.5 18';
const peel = 'M9.5 9.25C4 15 9 21 10.25 18.5Q10.5 18 10 17.25Q7.75 14 11 10.75a1.125 1.125 0 0 0-1.5-1.5Z';
const squash = 'M9 7C.5 4 0 22 9 20Q12 22 15 20C24 22 23.5 4 15 7Q12 5.25 9 7Z';
const lobes = 'M9 7Q5 13 9 20M15 7Q19 13 15 20';
const pumpkin = 'M7 6C.25 4 0 23 7 21Q3 13 7 6ZM17 6C23.75 4 24 23 17 21Q21 13 17 6Z';
const lobe = 'M7.75 13.5C7.75 2 16.25 2 16.25 13.5S7.75 25 7.75 13.5Z';
const stalk = 'M12 6Q12 2.75 15 2.75';
const stem = 'M10.75 6Q10.75 1.5 15 1.5a1.25 1.25 0 0 1 0 2.5Q13 4 13.25 6Z';

export default [
  food('ketupat', 'ketupat woven rice cake eid lebaran idul fitri janur anyaman nasi indonesia',
    diamond + weave + leaves, [rhombus + inlay, ...tails], { light: rhombus, dark: [inlay, ...tails] }),
  food('nasi-tumpeng', 'nasi tumpeng yellow rice cone celebration indonesia nasi kuning syukuran kenduri',
    cone + platter, [rice + grains, garnish], { light: rice, dark: grains + garnish }, grains),
  food('satay', 'sate satay skewers chicken grill barbecue tusuk ayam bakar indonesia',
    satay + grill + skewers, [...skewersFill, ...kebabs], { light: satay, darkStroke: grill + skewers }),
  food('lemper', 'lemper sticky rice roll banana leaf chicken snack ketan gulung daun pisang ayam indonesia',
    lemper + 'M3.5 12.5C7 9.5 14 17.5 10 21' + fold, bananaLeaf + riceCut + diagonal(11, 7.25, 16, 14.25, 1),
    { light: bananaLeaf, dark: riceEnd, darkStroke: fold }),
  food('kue-lapis', 'kue lapis layered steamed rice cake dessert jajanan pasar kukus warna warni indonesia',
    lapis + frosting + layer, [cake, slices], { light: cake, dark: slices }),
  food('kue-pukis', 'kue pukis sweet cake sprinkles snack jajanan pasar manis meses indonesia',
    pukis + crust, [sponge + sprinkles, base], { light: sponge, dark: sprinkles + base }, sprinkles),
  drink('es-cendol', 'es cendol dawet iced dessert jelly coconut milk palm sugar santan gula aren indonesia',
    glass + syrup + straw, [cup + milk + jelly, strawFill], { light: cup, dark: [milk + jelly, strawFill] }, jelly),
  drink('coconut-water', 'es kelapa muda coconut water tropical fruit straw air degan buah tropis sedotan',
    coconut + husk + frond + juice, [shell + seam, frond, strawBend], { light: shell, dark: [frond, strawBend], darkStroke: husk }),
  food('egg-carton', 'kotak telur eggs pack tray dozen groceries kemasan belanja selusin',
    carton + eggs + divides, [crate + v(9, 12, 5, 2) + v(15, 12, 5, 2), yolks],
    { light: carton, dark: eggs + 'Z', darkStroke: divides }),
  kitchen('serving-dish', 'hidangan bertutup cloche platter dinner service restaurant sajian nampan restoran',
    dome + knob + tray, [cover + shine, c(12, 4, 2.25), plate], { light: cover, dark: shine + knob + plate }),
  food('lunch-box', 'kotak bekal bento packed lunch container meal makan siang wadah',
    bento + dividers, bentoFill + sushi,
    { light: panel(1.6, 4.1, 20.8, 17.8, 4.9), dark: sushi, darkStroke: 'M11 5.6V20.4M11 12.75H20.9' }, c(6.75, 13, 2.375) + c(6.75, 13, 1)),
  kitchen('frying-pan', 'wajan skillet fry cook hot pan penggorengan masak goreng panas',
    pan + handle + smoke, [skillet, ...steam, diagonal(16.5, 13, 21.25, 8.25)],
    { light: skillet, darkStroke: handle + smoke }),
  kitchen('kitchen-knife', 'pisau dapur chef blade cut slice potong iris koki',
    blade + grip, [knife, knifeGrip + knifePin], { light: knife, dark: knifeGrip + knifePin }, knifePin),
  kitchen('cutting-board', 'talenan chopping board block wood potong kayu cincang',
    board + 'M8 14L11 11M10 17L16 11', chopping + groove + c(12, 5, 1.25), { light: board, dark: eye + groove }, eye),
  kitchen('rolling-pin', 'penggilas adonan dough pastry baking roll wooden penggiling roti kue kayu',
    roller + ends, [barrel + diagonal(8, 13, 13, 8, 1), ...pins], { light: barrel, dark: pins }),
  kitchen('whisk', 'pengocok telur wire whisk mixing baking beat aduk kocok kue',
    loop + strand + 'M15 9L21 3', [wires + coils, whiskGrip], { light: wires, dark: [whiskGrip, coils] }),
  kitchen('spatula', 'spatula slotted turner flipper cooking sudip sutil masak',
    turner + 'M14 10L21 3', [paddle + slots, diagonal(14, 10, 21, 3, 1.5)],
    { light: paddle, dark: [slots, diagonal(14, 10, 21, 3, 1.5)] }, slots),
  kitchen('ladle', 'sendok sayur soup serving spoon kuah sup centong',
    scoop + spoon, [ladle, shank], { light: ladle, dark: shank }),
  kitchen('grater', 'parutan shredder cheese grate box keju parut serut',
    grate + handlebar, [grater + holes, gripBar], { light: grate, dark: holes, darkStroke: handlebar }, holes),
  kitchen('salt-shaker', 'tabung garam pepper condiment seasoning lada merica bumbu',
    salt + lid, [shaker + crystals, cap], { light: shaker, dark: cap + crystals }, crystals),
  kitchen('soy-sauce', 'kecap sweet soy sauce condiment bottle kedelai manis asin botol',
    sauce + nozzle, [cruet + drop, spout], { light: cruet, dark: drop + spout }, drop),
  kitchen('corkscrew', 'pembuka sumbat botol wine cork opener spiral gabus anggur',
    cork + spiral, [r(3, 2, 18, 6.5, 3.25), screw], { light: cork, dark: screw }),
  drink('water-bottle', 'botol air minum hydration water plastic mineral hidrasi plastik',
    bottle + screwCap + 'M9.5 12.25H14.5M9.5 16H14.5', [flask + ridges, r(8, 1.5, 8, 4, 1.25)],
    { light: flask, dark: screwCap + ridges }),
  drink('soda-can', 'kaleng soda soft drink fizzy cola carbonated pop bersoda ringan karbonasi',
    can + fizz + 'M8 6H16', aluminum + sodaTop + wave, { light: can, dark: sodaTop + wave }),
  drink('bubble-tea', 'teh boba tapioca bubble milk tea pearls susu mutiara tapioka',
    glass + seal + straw, [cup + pearls, strawFill, h(2.5, 6.5, 19, 2.5)],
    { light: cup, dark: [strawFill, h(2.5, 6.5, 19, 2.5), pearls] }, pearls),
  food('ice-pop', 'es lilin popsicle frozen ice lolly dessert stik beku dingin krim',
    ice + stick + 'M10 8V13M14 8V13', [frost + popsicle, r(9.5, 16, 5, 6.5, 2.5)],
    { light: ice, dark: [popsicle, r(10, 17.5, 4, 4.5, 2)] }),
  food('croissant', 'kroisan french pastry bakery breakfast bread butter roti prancis mentega sarapan',
    centre + crescent, [pastry, flaky], { light: flaky, dark: pastry }),
  food('pretzel', 'pretzel twist knot bread salty bakery snack roti simpul asin camilan',
    pretzel + knots, knotFill + loops, { light: knotFill, dark: loops }),
  food('waffle', 'wafel belgian waffle grid breakfast dessert sarapan panggang',
    c(12, 12, 9.5) + grid, c(12, 12, 10.5) + pockets, { light: c(12, 12, 9.5), dark: pockets }),
  food('pancakes', 'panekuk pancake stack butter breakfast syrup dadar mentega sarapan sirup',
    batter + pancakes, syrupStack + r(9.5, 7, 5, 3.5, 1), { light: syrupStack, dark: butter }, butter),
  food('popcorn', 'popcorn cinema movie snack corn jagung berondong bioskop film camilan',
    tub + kernels + 'M10 14V18M14 14V18', [bucket + stripes, corn], { light: bucket, dark: corn + stripes }),
  food('hot-dog', 'hot dog sausage bread fast food bun sosis roti cepat saji',
    frank + bun, [bread, sausage], { light: bread, dark: sausage }),
  food('wrapped-candy', 'permen bungkus sweets sugar wrapper candy gula manis kemasan',
    candy + twist, [candy + diagonal(10, 14, 14, 10, 1), wrappers], { light: wrappers, dark: candy }),
  food('lollipop', 'permen lolipop lolly candy swirl sugar sweets tongkat gula manis',
    c(14, 10, 7.5) + swirl + 'M8.75 15.25L3 21', [c(14, 10, 8.5) + sugar, diagonal(8.75, 15.25, 3, 21, 1.375)],
    { light: c(14, 10, 7.5), dark: sugar, darkStroke: 'M8.75 15.25L3 21' }),
  food('peanut', 'kacang tanah groundnut legume nuts allergy shell polong alergi kulit',
    peanut, nut + dimples, { light: nut, dark: dimples }, dimples),
  food('dragon-fruit', 'buah naga pitaya pitahaya tropical fruit seeds tropis biji',
    pitaya + flesh, dragon + flesh + seeds, { light: dragon, dark: flesh + seeds }, seeds),
  food('durian', 'durian duren thorn tropical fruit king spikes buah tropis duri',
    spikes + durianStem, [spikes + pod, diagonal(12, 5.5, 13.25, 2.5, 1.25)],
    { light: spikes, dark: pod, darkStroke: durianStem }, pod),
  food('mangosteen', 'manggis mangosteen purple tropical fruit rind buah tropis ungu kulit',
    rind + calyx + segments, [fruit + bloom, calyx], { light: fruit, dark: calyx + bloom }),
  food('onion', 'bawang bombai bombay onion vegetable bulb peel sayur umbi kulit',
    bulb + shoots + skin, [onion + peel, shootsFill], { light: onion, dark: peel, darkStroke: shoots }),
  food('pumpkin', 'labu kuning pumpkin squash halloween autumn vegetable sayur musim gugur',
    squash + lobes + stalk, [pumpkin, lobe, stem], { light: pumpkin, dark: [lobe, stem] }),
];
