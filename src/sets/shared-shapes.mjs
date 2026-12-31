// Families shared by the original drawings and the later variants.
import { c, r } from '../draw.mjs';

// Split panels keep the outer frame's corners and use a smaller radius
// along the gaps. Radii start at the top left and run clockwise.
export function panel(x, y, width, height, tl, tr = tl, br = tl, bl = tl) {
  const right = x + width;
  const bottom = y + height;
  const coord = value => +value.toFixed(3);
  const arc = (radius, x, y) => `A${radius} ${radius} 0 0 1 ${coord(x)} ${coord(y)}`;
  return `M${coord(x + tl)} ${y}H${coord(right - tr)}` + arc(tr, right, y + tr) +
    `V${coord(bottom - br)}` + arc(br, right - br, bottom) +
    `H${coord(x + bl)}` + arc(bl, x, bottom - bl) +
    `V${coord(y + tl)}` + arc(tl, x + tl, y) + 'Z';
}

// The first four contours of each scan outline also form its Two-tone frame.
export const scanFrame = 'M3 8V6.48Q3 3 6.48 3H8M16 3H17.52Q21 3 21 6.48V8M21 16V17.52Q21 21 17.52 21H16M8 21H6.48Q3 21 3 17.52V16';
export const scanCorners = [
  'M2 8V6.48Q2 2 6.48 2H8A1 1 0 0 1 8 4H6.48Q4 4 4 6.48V8A1 1 0 0 1 2 8Z',
  'M16 2H17.52Q22 2 22 6.48V8A1 1 0 0 1 20 8V6.48Q20 4 17.52 4H16A1 1 0 0 1 16 2Z',
  'M22 16V17.52Q22 22 17.52 22H16A1 1 0 0 1 16 20H17.52Q20 20 20 17.52V16A1 1 0 0 1 22 16Z',
  'M8 22H6.48Q2 22 2 17.52V16A1 1 0 0 1 4 16V17.52Q4 20 6.48 20H8A1 1 0 0 1 8 22Z',
];
export const scanFrameFill = scanCorners.join('');

export const avatar = c(8.5, 7.25, 3.75);
export const bust =
  'M2.5 18.1C3.45 12.4 13.55 12.4 14.5 18.1C15.25 22.4 1.75 22.4 2.5 18.1Z';
export const avatarFill = c(8.5, 7.25, 4.5) +
  'M1.65 18C2.7 11 14.3 11 15.35 18C16.25 23.65 .75 23.65 1.65 18Z';

// A softer rectangle with a low, shallow arc along the bottom.
export const envelope =
  'M3 9Q3 4.25 7.75 4.25H16.25Q21 4.25 21 9V15Q21 19 17 19.75Q12 20.6 7 19.75Q3 19 3 15Z';
export const envelopeFill =
  'M2 9Q2 3.25 7.75 3.25H16.25Q22 3.25 22 9V15Q22 19.9 17 20.75Q12 21.6 7 20.75Q2 19.9 2 15Z';

export const handset =
  'M3 7.5C3 4.5 6 1.5 8.1 4.05L10 6.6Q11 8 9.75 9.5L8.9 10.5Q10.25 13.75 13.5 15.1L14.5 14.25Q16 13 17.4 14L19.95 15.9C22.5 18 19.5 21 16.5 21C10.7 21 3 13.3 3 7.5Z';
export const handsetFill =
  'M2 7.5C2 3.4 6.35 .35 8.9 3.45L10.8 6Q12.25 8 10.5 10.15L10.1 10.65Q11.1 12.9 13.35 13.9L13.85 13.5Q16 11.75 18 13.2L20.55 15.1C23.65 17.65 20.6 22 16.5 22C10 22 2 14 2 7.5Z';

// The eyes follow the tall oval proportions of the flower mark.
export const face = 'M12 2.75C17.55 2.75 21.25 6.6 21.25 12C21.25 17.65 17.4 21.25 12 21.25S2.75 17.65 2.75 12C2.75 6.6 6.45 2.75 12 2.75Z';
const upperRight = 'M12 1.85C18.15 1.85 22.15 6 22.15 12';
const chin = 'C22.15 18.2 17.95 22.15 12 22.15S1.85 18.2 1.85 12';
const upperLeft = 'C1.85 6 5.85 1.85 12 1.85Z';
export const faceFill = upperRight + chin + upperLeft;
// Light cheeks frame the face without covering the eye or tongue cutouts.
export const cheeks = 'M22.15 12' + chin + 'C6.25 8 5.75 20.5 12 20.5C18.25 20.5 17.75 8 22.15 12Z';
export const faceCenter = upperRight + 'C17.75 12 19.75 22.15 12 22.15C4.25 22.15 6.25 12 1.85 12' + upperLeft;
export const leftEye = r(7.25, 7.5, 2.5, 4, 1.25);
export const eyes = leftEye + r(14.25, 7.5, 2.5, 4, 1.25);
export const smile = 'M8.25 14.25Q12 18.75 15.75 14.25';
export const grin = 'M7.45 14.95C6.55 13.75 8.1 12.5 9.05 13.55Q12 17.25 14.95 13.55C15.9 12.5 17.45 13.75 16.55 14.95Q12 20.55 7.45 14.95Z';

