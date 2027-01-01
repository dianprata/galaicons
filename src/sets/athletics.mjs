import { c, layeredIcon, r } from '../draw.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const sport = (id, words, ...art) => layeredIcon(id, 'sports', words, ...art);

// A narrow oval on a long, thin shaft distinguishes this from the tennis racket.
const head = 'M10.75 13.25C6.5 9 15 0 20 4C24 9 15 17.5 10.75 13.25Z';
const stringCutout = 'M12.1 7.65A.92 .92 0 0 1 13.4 6.35L14.875 7.825L16.35 6.35A.92 .92 0 0 1 17.65 7.65L16.175 9.125L17.65 10.6A.92 .92 0 0 1 16.35 11.9L14.875 10.425L13.4 11.9A.92 .92 0 0 1 12.1 10.6L13.575 9.125Z';
const strings = 'M12.75 7L17 11.25M12.75 11.25L17 7';
const frame = 'M10 14C4 8 15.25 -2.25 20.75 3.25C26.25 8.75 16 20 10 14Z';
const shaft = 'M10.75 13.25L7 17';
const grip = 'M2.875 19L6.25 15.625L8.375 17.75L5 21.125Q4.125 22 3.25 21.125L2.875 20.75Q2 19.875 2.875 19Z';
const board = r(2.5, 3, 19, 10.5, 2.75);
const rim = 'M6.5 10.5H17.5';
const net = 'M6 13.5L8 20Q8.25 21 9.25 21H14.75Q15.75 21 16 20L18 13.5M8.5 13.5L15 21M15.5 13.5L9 21';
const netFill = 'M5.75 15.5H9.5L12 18.5L14.5 15.5H18.25L17 20.5Q16.625 22 14.875 22H9.125Q7.375 22 7 20.5Z';
const glove = 'M7 11.5V5.75C7 3.25 10.5 3.25 10.5 5.75V4.125C10.5 1.5 14 1.5 14 4.125V5.25C14 2.75 17.5 2.75 17.5 5.25V7C17.5 4.5 21 4.5 21 7V12Q21 15 18.5 17.5H8.5L3 11.75C1.25 9.75 3.5 7.25 5.5 9Z';
const fingers = 'M10.5 5.75V9M14 5.25V9M17.5 7V10';
const palm = 'M6.25 9V5.75Q6.25 2.5 9 2.875V9C9 10.25 10.75 10.25 10.75 9V2Q11.75 .875 13.25 2V9C13.25 10.25 15 10.25 15 9V2.75Q17 2.625 17.5 4.375V10C17.5 11.25 19.25 11.25 19.25 10V4.75Q21.875 4.75 21.875 7.25V12Q21.875 15 19.25 17H8L2.25 11.625C.375 9.375 3 6.5 5 8Z';
const cuff = r(8.25, 17.5, 10.5, 4, 1.25);
const posts = 'M4.5 2.75V14.5H19.5V2.75';
const pads = r(3, 14.5, 3, 6.75, 1.375) + r(18, 14.5, 3, 6.75, 1.375);
const ball = 'M10.75 4.75Q12 3.25 13.25 4.75Q16.25 8 13.25 11.25Q12 12.75 10.75 11.25Q7.75 8 10.75 4.75Z';
const blade = 'M7.75 11.25L15.75 3.25Q17.125 1.875 18.5 3.25L20.75 5.5Q22.125 6.875 20.75 8.25L12.75 16.25Q11.75 17.25 10.75 16.25L7.75 13.25Q6.75 12.25 7.75 11.25Z';
const spine = 'M10 11.25L12.75 14';
const handle = 'M9.25 14.75L3 21';
const face = 'M4.5 10Q4.5 2.5 12 2.5Q19.5 2.5 19.5 10Q19.5 17.5 12 17.5Q4.5 17.5 4.5 10Z';
const bib = 'M5.25 13.75L4.25 17.25Q4 18.5 5 19L10.75 21.25Q12 21.75 13.25 21.25L19 19Q20 18.5 19.75 17.25L18.75 13.75';
const bibFill = 'M4 15Q6.25 19 12 19Q17.75 19 20 15L21 17.5Q21.5 19 20 19.75L13.5 22Q12 22.5 10.5 22L4 19.75Q2.5 19 3 17.5Z';
const mesh = dots([[10, 6.5], [14, 6.5], [8, 10], [12, 10], [16, 10], [10, 13.5], [14, 13.5]], 1.125);
const jacket = 'M8 3H16Q17.25 3 18 4.5L21.5 12.5L18.75 14L16.75 10L18 20Q18.25 21.25 17 21.25H7Q5.75 21.25 6 20L7.25 10L5.25 14L2.5 12.5L6 4.5Q6.75 3 8 3Z';
const lapel = 'M8 3L12 8.5M16 3L8 14';
const belt = 'M6.75 14H17.25M12 14L10 17.75M12 14L14.5 17.25';
const coat = 'M6.875 2.5Q5.75 2.5 5 4.25L1.75 12.25Q1.25 13.5 2.5 14L4.75 15L6.25 11.5L6.125 13H7.75L10.875 8.625ZM17.125 2.5Q18.25 2.5 19 4.25L22.25 12.25Q22.75 13.5 21.5 14L19.25 15L17.75 11.5L17.875 13H10.25Z';
const collar = 'M9 2H15L12 6.375Z';
const skirt = 'M6 15H10.5L9 17.25Q8.625 19.25 10.625 18.5L12 16.375L13.375 18.5Q15.375 19.25 15 17.25L13.5 15H18L18.875 20.75Q19 22 17.5 22H6.5Q5 22 5.125 20.75Z';
const bag = r(6.5, 7.5, 11, 14, 3.25);
const chain = 'M7.75 8L12 4L16.25 8M12 4V2.5';
const bands = 'M6.5 11H17.5M6.5 18H17.5';

