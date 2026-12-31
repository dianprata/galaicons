import { c, r } from '../draw.mjs';

// Only the insert changes within each product family. Keep the outline and
// its tint on the same curved seam, with extra clearance around solid marks.
const shopper = 'M4 9.4Q4.3 6.5 7 6.9Q12 7.9 17 6.9Q19.7 6.5 20 9.4L20.75 16Q21.2 19.95 17 20.6Q12 21.4 7 20.6Q2.8 19.95 3.25 16Z';
const shoppingHandle = 'M8.25 7.08V6.35C8.25 1.45 15.75 1.45 15.75 6.35V7.08';
const fullShopper = 'M3 9.3Q3.4 5.55 7.25 6Q12 6.9 16.75 6Q20.6 5.55 21 9.3L21.75 15.9Q22.35 20.8 17.15 21.6Q12 22.4 6.85 21.6Q1.65 20.8 2.25 15.9Z';
const fullHandle = 'M7.25 8V6.35C7.25 .1 16.75 .1 16.75 6.35V8H14.75V6.35C14.75 2.75 9.25 2.75 9.25 6.35V8Z';
export const bagArt = (line, cut) => [shopper + shoppingHandle + line, [fullHandle, fullShopper + cut], shopper];

const trolley = 'M5.25 5.25Q12.5 6.85 19.75 5.25Q21.65 4.9 21.2 6.85L19.8 12.75Q19.3 15 17 15.45Q13 16.4 9 15.45Q7.05 15 6.75 13Z';
const fullTrolley = 'M2.5 1.75H3.35Q5.65 1.75 6.05 4.35Q12.5 5.85 19.55 4.25Q23 3.65 22.15 7.05L20.75 12.95Q20.15 15.85 17.2 16.45Q13 17.45 8.8 16.45Q6.2 15.9 5.75 13.2L4.1 4.5Q3.95 3.75 3.35 3.75H2.5A1 1 0 0 1 2.5 1.75Z';
export const cartArt = (line = '', cut = '') => [
  'M2.5 2.75H3.35Q4.75 2.75 5.05 4.35L5.25 5.25' + trolley + line,
  [fullTrolley + cut, c(9, 20.25, 1.875) + c(17.5, 20.25, 1.875)],
  trolley, c(9, 20, 1.5) + c(17.5, 20, 1.5),
];

const slip = 'M4.5 19.75V7Q4.5 2.75 8.75 2.75H15.25Q19.5 2.75 19.5 7V19.75Q19.5 22 17.7 20.75Q15.7 19.35 14 20.65Q12 22.15 10 20.65Q8.3 19.35 6.3 20.75Q4.5 22 4.5 19.75Z';
const fullSlip = 'M3.5 19.75V7Q3.5 1.75 8.75 1.75H15.25Q20.5 1.75 20.5 7V19.75Q20.5 23.65 17.15 21.6Q15.7 20.7 14.5 21.6Q12 23.25 9.5 21.6Q8.3 20.7 6.85 21.6Q3.5 23.65 3.5 19.75Z';
export const invoiceArt = (line, cut, ink = '') => [slip + line, fullSlip + cut, slip, ink];
export const receiptArt = (line, cut) => invoiceArt(
  'M8.5 7.75Q12 9.5 15.5 7.75' + line,
  'M9 6.85Q12 8.35 15 6.85C16.25 6.25 17.1 8.1 16 8.65Q12 10.7 8 8.65C6.9 8.1 7.75 6.25 9 6.85Z' + cut,
);

const band = 'M2.78 7.5Q12 9.5 21.22 7.5';
// The stripe trims the 4.9-unit corners at y=6.9. Keep the arc centres
// at (6.75, 8) and (17.25, 8), just as on the outlined card.
const fullBand = 'M1.975 6.9A4.9 4.9 0 0 1 6.75 3.1H17.25A4.9 4.9 0 0 1 22.025 6.9Q12 8.9 1.975 6.9Z';
const fullCard = 'M1.85 8.5Q12 10.5 22.15 8.5V16A4.9 4.9 0 0 1 17.25 20.9H6.75A4.9 4.9 0 0 1 1.85 16Z';
export const cardArt = (line, cut, ink = '') => [
  r(2.75, 4, 18.5, 16, 4) + band + line, [fullBand, fullCard + cut],
  band + 'A4 4 0 0 0 17.25 4H6.75A4 4 0 0 0 2.78 7.5Z', ink,
];
const flap = 'M3 10.5V7Q3 4.8 5.75 4.35L15.5 2.75Q18 2.35 18 5V6.96';
const purseBody = 'M3 9.5Q3 6.6 6 7Q12 8.1 18 7Q21 6.6 21 9.5V16Q21 21 16 21H8Q3 21 3 16Z';
const fullPurse = 'M2 9.5Q2 5.5 6.2 6Q12 7.1 17.8 6Q22 5.5 22 9.5V16Q22 22 16 22H8Q2 22 2 16Z';
export const walletArt = (line, cut) => [
  flap + purseBody + line, ['M3.75 4.5Q4 3.55 5.75 3.3L15.5 1.7Q19 1.15 19 4.15Q12 5.5 3.75 4.5Z', fullPurse + cut], purseBody,
];

