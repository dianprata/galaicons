import { c, layeredIcon, r } from '../draw.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const animal = (id, words, ...art) => layeredIcon(id, 'animals', words + ' animal hewan', ...art);
const bird = (id, words, ...art) => animal(id, words + ' bird burung', ...art);
const eyes = (offset, y, radius = 1.125) => dots([[12 - offset, y], [12 + offset, y]], radius);
const nose = 'M10.75 14.5H13.25Q14.5 14.5 13.75 15.75L12.75 17Q12 17.75 11.25 17L10.25 15.75Q9.5 14.5 10.75 14.5Z';
const grin = 'M9.5 15.75Q12 18.25 14.5 15.75';
const grinFill = 'M9 16.5Q12 19.5 15 16.5a.875 .875 0 0 0-1.25-1.25Q12 17 10.25 15.25A.875 .875 0 0 0 9 16.5Z';

// The ears sit behind the head. The trunk curls up at its tip.
const elephant = 'M6.25 11C5.5 1 18.5 1 17.75 11Q17.5 15 14 16V17.5Q14 19 16 17.5C18 16 20.5 20.25 15.75 21.25Q10 22.5 10 16Q6.5 15 6.25 11Z';
const elephantEars = 'M8 6C1.75.5.75 12 4 15.5Q6 17.75 8.5 15.5M16 6C22.25.5 23.25 12 20 15.5Q18 17.75 15.5 15.5';
const fans = 'M6.25 4.5C.25 1 0 21 7.5 16Q3 11 6.25 4.5ZM17.75 4.5C23.75 1 24 21 16.5 16Q21 11 17.75 4.5Z';
const mane = 'M8.25 4.5Q12 .25 15.75 4.5Q21 4.25 20 9Q23.5 12 20 15Q21 19.75 15.75 19.5Q12 23.75 8.25 19.5Q3 19.75 4 15Q.5 12 4 9Q3 4.25 8.25 4.5Z';
const lion = 'M6.5 11C6.5 5 17.5 5 17.5 11C17.5 20 6.5 20 6.5 11Z';
const cub = eyes(2.5, 11.75, 1) + 'M10.75 14Q12 13.75 13.25 14Q14 14.25 12.5 15.5Q12 16 11.5 15.5Q10 14.25 10.75 14Z';
const tiger = 'M3 13Q3 10.75 4.25 9C.25 5 5.25.5 8.5 4.75Q12 3.5 15.5 4.75C18.75.5 23.75 5 19.75 9Q21 10.75 21 13C21 23.5 3 23.5 3 13Z';
const stripes = 'M12 4.25V8M8 5L9 7.25M16 5L15 7.25M3.25 13L6 14.5M20.75 13L18 14.5';
const tigerMask = v(12, 5.5, 3.5, 1.875) + diagonal(8, 6, 8.75, 7.5, .875) + diagonal(16, 6, 15.25, 7.5, .875) +
  diagonal(5, 13.5, 7, 14.5, .875) + diagonal(19, 13.5, 17, 14.5, .875);
const feline = eyes(3.25, 11.5) + nose;
const zebra = 'M5 19.5C2 19 1.75 16.25 3.5 14L9.5 6V3Q9.5 1.75 10.75 2.75L13 4.5C19 3 22.5 11 20.5 21H10Q13 16 10.5 16.5Q7.75 20.25 5 19.5Z';
const bands = 'M8.75 7L11 8.75M13 5L15 7M15 10L20 8.5M16 13.5L21 12.5M15 17.5L21 16.5';
const zebraStripes = diagonal(9.25, 7.75, 11, 8.75, .875) + diagonal(13.5, 6, 14.75, 7.25, .875) +
  diagonal(15.5, 10.5, 18.5, 9.5, 1) + diagonal(16, 14, 19, 13.25, 1) + diagonal(15, 17.75, 19, 17, 1);
