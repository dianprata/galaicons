import { c, r, layeredIcon } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { arrow, plus, sign, tick } from './controls-parts.mjs';
import { search } from './file-symbols.mjs';
import { h, v, diagonal, dots } from './studio-common.mjs';

const ui = (id, words, ...art) => layeredIcon(id, 'general', 'ui interface antarmuka ' + words, ...art);

const choices = 'M14 7H21M14 17H19';
const choicesFill = h(12.75, 7, 9.5) + h(12.75, 17, 7.5);
const boxes = r(2.75, 3.25, 7.5, 7.5, 2) + r(2.75, 13.25, 7.5, 7.5, 2);
const boxFills = [2.5, 12.5].map(y => r(2, y, 9, 9, 2.75));
const radios = c(6.5, 7, 3.75) + c(6.5, 17, 3.75);
const radioFills = c(6.5, 7, 4.5) + c(6.5, 17, 4.5);
const radioOuter = c(12, 12, 10.25);
const radioDot = c(12, 12, 4.5);
const page = r(4, 2.75, 16, 18.5, 4);
const pageFill = r(3, 1.75, 18, 20.5, 5);
const label = 'M7.75 6.75H13.25';
const fields = r(7.75, 9.75, 8.5, 3.25, 1) + 'M7.75 16.75H16.25';
const send = sign(arrow, 16.75, 17.5, .94);
const submitEdge = 'H8Q3 22.25 3 17.25V6.75Q3 1.75 8 1.75H16Q21 1.75 21 6.75';
const submitPage = 'M16 22.25' + submitEdge + 'V17.25Q21 22.25 16 22.25Z';
// Allow for the rounded ends of 1.8-unit strokes when matching filled shapes.
const sendStroke = sign(arrow, 16.8, 17.5, .95)[0];
const area = r(2.75, 3.75, 18.5, 16.5, 4);
const areaFill = r(1.75, 2.75, 20.5, 18.5, 5);
const resize = 'M15.5 16.75L17.75 14.5';
const field = r(2.5, 5.75, 19, 12.5, 4);
const fieldFill = r(1.5, 4.75, 21, 14.5, 5);
const magnifier = sign([search], 8.5, 12, .8)[0];
const caret = 'M14 11L15.75 12.75Q16.5 13.5 17.25 12.75L19 11';
const caretFill = 'M13.5 11.5A1 1 0 0 1 15 10L16.5 11.5L18 10A1 1 0 0 1 19.5 11.5L17.25 13.75Q16.5 14.5 15.75 13.75Z';
const one = 'M10.5 10L12.5 8.75V15.25';
const oneFill = 'M9.875 9.375L12 7.875Q13.5 6.875 13.5 8.625V15.25a1 1 0 0 1-2 0V10.625L11 11Q9.5 11.5 9.875 9.375Z';
const add = sign(plus, 17.25, 12, .425);
const codeFills = [1.375, 8.875, 16.375].map(x => r(x, 5.5, 6.25, 13, 2.5)).join('');
const codeCenters = [4.5, 12, 19.5];
const codeOpenings = codeCenters.map(x => r(x - 2, 6.875, 4, 10.25, 1.375)).join('');
// Short round strokes vary the dots while the rims keep a clear opening.
const codeMarks = 'M4.5 11.875v.25M12 11.875v.25M19.5 11.875v.25';
const codeDots = radius => codeCenters.map(x => c(x, 12, radius)).join('');
const left = r(5, 7, 4.5, 10, 2.25);
const right = r(14.5, 7, 4.5, 10, 2.25);
const handles = [r(4.25, 6, 6, 12, 3), r(13.75, 6, 6, 12, 3)];
const checkMark = sign(tick, 6.5, 7, .52)[1];

