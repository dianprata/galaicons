import { c, r, layeredIcon } from '../draw.mjs';
import { arrow, favorite, pen, plus, sign, tick } from './controls-parts.mjs';
import { photoFrame, photoFill, photoPanel, editPanel, hills, hillside } from './media-shapes.mjs';
import { panel } from './shared-shapes.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const photo = (name, ...parts) => layeredIcon(name, 'photography', ...parts);
const action = (id, keywords, [line, fill, dot = ''], solidMark = false) => photo(
  'image-' + id, keywords + ' picture photo foto gambar',
  photoFrame + line + hills, [photoFill, fill],
  {
    light: id === 'edit' ? editPanel : photoPanel,
    dark: solidMark ? [hillside, fill] : hillside,
    darkStroke: solidMark ? '' : line,
  }, dot,
);
const pin = [
  'M18 10C17 9.1 14.75 7 14.75 5.3a3.25 3.25 0 0 1 6.5 0C21.25 7 19 9.1 18 10Z',
  'M17.25 10.35C16 9.3 13.9 7.15 13.9 5.3a4.1 4.1 0 0 1 8.2 0C22.1 7.15 20 9.3 18.75 10.35Q18 11 17.25 10.35Z' + c(18, 5.25, 1.5),
  c(18, 5.25, 1.1),
];
const padlock = [
  r(14.75, 5.5, 6.5, 4.25, 1.25) + 'M16 5.5V4a2 2 0 0 1 4 0v1.5',
  r(14, 4.75, 8, 5.75, 2) + 'M15.25 4.75V4a2.75 2.75 0 0 1 5.5 0v.75Z' +
    'M16.875 4.75V4a1.125 1.125 0 0 1 2.25 0v.75Z',
];

const compareFrame = 'M8.5 4H7Q3 4 3 8V16Q3 20 7 20H8.5M15.5 4H17Q21 4 21 8V16Q21 20 17 20H15.5';
const ridge = 'M3 15L6.25 11.5Q7.75 10 9.25 11.5L12 14.25M12 16L15 13Q16.5 11.5 18 13L21 16';
const divider = 'M12 2.5V21.5';
const collage = panel(2.9, 2.9, 18.2, 18.2, 4.5);
const collageLeft = panel(2, 2, 9.5, 20, 5.4, 2.5, 2.5, 5.4);
const collageTop = panel(13.5, 2, 8.5, 8.25, 2.5, 5.4, 2.5, 2.5);
const collageBottom = panel(13.5, 12.25, 8.5, 9.75, 2.5, 2.5, 5.4, 2.5);
const collageSun = c(7.25, 7.25, 1.375);
const collageHill = 'M2 16L6 12Q7 11 8 12L11.5 15.5V19.5A2.5 2.5 0 0 1 9 22H7.4A5.4 5.4 0 0 1 2 16.6Z';
const tilt = 'M4.5 7.75L15.75 4.25Q18 3.55 18.7 5.8L21.4 14.4Q22.1 16.65 19.85 17.35L8.6 20.85Q6.35 21.55 5.65 19.3L2.95 10.7Q2.25 8.45 4.5 7.75Z';
const level = 'M3 12H21';
const sizeFrame = 'M9 3.9H7Q2.9 3.9 2.9 8V17Q2.9 21.1 7 21.1H16Q20.1 21.1 20.1 17V15';
const sizeEdge = 'M9 3H7Q2 3 2 8V17Q2 22 7 22H16Q21 22 21 17V15';
const expand = 'M10.5 13.5L21 3M14 3H21V10';
const expandFill = 'M9.7 12.7L18.3 4.1H14a1.1 1.1 0 0 1 0-2.2H21Q22.1 1.9 22.1 3V10a1.1 1.1 0 0 1-2.2 0V5.7L11.3 14.3a1.13 1.13 0 0 1-1.6-1.6Z';

const exposure = r(3, 3, 18, 18, 5);
const [plusLine, plusCut] = sign(plus, 8.5, 8.5, .67);
const crescent = 'M16.75 3.5A9.5 9.5 0 0 1 16.75 20.5C13.5 17 13.5 7 16.75 3.5Z';
const rays = 'M7.5 3V5M2.5 7L4 8M2 12H3.5M2.5 17L4 16M7.5 21V19';
const iris = 'M2.4 10.9Q6.5 4.5 12 4.5T21.6 10.9Q22.3 12 21.6 13.1Q17.5 19.5 12 19.5T2.4 13.1Q1.7 12 2.4 10.9Z';
const glint = c(13.5, 10.5, 1.25);
const cutout = c(12, 9, 3.25) + 'M5.5 20.5Q6 15 12 15T18.5 20.5Z';
const corners = 'M3 7V5Q3 3 5 3H7M17 3H19Q21 3 21 5V7M3 11V15M21 11V15';