const zebraEye = c(9, 12, 1) + c(5.75, 16, .875);
const giraffe = 'M7 11Q6.5 6 12 6T17 11L16.5 17C16 23 8 23 7.5 17Z';
const ears = 'M7 11Q3 11 2.5 6.5Q6 6 7.75 8.25M17 11Q21 11 21.5 6.5Q18 6 16.25 8.25';
const earFill = 'M6.5 11.5Q2 12 1.75 6Q4 5.5 7 7.5ZM17.5 11.5Q22 12 22.25 6Q20 5.5 17 7.5Z';
const horns = 'M10 6.5L9 3M14 6.5L15 3';
const knobs = eyes(3, 3.25, 1.375);
const markings = eyes(2.25, 11) + eyes(1.5, 17.5, .875);
const muzzleLine = 'M7.5 15.5Q12 13 16.5 15.5';
const chin = 'M7.5 15.5Q12 13 16.5 15.5C17 23 7 23 7.5 15.5Z';
const chinCut = 'M8.875 16C8.875 13.75 15.125 13.75 15.125 16C15.125 20.75 8.875 20.75 8.875 16Z';
const rhino = 'M3 11C7 9 7 6.75 6.75 5Q11 6.25 10.75 10Q13.75 6 16.5 6L17 3Q20 3 20 7Q22.25 11.5 20.75 18.25Q20.25 20 18.5 20H15Q13 20 12.25 18Q4 20 3 15Z';
const horn = 'M3 11Q7 13 10.75 10';
const tusk = 'M3 11C7 9 7 6.75 6.75 5Q11 6.25 10.75 10Q7 13 3 11Z';
const rhinoFace = c(14.5, 11, 1.25) + c(6.75, 14.75, 1);
const hippo = 'M5 12Q4.25 8.75 6 7.25C2.75 4 7 1 9.25 4.75Q12 4 14.75 4.75C17 1 21.25 4 18 7.25Q19.75 8.75 19 12';
const hippoHead = hippo + 'Q12 9.75 5 12Z';
const hippoTop = 'M5 11Q4 8.5 5.375 7.25C1.5 3.5 6.5.25 9.5 4Q12 3.5 14.5 4C17.5.25 22.5 3.5 18.625 7.25Q20 8.5 19 11Q12 8.25 5 11Z';
const snout = 'M3 16C3 9.5 21 9.5 21 16C21 23 3 23 3 16Z';
const hippoEyes = eyes(3.5, 8.5);
const nostrils = eyes(4, 15.75, 1.375);

// Different cheek and brow contours distinguish the primates.
const gorilla = 'M4.5 9Q4.5 3 12 3T19.5 9Q23.5 10 20 15L18 16Q17.75 21 12 21T6 16L4 15Q.5 10 4.5 9Z';
const brow = 'M7.25 8Q9.5 7.25 12 9Q14.5 7.25 16.75 8';
const ridge = 'M7 7Q9.25 6.25 12 8Q14.75 6.25 17 7a1 1 0 0 1-.5 2Q14.5 8.5 12.75 10Q12 10.5 11.25 10Q9.5 8.5 7.5 9A1 1 0 0 1 7 7Z';
const ape = eyes(3.5, 11.25) + eyes(1.75, 14.5, .875) + h(9.5, 17.5, 5, 1.625);
const orangutan = 'M6.5 5Q12 .5 17.5 5Q21 6 21.5 12Q22 17 19.5 18Q12 24 4.5 18Q2 17 2.5 12Q3 6 6.5 5Z';
const cheeks = 'M12 7C6 3.5 4 11.5 8.5 13Q4 19.25 12 21Q20 19.25 15.5 13C20 11.5 18 3.5 12 7Z';
const faceCut = 'M12 7C6 3.5 4 11.5 8.5 13Q5 19 12 19Q19 19 15.5 13C20 11.5 18 3.5 12 7Z';
const orangutanEyes = eyes(2.5, 10);
const frown = h(9.25, 15.5, 5.5, 1.875);
const monkey = 'M5 11Q5 3.25 12 3.25T19 11V14Q19 21 12 21T5 14Z';
const lobes = 'M5 9C1.25 8 1 15.75 5 15M19 9C22.75 8 23 15.75 19 15';
const inside = 'M6 11C6 7 9.25 6 12 9C14.75 6 18 7 18 11V14Q18 20 12 20T6 14Z';
const monkeyEyes = eyes(2.75, 12.25);
const monkeyFace = 'M5 11Q7 4.5 12 9Q17 4.5 19 11';
const koala = 'M5 13C5 2.5 19 2.5 19 13C19 23.5 5 23.5 5 13Z';
const fluff = 'M8 7C6.75.5.5 6 3 8.5Q1.25 12 5 13M16 7C17.25.5 23.5 6 21 8.5Q22.75 12 19 13';
const fuzzy = 'M6.5 6C4.5-.25.25 6 2 8.75Q.75 12 4 13Q4 9 6.5 6ZM17.5 6C19.5-.25 23.75 6 22 8.75Q23.25 12 20 13Q20 9 17.5 6Z';
const koalaFace = eyes(3.875, 12, 1) + 'M9.75 15C9.75 8.5 14.25 8.5 14.25 15C14.25 18.25 9.75 18.25 9.75 15Z';
const joey = c(16.5, 7, .875);
const roo = 'M2.5 19Q7.25 17.5 8.5 13.5Q9 11.5 11.25 10Q14 8 14 6L12.5 3Q15 2.5 16 4L18 2.75V5L21.5 7.25Q21.75 9 18 9L16.5 11.5L19 14.5L15.5 14Q15 16.5 12.5 18L16 20.25Q17 21.5 14.5 21.5L9.5 20Q8.25 19.5 8 18.5Q5 20.5 2.5 19Z';
const leg = 'M9 18.75C7.5 15.25 10.25 12.25 12 13.25Q13 14 11.5 15Q10.25 15.5 11 17.75Z';
const sloth = 'M3 12C3 1 21 1 21 12C21 24 3 24 3 12Z';
const patches = 'M3.5 14.75L7.25 10C9.25 7.5 6.5 5.75 4.5 7.75M20.5 14.75L16.75 10C14.75 7.5 17.5 5.75 19.5 7.75';
const mask = 'M4 14.75Q3 7.5 7.5 7.5Q12.5 8 8.5 12.25ZM20 14.75Q21 7.5 16.5 7.5Q11.5 8 15.5 12.25Z';
const slothEyes = eyes(5.125, 10.5, 1);
const button = h(10.5, 12, 3, 2.25);

