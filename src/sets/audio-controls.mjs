import { c, r, layeredIcon } from '../draw.mjs';
import { minus, plus, sign } from './controls-parts.mjs';
import { speaker } from './media-shapes.mjs';
import { h, v } from './studio-common.mjs';

const audio = (id, ...parts) => layeredIcon(id, 'audio', ...parts);
const volume = (name, terms, [line, fill]) => audio('volume-' + name, terms + ' speaker sound suara bunyi',
  speaker + line, speaker + fill, { light: speaker, darkStroke: line });
const stereo = x => r(x - 3.75, 4, 7.5, 16, 3);
const cabinets = stereo(6.25) + stereo(17.75);
const tweeters = c(6.25, 8, 1) + c(17.75, 8, 1);
const cones = c(6.25, 14.5, 1.875) + c(17.75, 14.5, 1.875);
const waves = 'M6 8Q3 12 6 16M18 8Q21 12 18 16';
const outerWaves = 'M4 4.75Q-1 12 4 19.25M20 4.75Q25 12 20 19.25';
const ring = 'M3 10.25C3.25 5.75 6.75 3 12 3S20.75 5.75 21 10.25';
const damping = 'M8.5 13.75V16.25M12 10V20M15.5 13.75V16.25';
const ends = 'M2.5 7V4H6M18 20H21.5V17';
const trim = 'M4 10.5V17M8 8.5V19M12 5V19M16 9V16M20 7V13.5';
const fade = (out) => {
  const heights = [2, 5, 8, 11, 14];
  const bars = heights.map((length, i) => [out ? 20 - 4 * i : 4 + 4 * i, length]);
  const outline = bars.map(([x, length]) => 'M' + x + ' 20v-' + length).join('');
  const solid = bars.map(([x, length]) => v(x, 19 - length, length + 2, 2.5));
  return audio(out ? 'audio-fade-out' : 'audio-fade-in',
    (out ? 'suara memudar quieter decrease mengecil' : 'suara menguat bertahap louder increase membesar') +
      ' volume transition transisi musik',
    outline, solid, { light: solid.slice(0, 3), dark: solid.slice(3) });
};
const rise = 'M3 19C13.5 19 10.5 5 21 5';
const fall = 'M3 5C13.5 5 10.5 19 21 19';
const jack = r(8, 10.5, 8, 7.5, 2.5);
const plug = 'M10 10.5V4.25a2 2 0 0 1 4 0V10.5';
const sliders = r(3, 7, 4, 5, 1.5) + r(10, 13, 4, 5, 1.5) + r(17, 5, 4, 5, 1.5);
const rails = 'M5 3V7M5 12V21M12 3V13M12 18V21M19 3V5M19 10V21';
const tracks = [v(5, 2, 20, 2), v(12, 2, 20, 2), v(19, 2, 20, 2)];

