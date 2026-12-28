import { c, r, icon } from '../draw.mjs';
import {
  sign,
  inset,
  plus,
  minus,
  tick,
  cross,
  favorite,
  warning,
  dots,
  arrow,
  bolt,
  pen,
} from './controls-parts.mjs';

const talk = (id, ...args) => icon(id, 'social', ...args);
const shoulders = 'M2.5 19C2.5 12 15.5 12 15.5 19Q15.5 21 13.5 21H4.5Q2.5 21 2.5 19Z';
const user = (id, words, [stroke, fill, ink = '']) =>
  talk(
    'user-' + id,
    'account profile akun pengguna ' + words,
    c(8.5, 7.5, 3.5) + shoulders + stroke,
    [c(8.5, 7.5, 4), 'M1.5 19C1.5 11 16.5 11 16.5 19Q16.5 22 13.5 22H4.5Q1.5 22 1.5 19Z', fill],
    shoulders,
    ink,
  );
const bubble = 'M3 8Q3 3.5 7.5 3.5H16.5Q21 3.5 21 8V13Q21 17.5 16.5 17.5H11L5.5 21V17Q3 16 3 13Z';
const chat = (id, words, mark) =>
  talk('chat-' + id, 'message conversation obrolan pesan ' + words, ...inset(bubble, mark));
const envelope = 'M2.5 7.5Q2.5 4 6 4H18Q21.5 4 21.5 7.5V16.5Q21.5 20 18 20H6Q2.5 20 2.5 16.5Z';
const flap = 'M3 5.75L10 10Q12 11.25 14 10L21 5.75';
const crease = 'M3.5 5.5L10.5 9.5Q12 10.5 13.5 9.5L20.5 5.5V7.75L14.25 11.5Q12 13 9.75 11.5L3.5 7.75Z';
const mail = (id, words, [stroke, fill, ink = '']) =>
  talk(
    'mail-' + id,
    'email letter surel surat ' + words,
    envelope + flap + stroke,
    [envelope + crease + fill],
    'M3 5.75Q3.5 4 6 4H18Q20.5 4 21 5.75L14 10Q12 11.25 10 10Z',
    ink,
  );
const receiver =
  'M3.5 5L5 3.5Q6.5 2 8 4L10 7Q10.5 8 9.5 9L8.5 10Q10 13.5 14 15.5L15 14.5Q16 13.5 17 14L20 16Q22 17.5 20.5 19L19 20.5C15.5 24 0 8.5 3.5 5Z';
const phone = (id, words, [stroke, fill]) =>
  talk(
    'phone-' + id,
    'telephone call telepon panggilan ' + words,
    receiver + stroke,
    [receiver, fill],
    receiver,
  );
const face = c(12, 12, 9.5);
const eyePair = c(8.5, 10, 1.15) + c(15.5, 10, 1.15);
const expression = (id, words, mouth, hole, eyes = eyePair, extra = '') =>
  talk(
    'face-' + id,
    'emoji emotion wajah ekspresi ' + words,
    face + extra + mouth,
    face + eyes + hole,
    face,
    eyes,
  );
const smile = 'M8 14Q12 19 16 14';
const grin = 'M7 14Q12 21 17 14Q16.5 12.5 15 13.5Q12 17 9 13.5Q7.5 12.5 7 14Z';