// Both skates are built on the same high-top boot.
const boot = 'M4 4.25Q4 2.75 5.5 2.75H10Q11.25 2.75 11.5 4L12.5 8Q13 10 15.5 10.5L18.5 11Q21 11.5 21 14Q21 15.5 19.25 15.5H5.5Q4 15.5 4 14Z';
const laces = 'M9 6.5H12M10 10H13.75';
const bootFill = 'M3 4.25Q3 1.875 5.5 1.875H10Q12 1.875 12.5 4L12.75 5.5H9Q7 6.5 9 7.5H13.375L14 9H10Q8 10 10 11H15L18.875 11.5Q22 12 22 14.5Q22 16 19.25 16H5.5Q3 16 3 14Z';
const runners = 'M7.5 15.5V20.5M16 15.5V20.5M3 20.5H18Q20.5 20.5 21.5 18.25';
const wheels = c(7, 18.75, 2.75) + c(17, 18.75, 2.75);
const mask = 'M3 8Q3 6 5 6H14Q16 6 16 8V12.5Q16 15 13.5 15H12.75Q11.25 15 10.75 13.75Q9.5 11.25 8.25 13.75Q7.75 15 6.25 15H5.5Q3 15 3 12.5Z';
const snorkel = 'M20.5 3V15Q20.5 20 15.5 20H12Q9.5 20 9.5 17.5M18.75 6.5H21.5';
const fins = 'M5 19L2.75 5Q2.5 3.25 4 3.5L6.75 4L9.5 3Q11 2.5 10.875 4.25L10 18.5C9.875 22 5.5 22.25 5 19ZM19 19L21.25 5Q21.5 3.25 20 3.5L17.25 4L14.5 3Q13 2.5 13.125 4.25L14 18.5C14.125 22 18.5 22.25 19 19Z';
const sockets = 'M4.25 14.5Q7.25 11.5 10.25 14M19.75 14.5Q16.75 11.5 13.75 14';
const ridges = 'M7 7.25L7.25 10M17 7.25L16.75 10';
const clip = 'M10.75 20.25C6.25 23.75 .25 17.75 3.75 13.25L10.75 4.75C16.25 -1.875 25.875 7.75 19.25 13.25Z';
const opening = 'M8.75 17.75C7.125 19 5 16.875 6.25 15.25L13.25 6.75C16 3.5 20.5 8 17.25 10.75Z';
const sleeve = 'M10.5 15.625L15.75 11.375L19.25 15.5L14 19.75Z';
const gated = 'M10 20.875C5.25 23.75 .25 17.75 3.75 13.25L10.75 4.75C16.25 -1.875 25.875 7.75 19.25 13.25L16 9.75C17 7 15 6 13 8.25L7 15.5C5.5 17.5 7 19.25 9 17.5L11.875 19.375Z';
const deck = r(2.5, 16.5, 19, 4.75, 2.25);
const consoleTop = 'M5 3H9Q10 3 11 4L13.5 6.5Q14.5 7.5 13 7.5H5.25Q4 7.5 4 6.25V4Q4 3 5 3Z';
const rail = 'M6.5 7.5L9 16.5M7.5 11H17Q19 11 19 9';
const bike = 'M7 10L5.25 4H2.75M18 13L20.5 5Q21.25 2.75 19.25 2.75H16M4.25 21H20.5M7.5 18L6 21M17.5 18L19 21';
const flywheel = 'M8 18C2.5 18 2.5 8.5 8.5 9.75L17 11.5C21.25 12.25 21 18 17 18Z';
const pedal = 'M8 14L12.75 7H15.25';
const hub = c(8, 14, 1.25);

