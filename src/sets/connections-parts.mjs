import { c, r, layeredIcon } from '../draw.mjs';
import { screen, screenFill } from './device-forms.mjs';
import { sign } from './controls-parts.mjs';
import { diagonal, h, v } from './studio-common.mjs';

export const innerBand = 'M5.05 10.6Q12 4.4 18.95 10.6a1.4 1.4 0 0 1-1.9 2.06Q12 8.2 6.95 12.66a1.4 1.4 0 0 1-1.9-2.06Z';
export const baseBand = 'M8.3 14.25Q12 11.1 15.7 14.25a1.3 1.3 0 0 1-1.7 1.97Q12 14.55 10 16.22a1.3 1.3 0 0 1-1.7-1.97Z';

const device = (id, ...parts) => layeredIcon(id, 'connectivity', ...parts);

// Short heads leave room for a pair of arrows, even at the widest stroke.
const transfer = [
  'M0 4L0 -4M-2 -2L-.5 -3.5Q0 -4 .5 -3.5L2 -2',
  'M-1 4L-1 -1.5L-1.5 -1C-2.5 0 -4 -1.5 -3 -2.5L-.75 -4.75Q0 -5.5 .75 -4.75L3 -2.5C4 -1.5 2.5 0 1.5 -1L1 -1.5L1 4C1 5.5 -1 5.5 -1 4Z',
];
const [up, upFill] = sign(transfer, 8.75, 12, .88);
const [down, downFill] = sign(transfer, 15.25, 12, .88, 180);
const phone = r(3.75, 2.75, 16.5, 18.5, 4.25);
const wings = 'M10 8L3.5 12Q2.75 12.5 2.75 13.5V14.25Q2.75 15.25 3.75 15L10 13.5' +
  'M14 8L20.5 12Q21.25 12.5 21.25 13.5V14.25Q21.25 15.25 20.25 15L14 13.5';
const body = 'M10 8V5.75C10 1.25 14 1.25 14 5.75V8M10 13.5V17L8.25 19Q7 20.75 8.75 20.75H15.25Q17 20.75 15.75 19L14 17V13.5';
const plane = wings + body;
const nose = 'M9.625 7.75V5.5C9.625 .5 14.375 .5 14.375 5.5';
const planeFill = nose + 'V7.75L21.25 12Q22.25 12.65 22.25 14.15V14.75Q22.25 16.25 20.75 15.875L14.375 14.25V17L16.5 19.5Q18 21.5 15.5 21.5H8.5Q6 21.5 7.5 19.5L9.625 17V14.25L3.25 15.875Q1.75 16.25 1.75 14.75V14.15Q1.75 12.65 2.75 12Z';

const chip = r(5, 5, 14, 14, 3.75);
const pins = [9.5, 14.5].map(x => 'M' + x + ' 2.5V5M' + x + ' 19V21.5M2.5 ' + x + 'H5M19 ' + x + 'H21.5').join('');
const pinsFill = [9.5, 14.5].map(x => v(x, 1.5, 5) + v(x, 17.5, 5) + h(1.5, x, 5) + h(17.5, x, 5)).join('');
const letter = 'M10.25 12.75C10.8 14.35 12.5 14.4 13.5 13.75C14.65 13 15.6 14.5 14.55 15.3C11.95 17.25 8 15.6 8 12C8 6.4 15.95 6.35 15.95 11.75Q15.95 12.75 14.95 12.75ZM10.15 11.2H13.9C13.55 9.1 10.5 9.1 10.15 11.2Z';
const front = 'M3 10.5Q3 7.5 6 7.5H10.5Q11.25 7.5 12 8.25L14.25 10.5Q15 11.25 15 12V18.5Q15 21.5 12 21.5H6Q3 21.5 3 18.5Z';
const behind = 'M9 3.75Q9.75 2.5 12 2.5H16.5Q17.25 2.5 18 3.25L20.25 5.5Q21 6.25 21 7V13.5Q21 15.75 19.25 16.25';
const rearFill = 'M7.75 5.25Q7.75 1.75 12 1.75H16.5Q17.75 1.75 18.75 2.75L21.25 5.25Q22.25 6.25 22.25 7.5V13.75Q22.25 17.25 18 17.25V12Q18 10 16.25 8.25L14.75 6.75Q13.25 5.25 11 5.25Z';
const contacts = v(7.25, 12.75, 5.25, 2) + v(10.75, 12.75, 5.25, 2);

