import { c, layeredIcon } from '../draw.mjs';
import { diagonal } from './studio-common.mjs';

const maps = (id, ...parts) => layeredIcon(id, 'maps', ...parts);
const slash = 'M3 3L21 21';
const points = c(5.25, 18.5, 2.75) + c(18.75, 5.5, 2.75);
const pointsFill = c(5.25, 18.5, 3.75) + c(18.75, 5.5, 3.75);
const broken = 'M16 5.5H10.75M17.5 18.5C22.25 18.5 22.25 12 17.5 12H17' +
  'M8 18.5H13M7 12H6.5C1.75 12 1.75 5.5 6.5 5.5';
// Each cut follows the slash at a four-unit difference between x and y.
const brokenFill = 'M6 13.2A4.5 4.5 0 0 1 2.235 6.235L4.015 8.015A2.1 2.1 0 0 0 6 10.8H6.3a1.2 1.2 0 0 1 0 2.4Z' +
  'M8.25 4.25H16.25V6.75H10.75ZM7.75 17.25H13.25L15.75 19.75H7.75Z' +
  'M18 10.8A4.5 4.5 0 0 1 21.765 17.765L19.985 15.985A2.1 2.1 0 0 0 18 13.2H17.7a1.2 1.2 0 0 1 0-2.4Z';
const alternate = 'M5.25 15.75V10Q5.25 5.5 9.75 5.5H16';
const alternateFill = 'M4 16V10Q4 4.25 9.75 4.25H16V6.75H9.75Q6.5 6.75 6.5 10V16Z';
const dashes = 'M12 18.5H13M17 18Q18 17.5 18.5 16.5M18.75 12.75V12';
const dashesFill = [c(12.5, 18.5, 1.5), c(17.75, 17.5, 1.5), c(18.75, 12.5, 1.5)];

// Mirror both the road sign and its cutout using absolute pairs.
const flip = d => d.replace(/([-.\d]+) ([-.\d]+)/g, (_, x, y) => (24 - Number(x)) + ' ' + y);
const plaque = 'M10 3.5Q12 1.5 14 3.5L20.5 10Q22.5 12 20.5 14L14 20.5Q12 22.5 10 20.5L3.5 14Q1.5 12 3.5 10Z';
const plaqueFill = 'M9.75 2.5Q12 .25 14.25 2.5L21.5 9.75Q23.75 12 21.5 14.25L14.25 21.5Q12 23.75 9.75 21.5L2.5 14.25Q.25 12 2.5 9.75Z';
const turn = 'M10 15L10 12.5Q10 11 11.5 11L16 11M13.5 8.5L16 11L13.5 13.5';
const turnFill = 'M8.75 15L8.75 12.75Q8.75 10 11.5 10L13.5 10L12.5 9C11.5 8 13 6.5 14 7.5L16.75 10.25Q17.5 11 16.75 11.75' +
  'L14 14.5C13 15.5 11.5 14 12.5 13L13.5 12L11.5 12Q11 12 11 12.75L11 15C11 16.5 8.75 16.5 8.75 15Z';

const minor = 'M12 16Q12 12 10 10L4.5 4.5';
const minorFill = 'M10.75 16Q10.75 12.75 9 11L3.5 5.5C2.25 4.25 4.25 2.25 5.5 3.5L11 9Q13.25 11.25 13.25 16Z';
const main = 'M12 21L12 15Q12 12.5 14 10.5L20 4.5M14.5 4.5L20 4.5L20 10';
const mainFill = 'M10.5 21L10.5 15Q10.5 11.75 13 9.25L16.5 5.75L14.5 5.75C12.5 5.75 12.5 3 14.5 3L20 3Q21.5 3 21.5 4.5' +
  'L21.5 10C21.5 12 18.5 12 18.5 10L18.5 8L15.25 11.25Q13.5 13 13.5 15L13.5 21C13.5 23 10.5 23 10.5 21Z';
const rotor = 'M12 18a6 6 0 1 1 6-6';
const rotorFill = 'M12 19.5A7.5 7.5 0 1 1 19.5 12a1.5 1.5 0 0 1-3 0A4.5 4.5 0 1 0 12 16.5Z';
const exits = 'M12 21.5V18M2.5 12H6M12 2.5V6';
const turnHead = 'M15.5 10L18 12.5L20.5 10';
const rampFill = 'M10.5 21L10.5 18H13.5V21a1.5 1.5 0 0 1-3 0ZM3 10.5H6V13.5H3a1.5 1.5 0 0 1 0-3ZM10.5 3a1.5 1.5 0 0 1 3 0V6H10.5Z';
const turnHeadFill = 'M14.5 10.75a1.25 1.25 0 0 1 1.75-1.75L18 10.75L19.75 9a1.25 1.25 0 0 1 1.75 1.75L19 13.5Q18 14.5 17 13.5Z';

export default [
  maps('route-off', 'unavailable disabled path blocked travel rute mati nonaktif jalur terputus perjalanan',
    points + broken + slash, [pointsFill, brokenFill, diagonal(3, 3, 21, 21, 1.125)], { light: points, lightStroke: broken, darkStroke: slash }),
  maps('route-alt', 'alternative direction path detour alternate travel rute alternatif jalur pilihan jalan memutar',
    points + alternate + dashes, [pointsFill, alternateFill, ...dashesFill], { lightStroke: alternate + dashes, dark: points }),
  maps('turn-left', 'sign direction road navigation arrow belok kiri arah petunjuk jalan navigasi',
    plaque + flip(turn), plaqueFill + flip(turnFill), { light: plaque, darkStroke: flip(turn) }),
  maps('turn-right', 'sign direction road navigation arrow belok kanan arah petunjuk jalan navigasi',
    plaque + turn, plaqueFill + turnFill, { light: plaque, darkStroke: turn }),
  maps('fork-left', 'keep left direction split road branch navigation simpang ambil kiri arah cabang jalan',
    flip(main + minor), [flip(mainFill), flip(minorFill)], { lightStroke: flip(minor), darkStroke: flip(main) }),
  maps('fork-right', 'keep right direction split road branch navigation simpang ambil kanan arah cabang jalan',
    main + minor, [mainFill, minorFill], { lightStroke: minor, darkStroke: main }),
  maps('roundabout', 'junction road traffic circle ring exit direction bundaran putaran jalan keluar lalu lintas',
    rotor + exits + turnHead, [rotorFill, rampFill, turnHeadFill], { lightStroke: exits, darkStroke: rotor + turnHead }),
];
