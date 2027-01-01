import { c, layeredIcon, r } from '../draw.mjs';
import { arrow, lock, minus, play, plus, sign } from './controls-parts.mjs';
import { panel as roundedPanel } from './shared-shapes.mjs';
import { clock } from './file-symbols.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const media = (id, terms, ...paths) => layeredIcon(id, 'media', terms, ...paths);
const triangle = (x, y, size, angle = 0) => sign(play, x, y, size, angle)[0];
const panel = r(2.5, 4, 19, 16, 4.25);
const panelFill = r(1.75, 3.25, 20.5, 17.5, 5);

// The two controls mirror the curved arrow but keep the digits upright.
const ten = 'M7.25 11.5L9.25 10V16.5' + r(12.75, 10, 4, 6.5, 2);
const tenFill = 'M6.65 10.8L8.6 9.25Q10.25 8.1 10.25 10V16.5a1 1 0 0 1-2 0V12L7.85 12.3a.96 .96 0 0 1-1.2-1.5Z' +
  r(11.875, 9, 5.875, 8.5, 2.9375) + r(13.75, 10.875, 2.125, 4.75, 1.0625);
function seek(forward, words) {
  const arc = forward ? 'M20 9.5A8.75 8.75 0 1 1 15.5 5' : 'M4 9.5A8.75 8.75 0 1 0 8.5 5';
  const head = forward ? 'M12.75 2L15.5 5L12 7.25' : 'M11.25 2L8.5 5L12 7.25';
  const band = forward
    ? 'M21.1 9A10 10 0 1 1 16 3.875L15 6.125A7.5 7.5 0 1 0 18.9 10a1.21 1.21 0 0 1 2.2-1Z'
    : 'M2.9 9A10 10 0 1 0 8 3.875L9 6.125A7.5 7.5 0 1 1 5.1 10a1.21 1.21 0 0 0-2.2-1Z';
  const tip = triangle(forward ? 14.5 : 9.5, 4.875, .68, forward ? 10 : 170);
  return media(forward ? 'seek-forward-10' : 'seek-back-10', words + ' 10s ten seconds skip video player pemutar lompat',
    arc + head + ten, [band, tip, tenFill], { lightStroke: arc, darkStroke: head + ten });
}

function step(next, words) {
  const mark = triangle(next ? 10 : 14, 12, .79, next ? 0 : 180);
  const edge = next ? 17.25 : 6.75;
  const bar = 'M' + edge + ' 8.5V15.5';
  return media(next ? 'frame-next' : 'frame-previous', words + ' single frame video step pemutar film langkah',
    panel + mark + bar, panelFill + mark + v(edge, 7.5, 9, 2.25), { light: panel, dark: mark, darkStroke: bar });
}

const dial = 'M5.25 20Q3.75 20 3.1 18A9.75 9.75 0 1 1 20.9 18Q20.25 20 18.75 20Q12 21.25 5.25 20Z';
const ticks = 'M6 9L7 10M12 6.5V8M18 9L17 10';
const speedPlay = triangle(11.75, 13.875, .64);
const speedHoles = diagonal(6, 9, 7, 10, .875) + v(12, 5.5, 3.5, 1.875) + diagonal(18, 9, 17, 10, .875);

// One repeat path and its half-turn surround the A/B markers.
const turn = ['M-8 -6Q-6 -8 0 -8L5.5 -8M3 -10L5.5 -8L3 -6',
  'M-8.75 -6.8Q-6.5 -9.25 0 -9.25L2 -9.25L2 -10Q2 -11.75 3.5 -10.8L7 -8.7Q8 -8 7 -7.3L3.5 -5.2Q2 -4.25 2 -6L2 -6.75L0 -6.75Q-5 -6.75 -7.25 -5.2C-8.25 -4.15 -9.75 -5.75 -8.75 -6.8Z'];