// Profiles, antlers and long ears.
const hedgehog = 'M3 16L4 13L2.25 11L5 9.5L4.75 6.5L8.25 7L9 4L12 6L14.5 4.5L15.5 7.5L18.25 7L17.5 10.5L21.5 14.5Q20.5 19.5 11 19.5Q4 19.5 3 16Z';
const spikes = 'M3 16L4 13L2.25 11L5 9.5L4.75 6.5L8.25 7L9 4L12 6L14.5 4.5L15.5 7.5L18.25 7L17.5 10.5Q11 9.5 10 19.5Q4 19.5 3 16Z';
const hogFace = 'M11.5 17.5Q12.5 9 17 12L19.5 14.5Q18.75 17.5 11.5 17.5Z';
const hogEye = c(15.75, 14.25, 1);
const squirrel = 'M10 20.5C7 17 12 13 7.5 10C4 7.75 3.25 14 7 13C2 16 .5 8.75 4.5 5Q9.75.5 12 7.25Q13 11 10 15';
const tail = 'M9.5 20.5C5.25 17.75 10.5 13.25 7 10.25C4.5 8.25 3.25 13.75 7 13C2 16 .5 8.75 4.5 5Q9.75.5 12 7.25Q13 10 10 14Z';
const rodent = 'M10 18Q10 14 14 12Q12 9 15 6.5L15.25 3.5Q18 4 18.25 6.5L21.5 9.75Q21.5 12.25 17.5 12.25L17 14.5H20Q21 17.5 17 18.25L19.5 20.5H11.75Q10 20.5 10 18Z';
const squirrelEye = c(17, 9, .875);
const doe = 'M6.25 12Q6 8 12 8T17.75 12C17.25 23.75 6.75 23.75 6.25 12Z';
const antlers = 'M9 8.25Q5 7.75 5 2.75M5.75 6Q9 6 9 3.5M15 8.25Q19 7.75 19 2.75M18.25 6Q15 6 15 3.5';
const rack = 'M4 2.75a1 1 0 0 1 2 0Q6 5 7 5T8 3.5a1 1 0 0 1 2 0Q10 6 8 6.75L10.5 8.5L8.75 10Q4 7.5 4 2.75ZM20 2.75a1 1 0 0 0-2 0Q18 5 17 5T16 3.5a1 1 0 0 0-2 0Q14 6 16 6.75L13.5 8.5L15.25 10Q20 7.5 20 2.75Z';
const doeEars = 'M6.5 11Q4 9 2.5 10Q3 13.75 6.5 14ZM17.5 11Q20 9 21.5 10Q21 13.75 17.5 14Z';
const doeFace = eyes(2.5, 12.875, 1) + h(10.25, 17.5, 3.5, 2.375);
const camel = 'M4 12Q4 10 5.5 9C7 4 9 4.5 10 8C11 4.5 13 4 14.5 9Q16 9.5 16 7V5Q16 1 20 3L21.75 5.25Q22 7 19 7V11Q19 14.5 16 15V20.75H13.5L12.5 15.5H8.5L7.5 20.75H5V15Q4 14 4 12Z';
const tassel = 'M5 9.75Q2.25 10 2.5 15';
const saddle = 'M7 10.25Q10 12 13 10.25Q14.75 10 14 12Q10 14.25 6.5 12Q5.5 10 7 10.25Z';
const horse = 'M6.5 21Q11 18 10.5 14.5L6.5 17Q3.25 18.5 2.75 14.25Q2.5 13 4 11.75L9 6V2.75Q12.25 3 13 5C19 5.5 21 12 21 18Q21 21 18 21Z';
const horseMane = 'M13 5Q19.25 11.25 15 21';
const hair = 'M13 5C19 5.5 21 12 21 18Q21 21 18 21H15Q19.25 11.25 13 5Z';
const steedEye = c(9.25, 10, 1.125);
const cow = 'M5.5 13.75L5 9.25Q5 5 12 5T19 9.25L18.5 13.75';
const cowFace = cow + 'Q12 9 5.5 13.75Z';
const cowHorns = 'M8 5.5Q5 5.25 4.5 2.5M16 5.5Q19 5.25 19.5 2.5';
const cowEars = 'M5 8Q2 7.75 2.5 10Q2.75 12 5.25 11.5ZM19 8Q22 7.75 21.5 10Q21.25 12 18.75 11.5Z';
const cowMuzzle = 'M5 16.5C5 10.5 19 10.5 19 16.5C19 22.5 5 22.5 5 16.5Z';
const calfEyes = eyes(3.5, 9.5);
const wool = 'M6.5 14C1.75 15 1 8 5.5 7Q5 2.75 9 4Q12 .5 15 4Q19 2.75 18.5 7C23 8 22.25 15 17.5 14';
const fleece = wool + 'Z';
const lambCrown = 'M5 13.5C1.25 14 0 7.75 4.5 6.25Q4 1.75 8.5 3Q12-.25 15.5 3Q20 1.75 19.5 6.25C24 7.75 22.75 14 19 13.5Q19.5 5.25 12 7.75Q4.5 5.25 5 13.5Z';
const lamb = 'M6.5 13Q5.75 6.5 12 9.5Q18.25 6.5 17.5 13Q17 21.5 12 21.5T6.5 13Z';
const lambFace = eyes(2.5, 13.5, .875) + h(10.5, 17, 3, 2);
const goat = 'M6.5 11Q6.5 7 12 7T17.5 11L15 18L12 21.5L9 18Z';
const goatEars = 'M7 10Q4.5 8.5 2.5 10Q3.5 13.75 7.25 13.25ZM17 10Q19.5 8.5 21.5 10Q20.5 13.75 16.75 13.25Z';
const goatHorns = 'M9 7.25Q9 4.5 6 2.75M15 7.25Q15 4.5 18 2.75';
const beard = 'M9.25 17.25L12 21.75L14.75 17.25Z';
const goatFace = eyes(2.5, 11.75, 1) + h(10.5, 15.5, 3, 2);
const pig = 'M3.5 12Q3.5 9.75 5 8L3.75 3.75Q7.5 3.5 9 5.5Q12 4.75 15 5.5Q16.5 3.5 20.25 3.75L19 8Q20.5 9.75 20.5 12C21.5 24 2.5 24 3.5 12Z';
const pigEyes = eyes(4.25, 10.25, 1.125);
const pigNose = r(7.5, 13, 9, 5.5, 2.75);
const pigDots = eyes(1.625, 15.75, .875);

