import { c, r, icon } from '../draw.mjs';
import { diagonal } from './studio-common.mjs';
import {
  avatar, avatarFill, bust, envelope, envelopeFill, handset, handsetFill, face, faceFill,
  leftEye, eyes as eyePair, smile, grin,
} from './shared-shapes.mjs';
import { chat as bubble, chatFill } from './smile-forms.mjs';
import {
  sign,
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
const user = (id, words, [stroke, fill, ink = '']) =>
  talk(
    'user-' + id,
    'account profile akun pengguna ' + words,
    avatar + bust + stroke,
    [avatarFill, fill],
    bust,
    ink,
  );
const chat = (id, words, [stroke, cut, ink = '']) =>
  talk('chat-' + id, 'message conversation obrolan pesan ' + words,
    bubble + stroke, chatFill + cut, bubble, ink);
// Lift the flap on marked envelopes so the sign stays open at small sizes.
const flap = 'M3.3 6.9Q12 13.4 20.7 6.9';
const crease =
  'M4.7 8.2C3.65 7.25 4.95 5.8 6 6.65Q12 11.65 18 6.65C19.05 5.8 20.35 7.25 19.3 8.2Q12 14.25 4.7 8.2Z';
const mail = (id, words, [stroke, fill, ink = '']) =>
  talk(
    'mail-' + id,
    'email letter surel surat ' + words,
    envelope + flap + stroke,
    envelopeFill + crease + fill,
    flap + 'Q20.05 4.25 16.25 4.25H7.75Q3.95 4.25 3.3 6.9Z',
    ink,
  );
const phone = (id, words, [stroke, fill]) =>
  talk(
    'phone-' + id,
    'telephone call telepon panggilan ' + words,
    handset + stroke,
    [handsetFill, fill],
    handset,
  );
const expression = (id, words, mouth, hole, eyes = eyePair, extra = '') =>
  talk(
    'face-' + id,
    'emoji emotion wajah ekspresi ' + words,
    face + extra + mouth,
    faceFill + eyes + hole,
    face,
    eyes,
  );
export default [
  user('minus', 'remove member hapus anggota', sign(minus, 18.75, 8.5, 0.75)),
  user('x', 'block reject tolak blokir', cross(18.75, 8.5, 0.91)),
  user('heart', 'favorite friend teman favorit', [
    '',
    sign(favorite, 18.75, 8.5, 0.74)[1],
    sign(favorite, 18.5, 8.5, 0.775)[0] + sign(favorite, 18.5, 8.5, 0.39)[0],
  ]),
  user('edit', 'edit pencil sunting ubah', sign(pen, 18.75, 8.25, 0.625)),
  user('alert', 'notice warning peringatan', sign(warning, 20.25, 8.5, 1.125)),
  talk(
    'user-circle',
    'account avatar profile akun profil pengguna',
    face + c(12, 9.125, 2.75) + 'M5.91 19.19C7.32 13.77 16.68 13.77 18.09 19.19',
    faceFill + c(12, 9.25, 3.375) + 'M6.5 17.75C7.7 13 16.3 13 17.5 17.75Q12 22.4 6.5 17.75Z',
    face,
  ),
  chat('typing', 'typing reply mengetik balasan', [
    '',
    c(7, 10, 1.55) + c(12, 11.5, 1.55) + c(17, 10, 1.55),
    c(7.25, 10, 1.3) + c(12, 11.5, 1.3) + c(16.75, 10, 1.3),
  ]),
  chat('plus', 'new start tambah baru', sign(plus, 12, 10.75, 1)),
  chat('x', 'close end tutup akhiri', cross(12, 10.5, 1.1)),
  chat('check', 'read sent dibaca terkirim', sign(tick, 12, 10.75, 1)),
  chat('heart', 'like love suka cinta', [sign(favorite, 12, 10.75, 0.88)[0], sign(favorite, 12, 10.5)[1]]),
  // Solid inset marks keep both tips and lobes clear when the frame thickens.
  chat('bolt', 'quick instant cepat kilat', [
    '',
    sign(bolt, 12, 10.5)[1],
    sign(bolt, 12, 10.5, 0.9)[0],
  ]),
  chat('alert', 'report warning laporan peringatan', sign(warning, 12, 10.5)),
  mail('check', 'sent verified terkirim terverifikasi', [
    '',
    sign(tick, 12, 16.125, 0.85)[1],
    sign(tick, 12, 15.125, 0.73)[1],
  ]),
  mail('plus', 'add subscribe tambah langganan', [
    '',
    'M11.2 14.05a.8 .8 0 0 1 1.6 0v1.25h1.25a.8 .8 0 0 1 0 1.6H12.8v1.25a.8 .8 0 0 1-1.6 0V16.9H9.95a.8 .8 0 0 1 0-1.6h1.25Z',
    'M11.2 13.25a.8 .8 0 0 1 1.6 0v1.25h1.25a.8 .8 0 0 1 0 1.6H12.8v1.25a.8 .8 0 0 1-1.6 0V16.1H9.95a.8 .8 0 0 1 0-1.6h1.25Z',
  ]),
  mail('x', 'delete cancel hapus batal', ['', cross(12, 16, 0.85)[1], cross(12, 15.25, 0.76)[1]]),
  mail('heart', 'love favorite cinta favorit', [
    '',
    sign(favorite, 12, 16.125, 0.6)[1],
    sign(favorite, 12, 15.25, 0.59)[0] + sign(favorite, 12, 15.25, 0.235)[0],
  ]),
  mail('more', 'pending draft tertunda konsep', sign(dots, 12, 15.5)),
  talk(
    'mail-unread',
    'email message new inbox surel surat baru belum dibaca',
    'M12 4.25H7.75Q3 4.25 3 9V15Q3 19 7 19.75Q12 20.6 17 19.75Q21 19 21 15V12.75M3.25 7.15Q10.15 14.95 15.25 11',
    [
      'M12.75 3.25H7.75Q2 3.25 2 9V15Q2 19.9 7 20.75Q12 21.6 17 20.75Q22 19.9 22 15V11.2Q19.65 12.6 16.7 11.6Q11.1 16.25 4.55 9A1 1 0 0 1 6 7.55Q10.9 13.5 14.9 10.5Q11.5 8 12.75 3.25Z',
      c(18.5, 5.75, 3.625),
    ],
    'M3.25 7.15Q10.15 14.95 15.25 11L12 4.25H7.75Q3.95 4.25 3.25 7.15Z',
    c(18.5, 5.75, 3.25),
  ),
  phone('incoming', 'received masuk diterima', sign(arrow, 17.75, 6.25, 0.88, 135)),
  phone('outgoing', 'dial outgoing keluar hubungi', sign(arrow, 17.75, 6.25, 0.88, 315)),
  phone('x', 'declined missed ditolak tak terjawab', cross(17.25, 6.5, 1.06)),
  phone('plus', 'add number tambah nomor', sign(plus, 17.75, 6.25, 0.85)),
  phone('check', 'connected verified tersambung sah', sign(tick, 17.75, 6.25, 0.92)),
  expression('neutral', 'flat datar netral', 'M9 15H15', r(8, 13.875, 8, 2.25, 1.125)),
  expression(
    'laugh',
    'laughing happy tertawa gembira',
    'M7.75 13.5Q12 14.65 16.25 13.5C15.7 19.5 8.3 19.5 7.75 13.5Z',
    'M7 13Q12 14.25 17 13C16.5 20 7.5 20 7 13Z',
  ),
  expression('surprised', 'wow shock kaget terkejut', c(12, 15.5, 2), c(12, 15.5, 2.5)),
  expression(
    'wink',
    'winking kedip genit',
    smile,
    grin + 'M13.25 9.25Q15.5 6.5 17.75 9.25a1 1 0 0 1-1.5 1.5q-.75-1-1.5 0a1 1 0 0 1-1.5-1.5Z',
    leftEye,
    'M14 10Q15.5 8.5 17 10',
  ),
  expression(
    'sleep',
    'tired sleepy tidur kantuk',
    'M10 16H14',
    r(9, 15, 6, 2, 1) +
      'M6.3 10.2a1 1 0 0 1 1.4-1.4q.8 1 1.6 0a1 1 0 0 1 1.4 1.4q-2.2 2.75-4.4 0ZM13.3 10.2a1 1 0 0 1 1.4-1.4q.8 1 1.6 0a1 1 0 0 1 1.4 1.4q-2.2 2.75-4.4 0Z',
    '',
    'M7 9.5Q8.5 11.5 10 9.5M14 9.5Q15.5 11.5 17 9.5',
  ),
  expression(
    'angry',
    'mad upset marah kesal',
    'M9 16Q12 13 15 16',
    'M8 16Q12 11 16 16Q16 18 14.5 17Q12 14.75 9.5 17Q8 18 8 16Z' +
      diagonal(6.5, 8, 10, 10, 1) + diagonal(17.5, 8, 14, 10, 1),
    '',
    'M6.5 8L10 10M17.5 8L14 10',
  ),
];
