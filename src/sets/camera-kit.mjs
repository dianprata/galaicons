import { c, r, layeredIcon } from '../draw.mjs';
import { camera } from './smile-forms.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const photo = (id, words, ...paths) => layeredIcon(id, 'photography', 'photo photography foto fotografi ' + words, ...paths);

// Keep the same curved back and raised shutter as the original camera modes.
// Marks are cut out of the shell in Solid and sit on the light shell in Two-tone.
function mode(id, words, lines, cutout, ink = '', darkStroke = lines, dark = ink) {
  return photo('camera-' + id, 'camera kamera mode ' + words, camera + lines, camera + cutout,
    { light: camera, darkStroke, dark }, ink);
}

const switchLines = 'M7 11.25Q8 8.25 12 8.25Q14.5 8.25 16.75 11.625M16.75 9.75V11.625H14.25' +
  'M17 14.25Q16 17.25 12 17.25Q9.5 17.25 7.25 13.875M7.25 15.75V13.875H9.75';
const switchCut =
  'M5.75 11.3Q7.5 7.5 12 7.5Q14.25 7.5 16 9.4V9.225a.95 .95 0 0 1 1.9 0V11.375Q17.9 12.375 16.9 12.375H14a.95 .95 0 0 1 0-1.9H14.6Q10.1 8.1 7.5 12.2a1 1 0 0 1-1.75-.9Z' +
  'M18.25 14.2Q16.5 18 12 18Q9.75 18 8 16.7V17.25a.95 .95 0 0 1-1.9 0V14.5Q6.1 13.5 7.1 13.5H10a.95 .95 0 0 1 0 1.9H9.4Q13.9 17.4 16.5 13.3a1 1 0 0 1 1.75.9Z';

// Stop the broken shell and lens short of the diagonal slash.
const offBody =
  'M8.25 4.75Q9 3.75 10.4 3.75H13.6C16.7 3.75 16 7 18 7Q21.25 7 21.25 11V15.5Q21.25 16.25 21 16.9' +
  'M4.3 7.4Q2.75 8.2 2.75 11V15.5Q2.75 18.8 6 19.6Q12 21.3 17.1 19.85';
const offFill =
  'M7.9 5Q8.75 3.75 10.4 3.75H13.6C16.7 3.75 16 7 18 7Q21.25 7 21.25 11V15.5Q21.25 16.95 20.8 17.9L16.25 13.35Q16.5 8 11.2 8.3Z' +
  'M4.8 7.2Q2.75 7.7 2.75 11V15.5Q2.75 18.8 6 19.6Q12 21.3 17.4 19.8L14.4 16.8C10.6 19 5.9 14.9 8.25 10.65Z' +
  'M9.65 12.05Q9.3 15.35 12.8 15.2Z';
const slash = 'M3 3L21 21';
const flashOff = 'M11 8L7 12.5H12.5L8.75 17M14.75 11L18 14.25M18 11L14.75 14.25';
const flashCut =
  'M10.25 7.875Q11.75 6.5 11.25 8.5L10.25 11.625H12.25Q13.875 11.625 13 13L9 17.75Q7.5 19.125 8 17L9.25 13.625H7Q5 13.625 6.25 12Z' +
  'M14.375 11.5A.812 .812 0 0 1 15.5 10.375L16.75 11.625L18 10.375A.812 .812 0 0 1 19.125 11.5L17.875 12.75L19.125 14A.812 .812 0 0 1 18 15.125L16.75 13.875L15.5 15.125A.812 .812 0 0 1 14.375 14L15.625 12.75Z';