// Put the branching junctions on the centre line of each rounded port.
const nodes = r(8.25, 2.5, 7.5, 5.5, 2) + r(2.5, 16, 7.5, 5.5, 2) + r(14, 16, 7.5, 5.5, 2);
const bus = 'M12 8V12M6.25 16V14Q6.25 12 8.25 12H15.75Q17.75 12 17.75 14V16';
const branches = 'M5.125 16V14Q5.125 10.875 8.25 10.875H15.75Q18.875 10.875 18.875 14V16H16.625V14Q16.625 13.125 15.75 13.125H8.25Q7.375 13.125 7.375 14V16Z';
const ports = [6.5, 12, 17.5].map(x => h(x - 1.5, 17.375, 3, 2)).join('');
const chassis = r(2.625, 13.75, 18.75, 7.25, 3.25);
const route = [
  'M-5 0L5 0M3 -2L4.5 -.5Q5 0 4.5 .5L3 2',
  'M-5 -1L2.5 -1L2.25 -1.25C1.25 -2.25 2.75 -3.75 3.75 -2.75L5.75 -.75Q6.5 0 5.75 .75L3.75 2.75C2.75 3.75 1.25 2.25 2.25 1.25L2.5 1L-5 1C-6.5 1 -6.5 -1 -5 -1Z',
];
const [outbound, outFill] = sign(route, 7, 4.25, .825);
const [inbound, inFill] = sign(route, 17, 8.375, .825, 180);
const jack = 'M6.75 11.25Q6.75 10.25 7.75 10.25H9V8.25Q9 7.25 10 7.25H14Q15 7.25 15 8.25V10.25H16.25Q17.25 10.25 17.25 11.25V15.5Q17.25 16.5 16.25 16.5H7.75Q6.75 16.5 6.75 15.5Z';
const teeth = [9.5, 12, 14.5].map(x => v(x, 13, 3.5, 1.25)).join('');
const port = r(2.5, 3, 19, 18, 4.5);

// Two opposite connector ends share one continuous S-shaped cable.
const connector = r(2.5, 6, 6, 5, 1.5) + r(15.5, 13, 6, 5, 1.5);
const plugs = 'M4 6V2.75H7V6M17 18V21.25H20V18';
const cord = 'M5.5 11V17.5C5.5 22.25 12 22.25 12 17.5V6.5C12 1.75 18.5 1.75 18.5 6.5V13';
const cordFill = 'M4.25 10.5V17.5C4.25 23.9 13.25 23.9 13.25 17.5V6.5C13.25 3.35 17.25 3.35 17.25 6.5V13.5H19.75V6.5C19.75 .1 10.75 .1 10.75 6.5V17.5C10.75 20.65 6.75 20.65 6.75 17.5V10.5Z';
const plugFill = [r(1.75, 6, 7.5, 5.75, 2), r(14.75, 12.25, 7.5, 5.75, 2)];
const usb = 'M12 3.25V16.5M9.75 5.25L11.5 3Q12 2.5 12.5 3L14.25 5.25M5.5 11.25V12Q5.5 13.25 7 14L12 16.5M19.5 9.75V10.5Q19.5 11.75 18 12.5L12 15';
const ends = c(12, 19, 2.5) + c(5.5, 9.25, 2) + r(17.625, 5.75, 3.75, 4, 1);
const endFill = c(12, 19, 3.25) + c(5.5, 9.25, 2.5) + r(16, 5.25, 5, 5, 1.25);
const usbFill = 'M10.875 18V6H9.375Q7.75 6 8.625 4.75L11.125 2Q12 1 12.875 2L15.375 4.75Q16.25 6 14.625 6H13.125V18Z';
const usbArms = 'M4.375 10V12Q4.375 14 6.5 15L12 17.75V15.25L7.5 13Q6.625 12.625 6.625 12V10ZM19.625 9V10.5Q19.625 12.5 17.5 13.5L12 16.25V13.75L16.5 11.5Q17.375 11.125 17.375 10.5V9Z';