const fieldsAndChoices = [
  ui('checkbox-list', 'checkbox list checked checklist multiple select daftar kotak centang pilihan jamak',
    boxes + choices, boxFills[0] + checkMark + boxFills[1] + choicesFill,
    { light: boxFills.join(''), dark: choicesFill + checkMark }, checkMark),
  ui('form', 'form input fields register survey formulir isian pendaftaran survei masukan',
    page + label + fields, pageFill + h(6.75, 6.75, 7.5, 2) + r(6.75, 9.5, 10.5, 4, 1.25) + h(6.75, 16.75, 10.5, 2),
    { light: pageFill, dark: r(7, 9.5, 10, 3.75, 1.25), darkStroke: label + 'M7.75 16.75H16.25' }),
  ui('form-submit', 'submit form send registration apply kirim formulir ajukan daftar',
    'M9 21.25H8Q4 21.25 4 17.25V6.75Q4 2.75 8 2.75H16Q20 2.75 20 6.75V10.75' + label + 'M7.75 10.75H15.75' + send[0],
    ['M10 22.25' + submitEdge + 'V11.75H17Q15.5 11.75 15.5 14.75H12Q9.5 14.75 9.5 17.5Q9.5 19.75 12 20.25V21Q12 22.25 10 22.25Z' +
      h(6.75, 6.75, 7.5, 2) + h(6.75, 10.75, 9.5, 2), send[1]],
    { light: submitPage, darkStroke: label + 'M7.75 10.75H15.75' + sendStroke }),
  ui('radio-group', 'radio group single choice select options daftar opsi tunggal pilihan tombol',
    radios + choices, radioFills + c(6.5, 17, 2) + choicesFill,
    { light: radioFills, dark: choicesFill + c(6.5, 7, 1.875) }, c(6.5, 7, 1.625)),
  ui('radio-button-selected', 'radio button selected active choice opsi tunggal terpilih pilihan aktif tombol',
    c(12, 12, 9.25) + c(12, 12, 4), radioOuter + c(12, 12, 6.5) + radioDot,
    { light: radioOuter, dark: radioDot }),
  ui('text-area', 'textarea multiline input message resize kolom teks panjang pesan isian',
    area + 'M6.75 8.5H17.25M6.75 12.5H12' + resize,
    areaFill + h(5.5, 8.5, 12.75, 2.25) + h(5.5, 12.5, 7.5, 2.25) + diagonal(15.25, 17.25, 18, 14.5, .95),
    { light: areaFill, darkStroke: 'M6.75 8.5H17.25M6.75 12.5H12' + resize }),
  ui('combo-box', 'combobox autocomplete search select dropdown kolom pilihan dengan pencarian cari opsi',
    field + c(7.5, 11.25, 2.5) + 'M9.25 13L11 14.75' + caret, fieldFill + magnifier + caretFill,
    { light: fieldFill, dark: magnifier, darkStroke: caret }),
  ui('input-number', 'number quantity counter stepper input kolom angka dengan tombol tambah dan kurang jumlah',
    field + 'M5.5 12H8' + one + add[0], fieldFill + h(4.25, 12, 4.5, 1.875) + oneFill + add[1],
    { light: fieldFill, dark: oneFill, darkStroke: 'M5.5 12H8' + add[0] }),
  ui('input-otp', 'otp password pin verification passcode kolom kode sekali pakai verifikasi sandi',
    codeMarks, codeFills + codeDots(1.375),
    { light: codeFills, dark: codeDots(1) }, codeFills + codeOpenings),
  ui('range-slider', 'range slider filter limits min max interval penggeser batas minimum dan maksimum rentang',
    left + right + 'M2 12H5M9.5 12H14.5M19 12H22',
    [h(1.25, 12, 21.5), ...handles],
    { lightStroke: 'M2.15 12H21.85', dark: handles.join('') }),
];