export default [
  user('minus', 'remove member hapus anggota', sign(minus, 18.5, 8, 0.82)),
  user('x', 'block reject tolak blokir', cross(18, 8, 0.96)),
  user('heart', 'favorite friend teman favorit', [
    sign(favorite, 18.75, 8, 0.6)[0],
    sign(favorite, 18.5, 8, 0.74)[1],
  ]),
  user('edit', 'edit pencil sunting ubah', sign(pen, 18.5, 8, 0.66)),
  user('alert', 'notice warning peringatan', sign(warning, 20.25, 8.5, 1.125)),
  talk(
    'user-circle',
    'account avatar profile akun profil pengguna',
    face + c(12, 9, 3) + 'M5.75 19Q12 11 18.25 19',
    face + c(12, 9, 3.5) + 'M6 17.5Q12 10.5 18 17.5Q12 22.5 6 17.5Z',
    face,
  ),
  chat('typing', 'typing reply mengetik balasan', sign(dots, 12, 10.5, 1.2)),
  chat('plus', 'new start tambah baru', sign(plus, 12, 10.5)),
  chat('x', 'close end tutup akhiri', cross(12, 10.5, 1.1)),
  chat('check', 'read sent dibaca terkirim', sign(tick, 12, 10.5, 1.1)),
  chat('heart', 'like love suka cinta', sign(favorite, 12, 10.5)),
  // Solid inset marks keep both tips and lobes clear when the frame thickens.
  chat('bolt', 'quick instant cepat kilat', [
    '',
    sign(bolt, 12, 10.5)[1],
    sign(bolt, 12, 10.5, 0.9)[0],
  ]),
  chat('alert', 'report warning laporan peringatan', sign(warning, 12, 10.5)),
  mail('check', 'sent verified terkirim terverifikasi', sign(tick, 12, 15.25, 0.72)),
  mail('plus', 'add subscribe tambah langganan', [
    sign(plus, 12, 15.25, 0.62)[0],
    'M11.2 14.05a.8 .8 0 0 1 1.6 0v1.25h1.25a.8 .8 0 0 1 0 1.6H12.8v1.25a.8 .8 0 0 1-1.6 0V16.9H9.95a.8 .8 0 0 1 0-1.6h1.25Z',
  ]),
  mail('x', 'delete cancel hapus batal', cross(12, 15.25, 0.68)),
  mail('heart', 'love favorite cinta favorit', [
    '',
    sign(favorite, 12, 16.125, 0.6)[1],
    sign(favorite, 12, 15.25, 0.59)[0],
  ]),
  mail('more', 'pending draft tertunda konsep', sign(dots, 12, 15.5)),
  talk(
    'mail-unread',
    'email message new inbox surel surat baru belum dibaca',
    'M12 5H6Q2.5 5 2.5 8.5V16Q2.5 19.5 6 19.5H18Q21.5 19.5 21.5 16V13M3.5 7.5L10 12Q12 13.5 14 12L15.5 11',
    [
      'M13.2 4H6Q1.5 4 1.5 8.5V16Q1.5 20.5 6 20.5H18Q22.5 20.5 22.5 16V11Q19.5 13 16 11L14.5 12Q12 14 9.5 12L3.5 8V6L10.5 10.4Q12 11.5 13.5 10.4L14.7 9.5Q12.5 7.5 13.2 4Z',
      c(19, 5.75, 3.5),
    ],
    'M3 8L12 13L19 9V19H4Z',
    c(19, 5.75, 3.25),
  ),
  phone('incoming', 'received masuk diterima', sign(arrow, 17.25, 6.5, 0.92, 135)),
  phone('outgoing', 'dial outgoing keluar hubungi', sign(arrow, 17.25, 6.5, 0.92, 315)),
  phone('x', 'declined missed ditolak tak terjawab', cross(17.25, 6.5, 1.06)),
  phone('plus', 'add number tambah nomor', sign(plus, 17.25, 6.5, 0.91)),
  phone('check', 'connected verified tersambung sah', sign(tick, 17.25, 6.5, 0.96)),
  expression('neutral', 'flat datar netral', 'M8.5 15.5H15.5', r(7.5, 14.5, 9, 2, 1)),
  expression(
    'laugh',
    'laughing happy tertawa gembira',
    'M7.5 13.5H16.5C16 19.5 8 19.5 7.5 13.5Z',
    'M7 13H17C16.5 20 7.5 20 7 13Z',
  ),
  expression('surprised', 'wow shock kaget terkejut', c(12, 15.5, 2), c(12, 15.5, 2.5)),
  expression(
    'wink',
    'winking kedip genit',
    smile,
    grin + r(13.25, 9, 4.5, 2, 1),
    c(8.5, 10, 1.15),
    'M14 10H17',
  ),
  expression(
    'sleep',
    'tired sleepy tidur kantuk',
    'M10 16H14',
    r(9, 15, 6, 2, 1) + r(6, 9, 5, 2, 1) + r(13, 9, 5, 2, 1),
    '',
    'M7 10H10M14 10H17',
  ),
  expression(
    'angry',
    'mad upset marah kesal',
    'M9 16Q12 13 15 16',
    'M8 16Q12 11 16 16Q16 18 14.5 17Q12 14.75 9.5 17Q8 18 8 16Z' +
      'M6 7L10.5 9L10 10.75L5.5 8.75ZM18 7L13.5 9L14 10.75L18.5 8.75Z',
    '',
    'M6.5 8L10 10M17.5 8L14 10',
  ),
];