const [loopTop, loopTopFill] = sign(turn, 12, 11.75);
const [loopBottom, loopBottomFill] = sign(turn, 12, 12.25, 1, 180);
const letters = 'M5.25 15L7.5 9.5Q8 8.25 8.5 9.5L10.75 15M6.25 13.25H9.75' +
  'M14 15V9H16.5C19 9 19 12 16.5 12C19.75 12 19.75 15 16.5 15ZM14 12H16.5';
const lettersFill = 'M4.3 14.65L6.5 9.25Q8 6.1 9.5 9.25L11.7 14.65A1 1 0 0 1 9.8 15.35L9.4 14.25H6.6L6.2 15.35A1 1 0 0 1 4.3 14.65ZM7.2 12.5H8.8L8 10.4Z' +
  'M13 9Q13 8 14 8H16.5C19.25 8 20 10.5 18.75 11.8C20.5 13.25 19.5 16 16.5 16H14Q13 16 13 15ZM15 9.75V11.1H16.4C17.8 11.1 17.8 9.75 16.4 9.75ZM15 12.8V14.25H16.5C18.15 14.25 18.15 12.8 16.5 12.8Z';
const autoTrack = r(2.25, 5.5, 19.5, 13, 6.5);
const autoPlay = triangle(15, 12, .56);

// Match the descending line lengths of playlist, leaving room for each control.
const tracks = 'M3 5H18M3 10H11M3 15H9';
const trackFill = h(2, 5, 17) + h(2, 10, 10.25) + h(2, 15, 8);
function queue(id, words, [stroke, fill]) {
  return media(id, words + ' playlist queue video songs music antrean lagu musik',
    tracks + stroke, [trackFill, fill], { lightStroke: tracks, dark: fill });
}
const later = 'M11.25 19.5H7Q2.5 19.5 2.5 15V8Q2.5 3.5 7 3.5H16Q20.5 3.5 20.5 8V9.5';
const laterBody = later + 'A7.25 7.25 0 0 0 11.25 19.5Z';
const laterPlay = triangle(8.125, 11.25, .63);
const laterClock = c(17.25, 16.5, 4.75) + 'M17.25 14.5V16.5L19 17.5';
const laterClockFill = sign([clock], 17.25, 16.5, 1.125)[0];
const history = 'M3.5 8A9.5 9.5 0 1 1 3 15.25M3 3.75V8.5H7.75';
const historyFill = 'M2.5 7.5A10.5 10.5 0 1 1 2 15.75a1.15 1.15 0 0 1 2.2-.75A8.25 8.25 0 1 0 5 8Z';
const historyPlay = triangle(12.25, 12, .85);

function transfer(upload, words) {
  const [mark, cut] = sign(arrow, 12, 12, .85, upload ? 270 : 90);
  const sprockets = [5.5, 18.5].flatMap(x => [8, 12, 16].map(y => [x, y]));
  const holes = dots(sprockets, 1);
  return media(upload ? 'video-upload' : 'video-download', words + ' movie film clip transfer file klip berkas',
    panel + mark, panelFill + cut + holes, { light: panel, darkStroke: mark, dark: holes }, holes);
}
const vertical = r(5.25, 2.5, 13.5, 19, 4);
const portraitPlay = triangle(11.75, 10.625, .8);
const orbit = 'M18 10.5C24.5 12.75 22.25 17.25 14.75 18.25M9.5 18.25C1.25 17.5 .25 12.75 6 10.5';
const orbitHead = 'M7 15.5L10 18.25L6.5 20.75';
const orbitFill = 'M18.4 9.3C26 12 23.75 18.5 15 19.4a1.2 1.2 0 0 1-.4-2.35C21.75 16.2 22.25 13.25 17.6 11.7a1.27 1.27 0 0 1 .8-2.4Z' +
  'M6.4 11.7C1.5 13.65 3.75 16.5 9.75 17.1L9.25 19.5C-.5 18.25 -1.25 11.9 5.6 9.3a1.27 1.27 0 0 1 .8 2.4Z';