// The halves follow the original star, divided through its rounded extrema.
const leftStar = 'M12 2.625Q10.875 2.625 9.75 5L8.9 6.8Q8.5 7.7 7.4 7.85L4.9 8.2Q.25 8.9 3.75 12.2L5.4 13.75Q6.25 14.5 6 15.7L5.55 18Q4.75 22.75 8.85 20.45L11 19.3Q11.5 19.025 12 19.025';
const rightStar = 'Q12.5 19.025 13 19.3L15.15 20.45Q19.25 22.75 18.45 18L18 15.7Q17.75 14.5 18.6 13.75L20.25 12.2Q23.75 8.9 19.1 8.2L16.6 7.85Q15.5 7.7 15.1 6.8L14.25 5Q13.125 2.625 12 2.625Z';
const star = leftStar + rightStar;
const faded = 'M12 5.5L13.5 8.5Q14 9.5 15.25 9.75L19.25 10.5L16.5 13Q15.5 14 15.75 15.25L16.5 18.75L13 16.75Q12.5 16.5 12 16.5Z';
const starUpper = 'M9.25 6.25L9.75 5Q12 .25 14.25 5L15.1 6.8Q15.5 7.7 16.6 7.85L19.1 8.2Q23.75 8.9 20.25 12.2L18.6 13.75Q18 14.25 18 15';
const starLower = 'M5.25 8.125L4.9 8.2Q.25 8.9 3.75 12.2L5.4 13.75Q6.25 14.5 6 15.7L5.55 18Q4.75 22.75 8.85 20.45L11 19.3Q12 18.75 13 19.3L15.15 20.45Q16 20.875 16.75 20.9';
const progress = 'M12 2.75A9.25 9.25 0 1 1 2.75 12';
const track = 'M2.75 12A9.25 9.25 0 0 1 12 2.75';
const sector = 'M12 5.75A6.25 6.25 0 1 1 5.75 12Q5.75 11 6.75 11H10Q11 11 11 10V6.75Q11 5.75 12 5.75Z';
const stepDots = dots([[4.5, 12], [12, 12], [19.5, 12]], 2.5);
const completedSteps = c(4.5, 12, 3.25) + c(12, 12, 3.25);
const pendingStep = c(19.5, 12, 3.25);
const steps = 'M7 12H9.5M14.5 12H17';
const prev = 'M5.5 8L2.5 12L5.5 16';
const next = 'M18.5 8L21.5 12L18.5 16';
const pageNumber = r(8.375, 6, 7.25, 12, 2);
const pageNumberFill = r(7.75, 5, 8.5, 14, 2.5);
const navigation = [
  ui('star-half', 'half star rating review score penilaian setengah bintang ulasan nilai',
    star + 'M12 2.625V19.025', star + faded, { light: star, dark: leftStar + 'Z' }, leftStar + 'Z'),
  ui('star-off', 'star disabled unstar remove favorite bintang dicoret nonaktif hapus favorit',
    starUpper + starLower + 'M3 3L21 21', [starUpper + 'Z' + starLower + 'Z', diagonal(3, 3, 21, 21, 1.125)],
    { light: star, darkStroke: 'M3 3L21 21' }),
  ui('progress-ring', 'progress ring circular loading percentage indikator kemajuan melingkar proses memuat',
    progress + track + 'M12 6.5A5.5 5.5 0 1 1 6.5 12',
    c(12, 12, 10.25) + c(12, 12, 8) + sector, { lightStroke: track, darkStroke: progress, dark: sector }),
  ui('stepper', 'stepper progress steps sequence stages indikator urutan langkah tahap proses',
    stepDots + steps, [completedSteps + pendingStep, h(5, 12, 14, 2.25)],
    { light: pendingStep, lightStroke: steps, dark: completedSteps }, c(4.5, 12, 2.5)),
  ui('pagination', 'page numbers next previous browse penomoran halaman navigasi berikutnya sebelumnya',
    prev + pageNumber + next + one,
    [pageNumberFill + oneFill, diagonal(5, 8, 2.5, 12), diagonal(2.5, 12, 5, 16),
      diagonal(19, 8, 21.5, 12), diagonal(21.5, 12, 19, 16)],
    { light: pageNumberFill, dark: oneFill, darkStroke: 'M5 8L2.175 12L5 16M19 8L21.825 12L19 16' }),
];