const burst = r(6.5, 11, 11, 6.25, 1.75);
const crescent = 'M12.1 8.5C7 8.9 6.75 16.9 12.25 16.9Q15.25 16.9 16.25 13.65C13.5 14.35 10.9 11.7 12.1 8.5Z';
const star = c(16.75, 9.8, 1.15);
const petals = 'M8.5 9.25Q8.5 8.25 9.5 9L10.6 9.8L11.6 8.3Q12 7.6 12.4 8.3L13.4 9.8L14.5 9Q15.5 8.25 15.5 9.25';
const flower = petals + 'C15.5 15.5 8.5 15.5 8.5 9.25Z';
const leaves = 'M12 14V17M12 17Q9.5 17 8.25 15.5M12 17Q14.5 17 15.75 15.5';
const bloom = petals + 'Q15.5 13 13 13.5V16Q14 15.8 15.3 14.85Q16.95 13.65 16.5 15.65Q15.85 18.1 12 18.1Q8.15 18.1 7.5 15.65Q7.05 13.65 8.7 14.85Q10 15.8 11 16V13.5Q8.5 13 8.5 9.25Z';
const face = c(12, 10, 2.125);
const shoulders = 'M7.75 17.25C8 13.5 16 13.5 16.25 17.25';
const portraitCut = c(12, 10, 2.5) + 'M7.25 16.65C8 12.75 16 12.75 16.75 16.65Q17 18 15.5 18H8.5Q7 18 7.25 16.65Z';
const panorama = 'M6.5 10.25Q6.5 9 7.75 9.45Q12 11 16.25 9.45Q17.5 9 17.5 10.25V15.75Q17.5 17 16.25 16.55Q12 15 7.75 16.55Q6.5 17 6.5 15.75Z';

// Letter outlines avoid any dependency on the font used by the host UI.
const hdr =
  'M5 10.5a.75 .75 0 0 1 1.5 0v1.6H8v-1.6a.75 .75 0 0 1 1.5 0v5a.75 .75 0 0 1-1.5 0v-1.9H6.5v1.9a.75 .75 0 0 1-1.5 0Z' +
  'M10.5 10.5Q10.5 9.75 11.25 9.75H12C16 9.75 16 16.25 12 16.25H11.25Q10.5 16.25 10.5 15.5ZM12 11.2V14.8C14.1 14.8 14.1 11.2 12 11.2Z' +
  'M15.75 10.5Q15.75 9.75 16.5 9.75H17.7C20.1 9.75 20.45 12.95 18.55 13.8L19.65 15Q20.1 15.6 19.5 16.08Q19 16.5 18.45 15.95L17.2 14.25V15.5a.725 .725 0 0 1-1.45 0ZM17.2 11.1V12.65H17.65C18.8 12.65 18.8 11.1 17.65 11.1Z';
const grid = 'M10 8.25V17.5M14 8.25V17.5M6.5 11H17.5M6.5 14.75H17.5';
const gridCut =
  'M9.2 8.5a.8 .8 0 0 1 1.6 0V10.2H13.2V8.5a.8 .8 0 0 1 1.6 0V10.2H17.5a.8 .8 0 0 1 0 1.6H14.8V14H17.5a.8 .8 0 0 1 0 1.6H14.8V17.5a.8 .8 0 0 1-1.6 0V15.6H10.8V17.5a.8 .8 0 0 1-1.6 0V15.6H6.5a.8 .8 0 0 1 0-1.6H9.2V11.8H6.5a.8 .8 0 0 1 0-1.6H9.2ZM10.8 11.8V14H13.2V11.8Z';