export default [
  volume('low', 'volume rendah quiet soft pelan kecil', [
    'M17.25 9Q19.5 12 17.25 15',
    'M16.4 9.65a1.07 1.07 0 0 1 1.7-1.3Q20.8 12 18.1 15.65a1.07 1.07 0 0 1-1.7-1.3Q18.1 12 16.4 9.65Z',
  ]),
  volume('up', 'naikkan volume louder increase plus tambah perbesar', sign(plus, 18.75, 12, .8)),
  volume('down', 'turunkan volume quieter decrease minus kurang perkecil', sign(minus, 18.75, 12, .8)),
  audio('stereo', 'suara stereo speakers channel pair left right speaker salon kiri kanan',
    cabinets + cones,
    [r(1.5, 3, 9.5, 18, 3.5) + r(13, 3, 9.5, 18, 3.5) + tweeters + cones],
    { light: cabinets, dark: tweeters + cones }, tweeters),
  audio('surround-sound', 'suara keliling spatial cinema theater immersive bioskop ruang audio speaker',
    outerWaves + waves + c(12, 12, 2.75),
    [c(12, 12, 3.5), 'M5.2 7.4a1 1 0 0 1 1.6 1.2Q4.3 12 6.8 15.4a1 1 0 0 1-1.6 1.2Q1.7 12 5.2 7.4Z' +
      'M18.8 7.4a1 1 0 0 0-1.6 1.2Q19.7 12 17.2 15.4a1 1 0 0 0 1.6 1.2Q22.3 12 18.8 7.4Z',
      'M3.1 4.2a1.06 1.06 0 0 1 1.8 1.1Q.4 12 4.9 18.7a1.06 1.06 0 0 1-1.8 1.1Q-2.2 12 3.1 4.2Z' +
      'M20.9 4.2a1.06 1.06 0 0 0-1.8 1.1Q23.6 12 19.1 18.7a1.06 1.06 0 0 0 1.8 1.1Q26.2 12 20.9 4.2Z'],
    { lightStroke: outerWaves, dark: c(12, 12, 3), darkStroke: waves }),
  audio('noise-cancellation', 'peredam bising active anc headphones cancel noise peredam kebisingan suara senyap',
    ring + 'M3 10.25V18M21 10.25V18' + damping,
    ['M2 10.25C2 5.75 5.5 2 12 2S22 5.75 22 10.25H20C19.75 6.25 16.5 4 12 4S4.25 6.25 4 10.25Z',
      r(2, 9.5, 3.5, 10, 1.75), r(18.5, 9.5, 3.5, 10, 1.75), v(8.5, 12.5, 5, 2), v(12, 9, 12, 2), v(15.5, 12.5, 5, 2)],
    { lightStroke: ring, light: r(2.1, 9.5, 3.4, 10, 1.7) + r(18.5, 9.5, 3.4, 10, 1.7), darkStroke: damping }),
  audio('audio-trim', 'pangkas rekaman suara sound crop clip waveform cut edit potong gelombang',
    ends + trim, [h(1.5, 4, 5.5, 2), v(2.5, 3, 5, 2), h(17, 20, 5.5, 2), v(21.5, 16, 5, 2),
      v(4, 9.5, 8.5), v(8, 7.5, 12.5), v(12, 4, 16), v(16, 8, 9), v(20, 6, 8.5)],
    { lightStroke: trim, darkStroke: ends }),
  fade(false), fade(true),
  audio('audio-crossfade', 'transisi antarrekaman mix dj blend overlap lagu musik suara silang',
    rise + fall,
    ['M3 20.25a1.25 1.25 0 0 1 0-2.5C12 17.75 9 3.75 21 3.75a1.25 1.25 0 0 1 0 2.5C12 6.25 15 20.25 3 20.25Z',
      'M3 3.75C7 3.75 9.7 5.45 11.25 7.85L9.85 10.25C8.3 8 6.75 6.25 3 6.25a1.25 1.25 0 0 1 0-2.5Z' +
      'M21 20.25C17 20.25 14.3 18.55 12.75 16.15L14.15 13.75C15.7 16 17.25 17.75 21 17.75a1.25 1.25 0 0 1 0 2.5Z'],
    { lightStroke: fall, darkStroke: rise }),
  audio('audio-jack', 'konektor audio cable aux headphones plug 3.5mm kabel colokan suara',
    plug + 'M10 6.5H14' + jack + 'M12 18V21.5',
    [r(9.25, 1.5, 5.5, 4, 1.5), r(9.25, 7, 5.5, 5, 1), r(7, 9.5, 10, 9.25, 3.25) + h(9.75, 13, 4.5, 1.5), v(12, 17, 5.5, 3)],
    { light: jack, dark: [r(10, 2, 4, 3.75, 1.5), r(10, 7, 4, 3.5, .5)], darkStroke: 'M12 18V21.5' }),
  audio('audio-mixer', 'konsol pencampur suara sliders mixing board fader studio dj kanal pengatur',
    rails + sliders, [...tracks, r(2, 6, 6, 7, 2.25), r(9, 12, 6, 7, 2.25), r(16, 4, 6, 7, 2.25)],
    { light: tracks, dark: sliders }),
];
