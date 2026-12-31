import { c, layeredIcon, r } from '../draw.mjs';
import { bolt, pen, sign } from './controls-parts.mjs';
import { screen, screenFill } from './device-forms.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const hardware = (id, words, ...art) => layeredIcon(id, 'devices', 'device hardware perangkat gawai ' + words, ...art);

const reader = r(4.5, 2.5, 15, 19, 3.75);
const rows = 'M8.5 7H15.5M8.5 10.5H15.5M8.5 14H12';
const print = h(7.5, 7, 9, 2) + h(7.5, 10.5, 9, 2) + h(7.5, 14, 5.5, 2);
const button = c(12, 18, 1.125);
const pad = 'M12 4H6.5Q2.5 4 2.5 8V16Q2.5 20 6.5 20H17.5Q21.5 20 21.5 16V13.5';
const padFill = 'M11.5 3H6.5Q1.5 3 1.5 8V16Q1.5 21 6.5 21H17.5Q22.5 21 22.5 16V13.5Q22.5 11 20.75 12.75L18.25 15.25Q17.5 16 16.5 16L11 16.75Q9 17 9.25 15L10 9.5Q10.125 8.5 11 7.625L13 5.5Q15.5 3 11.5 3Z';
const [nib, nibFill] = sign(pen, 16.5, 8.625, .95);
const tools = dots([[6.25, 8.75], [6.25, 12], [6.25, 15.25]], .875);
const projector = r(2.5, 5.5, 19, 12.5, 4);
const vents = h(5.25, 10, 4.5, 1.875) + h(5.25, 13.5, 4.5, 1.875);
const feet = 'M6.5 18V20M17.5 18V20';
const lens = c(15.5, 11.75, 3.625);
const legs = 'M8.5 17L5 21M15.5 17L19 21';
const cast = 'M6.25 7.5Q12 3.25 17.75 7.5a1 1 0 0 1-1.25 1.625Q12 5.75 7.5 9.125a1 1 0 0 1-1.25-1.625Z' +
  'M8.75 10.25Q12 7.875 15.25 10.25a.875 .875 0 0 1-1 1.5Q12 10.25 9.75 11.75a.875 .875 0 0 1-1-1.5Z' + c(12, 13.5, 1.125);
const remote = r(6.5, 2.5, 11, 19, 5);
const control = c(12, 8.25, 2.125);
const keys = dots([[10, 13.75], [14, 13.75], [10, 17.25], [14, 17.25]], 1.125);

// Offset stems keep the stereo pair recognizable when filled.
const ears = 'M9.5 7Q9.5 4 6.5 4A4 4 0 0 0 6.5 12V18.5a1.5 1.5 0 0 0 3 0Z' +
  'M14.5 7Q14.5 4 17.5 4A4 4 0 0 1 17.5 12V18.5a1.5 1.5 0 0 1-3 0Z';
const buds = c(6.5, 8, 4) + c(17.5, 8, 4);
const holes = v(5.5, 6.5, 3, 1.5) + v(18.5, 6.5, 3, 1.5);
const battery = r(6.25, 6, 11.5, 15.5, 3.5);
const terminal = 'M10.25 2.5H13.75';
const pack = r(5.5, 2.5, 13, 19, 4.25);
const indicators = dots([[9, 6.75], [12, 6.75], [15, 6.75]], .875);
const [lightning] = sign(bolt, 12, 14, 1);
const ram = r(2.5, 5, 19, 11.25, 2.25);
const slots = [5.5, 10.5, 15.5].map(x => r(x, 8.25, 3, 4.75, .75)).join('');
const bus = 'M4 16.25V19.5H10M14 19.5H20V16.25';
const card = 'M4.5 6H18.5Q21.5 6 21.5 9V14Q21.5 17 18.5 17H4.5';
const connector = 'M2.5 3.5H4.5V20.5M9 17V20H16V17';
const fanCenters = [[9.5, 11.5], [16.5, 11.5]];
const fanOpenings = dots(fanCenters, 2.875);
const hubs = dots(fanCenters, 1.125);
// Tuck the panel under the flat connector ends to prevent a seam at fractional pixel sizes.
const cardFill = 'M4.5 5.1H18.5C21 5.1 22.4 6.5 22.4 9V14C22.4 16.5 21 17.9 18.5 17.9' +
  'H16.9A.9 .9 0 0 1 15.1 17.9H9.9A.9 .9 0 0 1 8.1 17.9H4.5Z' + fanOpenings;