const modes = [
  mode('switch', 'switch flip change front rear selfie ganti kamera depan dan belakang balik', switchLines, switchCut),
  photo('camera-off', 'camera off disabled no photography kamera dinonaktifkan nonaktif mati matikan dilarang',
    offBody + 'M8.25 12.5Q8.2 17.25 12.8 16.5M12 9Q15.75 9 15.75 12.75' + slash,
    [offFill, diagonal(3, 3, 21, 21, 1)], { light: camera, dark: c(12, 12.75, 3.75), darkStroke: slash }),
  mode('flash-off', 'disable flash lightning no flash matikan lampu kilat tanpa blitz nonaktif', flashOff, flashCut),
  mode('burst', 'burst continuous shots rapid sequence foto beruntun berurutan seri',
    burst + 'M9.25 7.75H14.75', r(5.75, 10, 12.5, 8, 2.5) + r(7.75, 12, 8.5, 4, .75) + h(8, 7.25, 8, 1.75)),
  mode('night', 'night moon low light mode malam bulan gelap', crescent, crescent + star, star, '', crescent + star),
  mode('macro', 'macro close up flower tulip mode makro bunga jarak dekat', flower + leaves, bloom, '', leaves, flower),
  mode('portrait', 'portrait person face selfie mode potret wajah swafoto', face + shoulders, portraitCut, '', '', portraitCut),
  mode('panorama', 'landscape wide angle panoramic pano foto panorama lebar pemandangan', panorama, panorama, '', '', panorama),
  mode('hdr', 'high dynamic range foto hdr rentang dinamis tinggi', '', hdr, hdr),
  mode('grid', 'frame composition rule of thirds kisi komposisi garis bantu sepertiga', grid, gridCut),
];

const bag = 'M2.75 10.5Q2.75 6.25 7 6.25H17Q21.25 6.25 21.25 10.5V16Q21.25 20 17 20.5Q12 21.25 7 20.5Q2.75 20 2.75 16Z';
const strap = 'M8.25 6.25Q8.25 2.75 12 2.75Q15.75 2.75 15.75 6.25';
const flap = 'M2.75 10Q2.75 6.25 7 6.25H17Q21.25 6.25 21.25 10V11Q12 15.5 2.75 11Z';
const clasp = r(9.5, 11.25, 5, 5.5, 1.75);
const buckleCut = 'M4.75 11.75Q7.5 12.75 9.5 12.75Q9.5 11.25 11 11.25H13Q14.5 11.25 14.5 12.75Q16.5 12.75 19.25 11.75A1 1 0 0 1 20 13.6Q17.5 14.5 14.5 14.75V15.25Q14.5 17 12.75 17H11.25Q9.5 17 9.5 15.25V14.75Q6.5 14.5 4 13.6A1 1 0 0 1 4.75 11.75Z';
const remote = r(6.5, 9, 11, 12.5, 4.5);
const signal = 'M6 4.25Q12 .25 18 4.25M9 6.25Q12 4.5 15 6.25';
const remoteButton = c(12, 14.5, 2.25);

const instant = r(3, 3.25, 18, 13.75, 3.5);
const print = 'M7 14V20Q7 21.25 8.25 21.25H15.75Q17 21.25 17 20V14';
const printSlot = 'M5.75 14H18.25';
const instantLens = c(12, 8.5, 2.75);
const flash = h(16.25, 6.75, 2.5, 1.75);
const action = r(2.5, 5.5, 19, 14, 3.75);
const viewfinder = r(5.25, 9.25, 4, 6, 1);
const wideLens = c(15.5, 12.25, 3.25);
const button = r(5.125, 3.125, 5.25, 3.25, 1.25);
const dive = r(2.75, 6.75, 18.5, 10.25, 3.25);
const waves = 'M2.75 20Q5 21.75 7.25 20Q9.625 18.25 12 20T16.75 20Q19 18.25 21.25 20';
const bubbles = c(15, 3.75, 1.1) + c(19.5, 3, 1.5);
const glass = c(12, 12, 9.5);
const optics = c(12, 12, 6);
const gleam = 'M9 12Q9.25 9.25 12 9';
const gleamFill = 'M8 12Q8.1 8.25 12 8A1 1 0 0 1 12 10Q10.1 10.25 10 12A1 1 0 0 1 8 12Z';

