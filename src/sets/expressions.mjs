import { layeredIcon } from '../draw.mjs';
import { face, faceFill, eyes, smile, grin } from './shared-shapes.mjs';
import { favorite, plus, sign } from './controls-parts.mjs';
import { star } from './file-symbols.mjs';
import { diagonal, h } from './studio-common.mjs';

// Keep the same oval and baseline as smile, frown and the other expressions.
const expression = (id, words, ink, lines, cut) =>
  layeredIcon('face-' + id, 'emoji', 'face emoji emotion wajah ekspresi ' + words,
    face + lines, faceFill + ink + cut, { light: face, dark: ink, darkStroke: lines }, ink);
const pair = (symbol, scale, angle = 0) => [8.5, 15.5].map(x => sign(symbol, x, 9.5, scale, angle)[1]).join('');
const shades = 'M5.5 8.25Q12 7.5 18.5 8.25L18 10.75Q17.75 12.25 15.5 12Q13.75 12 13.25 10.25Q12 8.75 10.75 10.25Q10.25 12 8.5 12Q6.25 12.25 6 10.75Z';
const tear = 'M6.25 14.5L7.5 12.5L8.75 14.5C10.5 17.5 4.5 17.5 6.25 14.5Z';
const shiver = 'M8 15.5Q9 13.25 11 15.25Q12.5 17 13.75 15.5Q15.25 13.75 16.5 15.5';
const shiverFill = 'M7 15Q8.75 11.75 11.5 14.25Q12.5 15.5 13.25 14.5Q15.5 12.25 17.25 14.75a1 1 0 0 1-1.5 1.4Q15.25 15.5 14.5 16.25Q12.5 18.25 10.25 16Q9.5 15 8.875 16a1.065 1.065 0 0 1-1.875-1Z';
const kiss = 'M10.5 13.5Q14.5 12.75 12.25 15.25Q15.5 17.25 10.75 17.75';
const kissFill = 'M10.5 12.75C14.75 11.75 14.5 14.25 13.5 15.25C16 18.25 12.5 18.5 10.75 18.5a.875 .875 0 0 1 0-1.75Q13.5 16.75 11.75 16Q10.75 15.5 11.5 14.75Q12.25 14 10.75 14.5a.9 .9 0 0 1-.25-1.75Z';
const zipper = 'M7.25 15.25H16.75M9.25 13.75V16.75M12 13.75V16.75M14.75 13.75V16.75';
const zipCut = 'M7 14.5H8.25V13.75a.875 .875 0 0 1 1.75 0V14.5H11.125V13.75a.875 .875 0 0 1 1.75 0V14.5H14V13.75a.875 .875 0 0 1 1.75 0V14.5H17a.75 .75 0 0 1 0 1.5H15.75V16.75a.875 .875 0 0 1-1.75 0V16H12.875V16.75a.875 .875 0 0 1-1.75 0V16H10V16.75a.875 .875 0 0 1-1.75 0V16H7a.75 .75 0 0 1 0-1.5Z';
const tongue = 'M7.75 13.75Q12 14.75 16.25 13.75M9.75 14.125V15.75C9.75 19.5 14.25 19.5 14.25 15.75V14.125';
const tongueCut = 'M8 12.875Q12 13.875 16 12.875a.925 .925 0 0 1 .5 1.775L15 15V16C15 20.25 9 20.25 9 16V15L7.5 14.65a.925 .925 0 0 1 .5-1.775Z';
const blush = h(5.625, 13, 3, 1.75) + h(15.375, 13, 3, 1.75);
const closed = 'M7 10Q8.5 7.5 10 10M14 10Q15.5 7.5 17 10';
const closedCut = [6.25, 13.25].map(x =>
  'M' + x + ' 9.5q2.25-3.5 4.5 0a.9 .9 0 0 1-1.5 1q-.75-1.25-1.5 0a.9 .9 0 0 1-1.5-1Z').join('');

export default [
  expression('love', 'heart eyes heartwarming adore cinta jatuh hati suka mata', pair(favorite, .56), smile, grin),
  expression('star', 'starstruck amazed excited bintang kagum takjub', pair([star], .54), smile, grin),
  expression('cool', 'sunglasses chill beach keren santai kacamata hitam', shades, smile, grin),
  expression('cry', 'crying tears sad unhappy menangis sedih air mata', eyes + tear,
    'M10.5 16.5Q13.25 13 16 16.5', 'M9.875 16Q13.25 11.5 16.625 16a.85 .85 0 0 1-1.25 1.125Q13.25 14.25 11.125 17.125a.85 .85 0 0 1-1.25-1.125Z'),
  expression('dizzy', 'confounded sick exhausted pusing mabuk bingung', pair(plus, .59, 45), shiver, shiverFill),
  expression('confused', 'unsure doubt skeptical puzzled bingung ragu heran', eyes,
    'M9 16.5L15 14.25', diagonal(9, 16.5, 15, 14.25, 1)),
  expression('kiss', 'kissing love affection cium sayang ciuman', eyes, kiss, kissFill),
  expression('zipper', 'silent quiet mute secret diam rahasia tutup mulut', eyes, zipper, zipCut),
  expression('tongue', 'silly playful joke cheeky lidah lucu bercanda usil', eyes, tongue, tongueCut),
  expression('blush', 'cute shy happy smiling malu senang tersipu', blush, closed + 'M10 15.5Q12 17.75 14 15.5',
    closedCut + 'M9.375 16.25a.925 .925 0 0 1 1.25-1.375Q12 16.375 13.375 14.875a.925 .925 0 0 1 1.25 1.375Q12 19.125 9.375 16.25Z'),
];