const mountFill = 'M2.5 2.6H4.5A.9 .9 0 0 1 5.4 3.5V20.5A.9 .9 0 0 1 3.6 20.5V4.4H2.5A.9 .9 0 0 1 2.5 2.6Z';
const connectorFill = 'M8.1 17.9H9.9V19.1H15.1V17.9H16.9V20A.9 .9 0 0 1 16 20.9H9A.9 .9 0 0 1 8.1 20Z';
const cardDetails = [mountFill, connectorFill];

export default [
  hardware('e-reader', 'ebook e book reading tablet screen electronic pembaca buku digital baca layar elektronik',
    reader + rows, r(3.5, 1.5, 17, 21, 4.75) + print + button,
    { light: reader, darkStroke: rows, dark: button }, button),
  hardware('drawing-tablet', 'pen graphic art stylus design sketch draw pena grafis desain gambar sketsa',
    pad + nib, [padFill + tools, nibFill], { light: padFill, dark: nibFill + tools }, tools),
  hardware('projector', 'projection presentation cinema movie display proyektor presentasi film bioskop layar',
    projector + feet, [r(1.5, 4.5, 21, 14.5, 5) + lens + c(15.5, 11.75, 1.375) + vents, v(6.5, 17, 4), v(17.5, 17, 4)],
    { light: projector, dark: lens + vents, darkStroke: feet }, vents + lens + c(15.5, 11.75, 1.875)),
  hardware('smart-tv', 'television screen streaming video display smart wireless wifi televisi pintar layar siaran nirkabel',
    screen + legs, [screenFill + cast, diagonal(8.5, 17, 5, 21), diagonal(15.5, 17, 19, 21)],
    { light: screen, dark: cast, darkStroke: legs }, cast),
  hardware('remote-control', 'television tv controller wireless remot pengendali jarak jauh televisi nirkabel',
    remote + control, r(5.5, 1.5, 13, 21, 6) + c(12, 8, 2.5) + keys,
    { light: remote, dark: control + keys }, keys),
  hardware('earbuds', 'wireless earphone headphones music audio ear buds nirkabel musik suara telinga',
    ears, ['M10.5 7Q10.5 3 6.5 3A5 5 0 0 0 5.5 12.9V18.5a2.5 2.5 0 0 0 5 0ZM13.5 7Q13.5 3 17.5 3A5 5 0 0 1 18.5 12.9V18.5a2.5 2.5 0 0 1-5 0Z' + holes],
    { light: ears, dark: buds + holes }, holes),
  hardware('battery-empty', 'power depleted charge level zero dead baterai kosong daya habis nol',
    battery + terminal, r(5.25, 5, 13.5, 17.5, 4.5) + r(7.75, 7.5, 8.5, 12.5, 2) + h(9, 2.5, 6, 2.25),
    { light: battery, darkStroke: terminal }),
  hardware('power-bank', 'portable charger powerbank energy battery external pengisi daya portabel baterai cadangan',
    pack, r(4.5, 1.5, 15, 21, 5.25) + lightning + indicators,
    { light: pack, dark: lightning + indicators }, lightning + indicators),
  hardware('ram', 'computer memory module chips ddr pc desktop komputer memori modul cip',
    ram + bus, [r(1.5, 4, 21, 12.25, 3.25) + slots, r(3.5, 17.75, 7.5, 2.75, 1), r(13, 17.75, 7.5, 2.75, 1)],
    { light: ram, dark: slots, darkStroke: bus }, slots),
  hardware('graphics-card', 'gpu vga video gaming pc desktop fan computer kartu grafis kipas komputer',
    card + connector, [cardFill, ...cardDetails],
    { light: cardFill, dark: cardDetails }, fanOpenings + hubs),
];