const equipment = [
  photo('camera-bag', 'camera bag case strap tas kamera sarung wadah pelindung',
    bag + strap + clasp + 'M2.75 11Q5 12.5 9.5 13.25M21.25 11Q19 12.5 14.5 13.25',
    [bag + buckleCut, 'M7.25 6.5Q7.25 1.75 12 1.75Q16.75 1.75 16.75 6.5H14.5Q14.5 4 12 4Q9.5 4 9.5 6.5Z'],
    { light: bag, dark: [flap + r(10.5, 11, 3, 1.5, .625), 'M9.5 13H14.5V15.5a1.25 1.25 0 0 1-1.25 1.25h-2.5a1.25 1.25 0 0 1-1.25-1.25Z'], darkStroke: strap }),
  photo('camera-remote', 'camera remote shutter control wireless pengendali kamera jarak jauh nirkabel pemicu rana',
    remote + remoteButton + signal,
    [r(5.75, 8.5, 12.5, 13.75, 5.25) + c(12, 14.5, 3),
      'M5.5 3.5Q12-1 18.5 3.5A1 1 0 0 1 17.5 5.2Q12 1.5 6.5 5.2A1 1 0 0 1 5.5 3.5Z' +
      'M8.5 5.5Q12 3.25 15.5 5.5A1 1 0 0 1 14.5 7.2Q12 5.75 9.5 7.2A1 1 0 0 1 8.5 5.5Z'],
    { light: remote, dark: c(12, 14.5, 2.875), darkStroke: signal }),
  photo('camera-instant', 'camera instant print polaroid kamera instan cetak langsung',
    'M7 17H6.5Q3 17 3 13.5V6.75Q3 3.25 6.5 3.25H17.5Q21 3.25 21 6.75V13.5Q21 17 17.5 17H17' +
      instantLens + print + printSlot,
    ['M5.25 17.75Q2.25 17.75 2.25 13.5V6.75Q2.25 2.5 6.5 2.5H17.5Q21.75 2.5 21.75 6.75V13.5Q21.75 17.75 18.75 17.75V14.5H5.25Z' +
      c(12, 8.5, 3.75) + c(12, 8.5, 1.75) + flash, r(6.5, 16, 11, 6, 1.5) + h(8.5, 18, 7, 1.75)],
    { light: instant, dark: [instantLens + flash, print + 'Z', h(5.25, 14, 13.5, 2)] }, flash),
  photo('camera-action', 'action camera sports video adventure kamera aksi olahraga petualangan',
    action + viewfinder + wideLens + 'M6 5.5V3.75H9.75V5.5',
    [r(1.75, 4.75, 20.5, 15.5, 4.5) + viewfinder + c(15.5, 12.25, 4.25) + c(15.5, 12.25, 2.25), button],
    { light: action, dark: [viewfinder + wideLens, button] }),
  photo('camera-underwater', 'underwater camera diving waterproof ocean kamera bawah air selam laut kedap air',
    dive + c(12, 11.875, 2.5) + 'M6.25 6.75V4.25H10V6.75' + waves,
    [r(2, 6, 20, 11.5, 4) + c(12, 11.75, 3.75) + c(12, 11.75, 1.875), r(5.25, 3.25, 5.5, 4, 1.25), bubbles,
      'M2 20.75A1 1 0 0 1 3.5 19.25Q5 20.5 6.75 19.25Q9.625 17 12.5 19.25Q14.25 20.5 16 19.25Q19 17 22 19.25A1 1 0 0 1 20.5 20.75Q19 19.5 17.25 20.75Q14.375 23 11.5 20.75Q9.75 19.5 8 20.75Q5 23 2 20.75Z'],
    { light: [dive, r(5.5, 3.75, 5, 4, 1.5)], dark: bubbles + c(12, 11.875, 3.25), darkStroke: waves }, bubbles),
  photo('camera-lens', 'camera lens optical focus glass lensa kamera optik fokus kaca',
    glass + optics + gleam, c(12, 12, 10.25) + c(12, 12, 7) + c(12, 12, 5.375) + gleamFill,
    { light: glass, dark: optics + gleamFill }),
];