export default [
  sport('badminton-racket', 'raket bulu tangkis bulutangkis badminton racquet shuttlecock court kok olahraga lapangan',
    head + shaft + grip + strings,
    [frame + stringCutout, diagonal(10.75, 13.25, 6.5, 17.5, 1), diagonal(6.75, 17.25, 3.75, 20.25, 2)],
    { light: head, dark: grip, darkStroke: shaft + strings }),
  sport('basketball-hoop', 'ring basket basketball backboard net basket ball rim bola papan jaring keranjang',
    board + rim + net, [r(1.5, 2, 21, 11.75, 3.25) + h(5, 10.5, 14, 2.25), netFill],
    { light: board, darkStroke: rim + net }),
  sport('goalkeeper-gloves', 'sarung tangan kiper goalkeeper gloves soccer football keeper catch sepak bola tangkap',
    glove + fingers + cuff, [palm, r(7.5, 18.75, 12, 3.75, 1.25)],
    { light: glove, dark: cuff, darkStroke: fingers }),
  sport('rugby-posts', 'tiang gawang rugbi goal posts rugby football field kick skor lapangan tendangan',
    posts + pads + ball,
    [v(4.5, 1.75, 13, 2.5), v(19.5, 1.75, 13, 2.5), h(4.5, 14.5, 15), v(4.5, 13.5, 8.75, 4), v(19.5, 13.5, 8.75, 4), ball],
    { lightStroke: posts, dark: pads + ball }),
  sport('cricket-bat', 'pemukul kriket cricket bat ball wicket sports bola tongkat olahraga',
    blade + spine + handle + c(18.5, 19, 2.5), [blade + diagonal(9.75, 11.625, 12.375, 14.25, .875), diagonal(9.25, 14.75, 3, 21, 1.5), c(18.5, 19, 3)],
    { light: blade, dark: c(18.5, 19, 2.625), darkStroke: spine + handle }),
  sport('fencing-mask', 'masker anggar fencing face mask helmet protection sword safety pelindung wajah pedang',
    face + bib, face + mesh + bibFill, { light: face, dark: bibFill + mesh }, mesh),
  sport('martial-arts-uniform', 'seragam bela diri martial arts karate gi judo taekwondo dojo belt kimono sabuk latihan',
    jacket + belt + lapel, coat + skirt + collar,
    { light: jacket, darkStroke: lapel + belt }),
  sport('punching-bag', 'samsak tinju punching bag boxing training gym kickboxing sasak latihan pukul',
    bag + chain + bands,
    [diagonal(7, 8, 12, 3.5), diagonal(17, 8, 12, 3.5), v(12, 1.5, 3), r(5.5, 7, 13, 15.25, 3.75) + h(7.25, 11, 9.5, 2) + h(7.25, 18, 9.5, 2)],
    { light: bag, darkStroke: chain + bands }),
  sport('ice-skate', 'sepatu seluncur es figure skating ice rink winter blade hockey olahraga musim dingin hoki',
    boot + laces + runners,
    [bootFill, v(7.5, 15, 6), v(16, 15, 6), 'M3 19.25H18Q19 19.25 20.25 17.75Q22.75 17 22 19.25Q20.75 21.75 18 21.75H3Q.5 20.5 3 19.25Z'],
    { light: boot, darkStroke: laces + runners }),
  sport('roller-skate', 'sepatu roda roller skate derby wheels skating olahraga meluncur',
    boot + laces + wheels, bootFill + c(7, 19.5, 3) + c(17, 19.5, 3),
    { light: boot, dark: wheels, darkStroke: laces }),
  sport('diving-mask', 'masker selam scuba snorkeling underwater goggles ocean swimming kacamata renang laut bawah air',
    mask + snorkel + 'M6 10.25L7.25 9', [mask + diagonal(6, 10.5, 7.5, 9, .975), v(20.5, 2, 14.25), h(18.25, 6.5, 4.25, 2.25),
      'M19.25 14V15Q19.25 18.75 15.5 18.75H12Q10.75 18.75 10.75 17.5C10.75 16 8.25 16 8.25 17.5Q8.25 21.25 12 21.25H15.5Q21.75 21.25 21.75 15V14Z'],
    { light: mask, darkStroke: snorkel + 'M6 10.25L7.25 9' }),
  sport('swim-fins', 'kaki katak swimming fins flippers diving scuba snorkeling selam sirip renang',
    fins + ridges + sockets,
    fins + v(7, 6.5, 4.75, 2) + v(17, 6.5, 4.75, 2) + r(5.875, 14, 3, 4.75, 1.5) + r(15.125, 14, 3, 4.75, 1.5),
    { light: fins, darkStroke: sockets + ridges }),
  sport('climbing-carabiner', 'karabiner panjat climbing carabiner hook safety rope clip kait tali pendakian pengaman',
    clip + opening + sleeve, gated + sleeve,
    { light: clip + opening, dark: sleeve }),
  sport('treadmill', 'mesin lari treadmill running walking cardio gym workout latihan olahraga jalan',
    deck + consoleTop + rail, [r(1.5, 15.75, 21, 6.25, 3) + h(5, 18.875, 14, 2), diagonal(6.25, 6, 9.25, 16), consoleTop, h(7, 11, 12), diagonal(18, 11, 19.25, 9)],
    { light: deck, dark: consoleTop, darkStroke: rail }),
  sport('exercise-bike', 'sepeda statis exercise bike cycling stationary fitness cardio gym spinning latihan kayuh pedal',
    bike + flywheel + pedal, [flywheel + hub, diagonal(6.75, 10, 5.25, 4), h(2, 4, 5.5), h(3.25, 21, 18.25), diagonal(7.5, 17, 6, 21), diagonal(17.5, 17, 19, 21),
      diagonal(17.75, 13.5, 20.5, 3.25), h(15, 3.25, 6.5), diagonal(10, 10.5, 13, 7), h(12, 7, 4.25)],
    { light: flywheel, darkStroke: bike + pedal, dark: hub }, hub),
];
