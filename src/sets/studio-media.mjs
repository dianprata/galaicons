import { c, r, icon } from '../draw.mjs';
import { h, v, dots, diagonal, play } from './studio-common.mjs';
const media = (id, ...parts) => icon(id, 'media', ...parts);
const disc = c(12, 12, 9.5);
const control = (name, terms, symbol, hole = symbol) =>
  media(name, 'player audio video pemutar ' + terms, disc + symbol, c(12, 12, 10.25) + hole, disc);
const fast = (dir, name, terms) => {
  const tri = (x) =>
    'M' +
    x +
    ' 6q0-2 ' +
    dir * 1.6 +
    '-.9l' +
    dir * 6.8 +
    ' 5.8q' +
    dir * 1.2 +
    ' 1.1 0 2.2l' +
    -dir * 6.8 +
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
const note = 'M10 16V3l9 2.5V10l-9-2.5';
const deck = r(3, 5, 18, 14, 2.5),
  tape = r(6.5, 8.5, 11, 4.5, 2.25);
const scales = [8, 14, 18, 10, 6];
const eyes = [
  [12, 6.5],
  [17.5, 12],
  [12, 17.5],
  [6.5, 12],
];
const cinema = 'M3 10h18v7q0 4-4 4H7q-4 0-4-4Z';
const clap = 'M3 10 2.5 7q-.25-1.25 1-1.5l15-3q1.5-.25 1.75 1.25l.5 2.75Z';
const panel = r(2.5, 4, 19, 16, 3),
  display = r(1.75, 3.25, 20.5, 17.5, 3.75);
const movie = (id, terms, outline, holes, shade = panel) =>
  media(id, 'video player screen pemutar layar ' + terms, panel + outline, display + holes, shade);
const point = 'M12 21q-1.5 0-2-2.5L9 14q-.5-2 3-2t3 2l-1 4.5q-.5 2.5-2 2.5Z';
const sound = 'M6.5 19a9 9 0 1 1 11 0M6.5 14a5.75 5.75 0 1 1 11 0';
const camera = 'M3 10q0-3 3-3h1l2-3h6l2 3h1q3 0 3 3v7q0 3-3 3H6q-3 0-3-3Z';
const shot = (name, terms, path, hole) =>
  media('camera-' + name, 'photo capture kamera foto ' + terms, camera + path, camera + hole, camera);
const speaker = r(5, 2.5, 14, 19, 3);
const monitor = r(5, 2.5, 14, 19, 3.5);
const perforations = [5, 10.5, 16].flatMap((y) => [3, 17].map((x) => r(x, y, 4, 3, 0.5))).join('');
const aperture = 'M7.5 12 9.75 8.1h4.5L16.5 12l-2.25 3.9h-4.5Z';
const mix =
  'M3 5h2q3 0 5 3.5l4 7q2 3.5 5 3.5h2M18 16l3 3-3 3M3 19h2q3 0 5-3.5M14 8.5Q16 5 19 5h2M18 2l3 3-3 3';
const hills = 'M3 17 8 12q1-1 2 0l6.5 6.5';
export default [
  control('play-circle', 'start putar mulai', play),
  control('pause-circle', 'hold jeda berhenti', 'M9.5 8.5v7M14.5 8.5v7', v(9.5, 7.5, 9) + v(14.5, 7.5, 9)),
  control('stop-circle', 'end hentikan akhiri', r(8.5, 8.5, 7, 7, 1.25), r(8, 8, 8, 8, 1.5)),
  control('record', 'recording capture rekaman rekam', c(12, 12, 4), c(12, 12, 5.75) + c(12, 12, 3.75)),
  fast(1, 'fast-forward', 'next maju cepat'),
  fast(-1, 'rewind', 'previous mundur cepat'),
  media(
    'eject',
    'disk remove keluarkan cakram lepas',
    'M3 15l9-11 9 11ZM3 20h18',
    ['M3 16q-2 0-.75-1.5l8.5-10.75q1.25-1.75 2.5 0l8.5 10.75Q23 16 21 16Z', h(2, 20, 20, 3)],
    'M3 15l9-11 9 11Z',
  ),
  media(
    'repeat-one',
    'single loop track satu lagu ulangi',
    'M3 12v-2q0-4 4-4h12m-3-3 3 3-3 3M21 12v2q0 4-4 4H5m3-3-3 3 3 3M10.5 11l2-1.5v5',
    [
      'M2 12v-2q0-5 5-5h8V3q0-1.5 1.5-.6l3.5 3q.75.6 0 1.2l-3.5 3Q15 10.5 15 9V7H7q-3 0-3 3v2a1 1 0 0 1-2 0ZM22 12v2q0 5-5 5H9v2q0 1.5-1.5.6l-3.5-3q-.75-.6 0-1.2l3.5-3Q9 13.5 9 15v2H17q3 0 3-3v-2a1 1 0 0 1 2 0Z',
      v(12.5, 8.5, 7, 2),
      diagonal(10.5, 11, 12.5, 9.5, 1),
    ],
    r(3, 6, 18, 12, 4),
  ),
  media(
    'shuffle',
    'random mix music tracks acak putar lagu',
    mix,
    [
      'M3 4h2q3.5 0 6 4l4 7q1.75 3 4 3h1v2h-1q-3.5 0-6-4L9 9Q7.25 6 5 6H3a1 1 0 0 1 0-2ZM3 20a1 1 0 0 1 0-2h2q2.25 0 4-3l2 1q-2.5 4-6 4ZM13 8q2.5-4 6-4h1v2h-1q-2.25 0-4 3Z',
      'M17 2.5q0-2 1.5-.9l3.5 2.7q1 .7 0 1.4l-3.5 2.7Q17 9.5 17 7.5ZM17 16.5q0-2 1.5-.9l3.5 2.7q1 .7 0 1.4l-3.5 2.7Q17 23.5 17 21.5Z',
    ],
    'M15.5 2 21 5 15.5 8ZM15.5 16 21 19 15.5 22Z',
  ),
  media(
    'playlist',
    'list songs audio queue daftar putar lagu antrean',
    'M3 5h15M3 10h9M3 15h6M15 12l6 4-6 4Z',
    [h(2, 5, 17), h(2, 10, 11), h(2, 15, 8), 'M14 12q0-1.75 1.5-.75l6 4q1.25.75 0 1.5l-6 4Q14 21.75 14 20Z'],
    'M15 12l6 4-6 4Z',
  ),
  media(
    'music-note',
    'melody song tune music nada musik lagu not',
    note + c(6.5, 17, 3.5),
    ['M9 17V3q0-1.25 1.25-1l9 2.5q.75.25.75 1V10q0 1.25-1.25 1L11 8.75V17Z', c(6.5, 17, 4.5)],
    'M10 3l9 2.5V10l-9-2.5Z' + c(6.5, 17, 3.5),
  ),
  media(
    'vinyl',
    'record turntable music disc piringan hitam cakram musik',
    disc + c(12, 12, 2.5) + grooves,
    c(12, 12, 10) +
      c(12, 12, 3) +
      c(12, 12, 1) +
      'M4.5 12A7.5 7.5 0 0 1 12 4.5v2A5.5 5.5 0 0 0 6.5 12ZM12 19.5A7.5 7.5 0 0 0 19.5 12h-2a5.5 5.5 0 0 1-5.5 5.5Z',
    disc + c(12, 12, 2.5),
  ),
  media(
    'music-player',
    'portable mp3 audio pemutar musik saku',
    monitor + r(8.5, 6, 7, 4, 1) + c(12, 15.5, 2.5),
    r(4.25, 1.75, 15.5, 20.5, 4.25) + r(8, 5, 8, 5, 1) + c(12, 15.75, 3) + c(12, 15.75, 1.25),
    r(8.5, 6, 7, 4, 1) + c(12, 15.5, 2.5),
  ),
  media(
    'speaker',
    'bass woofer sound audio pengeras suara',
    speaker + c(12, 14.5, 3.5),
    r(4, 1.75, 16, 20.5, 3.75) + c(12, 6.5, 1.5) + c(12, 14.5, 4.5) + c(12, 14.5, 2),
    c(12, 14.5, 3.5),
    c(12, 6.5, 1.25),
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
    deck + tape + 'M6 19l1.5-3h9l1.5 3',
    [
      r(2.25, 4.25, 19.5, 15.5, 3.25) + r(5.75, 7.75, 12.5, 6, 3) + 'M6 19l1.25-3h9.5L18 19Z',
      c(8.75, 10.75, 1.25) + c(15.25, 10.75, 1.25),
    ],
    deck + tape,
    c(8.75, 10.75, 1) + c(15.25, 10.75, 1),
  ),
  media(
    'clapperboard',
    'cinema slate movie take film adegan syuting',
    cinema + clap + 'M7 5l3 3.5M13 4l3 3.5M8 15h8',
    [
      cinema + h(7, 15, 10, 2),
      clap + diagonal(7, 5.75, 8.5, 7.5, 0.875) + diagonal(13, 4.5, 14.5, 6.25, 0.875),
    ],
    clap,
  ),
  media(
    'film-reel',
    'cinema movie roll bioskop gulungan film',
    disc + dots(eyes, 2) + 'M12 21.5h10',
    [c(12, 12, 10) + dots(eyes, 2.5) + c(12, 12, 1.5), h(11, 21, 12, 2)],
    disc + dots(eyes, 2),
    c(12, 12, 1.25),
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
    r(11, 11, 7, 5.5, 1),
    r(10, 10, 9, 7.5, 1.5),
    r(11, 11, 7, 5.5, 1),
  ),
  movie('video-play', 'movie cinema film tayang putar', play, play),
  movie('video-pause', 'pause clip jeda tayangan', 'M9.5 9v6M14.5 9v6', v(9.5, 8, 8) + v(14.5, 8, 8)),
  media(
    'podcast',
    'broadcast voice stream episode siniar siaran suara',
    sound + point,
    [
      point,
      c(12, 8.25, 2.25),
      'M6 19.75a10 10 0 1 1 12 0l-1.25-1.5a8 8 0 1 0-9.5 0ZM5.5 14.25a6.9 6.9 0 1 1 13 0l-2-.7a4.8 4.8 0 1 0-9 0Z',
    ],
    point,
    c(12, 8.25, 1.75),
  ),
  shot(
    'plus',
    'add new tambah baru',
    'M9 13h6M12 10v6',
    'M11 10a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2H9a1 1 0 0 1 0-2h2Z',
  ),
  shot(
    'flash',
    'light lightning kilat lampu',
    'M13 9l-4 4h6l-4 4',
    'M12.5 8.25q1.5-1 1 .75l-1.25 3H15q2 0 .75 1.25l-4.5 4.5q-1.5 1-1-.75l1.25-3H9q-2 0-.75-1.25Z',
  ),
  shot(
    'timer',
    'delay countdown self timer waktu hitung mundur',
    c(12, 13, 4) + 'M12 11.5V13l1.5 1',
    c(12, 13, 4.75) +
      c(12, 13, 3.25) +
      'M11.25 11.5a.75.75 0 0 1 1.5 0v1L14 13.5a.75.75 0 0 1-1 1.125L11.25 13.5Z',
  ),
  media(
    'film-strip',
    'cinema footage video movie pita film bioskop rekaman',
    r(3, 3, 18, 18, 2) + 'M7 3v18M17 3v18M7 12h10M3 9h4M17 9h4M3 15h4M17 15h4',
    r(1.5, 2, 21, 20, 2.5) + perforations + h(9, 12, 6, 2),
    r(7, 3, 10, 9),
  ),
  media(
    'aperture',
    'shutter lens iris exposure bukaan lensa rana',
    disc +
      aperture +
      'M9.75 8.1H3.5M14.25 8.1 11 2.5M16.5 12 20 6M14.25 15.9h6.25M9.75 15.9 13 21.5M7.5 12 4 18',
    // One continuous cutout keeps the six blades clear of evenodd overlaps.
    c(12, 12, 10) +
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
    c(12, 10, 7.5) + c(12, 10, 3) + 'M8 16.5 5 21h14l-3-4.5',
    [c(12, 10, 8) + c(12, 10, 4) + c(12, 10, 1.75), 'M7 16h10l3 4q1 2-1 2H5q-2 0-1-2Z'],
    c(12, 10, 7.5) + c(12, 10, 3),
  ),
  media(
    'image-plus',
    'picture add upload gambar foto tambah unggah',
    'M11 4H6q-3 0-3 3v10q0 3 3 3h12q3 0 3-3v-5M15 6h7M18.5 2.5v7' + hills,
    [
      'M12 3H6Q2 3 2 7v10q0 4 4 4h12q4 0 4-4v-5h-2v5q0 2-2 2h-.5L10 11.5q-1-1-2 0l-4 4V7q0-2 2-2h6Z',
      h(14, 6, 9, 2.25),
      v(18.5, 1.5, 9, 2.25),
    ],
    hills + 'L18 20H6q-3 0-3-3Z',
  ),
];
