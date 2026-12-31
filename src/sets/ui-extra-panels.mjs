import { c, r, layeredIcon } from '../draw.mjs';
import { house } from './smile-forms.mjs';
import { ribbon, houseFill, houseRoof, houseWalls } from './controls-general.mjs';
import { cards } from './core.mjs';
import { cross, lock, pen, sign, tick } from './controls-parts.mjs';
import { clock, search, star } from './file-symbols.mjs';
import { dots, h, v } from './studio-common.mjs';

const ui = (id, ...parts) => layeredIcon(id, 'general', ...parts);
const inset = (path, y, scale) => sign([path], 12, y, scale)[0];
const stamp = (path, y, scale) => ['', inset(path, y, scale * 1.125), inset(path, y, scale)];
function houseMark(id, words, [stroke, fill, ink = '']) {
  const layers = id === 'lock'
    ? { light: houseRoof, dark: houseWalls + fill }
    : { light: houseFill, dark: ink, darkStroke: stroke };
  return ui('home-' + id, 'house rumah beranda ' + words, house + stroke, houseFill + fill, layers, ink);
}
function saved(id, words, [stroke, fill, ink = '']) {
  return ui('bookmark-' + id, 'save simpan penanda ' + words, ribbon + stroke, ribbon + fill,
    { light: ribbon, dark: ink, darkStroke: stroke }, ink);
}

const rows = [[4, 5], [4, 12], [4, 19]];
const bullets = dots(rows, 1.125);
const bars = 'M8.5 5H21M8.5 12H12.5M8.5 19H10.5';
const bold = dots(rows, 1.75) + h(7.5, 5, 14.5) + h(7.5, 12, 6) + h(7.5, 19, 4);
function list(id, words, [stroke, fill]) {
  return ui('list-' + id, 'daftar baris row ' + words, bars + stroke, [bold, fill],
    { lightStroke: bars, dark: bullets, darkStroke: stroke }, bullets);
}
const lens = [c(17.625, 16, 2.625) + 'M19.5 17.875L21.75 20.125', sign([search], 18.75, 17, .96)[0]];
const filter = [
  'M15 14Q15 13.5 15.75 13.5H21Q22.5 13.5 21.5 14.75L19.5 17Q19 17.5 19 18.25V20L17.25 21V18.25Q17.25 17.5 16.75 17L15.375 15.25Q15 14.75 15 14Z',
  'M13.875 14Q13.875 12.5 15.75 12.5H21Q24 12.5 22 15.25L20.375 17.5Q20 18 20 18.625V20Q20 20.625 19.375 21L17.875 21.875Q16 22.875 16 20.875V18.5Q16 18 15.625 17.5L14.375 15.75Q13.875 15 13.875 14Z',
];

const tiles = cards.slice(0, 3).join('');
const tile = (id, words, [stroke, fill]) => ui('grid-' + id, 'tile widget apps kisi aplikasi ' + words,
  tiles + stroke, tiles + fill,
  id === 'edit' ? { light: tiles, dark: fill } : { light: tiles, darkStroke: stroke });

// The stroke follows one closed contour, inset by half the default width.
// The cubic handles keep its outer edge on the filled tab and pane curves.
const tab = 'M2.9 7C2.9 4.5 4 3.4 6.5 3.4C9 3.4 10.1 4.5 10.1 7V8.9';
const pane = 'H20C20.85 8.9 21.1 9.15 21.1 10V16.25C21.1 19.25 19.75 20.6 16.75 20.6H7.25C4.25 20.6 2.9 19.25 2.9 16.25Z';
const idle = 'M13.75 5H15M19 5H20.25';
const idleFill = h(12.5, 5, 3.75) + h(17.75, 5, 3.75);
const tabCap = 'M2 7Q2 2.5 6.5 2.5Q11 2.5 11 7V8';
const paneEdge = 'H20Q22 8 22 10V16.25Q22 21.5 16.75 21.5H7.25Q2 21.5 2 16.25Z';
const openTab = tabCap + paneEdge;
const tabLabel = h(6.25, 14.5, 7, 2);

const field = r(2.5, 5.75, 19, 12.5, 4);
const fieldFill = r(1.5, 4.75, 21, 14.5, 5);
const caret = 'M8 9V15M12 12H16.5';
const caretFill = v(8, 8.25, 7.5, 2) + h(11, 12, 6.5, 2);
const select = 'M7 12H10M13.75 11L15.25 12.75Q16 13.625 16.75 12.75L18.25 11';
const selectFill = h(5.5, 12, 5.75, 2.25) +
  'M13 11.5C12.125 10.5 13.625 9 14.625 10L16.25 11.625L17.875 10C18.875 9 20.375 10.5 19.5 11.5L17.25 14Q16.25 15.125 15.25 14Z';