export default [
  action('edit', 'sunting gambar edit pencil pensil ubah', sign(pen, 17.9, 6, .77), true),
  action('check', 'gambar terpilih selected approved centang pilih', sign(tick, 18, 6, .87)),
  action('heart', 'foto favorit like favorite love suka hati', sign(favorite, 18, 6, .8), true),
  action('download', 'unduh gambar save simpan', sign(arrow, 18, 6, .8, 90)),
  action('upload', 'unggah gambar import impor', sign(arrow, 18, 6, .8, -90)),
  photo('image-broken', 'gambar gagal dimuat missing error broken unavailable rusak hilang foto',
    'M12 4H7Q3 4 3 8V16Q3 20 7 20H9L12 12H8.5ZM16 4H17Q21 4 21 8V16Q21 20 17 20H13L16.5 9H14Z',
    ['M12.8 3H7Q2 3 2 8V16Q2 21 7 21H9.75L13.25 11.25H9.75Z' + c(6.5, 7.5, 1.5),
      'M15.5 3H17Q22 3 22 8V16Q22 21 17 21H12.25L15.75 10H13Z'],
    { light: 'M12 4H7Q3 4 3 8V16Q3 20 7 20H9L12 12H8.5Z',
      dark: 'M16 4H17Q21 4 21 8V16Q21 20 17 20H13L16.5 9H14Z' + c(6.5, 7.5, 1.25) }, c(6.5, 7.5, 1.25)),
  action('location', 'lokasi foto pin place geotag tempat peta', pin, true),
  action('lock', 'foto pribadi privacy secure private kunci gembok', padlock, true),
  photo('image-compare', 'foto sebelum dan sesudah before after split slider bandingkan gambar',
    compareFrame + divider + ridge,
    ['M9.25 3H7Q2 3 2 8V16Q2 21 7 21H9.25V12.6L8.4 11.75Q7.5 10.85 6.6 11.75L4 14.35V8Q4 5 7 5H9.25Z',
      'M14.75 3H17Q22 3 22 8V16Q22 21 17 21H14.75V14.8L16 13.55Q16.5 13.05 17 13.55L20 16.55V8Q20 5 17 5H14.75Z',
      v(12, 1.5, 21, 2)],
    { light: r(3, 4, 18, 16, 4),
      dark: ['M3 15L6.25 11.5Q7.75 10 9.25 11.5L12 14.25V20H7Q3 20 3 16Z',
        'M12 16L15 13Q16.5 11.5 18 13L21 16Q21 20 17 20H12Z'], darkStroke: divider }),
  photo('image-collage', 'kolase foto mosaic grid layout panel susunan bingkai gambar',
    collage + 'M11.5 3V21M11.5 11.25H21M3 15L6 12Q7 11 8 12L11.5 15.5',
    [collageLeft + collageSun + 'M3.46 13.52L5.5 11.48Q6.75 10.23 8 11.48L10.04 13.52a.94 .94 0 0 1-1.33 1.33L7.1 13.24Q6.75 12.89 6.4 13.24L4.79 14.85a.94 .94 0 0 1-1.33-1.33Z',
      collageTop, collageBottom],
    { light: collageLeft + collageBottom, dark: [collageSun, collageHill, collageTop] },
    collageSun),
  photo('image-straighten', 'luruskan foto horizon level rotate tilt putar kemiringan gambar',
    tilt + level, tilt + h(5, 12, 14, 2), { light: tilt, darkStroke: level }),
  photo('image-resize', 'ubah ukuran gambar scale expand enlarge photo perbesar foto',
    sizeFrame + expand,
    [sizeEdge + 'a1 1 0 0 0-2 0V17Q19 20 16 20H7Q4 20 4 17V8Q4 5 7 5H9a1 1 0 0 0 0-2Z', expandFill],
    { light: sizeEdge + 'H11Q9 15 9 13Z', darkStroke: expand }),
  photo('exposure-compensation', 'kompensasi pencahayaan brightness ev plus minus light terang gelap eksposur',
    exposure + plusLine + 'M5 19L19 5M13.75 15.75H18.25',
    r(2, 2, 20, 20, 5.5) + plusCut + diagonal(5.5, 18.5, 18.5, 5.5, .85) + h(13, 15.75, 6, 1.75),
    { light: exposure, dark: 'M4.5 19.5L19.5 4.5Q21 6 21 8V16a5 5 0 0 1-5 5H8Q6 21 4.5 19.5Z' + h(13, 15.75, 6, 1.75),
      darkStroke: plusLine }),
  photo('white-balance', 'keseimbangan putih temperature color warmth sun auto suhu warna matahari',
    rays + c(8.25, 12, 3.5) + crescent,
    [c(8.25, 12, 3.75), crescent, v(7.5, 2, 4, 2), v(7.5, 18, 4, 2),
      diagonal(2.5, 7, 4, 8, 1), h(1, 12, 2.5, 2), diagonal(2.5, 17, 4, 16, 1)],
    { light: crescent, dark: c(8.25, 12, 3.5), darkStroke: rays }),
  photo('red-eye', 'koreksi mata merah flash remove pupil retouch foto',
    iris + c(12, 12, 4.125),
    iris + c(12, 12, 5.25) + c(12, 12, 3.5) + glint,
    { light: iris, dark: c(12, 12, 4.25) + glint }, c(13, 11, 1)),
  photo('background-remove', 'hapus latar foto transparent cutout portrait isolate transparan belakang potong',
    corners + cutout,
    ['M2 7V5Q2 2 5 2H7a1 1 0 0 1 0 2H5Q4 4 4 5V7a1 1 0 0 1-2 0ZM17 2H19Q22 2 22 5V7a1 1 0 0 1-2 0V5Q20 4 19 4H17a1 1 0 0 1 0-2Z',
      v(3, 10, 6, 2), v(21, 10, 6, 2), c(12, 9, 3.9),
      'M4.75 19.75Q5.5 14.5 12 14.5T19.25 19.75Q19.5 21.5 17.75 21.5H6.25Q4.5 21.5 4.75 19.75Z'],
    { lightStroke: corners, dark: cutout }),
];
