import { c, r } from '../draw.mjs';

// Keep the silhouette and inset spacing consistent across every device variant.
export const screen = 'M2.5 7.25Q2.5 3 6.75 3H17.25Q21.5 3 21.5 7.25V12Q21.5 15.75 18 16.5Q12 17.75 6 16.5Q2.5 15.75 2.5 12Z';
export const shield = 'M10.5 3Q12 2.25 13.5 3Q16 4.25 18.5 4.75Q20.25 5 20.25 7V10Q20.25 17 13.5 21Q12 21.75 10.5 21Q3.75 17 3.75 10V7Q3.75 5 5.5 4.75Q8 4.25 10.5 3Z';
export const laptop = 'M5 15V8Q5 4 9 4H15Q19 4 19 8V15';
export const laptopBase = 'M3.5 15Q2 15 2.75 16.5L3.5 18.25Q4 19.5 6 19.75Q12 20.75 18 19.75Q20 19.5 20.5 18.25L21.25 16.5Q22 15 20.5 15Z';

export const screenFill =
  'M1.5 7.25Q1.5 2 6.75 2H17.25Q22.5 2 22.5 7.25V12Q22.5 16.5 18.25 17.5Q12 18.75 5.75 17.5Q1.5 16.5 1.5 12Z';
export const shieldFill =
  'M10 2.1Q12 1.1 14 2.1Q16.25 3.25 18.75 3.75Q21.25 4.25 21.25 7V10Q21.25 17.75 14 21.85Q12 22.85 10 21.85Q2.75 17.75 2.75 10V7Q2.75 4.25 5.25 3.75Q7.75 3.25 10 2.1Z';

export const laptopFill = 'M4 13.5V8Q4 3 9 3H15Q20 3 20 8V13.5Q20 14.75 18.75 14.75H5.25Q4 14.75 4 13.5Z';
export const laptopBaseFill =
  'M3 16.5H9Q10 16.5 10.5 17.25Q12 18.75 13.5 17.25Q14 16.5 15 16.5H21Q23 16.5 22 18.5Q21 20.5 18 20.75Q12 21.75 6 20.75Q3 20.5 2 18.5Q1 16.5 3 16.5Z';

export const handsetFrame = r(5.5, 2.5, 13, 19, 4.5);
export const handsetFrameFill = r(4.5, 1.5, 15, 21, 5.5);
export const speakerSlot = 'M10 4Q12 4.75 14 4a1 1 0 0 1 .5 2Q12 7 9.5 6a1 1 0 0 1 .5-2Z';

export const browserFrame = r(2.5, 3, 19, 18, 4.25);
export const browserFill = r(1.5, 2, 21, 20, 5.25);
export const browserSeam = 'M2.5 7.5Q12 9.25 21.5 7.5';
export const browserTop = 'M2.5 7.5V7.25A4.25 4.25 0 0 1 6.75 3H17.25A4.25 4.25 0 0 1 21.5 7.25V7.5Q12 9.25 2.5 7.5Z';
export const browserDots = c(6.75, 5.5, 0.875) + c(10, 5.625, 0.875);