// The cut of each beak and the silhouette of the neck carry at small sizes.
const rooster = 'M6 21Q8 18 6 12C4 4 17 3 17 11L21.5 13.5L16 15Q17 20 12 19L11 21Z';
const comb = 'M6.25 8.5C3.25 6 5.25 2.5 8.5 4.25C9.5 1.5 13.5 1.75 13.5 4.25C17.5 2.5 19 6.5 16 8.5';
const crest = 'M5.5 7.25C2 5 4.5 2.25 8 3.5C9.5.75 13.5 1 14 3.5C17 2 19.5 4.5 16.5 7.25Q11 2 5.5 7.25Z';
const henEye = c(13.25, 10.5, 1.125);
const duck = 'M5.25 8.5C4 1 15 1 14.5 8.75Q14.5 11 12.5 12Q17 13 21 10.25C22.25 17 18.5 21 11.75 21C4 21 3 16 6.75 12.5L2.5 10.25Z';
const bill = 'M5.25 8.5Q9 10 6.75 12.5L2.5 10.25Z';
const duckEye = c(9.25, 7.25, 1.125);
const wing = 'M9.25 15.5Q12 18.25 16 15Q17.25 14 16.5 16Q13.25 20 8.5 17Q7.25 15.75 9.25 15.5Z';
const swan = 'M2.5 7L5 4C8.5.5 13 3 12 7.5Q11.75 9.5 9.5 13Q15 8.25 21.5 10.25Q21.5 21 12 21C5.5 21 3 17 6.5 12L9 7.5Q9.5 5 7.5 7L6 8.5Z';
const plume = 'M10 16.5Q14 13 18 13Q15.5 17.75 10 16.5Z';
const flamingo = 'M16.75 7C22.5 6 20 1.25 15.75 3C11 5 18 12.5 13.5 14Q9 16 3 12.5Q5 7 13 11';
const pink = 'M16.5 6C19 5.5 17.75 3.5 16.25 4.25C14 5.5 20.25 12.75 13.75 15Q8.5 17 2 13Q5.25 6 13 10Q11 3.5 15.25 2C20.5.25 24 8 17.5 8Z';
const feather = 'M6 11.75Q9 10.5 12.5 12.75Q9 14.75 6 11.75Z';
const stilt = 'M10 14.75L8.75 21.25M13 14.25L16 18L12 20';
const legs = [diagonal(10, 14.75, 8.75, 21.25, 1), diagonal(13, 14.25, 16, 18, 1), diagonal(16, 18, 12, 20, 1)];
const parrot = 'M15.75 8C15.75 1 5 1.25 5 8.5V15L3.5 21Q7.5 20.75 9 18.5Q16 18.5 15.75 8Z';
const beak = 'M15.75 8C20 7 22 10.5 19.5 14.5Q18.25 12.25 15.5 12';
const macaw = 'M7.5 14.75Q7.5 10.5 12.5 10Q12.5 14.75 7.5 14.75Z';
const parrotEye = c(11.5, 6.75, 1);
const fan = 'M9.5 19C.5 18.5 1.5 11 4.25 10C3 6.5 6 4 9 5Q12-.25 15 5C18 4 21 6.5 19.75 10C22.5 11 23.5 18.5 14.5 19';
const train = fan + 'Z';
const fanCut = 'M7.25 18.5C.5 18.5 1.5 11 4.25 10C3 6.5 6 4 9 5Q12-.25 15 5C18 4 21 6.5 19.75 10C22.5 11 23.5 18.5 16.75 18.5Q16.5 17 15.25 15Q17.75 9 12 9Q6.25 9 8.75 15Q7.5 17 7.25 18.5Z';
const spots = dots([[6, 13.5], [7.5, 8.25], [12, 6.25], [16.5, 8.25], [18, 13.5]], 1.125);
const peafowl = 'M10.5 14.5C7 9 17 9 13.5 14.5L15 18C16 22.25 8 22.25 9 18Z';
const hornbill = 'M4 20C7.5 14 2 8 8.5 6L14 5.5Q18.5 5 21.5 11Q18 10 15 12.25H12Q10.5 15.25 14.5 20Z';
const casque = 'M9 6Q9 2.5 12.5 2.5H16L15.25 5.75';
const toucan = 'M12 6Q14 8.5 12 12.25H15Q18 10 21.5 11Q18.5 4.5 12 6Z';
const hornEye = c(9, 9.75, 1);
const eagle = 'M3 19.75Q5 16.5 5 10C5 4.25 12 1 17 6Q22 6.5 21 13Q19 10.5 16 12.5L14.5 15L16 19L11.5 17.5L9 21L7 18Z';
const peak = 'M16.75 7.25Q15.75 8.5 16.75 10.5Q18.5 9.5 19.75 10.25Q19.25 7.75 16.75 7.25Z';
const hook = 'M17 6Q13 7.5 16 12.5Q19 10.5 21 13Q22 6.5 17 6Z';
const glare = 'M9 7.25L13 8.5';
const sharpEye = c(11.5, 10.25, 1.125);