const tip = 'M2.75 7.5Q2.75 3.75 6.5 3.75H17.5Q21.25 3.75 21.25 7.5V11Q21.25 14.75 17.5 14.75H15L12.75 17Q12 17.75 11.25 17L9 14.75H6.5Q2.75 14.75 2.75 11Z';
const target = c(12, 21, 1.5);
const pointer = 'M2.5 11.25Q2 9.75 3.5 10.25L13.25 13.75Q14.75 14.25 13.25 15L9 16.5L7.25 20.75Q6.75 22.25 6 20.75Z';
const menu = 'M7 8V6.75Q7 3 10.75 3H17.75Q21.5 3 21.5 6.75V13.75Q21.5 17.5 17.75 17.5H16.5';
const options = 'M11 7.25H17.5M14.5 10.75H17.5';
const window = r(2.5, 4.25, 19, 15.5, 4);
const windowFill = r(1.75, 3.5, 20.5, 17, 4.75);
const modal = r(6.25, 7.75, 11.5, 8.5, 2);
const sheet = 'M3 14Q3 10 7 10H17Q21 10 21 14V17.25A5 5 0 0 1 16 22.25H8A5 5 0 0 1 3 17.25Z';
const banner = r(2.5, 6.5, 19, 11, 3.5);
const bannerFill = r(1.75, 5.75, 20.5, 12.5, 4.25);
const info = c(6.5, 10, 1);
const labels = 'M11 10H17.5M11 14H15';
const avatar = c(6.25, 6.75, 3.5);
const profileFill = c(6.25, 6.75, 4.25) + h(12, 4.75, 10) + h(12, 9, 7);
const bars = 'M13 5H21M13 9H18M3 15H21M3 20H15';
const box = 'M2.75 12.75L5.25 7Q5.75 6 7 6H17Q18.25 6 18.75 7L21.25 12.75V17Q21.25 20.5 17.75 20.75Q12 21.5 6.25 20.75Q2.75 20.5 2.75 17Z';
const notch = 'M2.75 12.75H8C8 17.25 16 17.25 16 12.75H21.25';
const tray = notch + 'V17Q21.25 20.5 17.75 20.75Q12 21.5 6.25 20.75Q2.75 20.5 2.75 17Z';
const empty = 'M12 2.25V3M6.5 2.5L7 3M17.5 2.5L17 3';

const surfaces = [
  ui('tooltip', 'tooltip hint hover help keterangan mengambang petunjuk bantuan',
    tip + 'M7.25 9.25H16.75', tip + h(6.25, 9.25, 11.5, 2.5) + target,
    { light: tip, dark: target, darkStroke: 'M7.25 9.25H16.75' }, target),
  ui('context-menu', 'context menu right click cursor options menu klik kanan kursor pilihan',
    menu + options + pointer, [menu + 'L16 12.75L7 9Z' + h(10, 7, 8.5, 2.25) + h(14, 10.75, 4.5, 2), pointer],
    { light: r(7, 3, 14.5, 14.5, 3.75), dark: pointer, darkStroke: options }),
  ui('dialog', 'dialog window modal popup confirmation jendela dialog konfirmasi kotak',
    window + modal + 'M10 12H14',
    [windowFill + r(4.5, 6.25, 15, 11.5, 2.75), modal + h(9, 12, 6, 2)],
    { light: windowFill, dark: modal + h(9, 12, 6, 2) }),
  ui('bottom-sheet', 'mobile drawer overlay panel swipe up bottom sheet panel dari bawah geser tarik',
    page + 'M4 14Q4 11 7 11H17Q20 11 20 14M10 14.5H14',
    pageFill + r(5.5, 4.25, 13, 5.25, 1.75) + h(9, 14, 6, 2),
    { light: pageFill, dark: sheet + h(9, 14.5, 6, 1.75) }),
  ui('banner', 'notification banner notice message info pita informasi pemberitahuan pesan',
    banner + labels + 'M6.5 13V14.5',
    bannerFill + info + v(6.5, 12, 3.5, 2) + h(10, 10, 8.5, 2) + h(10, 14, 6, 2),
    { light: bannerFill, dark: info + v(6.5, 12, 3.5, 2), darkStroke: labels }, info),
  ui('skeleton-loading', 'skeleton placeholder content loading kerangka pemuatan konten memuat profil',
    avatar + bars, profileFill + h(1.75, 15, 20.5, 2.75) + h(1.75, 20, 14.75, 2.75),
    { light: profileFill, darkStroke: 'M2.65 15H21.35M2.65 20.475H15.6' }),
  ui('empty-state', 'empty state inbox no results nothing wadah kosong tidak ada hasil kotak masuk',
    box + notch + empty,
    [tray, 'M4 11L6 6.5Q6.5 5.5 7.5 5.5H16.5Q17.5 5.5 18 6.5L20 11H14Q14 14 12 14Q10 14 10 11Z',
      v(12, 1.125, 3, 2), diagonal(6.25, 2, 7.5, 3.125, .95), diagonal(17.75, 2, 16.5, 3.125, .95)],
    { light: box, dark: tray, darkStroke: empty }),
];

