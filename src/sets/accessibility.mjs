import { c, layeredIcon, r } from '../draw.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';
import { minus, plus, sign } from './controls-parts.mjs';

const access = (group, id, words, ...art) =>
  layeredIcon(id, group, 'accessibility inclusive aksesibilitas inklusif ' + words, ...art);

const head = c(12, 4.75, 2.25);
const arms = 'M3.5 9Q12 11.75 20.5 9';
const legs = 'M12 10.375V13.75M7 21L12 13.75L17 21';
const person = 'M3.75 7.75Q12 10.25 20.25 7.75C22.5 7 23 10.25 21 10.75L14.25 12V13.75L18.25 20C19.375 22 16.75 23.25 15.5 21.5L12 16.5L8.5 21.5C7.25 23.25 4.625 22 5.75 20L9.75 13.75V12L3 10.75C1 10.25 1.5 7 3.75 7.75Z';

// Two six-dot cells. Raised dots remain distinct from empty cells in one colour.
const raised = [[3.25, 6], [3.25, 12], [15, 6], [15, 12], [15, 18], [20.75, 12]];
const blank = [[9, 6], [9, 12], [3.25, 18], [9, 18], [20.75, 6], [20.75, 18]];
const slash = 'M3 3L21 21';
const slashFill = diagonal(3, 3, 21, 21);
const outerEar = 'M5.25 10Q5.25 7.25 6.875 6.875M10.75 3Q12 2.75 13.25 3C18 3.75 20.25 8.5 17.5 13.25M15.25 15.25Q14 16.25 13.5 18.5C12.5 22.5 6.25 22.5 6.25 17';
const canal = 'M9 10.5Q9 9.5 9.5 9.5M12.5 12.5Q10.25 14 10.25 15.75';
const earParts = [
  'M4 10Q4 7.25 6.25 5L10.75 9.5Q6.5 11.5 6.5 15.25Q6.5 18.5 9.75 18.5C11.75 18.5 12.75 16.5 13.5 14.25L16.25 17.25Q14.25 22.25 10 22.25Q4 22.25 4 16Z',
  'M9 2.25C15.5-.25 22.75 6 18.25 14.25Z',
  'M8.5 15Q8.5 12 11.5 10.5L13 12Q10.75 13.25 10.75 15a1.125 1.125 0 0 1-2.25 0Z',
];
const loop = 'M2.9 9C2.9 .7 15.1 .7 15.1 9Q15.1 11.5 12.5 13.5Q11 15 10.25 18C9 23 3.75 21.5 3.75 17.5';
const inner = 'M7 9Q7 6.75 9 6.75C11.5 6.75 11.5 9.25 10 10.75L8.5 12.5';
const letterT = 'M14.5 15H21.5M18 15V21';
const earLoop = 'M2 9C2-.5 16-.5 16 9Q16 11.75 13.5 14Q12 15.5 11.25 18.25C10 23.5 2 23.5 2 17Z';
const loopFill = earLoop + 'M5.5 9a3.5 3.5 0 0 1 7 0Q12.5 10.5 11 12L9.25 13.75a1.125 1.125 0 0 1-1.5-1.625L9.5 10.25Q10.25 9.5 10.25 9a1.25 1.25 0 0 0-2.5 0a1.125 1.125 0 0 1-2.25 0Z';
const grip = diagonal(13.5, 9, 18, 3.5, 1.625);
const cane = 'M13.5 9L4.25 20.25';
const strap = 'M18 3.5C23.75 6.5 20 10.75 19 8.25Q18.25 6.5 18 3.5Z';
const tip = c(4.25, 20.25, 1.75);
const incline = 'M3 20.5L20.25 10.75Q21.25 10.25 21.25 11.5V19Q21.25 20.5 19.75 20.5Z';
const rail = 'M3 14.25V11.75Q3 10.5 4 10L17.5 2.75M10.5 6.5V10';