// Reptiles and marine animals.
const croc = 'M2.5 13Q2.5 9 5 8C4 3 10.5 1.5 11.5 7Q14.75 9 17.75 9Q22 5.5 21.5 11L21 14.5Q20 19 14.5 19H6Q2.25 19 2.5 13Z';
const jaw = 'M7.5 11.25Q12 12.75 21 12';
const teeth = 'M9.25 12V14M15.25 12.25V14.25';
const grinJaw = 'M7.5 11Q12 12.5 20 11.75a1 1 0 0 1 0 2L18.5 14L17 16.25L15.25 14H13L11 16.25L9 13.5L7 13a1 1 0 0 1 .5-2Z';
const crocEye = c(8, 7.5, 1.25);
const lizard = 'M6.5 15.25C6.5 18.25 11.25 16.5 9.75 13.25C8.25 10 2.5 11 2.5 15.75C2.5 23.25 15.75 23 14.5 13Q21.5 13 21.5 10Q20.25 5 14.5 3Q9.5 6 9.5 12.75';
const chameleon = 'M1.5 15.75Q1.5 9.5 8.5 10.5Q9 4.5 14.5 2Q19.75 3.5 22 9Q23.5 14 16 14Q16 22 8 22Q1.5 22 1.5 15.75ZM5.75 15.25C5.75 19.5 13.5 17.5 10.5 12.5Q13 13.75 13.5 12Q14.25 20 8 20Q3.5 20 3.5 15.75Q3.5 11 8 13Q10.5 15.25 8 15.25Q7 13 5.75 15.25Z';
const chameleonEye = c(16, 8.5, 1.875);
const limb = 'M14 17.5L18.5 19';
const snake = 'M17.75 7.75C23 2.5 13 1 12.25 5.5Q11.75 8.25 16 10C24.5 13.5 20.5 21.25 13.5 21.25H7Q2.5 21.25 2.5 17.5T7 13.75H12.25';
const cobra = 'M18.75 8.5C24.5 2.25 12 0 11 5.5Q10.25 9 15.25 11C22.5 14 19.5 20 13.5 20H7C2.75 20 2.75 15 7 15H12.25a1.25 1.25 0 0 0 0-2.5H7C-.5 12.5-.5 22.5 7 22.5H13.5C22.5 22.5 25 13 17 9.25Z';
const coil = 'M14.5 17.5H7.5Q5.5 17.5 6.5 15.5L7.5 13.75';
const snakeEye = c(15.75, 5.5, 1);
const seahorse = 'M10 18.25C10 22.5 17.75 22 16 16.75Q15 14.5 11 15C8 15.5 7 11.25 10 9H5Q4 6 8 5Q10 2 14 3L18 4L16 6L19 8L16.5 10L17.5 13L14.5 12.25';
const pony = 'M9 18.25C9 24 20.5 23.25 17.25 16.25Q16.5 14.75 15 14L18.75 14.25L17.75 10L20.5 8L17.75 6L19.5 3.25L14.5 2Q10 .5 7.25 4Q3 5 4 10H8Q6.75 15.75 11 16Q15 15.75 15 18.25Q15 21.25 13 19Q11 15.5 9 18.25Z';
const pearl = c(11.75, 6.25, 1);
const dolphin = 'M5.5 14.5Q6 8.5 10.75 7L9 3.75Q14 3.75 15.75 6.75Q20 7.25 20.5 10.5L21.75 12.5Q17.5 12.25 15.25 13.5L12 17L11.5 14Q9.5 14 8 16Q9 19 7 21Q5 18.75 2.25 18Q2 15.25 5.5 14.5Z';
const fin = 'M10 10.5L15.25 13.5L12 17L11.5 14Z';
const dolphinEye = c(17.25, 9.75, 1);