const orbitPlay = triangle(11.75, 8.5, 1);
const waves = 'M5.5 4.75A9.75 9.75 0 0 0 5.5 19.25M18.5 4.75A9.75 9.75 0 0 1 18.5 19.25' +
  'M8 8A5.5 5.5 0 0 0 8 16M16 8A5.5 5.5 0 0 1 16 16';
const waveFill = 'M4.75 3.875A10.875 10.875 0 0 0 4.75 20.125a1.15 1.15 0 0 0 1.5-1.75A8.625 8.625 0 0 1 6.25 5.625a1.15 1.15 0 0 0-1.5-1.75Z' +
  'M19.25 3.875A10.875 10.875 0 0 1 19.25 20.125a1.15 1.15 0 0 1-1.5-1.75A8.625 8.625 0 0 0 17.75 5.625a1.15 1.15 0 0 1 1.5-1.75Z' +
  'M7.25 7.25A6.5 6.5 0 0 0 7.25 16.75a1.06 1.06 0 0 0 1.5-1.5A4.5 4.5 0 0 1 8.75 8.75a1.06 1.06 0 0 0-1.5-1.5Z' +
  'M16.75 7.25A6.5 6.5 0 0 1 16.75 16.75a1.06 1.06 0 0 1-1.5-1.5A4.5 4.5 0 0 0 15.25 8.75a1.06 1.06 0 0 1 1.5-1.5Z';
const livePlay = triangle(11.625, 12, .55);
const screen = r(2.5, 3.25, 19, 14, 3.75);
const stand = 'M12 17.25V21M7.25 21H16.75';

// A playhead eclipses the crossing track. Keep a gap around its stem in Solid.
const tracksClips = r(3, 7.5, 5.5, 4.5, 1.5) + r(15.5, 7.5, 5.5, 4.5, 1.5) + r(3, 15.5, 18, 4.5, 1.5);
const head = 'M9.5 3.5Q9.5 2.5 10.5 2.5H13.5Q14.5 2.5 14.5 3.5V5L12 7L9.5 5Z';
const clipsFill = [6.75, 14.75].map(y => r(2, y, 7.5, 6.25, 1.875) + r(14.5, y, 7.5, 6.25, 1.875)).join('');
const handles = 'M8 3H6Q5 3 5 4V20Q5 21 6 21H8M16 3H18Q19 3 19 4V20Q19 21 18 21H16';
const trimClip = r(5, 7, 14, 10, 1);
const trimMark = triangle(11.625, 12, .55);
const halves = r(2.5, 5, 6, 14, 2.5) + r(15.5, 5, 6, 14, 2.5);
const divider = 'M12 2.5V5.5M12 10.5V13.5M12 18.5V21.5';
const wipeLeft = 'M3 6.5Q3 4 5 5.5L15.5 18.5Q16.5 20 14.5 20H6Q3 20 3 17Z';
const wipeRight = 'M21 17.5Q21 20 19 18.5L8.5 5.5Q7.5 4 9.5 4H18Q21 4 21 7Z';
const diamond = 'M11 4.75Q12 3.5 13 4.75L18.25 11Q19 12 18.25 13L13 19.25Q12 20.5 11 19.25L5.75 13Q5 12 5.75 11Z';
const scrub = 'M2.25 12H5.5M18.5 12H21.75';
const corners = 'M2.5 8V6Q2.5 3.5 5 3.5H7M17 3.5H19Q21.5 3.5 21.5 6V8M2.5 16V18Q2.5 20.5 5 20.5H7M17 20.5H19Q21.5 20.5 21.5 18V16';
const corner = ['M-1.125 4.5L-1.125 2.5Q-1.125 -1.125 2.5 -1.125L4.5 -1.125C6 -1.125 6 1.125 4.5 1.125L2.5 1.125Q1.125 1.125 1.125 2.5L1.125 4.5C1.125 6 -1.125 6 -1.125 4.5Z'];
const cornerFill = [[2.5, 3.5, 0], [21.5, 3.5, 90], [21.5, 20.5, 180], [2.5, 20.5, 270]]
  .map(([x, y, angle]) => sign(corner, x, y, 1, angle)[0]).join('');