// The working dog's raised harness, hanging ear and feet are separate silhouettes.
const harness = 'M7 10V7Q7 4 10 4H12.5';
const dog = 'M4 10.5H12L13.5 6.75Q14 5.5 15.5 5.5H17Q18 5.5 18.5 6.5L19.5 8.5H21.5V10.5Q21.5 12.5 19.5 12.5H16V20.5H13V16H8L7 20.5H4Z';
const tail = 'M4 10.5Q2.5 9.75 2.5 7.5';
const dogFill = 'M2 8.25A1.125 1.125 0 0 1 4.25 8.25Q4.25 9.5 5.75 9.5H11.5L13 6Q13.75 4.5 15.5 4.5H17Q18.75 4.5 19.5 6L20.25 7.5H21.25Q22.5 7.5 22.5 9V10.5Q22.5 13.5 19.5 13.5H17V20Q17 21.75 15.25 21.75H13.75Q12 21.75 12 20V17H9L8.25 20.25Q8 21.75 6.5 21.75H4.75Q3 21.75 3 20V11Q2 10 2 8.25Z';
const ear = v(15.75, 7.25, 3.75, 1.75);
const visible = 'M6.75 6.75Q4 8 2.5 12C6 19 13 20 17.25 17.25M10.75 5Q17.25 4.5 21.5 12L20 14.25';
const pupil = 'M9 9A4.25 4.25 0 0 0 15 15';
const obscured = [
  'M6 5.75L8.5 8.25C4 14 10 20 15.75 15.5L18.25 18C11.25 22 4.5 18 1.75 12Q3 8.25 6 5.75Z',
  'M10 4.25Q17.75 3 22.25 12Q21.75 14 20.25 14.75Z', 'M10.25 10.25L13.75 13.75C11 15 9 12 10.25 10.25Z',
];
const hand = 'M7.75 13V6C7.75 3.75 11 3.75 11 6V4.25C11 2 14.25 2 14.25 4.25V6C14.25 3.75 17.5 3.75 17.5 6V8.5C17.5 6.25 20.75 6.25 20.75 8.5V14C20.75 23 10.75 23 7.5 18.5L3.5 13C2 10.75 4.75 9 6.25 11Z';
const fingers = 'M11 6V10.5M14.25 6V10.5M17.5 8.5V11.25';
const creases = [11, 14.25, 17.5].map((x, i) => v(x, i === 2 ? 7.75 : 5.5, i === 2 ? 4 : 5.25, 1.375)).join('');
const palm = 'M7.75 13Q12 10 15 15';
const stop = 'M3.25 3.25L20.75 20.75';
const trails = 'M8.5 4.5H16Q21.25 4.5 21.25 10Q21.25 12.5 19.75 14M3 10H10M6.25 15H15M3 20H10.75';
const reduced = [h(8, 4.5, 9, 2.5), h(1.75, 10, 7.25), h(5, 15, 9.75), h(1.75, 20, 10.25),
  'M16 3.25C22 3.25 24.5 10 21 14.5L19 12.5Q22.5 5.75 16 5.75Z'];

// Media accessibility marks. Each letter is a separate cutout on the filled badge.
const panel = r(2.5, 4.5, 19, 15, 4);
const label = (id, words, letters, holes) => access('media', id, words, panel + letters,
  r(1.5, 3.5, 21, 17, 5) + holes, { light: panel, darkStroke: letters });
const cc = [10, 18].map(x => 'M' + x + ' 9.5c-5-3-5 8 0 5').join('');
const ccCut = [10.5, 18.5].map(x => 'M' + x + ' 8.5c-7-4-7 11 0 7a1 1 0 0 0-1-1.75c-3 1.5-3-5 0-3.5a1 1 0 0 0 1-1.75Z').join('');
const ad = 'M6 15L8 9Q8.5 7.75 9 9L11 15M6.75 13.25H10.25M14.5 9V15C19.25 15 19.25 9 14.5 9Z';
const adCut = 'M5.25 14.75L7.5 8.75Q8.5 6.5 9.5 8.75L11.75 14.75a.925 .925 0 0 1-1.75 .625L9.5 14H7.5L7 15.375a.925 .925 0 0 1-1.75-.625ZM8 12.5H9L8.5 11ZM13.5 8C21 7.5 21 16.5 13.5 16ZM15.25 10.25V13.75C17.875 13.75 17.875 10.25 15.25 10.25Z';
const type = 'M2.75 7.75V5.5H12.25V7.75M7.5 5.5V18.5M5 18.5H10';
const typeFill = 'M1.75 8V5.5Q1.75 4.25 3 4.25H12Q13.25 4.25 13.25 5.5V8a1.25 1.25 0 0 1-2.5 0V6.75H8.875V17.25H10a1.25 1.25 0 0 1 0 2.5H5a1.25 1.25 0 0 1 0-2.5H6.125V6.75H4.25V8a1.25 1.25 0 0 1-2.5 0Z';
const sound = 'M14 12Q15.75 14.5 14 17M18 9.5Q22.5 14.5 18 19.5';
const soundFill = 'M13 12.75Q14.25 14.5 13 16.25a1.25 1.25 0 0 0 2 1.5Q17.5 14.5 15 11.25a1.25 1.25 0 0 0-2 1.5ZM17.125 10.25Q20.75 14.5 17.125 18.75a1.125 1.125 0 0 0 1.75 1.5Q24.125 14.5 18.875 8.75a1.125 1.125 0 0 0-1.75 1.5Z';
function textSize(id, words, symbol) {
  const [line, fill] = sign(symbol, 17.25, 14, .91);
  return access('design', 'text-' + id, 'font size type text huruf ukuran teks ' + words,
    type + line, [typeFill, fill], { light: typeFill, darkStroke: line });
}