// A 4.15 outer arc leaves 0.85 for the facing corner on a five-unit edge.
const rowGrid = panel(3.9, 3.15, 16.2, 9.575, 3.25);
const colGrid = panel(3.15, 3.9, 9.575, 16.2, 3.25);
const rowPlus = sign(plus, 12, 19, .675);
const colPlus = sign(plus, 19, 12, .675);
const rows = [
  panel(3, 2.25, 8.125, 5, 4.15, 1.75, 1.75, .85),
  panel(3, 8.625, 8.125, 5, .85, 1.75, 1.75, 4.15),
  panel(12.875, 2.25, 8.125, 5, 1.75, 4.15, .85, 1.75),
  panel(12.875, 8.625, 8.125, 5, 1.75, .85, 4.15, 1.75),
];
const cols = [
  panel(2.25, 3, 5, 8.125, 4.15, .85, 1.75, 1.75),
  panel(2.25, 12.875, 5, 8.125, 1.75, 1.75, .85, 4.15),
  panel(8.625, 3, 5, 8.125, .85, 4.15, 1.75, 1.75),
  panel(8.625, 12.875, 5, 8.125, 1.75, 1.75, 4.15, .85),
];
// Outer radius 3.25 = 5-unit row minus the 1.75 inner corner.
// The Outline centerline sits 0.9 units inside the same outer frame.
const grid = r(2.65, 3.4, 18.7, 17.2, 2.35);
const freeze = 'M10 3.4V20.6M10 9.25H21.35M10 14.75H21.35';
const frozenColumn = 'M5 2.5H6.75A2.5 2.5 0 0 1 9.25 5V19A2.5 2.5 0 0 1 6.75 21.5H5' +
  'A3.25 3.25 0 0 1 1.75 18.25V5.75A3.25 3.25 0 0 1 5 2.5Z' + v(5.5, 8.5, 7, 2.125);
const frozenRows =
  'M12.75 2.5H19A3.25 3.25 0 0 1 22.25 5.75A1.75 1.75 0 0 1 20.5 7.5' +
  'H12.75A1.75 1.75 0 0 1 11 5.75V4.25A1.75 1.75 0 0 1 12.75 2.5Z' +
  r(11, 9.5, 11.25, 5, 1.75) +
  'M12.75 16.5H20.5A1.75 1.75 0 0 1 22.25 18.25A3.25 3.25 0 0 1 19 21.5' +
  'H12.75A1.75 1.75 0 0 1 11 19.75V18.25A1.75 1.75 0 0 1 12.75 16.5Z';
const tables = [
  ui('table-add-row', 'table spreadsheet insert add row tambah baris tabel sisipkan',
    rowGrid + 'M12 3.15V12.725M3.9 7.9375H20.1' + rowPlus[0], [...rows, rowPlus[1]],
    { light: rows, darkStroke: rowPlus[0] }),
  ui('table-add-column', 'table spreadsheet insert add column tambah kolom tabel sisipkan',
    colGrid + 'M3.15 12H12.725M7.9375 3.9V20.1' + colPlus[0], [...cols, colPlus[1]],
    { light: cols, darkStroke: colPlus[0] }),
  ui('table-freeze-column', 'table freeze column lock pin spreadsheet bekukan kolom tabel kunci sematkan',
    grid + freeze + 'M6.375 9.5V14.5',
    frozenColumn + frozenRows,
    { light: frozenRows, dark: frozenColumn }),
];

export default [...fieldsAndChoices, ...navigation, ...surfaces, ...tables];