const levelCamera = r(6, 8, 12, 8, 2.5) + c(12, 12, 1.875);
const clockArc = 'M12 2.5A9.5 9.5 0 1 1 2.5 12';
const clockDots = [[3.25, 8.375], [5.25, 5.25], [8.375, 3.25]];
const slice = 'M12 6.5A5.5 5.5 0 0 1 17.5 12Q17.5 13 16.5 13H12Q11 13 11 12V7.5Q11 6.5 12 6.5Z';
const slowArc = 'M12 2.5A9.5 9.5 0 0 1 12 21.5';
const slowDots = [...clockDots, [2.5, 12], [3.25, 15.625], [5.25, 18.75], [8.375, 20.75]];
const slowPlay = triangle(11.625, 12, 1);
const slash = 'M3 3L21 21';
const brokenPanel = 'M8.5 4H17Q21.5 4 21.5 8.5V15Q21.5 16 21.25 16.5M3 7Q2.5 7.75 2.5 9V15.5Q2.5 20 7 20H16.5';
const captions = 'M6 12H8M6 16H12M16 12H18';
const brokenFill = 'M7.75 3.25H17Q22.25 3.25 22.25 8.5V15.5Q22.25 17 21.75 17.5ZM2.25 6.5Q1.75 7.5 1.75 8.5V15.5Q1.75 20.75 7 20.75H16.5Z';
const seats = 'M4 11V7.415A3.415 3.415 0 0 1 7.415 4H8A4 4 0 0 1 12 8V14M12 8A4 4 0 0 1 16 4H16.585A3.415 3.415 0 0 1 20 7.415V11';
const arms = 'M4 11H3.5A1 1 0 0 0 2.5 12V15.439A2.561 2.561 0 0 0 5.061 18H18.939A2.561 2.561 0 0 0 21.5 15.439V12A1 1 0 0 0 20.5 11H20M12 14V18M6 14H18M6 18V20.5M18 18V20.5';
const backs = roundedPanel(3.1, 3.1, 8.15, 9.4, 4.315, 3.75, 2.5, 2.5) +
  roundedPanel(12.75, 3.1, 8.15, 9.4, 3.75, 4.315, 2.5, 2.5);
const cushions = roundedPanel(1.6, 14, 20.8, 4.9, 1.4, 1.4, 3.461, 3.461);
const glasses = 'M2.5 9Q2.5 7.5 4 7.5H20Q21.5 7.5 21.5 9V15.5Q21.5 17.5 19.5 17.5H15.5Q14 17.5 13.5 16Q12 12.5 10.5 16Q10 17.5 8.5 17.5H4.5Q2.5 17.5 2.5 15.5Z';
const temples = 'M2.75 8.25L5.25 5.5Q6.25 4.5 7.75 4.5H8.75M21.25 8.25L18.75 5.5Q17.75 4.5 16.25 4.5H15.25';
const leftLens = r(5.25, 10.25, 4.25, 4.25, 1.125);
const rightLens = r(14.5, 10.25, 4.25, 4.25, 1.125);