export const bin = 'M5 6.75L5.75 16.75Q6 20.25 9 20.75Q12 21.5 15 20.75Q18 20.25 18.25 16.75L19 6.75Q12 8.25 5 6.75Z';
export const binLid = 'M2.77 6.5L5 6.75M19 6.75L21.23 6.5M8.5 7.27V4.884A2.134 2.134 0 0 1 10.634 2.75H13.366A2.134 2.134 0 0 1 15.5 4.884V7.27';
export const binTopFill = [
  'M3.25 4.5Q12 6 20.75 4.5a1.125 1.125 0 0 1 .5 2.2Q12 8.25 2.75 6.7a1.125 1.125 0 0 1 .5-2.2Z',
  panel(7.6, 1.85, 8.8, 4.65, 3.034, 3.034, 1, 1),
];
export const binFill = 'M6 8.5Q12 9.5 18 8.5Q20 8.25 19.75 10.25L19.25 17.25Q19 21 15.5 21.5Q12 22.5 8.5 21.5Q5 21 4.75 17.25L4.25 10.25Q4 8.25 6 8.5Z';

export const paper =
  'M4 7Q4 2.75 8.25 2.75H12.5Q13.6 2.75 14.4 3.55L19.2 8.35Q20 9.15 20 10.25V16.5Q20 20 16.4 20.75Q12 21.75 7.6 20.75Q4 20 4 16.5Z';
export const fold = 'M13 2.8V6Q13 9.25 16.25 9.25H19.75';
const sheetTop = 'M3 7Q3 1.75 8.25 1.75';
const sheetBase = 'V16.5Q21 20.85 16.6 21.75Q12 22.75 7.4 21.75Q3 20.85 3 16.5Z';
export const sheet = sheetTop + 'H12V6Q12 10.25 16.25 10.25H21' + sheetBase;
export const corner = 'M14 2V6Q14 8.25 16.25 8.25H20.25Z';
// Both layers share the diagonal so the corner meets the page without a gap.
const bevel = 'Q14.15 1.75 15 2.6L20.15 7.75Q21 8.6 21 9.75';
export const sheetTone = sheetTop + 'H13' + bevel + sheetBase;
export const cornerTone = 'M13 1.75' + bevel + 'H16.25Q13 9.75 13 6Z';

export const clip = 'M8 4.5Q8 2.75 9.75 2.75H14.25Q16 2.75 16 4.5V5Q16 6.7 14.25 7Q12 7.5 9.75 7Q8 6.7 8 5Z';
export const board = 'M8 4.75Q4.25 4.75 4.25 9V17Q4.25 20.25 7.5 20.75Q12 21.75 16.5 20.75Q19.75 20.25 19.75 17V9Q19.75 4.75 16 4.75';
const boardBase = 'V17Q20.75 21 16.75 21.75Q12 22.75 7.25 21.75Q3.25 21 3.25 17V9';
export const boardFill = 'M7 3.85V5.5Q7 8.85 12 8.85Q17 8.85 17 5.5V3.85Q20.75 4.25 20.75 9' + boardBase + 'Q3.25 4.25 7 3.85Z';
export const clipboardBack = 'M16 3.85Q20.75 3.85 20.75 9' + boardBase + 'Q3.25 3.85 8 3.85Z';
export const boardTone = board + 'V5Q16 6.7 14.25 7Q12 7.5 9.75 7Q8 6.7 8 5Z';

export const puff =
  'M6.5 19.25C1.35 18.25 1.35 10.5 6 9.5C7.1 1.35 16.9 1.35 18 9.5C22.65 10.5 22.65 18.25 17.5 19.25Q12 20.9 6.5 19.25Z';
const crown = 'C6.85 .25 17.15 .25 18.8 8.65';
const cloudWithTop = top => 'M6.25 20.25C.35 19.05 0 10.25 5.2 8.65' + top +
  'C24 10.25 23.65 19.05 17.75 20.25Q12 21.9 6.25 20.25Z';
export const solidPuff = cloudWithTop(crown);
export const cloudCrown = 'M5.2 8.65' + crown + 'C16.75 9.35 15.5 7 12 7C8.5 7 7.25 9.35 5.2 8.65Z';
export const cloudBase = cloudWithTop('Q12 3.9 18.8 8.65');

export const cylinder = 'M3.75 6.5C3.75 1.75 20.25 1.75 20.25 6.5V16.5C20.25 22.5 3.75 22.5 3.75 16.5Z';
export const seam = 'M3.75 6.5C3.75 11.25 20.25 11.25 20.25 6.5';
export const lid = 'M2.75 6C2.75 1 21.25 1 21.25 6S2.75 11 2.75 6Z';
const drumBase = 'V16.5C21.25 23.9 2.75 23.9 2.75 16.5Z';
export const drum = 'M2.75 9Q12 14.65 21.25 9' + drumBase;
export const drumTone = 'M2.75 6H21.25' + drumBase;
