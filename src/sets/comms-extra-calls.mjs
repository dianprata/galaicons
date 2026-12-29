import { c, layeredIcon, r } from '../draw.mjs';
import { arrow, minus, plus, sign } from './controls-parts.mjs';
import { clock } from './file-symbols.mjs';
import { handset, handsetFill } from './shared-shapes.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const call = (name, words, ...parts) => layeredIcon(name, 'communication', words, ...parts);
function phone(name, words, [line, fill]) {
  return call('phone-' + name, 'telephone call telepon panggilan ' + words,
    handset + line, [handsetFill, fill].flat(), { light: handset, darkStroke: line });
}
const missed = [
  'M14.75 5L17.25 9Q17.75 9.5 18.25 9L21.25 5M14.75 7V4.75H17',
  'M12.75 5Q12.75 3.75 14 3.75H16.75a.9 .9 0 0 1 0 1.8H16L17.75 7.6L20.5 4.25' +
  'a1 1 0 0 1 1.5 1.3L18.75 9.8Q17.75 11 16.75 9.8L14.55 7.25V8a.9 .9 0 0 1-1.8 0Z',
];
const paused = [v(15.5, 3.5, 7, 2.5), v(20, 3.5, 7, 2.5)];
const time = sign([clock], 17.75, 6.15, .915)[0];
const slash = 'M3 3L21 21';
const strike = diagonal(3, 3, 21, 21, 1.15);
const hangUp = 'M2.75 14C2.75 6 21.25 6 21.25 14V15.25Q21.25 17.25 19.25 17.25H16.75Q15 17.25 15 15.5V13Q12 12 9 13V15.5Q9 17.25 7.25 17.25H4.75Q2.75 17.25 2.75 15.25Z';
const endFill = 'M1.75 14C1.75 4.7 22.25 4.7 22.25 14V15.25Q22.25 18.25 19.25 18.25H16.75Q14 18.25 14 15.5V13.75Q12 13 10 13.75V15.5Q10 18.25 7.25 18.25H4.75Q1.75 18.25 1.75 15.25Z';
const handPads = r(2.75, 13, 6.25, 4.25, 1.75) + r(15, 13, 6.25, 4.25, 1.75);
const declined = 'M3 21L21 3';
const brokenHandset = 'M8 10.25L9.75 8.5Q10.5 7.5 9.5 6.25L8.1 4.05C6 1.5 3 4.5 3 7.5Q3 10 5 14' +
  'M13.75 16L15.5 14.25Q16.5 13.5 17.75 14.5L19.95 15.9C22.5 18 19.5 21 16.5 21Q14 21 10 19';
const cut = 'M2 7.5C2 3.4 6.35 .35 8.9 3.45L10.8 6Q12.25 8 10.5 10.15L10.1 10.65L5.25 15.5Q2 11.25 2 7.5Z' +
  'M13.35 13.9L13.85 13.5Q16 11.75 18 13.2L20.55 15.1C23.65 17.65 20.6 22 16.5 22Q12.75 22 8.5 18.75Z';
const reels = c(6, 12, 3.375) + c(18, 12, 3.375);
const keys = [5, 10.5, 16].flatMap(y => [5.5, 12, 18.5].map(x => [x, y]));
const band = 'M3.25 12V11.5a8.75 8.75 0 0 1 17.5 0V16';
const bandFill = 'M2 12V11.5a10 10 0 0 1 20 0V15H19.75V11.5a7.75 7.75 0 0 0-15.5 0V12Z';
const pads = r(3.25, 11, 4.5, 6.5, 2) + r(16.25, 11, 4.5, 6.5, 2);
const boom = 'M20.5 16.5Q20 21 14 21';
const boomFill = 'M19.5 16Q19 20 14 20V22Q21 22 21.75 16Z';