const table = r(2.75, 3.5, 18.5, 17, 4);
const tableTop = 'M1.75 7.5Q1.75 2.5 6.75 2.5H17.25Q22.25 2.5 22.25 7.5';
const head = tableTop + 'V8.75H1.75Z';
// Extend the tint under the header to avoid a hairline at fractional sizes.
const tableBody = 'M1.75 7.5H22.25V16.5Q22.25 21.5 17.25 21.5H6.75Q1.75 21.5 1.75 16.5Z';
const cells = 'M9 8.75V20.5M2.75 14.5H21.25';
const dividers = [r(8, 8.75, 2, 12.75), r(1.75, 13.5, 20.5, 2)];
const tableFill = tableTop + 'Z' +
  r(1.75, 9.25, 6.25, 4.5, .75) + r(10, 9.25, 12.25, 4.5, .75) +
  'M1.75 15.5H8V21.5H6.75Q1.75 21.5 1.75 16.5ZM10 15.5H22.25V16.5Q22.25 21.5 17.25 21.5H10Z';

const expanded = r(3, 7, 18, 10, 3.5);
const expandedFill = r(2, 6, 20, 12, 4.5);
const folds = 'M5 3H19M5 21H19';
const foldsFill = h(4, 3, 16) + h(4, 21, 16);
const collapse = 'M7 12H10M14 13L15.5 11.5Q16 11 16.5 11.5L18 13';
const foldCut = h(6, 12, 5, 2) +
  'M13.25 12.375L15 10.5Q16 9.5 17 10.5L18.75 12.375C19.75 13.375 18.25 14.75 17.25 13.75L16 12.5L14.75 13.75C13.75 14.75 12.25 13.375 13.25 12.375Z';
const slide = r(6.5, 4, 11, 16, 3.75);
const slideFill = r(5.5, 3, 13, 18, 4.75);
const slides = 'M2.5 7.75V16.25M21.5 7.75V16.25';
const sides = v(2.5, 6, 12, 2.25) + v(21.5, 6, 12, 2.25);
const caption = h(9.5, 16, 5, 1.875);

export default [
  houseMark('lock', 'private secure access pribadi aman kunci akses', lock(12, 12.25)),
  houseMark('search', 'find browse property cari telusuri properti', stamp(search, 13.5, 1)),
  houseMark('star', 'favorite featured rating favorit pilihan bintang', stamp(star, 13, .95)),
  saved('clock', 'read later history recent baca nanti jam riwayat terbaru', stamp(clock, 10.125, .92)),
  saved('star', 'favorite important highlight favorit penting bintang', stamp(star, 10.125, .825)),
  saved('x', 'remove delete clear cancel hapus batal batalkan', cross(12, 10.25, 1)),
  list('search', 'find lookup cari telusuri pencarian', lens),
  list('filter', 'narrow results funnel saring penyaring hasil corong', filter),
  list('x', 'clear cancel reject remove bersihkan batal tolak hapus', cross(18.25, 17.25, 1)),
  tile('check', 'select done confirm pilih selesai centang', sign(tick, 17.75, 17.625, .89)),
  tile('edit', 'change customize pencil sunting ubah pensil atur', sign(pen, 17.75, 17.75, .765)),
  tile('x', 'remove close delete hapus tutup', cross(17.5, 17.5, 1)),
  ui('tabs', 'browser window switch pane navigation tab peramban jendela pindah navigasi',
    tab + pane + idle + 'M7.25 14.5H12.25', openTab + tabLabel + idleFill,
    { light: 'M2 7H11V8' + paneEdge, dark: tabCap + 'H2Z' + tabLabel + idleFill }),
  ui('input-field', 'form text box cursor type formulir teks kolom ketik kursor masukan',
    field + caret, fieldFill + caretFill, { light: fieldFill, darkStroke: caret }),
  ui('dropdown', 'form select options menu expand pilihan pilih formulir buka',
    field + select, fieldFill + selectFill, { light: fieldFill, darkStroke: select }),
  ui('table', 'data spreadsheet rows columns cells tabel baris kolom sel lembar kerja',
    table + 'M2.75 8.75H21.25' + cells, tableFill, { light: tableBody, dark: [head, ...dividers] }),
  ui('accordion', 'section expand collapse details panel bagian buka tutup lipat rincian',
    expanded + folds + collapse, expandedFill + foldCut + foldsFill,
    { light: expandedFill, dark: foldsFill, darkStroke: collapse }),
  ui('carousel', 'gallery slider cards swipe slides galeri geser kartu tayangan',
    slide + slides + 'M10.25 16H13.75', slideFill + sides + caption,
    { light: sides, dark: slideFill + caption }),
];