export default [
  access('health', 'accessibility', 'person ability disability universal access akses disabilitas orang',
    head + arms + legs, [c(12, 4.25, 2.75), person], { light: head, darkStroke: arms + legs }),
  access('health', 'braille', 'dots touch blind reading letters titik sentuh baca huruf tunanetra',
    dots(raised, 1.25), dots(raised, 2.25) + dots(blank, 1), { light: dots(blank, 1.875), dark: dots(raised, 2.25) }, dots(blank, .875)),
  access('health', 'ear-off', 'deaf hearing mute ear disabled tuli tunarungu pendengaran telinga',
    outerEar + canal + slash, [...earParts, slashFill], { lightStroke: outerEar + canal, darkStroke: slash }),
  access('health', 'hearing-loop', 'assistive listen induction telecoil aid alat bantu dengar induksi pendengaran tunarungu',
    loop + inner + letterT, [loopFill, h(13.5, 15, 9, 2.25), v(18, 15, 7, 2.25)], { light: earLoop, darkStroke: inner + letterT }),
  access('health', 'white-cane', 'blind walking mobility stick tongkat putih jalan tunanetra',
    cane + strap, [diagonal(13.5, 9, 18, 3.5, 2), diagonal(13.5, 9, 4.25, 20.25), c(4.25, 20.25, 2), strap],
    { lightStroke: cane, dark: grip + tip, darkStroke: strap }, grip + tip),
  access('health', 'ramp', 'wheelchair slope entrance incline landai tanjakan jalur kursi roda',
    rail + incline, [incline, diagonal(3, 10.5, 17.5, 2.5), v(3, 10.25, 5), v(10.5, 6.5, 4)], { light: incline, darkStroke: rail }),
  access('animals', 'guide-dog', 'service animal assistance blind anjing pemandu bantuan tunanetra',
    dog + tail + 'M16 6V10' + harness, [dogFill + ear, h(6, 3.875, 6.5, 2.25), v(6.75, 3, 8, 2.25)],
    { light: dog, lightStroke: tail, darkStroke: harness, dark: ear }),
  access('health', 'low-vision', 'eye impaired sight blind penglihatan rendah mata rabun tunanetra',
    visible + pupil + slash, [...obscured, slashFill], { lightStroke: visible + pupil, darkStroke: slash }),
  access('general', 'hand', 'palm stop raise gesture touch tangan telapak berhenti angkat sentuh',
    hand + fingers, hand + creases, { light: hand, darkStroke: fingers + palm }),
  access('general', 'reduced-motion', 'animation movement disable reduce gerakan animasi kurangi nonaktif',
    trails + stop, [...reduced, slashFill], { lightStroke: trails, darkStroke: stop }),
  label('closed-captions', 'cc subtitle text video caption takarir teks terjemahan tunarungu', cc, ccCut),
  label('audio-description', 'ad narration voice visual deskripsi audio narasi suara tunanetra', ad, adCut),
  access('audio', 'text-to-speech', 'tts voice read aloud screen reader teks ke suara baca nyaring pembaca layar',
    type + sound, [typeFill, soundFill], { light: typeFill, darkStroke: sound }),
  textSize('increase', 'large bigger zoom in perbesar tambah besar', plus),
  textSize('decrease', 'small smaller zoom out perkecil kecil kurangi', minus),
];