const mast = 'M11.25 10L7.5 21M12.75 10L16.5 21M8.875 16.75Q12 18 15.125 16.75';
const mastFill = 'M10.75 8.5L6.25 20.25C5.5 22.25 8.25 23 8.875 21.25L9.75 18.5Q12 19.25 14.25 18.5L15.125 21.25C15.75 23 18.5 22.25 17.75 20.25L13.25 8.5ZM12 12.25L13.5 16.25Q12 16.75 10.5 16.25Z';
const reception = 'M7.25 5.5Q5 8 7.25 10.5M16.75 5.5Q19 8 16.75 10.5M4.5 2.75Q0 8 4.5 13.25M19.5 2.75Q24 8 19.5 13.25';
const receptionFill =
  'M6.375 4.625Q3.5 8 6.375 11.375a1.15 1.15 0 0 0 1.75-1.5Q6.5 8 8.125 6.125a1.15 1.15 0 0 0-1.75-1.5Z' +
  'M17.625 4.625Q20.5 8 17.625 11.375a1.15 1.15 0 0 1-1.75-1.5Q17.5 8 15.875 6.125a1.15 1.15 0 0 1 1.75-1.5Z' +
  'M3.75 2Q-1.5 8 3.75 14a1.15 1.15 0 0 0 1.75-1.5Q1.5 8 5.5 3.5A1.15 1.15 0 0 0 3.75 2Z' +
  'M20.25 2Q25.5 8 20.25 14a1.15 1.15 0 0 1-1.75-1.5Q22.5 8 18.5 3.5A1.15 1.15 0 0 1 20.25 2Z';
const live = 'M11.25 13.25Q12 12 12.75 13.25L17.25 20Q18 21.25 16.5 21.25H7.5Q6 21.25 6.75 20Z';
const air = 'M4 17.375a9.5 9.5 0 1 1 16 0M6.75 13.875a5.5 5.5 0 1 1 10.5 0';
const airFill =
  'M4.7 19.325a10.25 10.25 0 1 1 14.6 0a1.15 1.15 0 0 1-1.6-1.65a8 8 0 1 0-11.4 0a1.15 1.15 0 0 1-1.6 1.65Z' +
  'M6.875 15.175a6.375 6.375 0 1 1 10.25 0a1.125 1.125 0 0 1-1.75-1.375a4.125 4.125 0 1 0-6.75 0a1.125 1.125 0 0 1-1.75 1.375Z';
const bowl = 'M4.25 4.75Q4.75 3.75 5.5 4.5L17 16Q17.75 16.75 16.75 17.25C8.75 21.25 .25 12.75 4.25 4.75Z';
const dishBase = 'M8 17L5 21H15.5';
const reflector = 'M11.25 10.25L14.5 7M15.5 2.5A6 6 0 0 1 21.5 8.5';

// Near-field transmission, TV casting and screen sharing.
const pulses = [[7.5, 2.5, 2], [11.25, 4.75, 3.5], [15, 7, 5], [18.75, 9, 6]];
const near = pulses.map(([x, half, depth]) =>
  'M' + x + ' ' + (12 - half) + 'q' + depth + ' ' + half + ' 0 ' + (2 * half),
).join('');
const nearFill = pulses.map(([x, half, depth]) =>
  'M' + (x - 1) + ' ' + (12 - half + .75) + 'q' + (depth - .5) + ' ' + (half - .75) + ' 0 ' + (2 * half - 1.5) +
  'a1.2 1.2 0 0 0 2 1.5q' + (depth + .5) + ' ' + (-half - .75) + ' 0 ' + (-2 * half - 1.5) + 'a1.2 1.2 0 0 0-2 1.5Z',
).join('');
const tv = 'M3 7Q3 3.75 6.75 3.75H17.25Q21.25 3.75 21.25 7.75V15.75Q21.25 19.75 17.25 19.75H16';
const tvFill = 'M2 6.75Q2 2.75 6.75 2.75H17.25Q22.25 2.75 22.25 7.75V15.75Q22.25 20.75 17.25 20.75H16Q15 20.75 14.875 19.5Q13 9 3.25 8Q2 7.875 2 6.75Z';
const cast = 'M3 10.75a9 9 0 0 1 9 9M3 15.25a4.5 4.5 0 0 1 4.5 4.5';
const castFill = [4.5, 9].map(radius =>
  'M3 ' + (19.75 - radius - 1.25) +
  'a' + (radius + 1.25) + ' ' + (radius + 1.25) + ' 0 0 1 ' + (radius + 1.25) + ' ' + (radius + 1.25) +
  'a1.25 1.25 0 0 1-2.5 0a' + (radius - 1.25) + ' ' + (radius - 1.25) +
  ' 0 0 0 ' + (1.25 - radius) + ' ' + (1.25 - radius) + 'a1.25 1.25 0 0 1 0-2.5Z',
).join('');
const share = 'M6.75 13Q7.75 9.5 11.5 9.5H16.75M14 6.75L16.25 9Q16.75 9.5 16.25 10L14 12.25';
const shareFill = 'M5.75 12.75Q7 8.375 11.5 8.375H14L13.25 7.625C12.15 6.525 13.65 4.775 14.8 5.925L17.65 8.625Q18.5 9.5 17.65 10.375L14.8 13.075C13.65 14.225 12.15 12.475 13.25 11.375L14 10.625H11.5Q8.5 10.625 7.75 13.25C7.25 14.75 5.25 14.25 5.75 12.75Z';
const stand = 'M12 17.125V21M8 21H16';