export default [
  animal('elephant', 'gajah trunk ears tusks safari belalai telinga gading',
    elephant + elephantEars, [elephant + eyes(2.625, 10.5), fans],
    { light: elephant, dark: fans + eyes(2.625, 10.5) }, eyes(2.625, 10.5)),
  animal('lion', 'singa mane feline roar safari savanna surai aum sabana',
    mane + lion, mane + lion + cub, { light: mane, dark: lion + cub }, cub),
  animal('tiger', 'harimau striped wild cat jungle macan belang sumatra hutan',
    tiger + stripes, tiger + tigerMask + feline, { light: tiger, dark: tigerMask + feline }, feline),
  animal('zebra', 'zebra striped horse savanna safari kuda belang hitam putih',
    zebra + bands, zebra + zebraStripes + zebraEye, { light: zebra, dark: zebraStripes + zebraEye }, zebraEye),
  animal('giraffe', 'jerapah long neck savanna safari leher panjang sabana',
    giraffe + ears + horns + muzzleLine, [giraffe + eyes(2.25, 11) + chinCut + eyes(1.375, 16.75, .75), earFill, diagonal(10, 6.5, 9, 3, 1), diagonal(14, 6.5, 15, 3, 1), knobs],
    { light: giraffe, dark: [earFill, chin + markings, knobs], darkStroke: horns }, markings + knobs),
  animal('rhinoceros', 'badak rhino horn safari java sumatra cula jawa',
    rhino + horn, rhino + rhinoFace + 'M4.5 11.25Q7.25 11.25 9.5 9.75C10.5 9 11.5 10.5 10.5 11.25Q8 13.25 4.5 13C3.5 13 3.5 11.25 4.5 11.25Z', { light: rhino, dark: tusk + rhinoFace }, rhinoFace),
  animal('hippopotamus', 'kuda nil hippo river water safari sungai afrika',
    hippo + snout, [hippoTop + eyes(3.5, 7.5), snout + nostrils], { light: hippoHead, dark: snout + nostrils + hippoEyes }, hippoEyes + nostrils),
  animal('gorilla', 'gorila great ape silverback primate jungle kera besar primata hutan',
    gorilla + brow, gorilla + ridge + ape, { light: gorilla, dark: ridge + ape }, ape),
  animal('orangutan', 'orangutan orang utan great ape primate indonesia borneo kalimantan sumatra primata kera',
    orangutan + cheeks, orangutan + faceCut + orangutanEyes + frown, { light: orangutan, dark: faceCut + orangutanEyes + frown }, orangutanEyes + frown),
  animal('monkey', 'monyet macaque primate jungle kera beruk primata hutan',
    monkey + lobes + monkeyFace + grin, [monkey + inside + monkeyEyes + grinFill, lobes + 'Z'],
    { light: monkey, dark: [lobes + 'Z', monkeyEyes + grinFill], darkStroke: monkeyFace }, monkeyEyes),
  animal('koala', 'koala eucalyptus marsupial australia tree kayu putih pohon berkantung',
    koala + fluff, [koala + koalaFace, fuzzy], { light: koala, dark: fuzzy + koalaFace }, koalaFace),
  animal('kangaroo', 'kanguru joey marsupial jump australia lompat berkantung ekor',
    roo, roo + leg + joey, { light: roo, dark: leg + joey }, joey),
  animal('sloth', 'kungkang sloth slow forest tropical malas lambat hutan tropis',
    sloth + patches + grin, sloth + mask + slothEyes + button + grinFill,
    { light: sloth, dark: mask + slothEyes + button + grinFill }, slothEyes + button),
  animal('hedgehog', 'landak mini hedgehog spikes spines garden duri kebun',
    hedgehog + 'M17.5 10.5Q11 9.5 10 19.5', hedgehog + hogFace + hogEye, { light: hedgehog, dark: spikes + hogEye }, hogEye),
  animal('squirrel', 'tupai squirrel rodent bushy tail acorn bajing ekor kacang',
    squirrel + rodent, [tail, rodent + squirrelEye], { light: tail, dark: rodent + squirrelEye }, squirrelEye),
  animal('deer', 'rusa stag antlers buck doe forest kijang tanduk hutan',
    doe + antlers + doeEars, [doe + doeFace, doeEars, rack], { light: doe, dark: [rack, doeEars, doeFace] }, doeFace),
  animal('camel', 'unta bactrian desert humps oasis punuk gurun pasir',
    camel + tassel, [camel + saddle, diagonal(4.75, 10, 2.5, 15, 1)], { light: camel, dark: saddle, darkStroke: tassel }),
  animal('horse', 'kuda stallion mare pony equestrian ride mane pacuan poni berkuda surai',
    horse + horseMane, horse + steedEye + 'M14.75 7.5Q19 11 17 19H16Q17.5 12 14.75 7.5Z',
    { light: horse, dark: hair + steedEye }, steedEye),
  animal('cow', 'sapi cattle milk dairy farm bull ternak susu banteng peternakan',
    cow + cowHorns + cowEars + cowMuzzle, [cowFace + calfEyes, cowMuzzle + eyes(2.75, 16.5), cowEars, diagonal(4.5, 2.5, 8, 5.5, 1), diagonal(19.5, 2.5, 16, 5.5, 1)],
    { light: cowFace, dark: [cowMuzzle + eyes(2.75, 16.5), cowEars, calfEyes], darkStroke: cowHorns }, calfEyes + eyes(2.75, 16.5)),
  animal('sheep', 'domba wool lamb fleece farm livestock wol ternak peternakan',
    wool + lamb, [lambCrown, lamb + lambFace], { light: fleece, dark: lamb + lambFace }, lambFace),
  animal('goat', 'kambing billy goat horns beard livestock farm janggut tanduk ternak',
    goat + goatEars + goatHorns, [goat + goatFace, goatEars, diagonal(9, 7.25, 6, 2.75, 1), diagonal(15, 7.25, 18, 2.75, 1)],
    { light: goat, dark: goatEars + goatFace + beard, darkStroke: goatHorns }, goatFace),
  animal('pig', 'babi piglet hog snout farm livestock anak ternak peternakan',
    pig + pigNose, pig + pigEyes + pigNose + pigDots, { light: pig, dark: pigEyes + pigNose + pigDots }, pigEyes + pigDots),
  bird('rooster', 'ayam jantan chicken cockerel comb farm cock poultry unggas jago peternakan',
    rooster + comb, [rooster + henEye, crest], { light: rooster, dark: crest + henEye + 'M17 11L21.5 13.5L16 15Z' }, henEye),
  bird('duck', 'bebek duckling mallard pond lake itik danau kolam',
    duck + bill + 'M9.25 15.5Q12 18.25 16 15', duck + duckEye + wing, { light: duck, dark: bill + duckEye + wing }, duckEye),
  bird('swan', 'angsa swan lake pond waterfowl white putih danau air',
    swan + 'M10 16.5Q14 13 18 13', swan + plume, { light: swan, dark: plume }),
  bird('flamingo', 'flamingo pink long leg waterfowl merah muda kaki panjang',
    flamingo + stilt, [pink + feather, ...legs], { light: pink, dark: [feather, ...legs] }),
  bird('parrot', 'burung beo macaw tropical pet nuri betet kakaktua tropis',
    parrot + beak + macaw, [parrot + parrotEye + macaw, beak + 'Z'], { light: parrot, dark: [beak + 'Z', parrotEye + macaw] }, parrotEye),
  bird('peacock', 'merak peafowl feathers tail fan bulu ekor kipas',
    fan + peafowl, [fanCut + spots, peafowl], { light: train, dark: [peafowl, spots] }, spots),
  bird('hornbill', 'rangkong hornbill casque beak borneo indonesia enggang kalimantan paruh',
    hornbill + casque + 'M12 6Q14 8.5 12 12.25', [hornbill + hornEye + h(14, 8, 4, 1.5), casque + 'Z'],
    { light: hornbill, dark: [casque + 'Z', toucan + hornEye] }, hornEye),
  bird('eagle', 'elang eagle hawk raptor prey garuda rajawali pemangsa',
    eagle + glare + 'M17 6Q13 7.5 16 12.5', eagle + peak + diagonal(9, 7.25, 13, 8.5, .875) + sharpEye,
    { light: eagle, dark: hook + sharpEye, darkStroke: glare }, sharpEye),
  animal('crocodile', 'buaya alligator reptile river teeth aligator reptil sungai gigi',
    croc + jaw + teeth, croc + grinJaw + crocEye, { light: croc, dark: grinJaw + crocEye }, crocEye),
  animal('chameleon', 'bunglon lizard camouflage reptile tail kadal kamuflase reptil ekor',
    lizard + limb + chameleonEye, [chameleon + chameleonEye, diagonal(14, 17.5, 18.5, 19, 1)],
    { light: chameleon, dark: chameleonEye, darkStroke: limb }),
  animal('snake', 'ular serpent cobra coil python reptile kobra sanca reptil melingkar',
    snake + coil, [cobra + snakeEye, h(6, 16.5, 10, 2.25)], { light: cobra, dark: snakeEye, darkStroke: coil }, snakeEye),
  animal('seahorse', 'kuda laut seahorse ocean fish marine ikan samudra air',
    seahorse, pony + pearl, { light: pony, dark: pearl }, pearl),
  animal('dolphin', 'lumba-lumba lumba lumba dolphin marine ocean mammal fins laut mamalia sirip',
    dolphin, dolphin + dolphinEye + diagonal(7.75, 12, 10, 10.25, .875),
    { light: dolphin, dark: fin + dolphinEye }, dolphinEye),
];
