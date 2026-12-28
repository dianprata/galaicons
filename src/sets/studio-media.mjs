import { c, r, icon } from '../draw.mjs';
import { camera } from './smile-forms.mjs';
import { h, v, dots, diagonal, play } from './studio-common.mjs';
const media = (id, ...parts) => icon(id, 'media', ...parts);
const disc = c(12, 12, 9.75);
const control = (name, terms, symbol, hole = symbol) =>
  media(name, 'player audio video pemutar ' + terms, disc + symbol, c(12, 12, 10.5) + hole, disc);
const fast = (dir, name, terms) => {
  const tri = (x) =>
    'M' +
    x +
    ' 6q0-2 ' +
    dir * 1.8 +
    '-.9l' +
    dir * 6.4 +
    ' 5.8q' +
    dir * 1.65 +
    ' 1.1 0 2.2l' +
    -dir * 6.4 +
    ' 5.8Q' +
    x +
    ' 20 ' +
    x +
    ' 18Z';
  const one = tri(dir > 0 ? 3 : 21),
    two = tri(12);
  return media(name, 'seek skip video audio putar ' + terms, one + two, [one, two], two);
};
const grooves = 'M5.5 12A6.5 6.5 0 0 1 12 5.5M12 18.5a6.5 6.5 0 0 0 6.5-6';
const note = 'M10 17V4.1Q10 3 11.06 3.29L17.94 5.21Q19 5.5 19 6.6V8.9Q19 10 17.94 9.71L10 7.5';
const deck = r(3, 5, 18, 14, 3.75),
  tape = r(6.5, 8, 11, 5.5, 2.75);
const scales = [6, 13, 18.5, 12, 7];
const eyes = [
  [12, 6.5],
  [17.5, 12],
  [12, 17.5],
  [6.5, 12],
];
const cinema = 'M4.1 10H19.9Q21 10 21 10.95V16.05Q21 21 16.05 21Q12 21.72 7.95 21Q3 21 3 16.05V10.95Q3 10 4.1 10Z';
const clap = 'M2.82 8.92L2.5 7Q2.25 5.75 3.5 5.5L18.5 2.5Q20 2.25 20.25 3.75L20.57 5.51Q20.75 6.5 19.76 6.69L4.07 9.79Q3 10 2.82 8.92Z';
const panel = r(2.5, 4, 19, 16, 4.25),
  display = r(1.75, 3.25, 20.5, 17.5, 5);
const movie = (id, terms, outline, holes, shade = panel) =>
  media(id, 'video player screen pemutar layar ' + terms, panel + outline, display + holes, shade);
const point = 'M12 21.25Q10.25 21.25 9.75 18.5L9 14.5Q8.5 11.75 10 12Q12 12.75 14 12Q15.5 11.75 15 14.5L14.25 18.5Q13.75 21.25 12 21.25Z';
const sound = 'M6.5 19a9 9 0 1 1 11 0M6.5 14a5.75 5.75 0 1 1 11 0';
const shot = (name, terms, path, hole, ink = '') =>
  media('camera-' + name, 'photo capture kamera foto ' + terms, camera + path, camera + hole, camera, ink);
const speaker = r(5, 2.5, 14, 19, 4.25);
const monitor = r(5, 2.5, 14, 19, 4.75);
const perforations = [5, 10.5, 16].flatMap((y) => [3, 17].map((x) => r(x, y, 4, 3, 0.5))).join('');
const aperture = 'M8.05 11.05L9.2 9.05Q9.75 8.1 10.85 8.1H13.15Q14.25 8.1 14.8 9.05L15.95 11.05Q16.5 12 15.95 12.95L14.8 14.95Q14.25 15.9 13.15 15.9H10.85Q9.75 15.9 9.2 14.95L8.05 12.95Q7.5 12 8.05 11.05Z';
const mix =
  'M3 5H5Q8.04 4.86 10 8.5L14 15.5Q15.96 19.14 19 19H20.5M18 16L20.22 18.22Q21 19 20.22 19.78L18 22M3 19H5Q8.04 19.14 10 15.5M14 8.5Q15.96 4.86 19 5H20.5M18 2L20.22 4.22Q21 5 20.22 5.78L18 8';