// Leave a diagonal channel through the capsule and the camera body.
const capsule = 'M9.25 4.5C11 1 16 2.5 16 6.5V10M8 8V10C8 13 10.75 14.75 13.5 13.5';
const micFrame = 'M5 12A7 6 0 0 0 15.75 17M19.75 11Q19.75 12 19.5 13M12 18V21';
const splitMic = 'M8.5 4.75C10.25 -.25 16.75 1.75 16.75 6.5V13ZM7.25 10.75Q7.75 15.25 12 15.5Z';
const splitFrame = 'M4 11a1 1 0 0 1 2 0Q6.25 17.5 12.75 17L14.5 18.75Q4.5 21 4 11ZM18 11a1 1 0 0 1 2 0Q20 14 19.5 15.5L17.75 13.75Z';
const grille = r(6.25, 2.5, 11.5, 14, 5.5);
const vents = 'M6.5 8H9M15 8H17.5M6.5 11.5H9M15 11.5H17.5';
const ventFill = [7.75, 11.75].map(y => h(6.75, y, 3.5, 1.875) + h(13.75, y, 3.5, 1.875)).join('');
const stand = 'M12 16.5V21M6.75 21H17.25';
const lens = 'M15 10L19.75 7Q21.25 6 21.25 8V16Q21.25 18 19.75 17L15 14Z';
const lensFill = 'M17 10Q17 9 18 8.25L20.25 6.75Q22 5.5 22 8V16Q22 18.5 20.25 17.25L18 15.75Q17 15 17 14Z';
const [add, addFill] = sign(plus, 9, 12, .57);
const camera = r(3, 5.5, 12, 13, 4.25);
const splitVideo = 'M9.75 5.5H11Q15 5.5 15 9.5V10M3.5 7.75Q3 8.5 3 10V14Q3 18.5 7.5 18.5H11Q15 18.5 15 15';
const splitFill = 'M8.75 4.75H11Q16 4.75 16 9.75V12ZM3.25 7Q2 8.25 2 10V14Q2 19.5 7.5 19.5H11Q14.25 19.5 15 18.75Z';

export default [
  phone('minus', 'remove number delete hapus nomor kurang', sign(minus, 17.5, 6.5, .89)),
  phone('pause', 'hold waiting tahan jeda tunggu', ['M15.5 4.5V9M20 4.5V9', paused]),
  phone('forwarded', 'forward redirect transfer alihkan diteruskan teruskan pengalihan', sign(arrow, 17.875, 6.5, .71)),
  phone('missed', 'unanswered lost declined tidak terjawab tak dijawab terlewat', missed),
  call('phone-clock', 'telephone call time recent history telepon panggilan jam waktu riwayat',
    handset, [handsetFill, time], { light: handset, dark: time }, time),
  call('phone-off', 'telephone call disabled muted telepon panggilan nonaktif mati bisu',
    brokenHandset + declined, [cut, diagonal(3, 21, 21, 3, 1.1)], { light: handset, darkStroke: declined }),
  call('phone-end', 'telephone call hang up decline reject telepon panggilan tutup akhiri tolak',
    hangUp, endFill, { light: hangUp, dark: handPads }),
  call('voicemail', 'audio message record phone call answering machine pesan suara rekam telepon',
    reels + 'M6 15.375H18', [c(6, 12, 4.375) + c(6, 12, 1.9) + c(18, 12, 4.375) + c(18, 12, 1.9), h(5, 15.125, 14, 2.5)],
    { light: reels, darkStroke: 'M6 15.375H18' }),
  call('dialpad', 'phone numbers keypad dial call telepon angka papan tombol nomor panggil',
    'M11.25 20.75H12.75', dots(keys, 2.25) + h(10, 20.75, 4, 3),
    { light: dots(keys.slice(0, 6), 2), dark: dots(keys.slice(6), 2) + h(10, 20.75, 4, 2.75) }, dots(keys, 1.5)),
  call('headset', 'support help desk service agent operator microphone headphones layanan pelanggan bantuan mikrofon',
    pads + band + boom, [bandFill, r(2, 10, 6.5, 8.25, 3), r(15.5, 10, 6.5, 8.25, 3), boomFill, h(10.25, 20.9, 5.75, 3.5)],
    { lightStroke: band + boom, dark: [pads, h(10.5, 20.9, 5, 3)] }, h(10.5, 20.9, 5, 3)),
  layeredIcon('microphone-off', 'audio', 'mic mute muted disabled voice recording call mikrofon mati nonaktif senyap bisu suara panggilan',
    capsule + micFrame + slash, [splitMic, splitFrame, v(12, 17.5, 4.5), strike],
    { light: r(8, 2.5, 8, 11.5, 4), lightStroke: micFrame, darkStroke: slash }),
  layeredIcon('microphone-stand', 'audio', 'mic studio podcast broadcast voice recording mikrofon dudukan siaran suara rekaman',
    grille + vents + stand, [r(5.25, 1.5, 13.5, 16, 6.75) + ventFill, v(12, 16, 6), h(5.5, 21, 13)],
    { light: grille, darkStroke: stand, dark: ventFill }),
  layeredIcon('video-off', 'media', 'camera webcam call recording disabled kamera panggilan rekaman mati nonaktif',
    splitVideo + lens + slash, [splitFill, lensFill, strike], { light: camera + lens, darkStroke: slash }),
  layeredIcon('video-plus', 'media', 'camera webcam call recording add conference new kamera panggilan rekaman tambah konferensi baru',
    camera + lens + add, [r(2, 4.5, 14, 15, 5.25) + addFill, lensFill], { light: camera, dark: lens, darkStroke: add }),
];