export default [
  seek(false, 'mundur 10 detik rewind backward replay ulangi'),
  seek(true, 'maju 10 detik forward ahead fast lewati'),
  step(false, 'bingkai sebelumnya previous back mundur'),
  step(true, 'bingkai berikutnya next forward maju'),
  media('playback-speed', 'kecepatan pemutaran rate tempo speedometer video player pemutar cepat lambat',
    dial + ticks + speedPlay, dial + speedHoles + speedPlay, { light: dial, darkStroke: ticks, dark: speedPlay }),
  media('playback-loop-ab', 'ulangi bagian a ke b repeat section loop segment player pemutar putar ulang segmen',
    loopTop + loopBottom + letters, loopTopFill + loopBottomFill + lettersFill, { lightStroke: loopTop + loopBottom, darkStroke: letters }),
  media('autoplay', 'putar otomatis auto play toggle enable video player sakelar aktifkan pemutar',
    autoTrack + autoPlay, r(1.5, 4.75, 21, 14.5, 7.25) + c(15.25, 12, 5.375) + autoPlay,
    { light: autoTrack, dark: c(15.25, 12, 5.5) + autoPlay }),
  queue('queue-next', 'putar setelah ini play next up berikutnya urutan', [
    triangle(15, 16, .72) + 'M21 12.5V19.5', triangle(14.875, 16, .875) + v(21, 11.5, 9, 2.25),
  ]),
  queue('playlist-add', 'tambah ke daftar putar add plus save simpan', sign(plus, 17.25, 16, 1)),
  queue('playlist-remove', 'hapus dari daftar putar remove minus delete keluarkan', sign(minus, 17.25, 16, 1)),
  queue('playlist-lock', 'daftar putar pribadi private locked secure gembok terkunci rahasia', lock(17.5, 15)),
  media('watch-later', 'tonton nanti save video clock bookmark reminder simpan jam pengingat',
    later + laterPlay + laterClock, [laterBody + laterPlay, laterClockFill],
    { light: laterBody, dark: laterPlay + laterClockFill }),
  media('watch-history', 'riwayat tontonan recent watched replay video activity pernah ditonton aktivitas',
    history + historyPlay, [historyFill, triangle(4.375, 6.875, .59, 135), triangle(12.25, 12, 1.125)],
    { lightStroke: history, dark: historyPlay }),
  transfer(false, 'unduh video download save offline simpan'),
  transfer(true, 'unggah video upload share publish bagikan terbitkan'),
  media('video-vertical', 'video vertikal portrait shorts reels mobile story potret tegak ponsel',
    vertical + portraitPlay + 'M10 17.75H14', r(4.5, 1.75, 15, 20.5, 4.75) + portraitPlay + h(9, 17.75, 6, 2),
    { light: vertical, dark: portraitPlay, darkStroke: 'M10 17.75H14' }),
  media('video-360', 'video 360 derajat degrees panoramic panorama vr virtual reality sphere immersive putar sekeliling',
    orbit + orbitHead + orbitPlay, [orbitFill, triangle(8, 18.25, .8), orbitPlay],
    { lightStroke: orbit, darkStroke: orbitHead, dark: orbitPlay }),
  media('video-live', 'siaran video langsung broadcast livestream streaming online tayang daring',
    waves + livePlay, waveFill + triangle(11.75, 12, .725), { lightStroke: waves, dark: triangle(11.75, 12, .725) }),
  media('screen-record', 'rekam layar screencast screen recording monitor capture video rekaman tampilan',
    screen + stand + c(12, 10.25, 3.25), [r(1.75, 2.5, 20.5, 15.5, 4.5) + c(12, 10.25, 5) + c(12, 10.25, 2.875), v(12, 16, 6), h(6, 21, 12)],
    { light: screen, dark: c(12, 10.25, 3.5), darkStroke: stand }),
  media('video-timeline', 'linimasa video timeline editor track clip playhead jalur waktu klip sunting',
    tracksClips + head + 'M12 7V21.5', [clipsFill, head, v(12, 4.5, 18, 2)], { light: tracksClips, dark: head, darkStroke: 'M12 6.5V21.5' }),
  media('video-trim', 'pangkas durasi video trim cut shorten clip editor potong klip sunting',
    handles + trimClip + trimMark, [trimClip + trimMark, v(5, 2, 20), v(19, 2, 20), h(4, 3, 5), h(15, 3, 5), h(4, 21, 5), h(15, 21, 5)],
    { light: trimClip, darkStroke: handles, dark: trimMark }),
  media('video-split', 'pisahkan klip split video cut divide editor potong bagi sunting',
    halves + divider, r(1.75, 4.25, 7.25, 15.5, 3) + r(15, 4.25, 7.25, 15.5, 3) + [1.5, 9.5, 17.5].map(y => v(12, y, 5, 2.25)).join(''),
    { light: halves, darkStroke: divider }),
  media('video-transition', 'transisi antarklip video transition wipe crossfade effect editor efek peralihan sunting',
    wipeLeft + wipeRight,
    'M2.25 6Q2.25 3 4.5 5L16 19Q17.25 20.75 15 20.75H6Q2.25 20.75 2.25 17Z' +
      'M21.75 18Q21.75 21 19.5 19L8 5Q6.75 3.25 9 3.25H18Q21.75 3.25 21.75 7Z', { light: wipeLeft, dark: wipeRight }),
  media('video-keyframe', 'bingkai kunci keyframe animation diamond timeline video editor animasi linimasa sunting',
    diamond + scrub, [diamond + c(12, 12, 1.875), h(1.25, 12, 5), h(17.75, 12, 5)], { lightStroke: scrub, dark: diamond }),
  media('video-stabilize', 'stabilkan video camera stabilizer anti shake steady motion kamera stabilisasi guncangan',
    corners + levelCamera, cornerFill + levelCamera,
    { lightStroke: corners, dark: levelCamera }),
  media('time-lapse', 'video selang waktu timelapse interval clock fast motion dipercepat jeda jam',
    clockArc + slice, 'M12 1.5A10.5 10.5 0 1 1 1.5 12a1.25 1.25 0 0 1 2.5 0A8 8 0 1 0 12 4a1.25 1.25 0 0 1 0-2.5Z' + slice + dots(clockDots, 1.25),
    { lightStroke: clockArc, light: dots(clockDots, 1), dark: slice }, dots(clockDots, 1)),
  media('slow-motion', 'gerak lambat slowmo slo mo video playback speed diperlambat pemutaran',
    slowArc + slowPlay, 'M12 1.5A10.5 10.5 0 0 1 12 22.5a1.25 1.25 0 0 1 0-2.5A8 8 0 0 0 12 4a1.25 1.25 0 0 1 0-2.5Z' + slowPlay + dots(slowDots, 1.25),
    { lightStroke: slowArc, light: dots(slowDots, 1), dark: slowPlay }, dots(slowDots, 1)),
  media('subtitles-off', 'matikan takarir subtitles caption disabled video translation cc teks terjemahan nonaktif',
    brokenPanel + captions + slash, [brokenFill + h(4.25, 12.5, 2.375, 1.75) + h(4.25, 16.5, 6.25, 1.75) + h(17.375, 11.5, 2.375, 1.75), diagonal(3, 3, 21, 21, 1.125)],
    { light: panel, darkStroke: slash + captions }),
  media('cinema-seats', 'deretan kursi bioskop theater movie seats armchairs audience film teater penonton',
    seats + arms, [backs + cushions, v(2.5, 11, 5, 1.8), v(12, 12, 5, 2), v(21.5, 11, 5, 1.8), v(6, 16.9, 4.5), v(18, 16.9, 4.5)],
    { light: backs, dark: cushions, darkStroke: 'M2.5 11.9V15.4M12 12V17M21.5 11.9V15.4M6 18V20.5M18 18V20.5' }),
  media('glasses-3d', 'kacamata 3d cinema movie lenses anaglyph stereo film bioskop lensa tiga dimensi',
    glasses + temples + leftLens + rightLens, [glasses + leftLens + rightLens, diagonal(3, 8.5, 6.5, 4.5, 1.125), diagonal(21, 8.5, 17.5, 4.5, 1.125), h(5.25, 4.5, 4.5, 2.25), h(14.25, 4.5, 4.5, 2.25)],
    { light: glasses, lightStroke: temples, dark: leftLens + rightLens }),
];