const barrel = 'M5 5Q5 2.75 7.25 2.75H16.75Q19 2.75 19 5V12.25Q19 13.25 18.25 14L17 15.25V18.5Q17 21.25 14.25 21.25H9.75Q7 21.25 7 18.5V15.25L5.75 14Q5 13.25 5 12.25Z';
const focusRing = 'M5 6Q12 7.5 19 6V12Q12 13.5 5 12Z';
const grooves = 'M10.25 9.5V9.85M13.75 9.5V9.85';
const bandCut = 'M6.5 5.25Q12 6.5 17.5 5.25A.875 .875 0 0 1 18 6.925Q12 8.3 6 6.925A.875 .875 0 0 1 6.5 5.25Z' +
  'M6.5 11.5Q12 12.75 17.5 11.5A.875 .875 0 0 1 18 13.175Q12 14.55 6 13.175A.875 .875 0 0 1 6.5 11.5Z';

const mount = r(7.75, 2.75, 8.5, 4.75, 1.5);
const legs = 'M12 7.5V20M12 9.25L4.5 21.25M12 9.25L19.5 21.25';
const stand = 'M12 16.5V21.25M7 21.25H17';
const base = [v(12, 16, 6, 2.25), h(6, 21, 12, 2.25)];
const halo = c(12, 9.5, 7.25);
const phone = r(10, 6, 4, 7, 1.25);
const diffuser = 'M8.4 3.15Q9.15 2.5 10 2.5H14Q14.85 2.5 15.6 3.15L18.85 6Q19.75 6.75 19.75 7.75V11.25Q19.75 12.25 18.85 13L15.6 15.85Q14.85 16.5 14 16.5H10Q9.15 16.5 8.4 15.85L5.15 13Q4.25 12.25 4.25 11.25V7.75Q4.25 6.75 5.15 6Z';
const panel = r(8.25, 6.25, 7.5, 6.5, 1.5);
const seams = 'M5.15 6L8.25 7.5M18.85 6L15.75 7.5M5.15 13L8.25 11.5M18.85 13L15.75 11.5';

const studio = [
  photo('telephoto-lens', 'telephoto lens zoom barrel distance lensa telefoto jarak jauh pembesaran fokus',
    barrel + 'M5 6Q12 7.5 19 6M5 12Q12 13.5 19 12M7 16.5Q12 17.5 17 16.5' + grooves,
    barrel + bandCut + h(8.5, 17, 7, 1.875) + v(10.25, 8.5, 2.5, 1.75) + v(13.75, 8.5, 2.5, 1.75),
    { light: barrel, dark: focusRing + v(10.25, 8.25, 2.75, 1.75) + v(13.75, 8.25, 2.75, 1.75), darkStroke: 'M7 16.5Q12 17.5 17 16.5' }),
  photo('tripod', 'camera stand tripod mount stabilizer dudukan kamera kaki tiga penyangga',
    mount + legs + 'M16.25 5.5L21 8.5',
    [r(6.75, 1.75, 10.5, 6.75, 2.5) + h(9, 5, 5.5, 1.875), diagonal(15.75, 5, 21, 8.5, 1.125), v(12, 7, 14, 2.25),
      diagonal(12, 9.125, 4.5, 21.25, 1.125), diagonal(12, 9.125, 19.5, 21.25, 1.125)],
    { lightStroke: legs, dark: mount, darkStroke: 'M16.25 5.5L21 8.5' }),
  photo('ring-light', 'ring light studio selfie video lighting lampu cincin penerangan swafoto ponsel',
    halo + phone + stand,
    [c(12, 9.5, 8.125) + c(12, 9.5, 5.5), phone, ...base],
    { lightStroke: halo, dark: phone, darkStroke: stand }),
  photo('softbox', 'softbox studio lighting soft light diffuser octagon lampu difus studio pencahayaan lembut',
    diffuser + stand + panel + seams,
    [diffuser + panel, ...base],
    { light: diffuser, dark: [panel, ...base] }),
];