const hills = 'M3.057 16.943L7.4 12.6Q9 11 10.6 12.6L17.943 19.943';
export default [
  control('play-circle', 'start putar mulai', play),
  control('pause-circle', 'hold jeda berhenti', 'M9.5 8.5v7M14.5 8.5v7', v(9.5, 7.5, 9) + v(14.5, 7.5, 9)),
  control('stop-circle', 'end hentikan akhiri', r(8.5, 8.5, 7, 7, 2.125), r(8, 8, 8, 8, 2.375)),
  control('record', 'recording capture rekaman rekam', c(12, 12, 4.25), c(12, 12, 6) + c(12, 12, 4)),
  fast(1, 'fast-forward', 'next maju cepat'),
  fast(-1, 'rewind', 'previous mundur cepat'),
  media(
    'eject',
    'disk remove keluarkan cakram lepas',
    'M3.78 14.05L11.3 4.85Q12 4 12.7 4.85L20.22 14.05Q21 15 19.77 15H4.23Q3 15 3.78 14.05ZM3 20H21',
    ['M4.5 16Q1 16 3.25 13.25L10.25 4Q12 1.75 13.75 4L20.75 13.25Q23 16 19.5 16Z', h(2, 20, 20, 3)],
    'M3.78 14.05L11.3 4.85Q12 4 12.7 4.85L20.22 14.05Q21 15 19.77 15H4.23Q3 15 3.78 14.05Z',
  ),
  media(
    'repeat-one',
    'single loop track satu lagu ulangi',
    'M3 12V10.48Q3 6 7.48 6H18.5M16 3L18.22 5.22Q19 6 18.22 6.78L16 9M21 12V13.52Q21 18 16.52 18H5.5M8 15L5.78 17.22Q5 18 5.78 18.78L8 21M10.5 11L11.78 10.04Q12.5 9.5 12.5 10.4V14.5',
    [
      'M2 12V10.48Q2 5 7.48 5H14.32Q15 5 15 4.28V3Q15 1.5 16.5 2.4L20 5.4Q20.75 6 20 6.6L16.5 9.6Q15 10.5 15 9V7.72Q15 7 14.32 7H7.48Q4 7 4 10.48V12A1 1 0 0 1 2 12ZM22 12V13.52Q22 19 16.52 19H9.68Q9 19 9 19.72V21Q9 22.5 7.5 21.6L4 18.6Q3.25 18 4 17.4L7.5 14.4Q9 13.5 9 15V16.28Q9 17 9.68 17H16.52Q20 17 20 13.52V12A1 1 0 0 1 22 12Z',
      v(12.5, 8.5, 7, 2),
      diagonal(10.5, 11, 12.5, 9.5, 1),
    ],
    r(3, 6, 18, 12, 5.25),
  ),
  media(
    'shuffle',
    'random mix music tracks acak putar lagu',
    mix,
    [
      'M3 4H5Q8.54 3.84 11 8L15 15Q16.73 18.12 19 18H20V20H19Q15.46 20.16 13 16L9 9Q7.27 5.88 5 6H3A1 1 0 0 1 3 4ZM3 20A1 1 0 0 1 3 18H5Q6.99 18 8.59 15.66Q9 15 9.72 15.36L10.28 15.64Q11 16 10.57 16.65Q8.2 20 5 20ZM13.43 7.35Q15.8 4 19 4H20V6H19Q17.01 6 15.41 8.34Q15 9 14.28 8.64L13.72 8.36Q13 8 13.43 7.35Z',
      'M17 2.5q0-2 1.5-.9l3.5 2.7q1 .7 0 1.4l-3.5 2.7Q17 9.5 17 7.5ZM17 16.5q0-2 1.5-.9l3.5 2.7q1 .7 0 1.4l-3.5 2.7Q17 23.5 17 21.5Z',
    ],
    'M16.58 2.59L19.92 4.41Q21 5 19.92 5.59L16.58 7.41Q15.5 8 15.5 6.77V3.23Q15.5 2 16.58 2.59ZM16.58 16.59L19.92 18.41Q21 19 19.92 19.59L16.58 21.41Q15.5 22 15.5 20.77V17.23Q15.5 16 16.58 16.59Z',
  ),
  media(
    'playlist',
    'list songs audio queue daftar putar lagu antrean',
    'M3 5H18M3 10H12M3 15H9M16.03 12.68L19.97 15.32Q21 16 19.97 16.68L16.03 19.32Q15 20 15 18.77V13.23Q15 12 16.03 12.68Z',
    [h(2, 5, 17), h(2, 10, 12), h(2, 15, 8.75), 'M14 12q0-1.75 1.5-.75l6 4q1.25.75 0 1.5l-6 4Q14 21.75 14 20Z'],
    'M16.03 12.68L19.97 15.32Q21 16 19.97 16.68L16.03 19.32Q15 20 15 18.77V13.23Q15 12 16.03 12.68Z',
  ),
  media(
    'music-note',
    'melody song tune music nada musik lagu not',
    note + c(6.25, 17, 3.75),
    ['M9 16.28V3Q9 1.75 10.25 2L19.25 4.5Q20 4.75 20 5.5V10Q20 11.25 18.75 11L12.06 9.06Q11 8.75 11 9.85V16.28Q11 17 10.28 17H9.72Q9 17 9 16.28Z', c(6.5, 17, 4.75)],
    'M11.06 3.29L17.94 5.21Q19 5.5 19 6.6V8.9Q19 10 17.94 9.71L11.06 7.79Q10 7.5 10 6.4V4.1Q10 3 11.06 3.29Z' + c(6.25, 17, 3.75),
  ),
  media(
    'vinyl',
    'record turntable music disc piringan hitam cakram musik',
    disc + c(12, 12, 2.75) + grooves,
    c(12, 12, 10.5) +
      c(12, 12, 3.25) +
      c(12, 12, 1.125) +
      'M4.5 12A7.5 7.5 0 0 1 12 4.5v2A5.5 5.5 0 0 0 6.5 12ZM12 19.5A7.5 7.5 0 0 0 19.5 12h-2a5.5 5.5 0 0 1-5.5 5.5Z',
    disc + c(12, 12, 2.75),
  ),
  media(
    'music-player',
    'portable mp3 audio pemutar musik saku',
    monitor + r(8.5, 6, 7, 4, 1.625) + c(12, 15.5, 2.75),
    r(4.25, 1.75, 15.5, 20.5, 5.5) + r(8, 5, 8, 5, 1.625) + c(12, 15.75, 3.25) + c(12, 15.75, 1.375),
    r(8.5, 6, 7, 4, 1.625) + c(12, 15.5, 2.75),
  ),
  media(
    'speaker',
    'bass woofer sound audio pengeras suara',
    speaker + c(12, 14.5, 3.75),
    r(4, 1.75, 16, 20.5, 5) + c(12, 6.5, 1.625) + c(12, 14.5, 4.75) + c(12, 14.5, 2.25),
    c(12, 14.5, 3.75),
    c(12, 6.5, 1.375),
  ),
  media(
    'equalizer',
    'audio mixer levels balance volume suara keseimbangan',
    scales.map((n, i) => 'M' + (4 + i * 4) + ' ' + (12 - n / 2) + 'v' + n).join(''),
    scales.map((n, i) => v(4 + i * 4, 11 - n / 2, n + 2, 2.75)),
    scales.map((n, i) => v(4 + i * 4, 12, n / 2 + 1, 3.5)),
  ),
  media(
    'cassette',
    'analog tape recording kaset pita rekaman',
    deck + tape + 'M6.04 18.93L7.01 16.98Q7.5 16 8.6 16H15.4Q16.5 16 16.99 16.98L17.96 18.93',
    [
      r(2.25, 4.25, 19.5, 15.5, 4.5) + r(5.75, 7.75, 12.5, 6, 3) + 'M6.45 17.92L6.83 17.02Q7.25 16 8.35 16H15.65Q16.75 16 17.17 17.02L17.55 17.92Q18 19 16.83 19H7.17Q6 19 6.45 17.92Z',
      c(9.25, 10.75, 1.375) + c(14.75, 10.75, 1.375),
    ],
    deck + tape,
    c(9.25, 10.75, 1.125) + c(14.75, 10.75, 1.125),
  ),
  media(
    'clapperboard',
    'cinema slate movie take film adegan syuting',
    cinema + clap + 'M7 4.81L10.2 8.57M13 3.6L16.2 7.39M8 15h8',
    [
      cinema + h(7, 15, 10, 2),
      clap + diagonal(7.25, 6.1, 8.4, 7.45, 0.875) + diagonal(13.25, 4.91, 14.4, 6.26, 0.875),
    ],
    clap,
  ),
  media(
    'film-reel',
    'cinema movie roll bioskop gulungan film',
    disc + dots(eyes, 2) + 'M12 21.75H22',
    [c(12, 12, 10.5) + dots(eyes, 2.5) + c(12, 12, 1.625), h(11, 21, 12, 2)],
    disc + dots(eyes, 2),
    c(12, 12, 1.375),
  ),
  movie(
    'subtitles',
    'caption dialogue translation takarir terjemahan dialog',
    'M6 12h3M13 12h5M6 16h7M17 16h1',
    h(5, 12, 5, 2) + h(12, 12, 7, 2) + h(5, 16, 9, 2) + h(16, 16, 3, 2),
  ),
  movie(
    'picture-in-picture',
    'floating small window pip jendela kecil melayang',
    r(11, 11, 7, 5.5, 1.625),
    r(10, 10, 9, 7.5, 2.375),
    r(11, 11, 7, 5.5, 1.625),
  ),
  movie('video-play', 'movie cinema film tayang putar', play, play),
  movie('video-pause', 'pause clip jeda tayangan', 'M9.5 9v6M14.5 9v6', v(9.5, 8, 8) + v(14.5, 8, 8)),
  media(
    'podcast',
    'broadcast voice stream episode siniar siaran suara',
    sound + point,
    [
      point,
      c(12, 8.25, 2.5),
      'M6 19.75a10 10 0 1 1 12 0l-1.25-1.5a8 8 0 1 0-9.5 0ZM5.5 14.25a6.9 6.9 0 1 1 13 0l-2-.7a4.8 4.8 0 1 0-9 0Z',
    ],
    point,
    c(12, 8.25, 2),
  ),
  shot(
    'plus',
    'add new tambah baru',
    'M8.5 12.75h7M12 9.25v7',
    'M11 9.25a1 1 0 0 1 2 0v2.5h2.5a1 1 0 0 1 0 2H13v2.5a1 1 0 0 1-2 0v-2.5H8.5a1 1 0 0 1 0-2H11Z',
  ),
  shot(
    'flash',
    'light lightning kilat lampu',
    'M13 8.5 8.75 12.75H15.25L11 17',
    'M12.5 8.25q1.5-1 1 .75l-1.25 3H15q2 0 .75 1.25l-4.5 4.5q-1.5 1-1-.75l1.25-3H9q-2 0-.75-1.25Z',
  ),
  shot(
    'timer',
    'delay countdown self timer waktu hitung mundur',
    c(12, 12.75, 4.25),
    c(12, 13, 4.75) +
      c(12, 13, 3.25) +
      'M11.25 11.5a.75.75 0 0 1 1.5 0v1L14 13.5a.75.75 0 0 1-1 1.125L11.25 13.5Z',
    'M11.375 11.25a.625 .625 0 0 1 1.25 0V12.4l.95 .7a.625 .625 0 0 1-.75 1l-1.2-.9q-.25-.18-.25-.5Z',
  ),
  media(
    'film-strip',
    'cinema footage video movie pita film bioskop rekaman',
    r(3, 3, 18, 18, 3.25) + 'M7 3v18M17 3v18M7 12h10M3 9h4M17 9h4M3 15h4M17 15h4',
    r(1.5, 2, 21, 20, 3.75) + perforations + h(9, 12, 6, 2),
    r(7, 3, 10, 9),
  ),
  media(
    'aperture',
    'shutter lens iris exposure bukaan lensa rana',
    disc +
      aperture +
      'M10.85 8.1H3.07M14.8 9.05L10.91 2.32M15.95 12.95L19.84 6.22M13.15 15.9H20.93M9.2 14.95L13.09 21.68M8.05 11.05L4.16 17.78',
    // One continuous cutout keeps the six blades clear of evenodd overlaps.
    c(12, 12, 10.5) +
      'M4.5 9.6A.75 .75 0 0 1 4.5 8.1H12.52' +
      'L10.328 4.305A.75 .75 0 0 1 11.627 3.555L15.637 10.5' +
      'L17.828 6.705A.75 .75 0 0 1 19.127 7.455L15.118 14.4' +
      'L19.5 14.4A.75 .75 0 0 1 19.5 15.9H11.48' +
      'L13.672 19.695A.75 .75 0 0 1 12.373 20.445L8.363 13.5' +
      'L6.172 17.295A.75 .75 0 0 1 4.873 16.545L8.882 9.6Z',
    disc + aperture,
  ),
  media(
    'webcam',
    'camera streaming video call kamera komputer panggilan',
    c(12, 10, 7.875) + c(12, 10, 3.25) + 'M7.86 16.71L5.68 19.97Q5 21 6.23 21H17.77Q19 21 18.32 19.97L16.14 16.71',
    [c(12, 10, 8.375) + c(12, 10, 4.25) + c(12, 10, 2), 'M7 16h10l3 4q1 2-1 2H5q-2 0-1-2Z'],
    c(12, 10, 7.875) + c(12, 10, 3.25),
  ),
  media(
    'image-plus',
    'picture add upload gambar foto tambah unggah',
    'M11 4H6.95Q3 4 3 7.95V16.05Q3 20 6.95 20H17.05Q21 20 21 16.05V12M15 6H22M18.5 2.5V9.5' + hills,
    [
      'M11.39 3H6.95Q2 3 2 7.95V16.05Q2 21 6.95 21H17.05Q22 21 22 16.05V12.58Q22 12 21.28 12H20.72Q20 12 20 12.72V17Q20 19 18 19H17.5L10.6 12.1Q9 10.5 7.4 12.1L4.74 14.76Q4 15.5 4 14.41V7.95Q4 5 6.95 5H11.39Q12 5 12 4.28V3.72Q12 3 11.39 3Z',
      h(14, 6, 9, 2.25),
      v(18.5, 1.5, 9, 2.25),
    ],
    hills + 'Q17.525 20 17.05 20H6.95Q3.475 20 3.057 16.943Z',
  ),
];