export const hardware = [
  device('mobile-data', 'cellular internet transfer download upload data seluler ponsel unduh unggah',
    phone + up + down, r(2.75, 1.75, 18.5, 20.5, 5.25) + upFill + downFill,
    { light: phone, darkStroke: up + down }),
  device('airplane-mode', 'flight plane offline airplane mode pesawat penerbangan luring',
    plane, planeFill, { light: planeFill, dark: nose + 'V17.375a2.375 2.375 0 0 1-4.75 0Z' }),
  device('esim', 'electronic embedded sim chip cellular phone kartu digital elektronik seluler ponsel',
    chip + pins, [r(4.125, 4.125, 15.75, 15.75, 4.5) + letter, pinsFill],
    { light: chip, dark: letter, darkStroke: pins }, letter),
  device('dual-sim', 'two cards mobile cellular phone kartu ganda dua nomor ponsel seluler',
    front + behind, front + contacts + rearFill, { light: front, dark: contacts + rearFill }, contacts),
  device('network', 'lan local topology nodes connection jaringan lokal topologi simpul koneksi',
    nodes + bus, [nodes, branches, v(12, 7.5, 4.5, 2.25)], { lightStroke: bus, dark: nodes }),
  device('network-switch', 'lan hub router ports traffic jaringan lokal penghubung sakelar saklar lalu lintas',
    chassis + inbound + outbound, [r(1.75, 12.875, 20.5, 9, 4) + ports, outFill, inFill],
    { light: chassis, dark: ports, darkStroke: inbound + outbound }, ports),
  device('ethernet-port', 'socket rj45 lan network jack kabel soket konektor jaringan',
    port + jack, [r(1.5, 2, 21, 20, 5.25) + jack, teeth], { light: port, dark: jack + teeth }, teeth),
  device('cable', 'kabel wire cord plug wired connector connection konektor kawat colokan sambungan',
    connector + plugs + cord, [cordFill, ...plugFill, r(3.25, 1.75, 4.5, 3.25, 1), r(16.25, 19, 4.5, 3.25, 1)],
    { lightStroke: cord + plugs, dark: connector }),
  device('usb', 'universal serial bus connector port data cable transfer konektor kabel sambungan',
    usb + ends, [usbFill, usbArms, endFill], { lightStroke: usb, dark: endFill }),
  device('antenna-tower', 'cell radio mast tower cellular signal transmitter menara antena pemancar sinyal seluler',
    mast + c(12, 8, 2.125) + reception, [mastFill, receptionFill, c(12, 8, 2.75)],
    { lightStroke: reception, darkStroke: mast, dark: c(12, 8, 2.75) }),
  device('broadcast', 'stream live transmission wireless radio siaran langsung pancaran nirkabel',
    live + air, [airFill, live], { lightStroke: air, dark: live }),
  device('satellite-dish', 'receiver antenna signal television parabolic satelit parabola penerima antena sinyal televisi',
    bowl + dishBase + reflector, [bowl, diagonal(8, 17, 5, 21), h(4, 21, 12.75), diagonal(11.25, 10.25, 14.5, 7),
      'M15.5 1.375a7.125 7.125 0 0 1 7.125 7.125a1.125 1.125 0 0 1-2.25 0A4.875 4.875 0 0 0 15.5 3.625a1.125 1.125 0 0 1 0-2.25Z'],
    { light: bowl, darkStroke: dishBase + reflector }),
  device('nfc', 'near field wireless contactless payment tap proximity jarak dekat nirkabel pembayaran sentuh',
    near, c(3.5, 12, 1.875) + nearFill, { lightStroke: near, dark: c(3.5, 12, 1.875) }, c(3.5, 12, 1.5)),
  device('cast', 'stream television tv wireless display projection layar siaran tayang nirkabel televisi',
    tv + cast, [tvFill, castFill + c(3, 19.75, 1.45)],
    { light: tvFill, darkStroke: cast, dark: c(3, 19.75, 1.25) }, c(3, 19.75, 1.25)),
  device('screen-share', 'monitor present display meeting presentation bagikan berbagi layar presentasi rapat',
    screen + share + stand, [screenFill + shareFill, v(12, 16, 6, 3), h(6.75, 21, 10.5, 2.25)],
    { light: screen, darkStroke: share + stand }),
];