const roll = r(2.75, 3, 8, 18, 2.75);
const strip = 'M10.75 6H19Q21.25 6 21.25 8.25V17Q21.25 18 20.25 18H10.75';
const holes = [7.5, 14.5].map(y => r(12.5, y, 2.625, 2, .5) + r(16.875, y, 2.625, 2, .5)).join('');
const book = 'M3.75 6Q3.75 2.75 7 2.75H17Q20.25 2.75 20.25 6V18Q20.25 21.25 17 21.25H7Q3.75 21.25 3.75 18Z';
const scene = r(10.25, 8, 7.25, 8, 1.625);
const hill = 'M10.25 13.75L12 12Q12.75 11.25 13.5 12L17.125 15.625';
const photoFrame = scene + 'M11.625 9.375H16.125V13.625L13.5 11Q12.75 10.25 12 11L11.625 11.375Z';
const booth = r(3.25, 2.75, 17.5, 18.5, 3);
const curtain = 'M12.5 7.25H20.75V20Q20.75 21.25 18.25 21.25H12.5C12.5 17 14 16 15.5 14C14 12 12.5 11.5 12.5 7.25Z';
const stool = 'M6.5 16.5H10M8.25 16.5V21.25';
const sheet = r(3, 3.25, 18, 17.5, 3.25);
const thumbnails = [7.5, 13].flatMap(y => [6, 13].map(x => r(x, y, 5, 3.5, .875)));
const perforations = [5.5, 18.5].flatMap(y => [7, 12, 17].map(x => h(x - 1.375, y, 2.75, 1.5))).join('');

const prints = [
  photo('film-roll', 'film roll analog negative photography cartridge gulungan film foto kamera analog negatif klise',
    roll + strip + 'M3 7Q6.75 8 10.5 7M3 17Q6.75 18 10.5 17',
    [r(2, 2.25, 9, 19.5, 3) + h(3.5, 7, 6, 1.875) + h(3.5, 17, 6, 1.875), r(9, 5.25, 13, 13.5, 2.75) + holes],
    { light: strip + 'Z' + holes, dark: roll + h(4.25, 7, 5, 1.75) + h(4.25, 17, 5, 1.75) }, holes),
  photo('photo-album', 'album photobook pictures memories gallery collection album foto buku gambar kenangan galeri koleksi',
    book + 'M7.5 2.75V21.25' + scene + hill,
    r(3, 2, 18, 20, 4) + v(6.5, 3.75, 16.5, 1.875) + photoFrame,
    { light: book, dark: ['M7.5 2.75V21.25H7Q3.75 21.25 3.75 18V6Q3.75 2.75 7 2.75Z', photoFrame] }),
  photo('photo-booth', 'photobooth portrait kiosk curtain bilik foto mesin potret tirai studio otomatis',
    booth + 'M3.25 7.25H20.75M12.5 7.25C12.5 11.5 14 12 15.5 14C14 16 12.5 17 12.5 21.25' + stool,
    [r(2.5, 2, 19, 20, 3.75) +
      'M4.5 8H11C11.25 11.5 12 12 13.25 14Q11 16.5 11 20H6Q4.5 20 4.5 18.5Z' + h(9, 5, 6, 1.75),
      h(5.75, 16, 5, 2), v(8.25, 15.5, 5, 2)],
    { light: booth, dark: [curtain, 'M3.25 7.25V5.75Q3.25 2.75 6.25 2.75H17.75Q20.75 2.75 20.75 5.75V7.25Z' + h(9, 5, 6, 1.75)], darkStroke: 'M6.5 16.5H10M8.25 16.5V20.25' }),
  photo('contact-sheet', 'contact sheet print proof thumbnails grid gallery film lembar pratinjau foto cetak kisi galeri',
    sheet + 'M3 12H21M12 7.75V16.25', r(2.25, 2.5, 19.5, 19, 4) + thumbnails.join('') + perforations,
    { light: sheet + perforations, dark: thumbnails }, perforations),
];

export default [...modes, ...equipment, ...studio, ...prints];