// Same die for every coin. Keep the currency marks geometrically precise.
const coinFace = 'M12 2.75C17.8 2.75 21.25 6.2 21.25 12C21.25 17.65 17.5 21.25 12 21.25S2.75 17.65 2.75 12C2.75 6.2 6.2 2.75 12 2.75Z';
const fullCoin = 'M12 1.75C18.4 1.75 22.25 5.6 22.25 12C22.25 18.2 18.1 22.25 12 22.25S1.75 18.2 1.75 12C1.75 5.6 5.6 1.75 12 1.75Z';
export const coinArt = (glyph, cut, inset = '') => [
  coinFace + glyph, [fullCoin + cut, inset].filter(Boolean), coinFace,
];

export const tagShape = 'M3.1 7.3Q3 3 7.3 3.1L11 3.25Q13 3.25 14.5 4.75L19.6 9.85Q22.5 12.75 19.6 15.65L15.65 19.6Q12.75 22.5 9.85 19.6L4.75 14.5Q3.25 13 3.25 11Z';
export const fullTag = 'M2.1 7.3Q2 2 7.3 2.1L11 2.25Q13.5 2.25 15.2 4.05L20.3 9.15Q24 12.75 20.3 16.35L16.35 20.3Q12.75 24 9.15 20.3L4.05 15.2Q2.25 13.5 2.25 11Z';

const ticket = 'M3 9.25Q3 4.5 7 4.5H17Q21 4.5 21 9.25C17.75 9.25 17.75 14.75 21 14.75Q21 18.6 17.25 19.1Q12 20 6.75 19.1Q3 18.6 3 14.75C6.25 14.75 6.25 9.25 3 9.25Z';
const ticketFill = 'M2 9Q2 3.5 7 3.5H17Q22 3.5 22 9C18 9 18 15 22 15Q22 19.4 17.4 20.1Q12 21 6.6 20.1Q2 19.4 2 15C6 15 6 9 2 9Z';
export const ticketArt = (x, line = '', cut = '') => [
  ticket + 'M' + x + ' 4.5V7.25M' + x + ' 11V13M' + x + ' 16.75V19.45' + line,
  ticketFill + r(x - 1, 5, 2, 3.5, 1) + r(x - 1, 10.25, 2, 3.5, 1) + r(x - 1, 15.5, 2, 3.5, 1) + cut,
  ticket,
];

// Reflect the same softened line graph for losses.
const trend = 'M3 17.75L7.5 13.25Q9 11.75 10.5 13.25L11 13.75Q13 15.75 15 13.75L20.68 8.07';
const solidTrend = 'M2 16.75L6.5 12.25Q9 9.75 11.5 12.25L12 12.75Q13 13.75 14 12.75L17.75 9L15.25 9C13.5 9 13.5 6.25 15.25 6.25L20 6.25Q22.25 6.25 22.25 8.5L22.25 13.25C22.25 15 19.5 15 19.5 13.25L19.5 11.25L16 14.75Q13 17.75 10 14.75L9.5 14.25Q9 13.75 8.5 14.25L4 18.75C2.65 20.1 .65 18.1 2 16.75Z';
const reflect = d => d.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => x + ' ' + Number((24 - Number(y)).toFixed(2)));
export const trendArt = descending => {
  const [line, solid, tip] = [trend, solidTrend, 'M15 7.5L19.5 7.5Q21 7.5 21 9L21 13.5']
    .map(d => descending ? reflect(d) : d);
  return [line + tip, solid, line + 'V20Q12 22 3 20Z'];
};
