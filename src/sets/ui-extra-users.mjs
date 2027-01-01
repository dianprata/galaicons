import { c, r, layeredIcon } from '../draw.mjs';
import { arrow, cross, favorite, sign } from './controls-parts.mjs';
import { diagonal, v } from './studio-common.mjs';
import { badge, teamAction } from './user-actions.mjs';
import { code, more, share, user } from './file-symbols.mjs';

const mark = (shape, size = 1) => sign([shape], 18.625, 8.5, size)[0];
const symbol = (id, words, shape, scale) =>
  badge(id, words, '', mark(shape, scale * 1.1), mark(shape, scale));
const transfer = (id, words, angle) => badge(id, words,
  sign(arrow, 18.5, 8.5, .7125, angle)[0], sign(arrow, 18.5, 8.5, .85, angle)[1]);
// Fix the small envelope fold in ink, so a heavy stroke cannot close it.
const email = r(14.625, 5, 8, 7, 2) +
  'M16 6.625H21.25L18.625 8.375ZM16 8.25L18 9.625Q18.625 10.125 19.25 9.625L21.25 8.25V10Q21.25 10.625 20.625 10.625H16.625Q16 10.625 16 10Z';
const emailFill = r(14.5, 5, 8.25, 7, 2) +
  'M15.7 7.35Q15.5 6.25 16.55 6.6L18.625 8L20.7 6.6Q21.75 6.25 21.55 7.35L19.25 9.225Q18.625 9.75 18 9.225Z';
const wave = 'M15.125 7V10M18.5 5V12M21.875 7V10';
const waveFill = v(15.5, 5.875, 5.25, 1.875) + v(18.625, 4, 9, 1.875) + v(21.75, 5.875, 5.25, 1.875);
const question = 'M15.625 6.25C16.625 3.25 21.25 3.75 21.25 6.625Q21.25 8 19.625 8.75Q18.625 9.25 18.625 9.75';
const questionFill = 'M14.75 6.25C15.75 2 22.375 2.75 22.375 6.625C22.375 9.125 19.625 9.125 19.625 9.875a1 1 0 0 1-2 0C17.625 7.625 20.25 7.875 20.25 6.625C20.25 5.125 17.375 5.25 16.875 6.75A1.09 1.09 0 0 1 14.75 6.25Z';

// A narrow binding and two exposed rings make this a contact book, not an ID badge.
const cover = 'M5 7Q5 3 9 3H17Q21 3 21 7V17Q21 21 17 21H9Q5 21 5 17Z';
const binding = 'M2.75 8H5.5M2.75 16H5.5';
const photo = sign([user], 13.25, 12, 1.26)[0];
const coverFill = 'M4 7Q4 2 9 2H17Q22 2 22 7V17Q22 22 17 22H9Q4 22 4 17Z';
const rings = width => r(1.5, 6.75, width, 2.5, 1.25) + r(1.5, 14.75, width, 2.5, 1.25);

// The split profile deliberately leaves breathing room beside the diagonal.
const upper = 'M9 3.5C13 1.25 18 5.25 16 10.5';
const lower = 'M7.5 7.5A4.5 4.5 0 0 0 12 12M14.25 15C8 14 4 16.25 4 19Q4 21.5 12 21.5Q18.75 21.5 19.5 19.5';
// Keep the cut faces parallel at x − y = ±3.5 on both sides of the slash.
const upperFill = 'M7.75 4.25C11.75 -.75 19.75 5.25 15.625 12.125Z';
const lowerFill = 'M6.125 9.625Q6.25 13.5 10 13.5ZM11.375 14.875Q5 14.875 3.25 18.25C1 23.75 15.5 22.75 17.75 21.25Z';
const collar = 'M9.125 13.5Q4 14.5 4 18.5Q4 20.25 7.75 20.75M14.875 13.5Q20 14.5 20 18.5Q20 20.25 16.25 20.75';
const shoulders = 'M9.75 12.625Q4 12.875 3 17.625Q2.125 21.875 8.5 21.75L9.625 16.125ZM14.25 12.625Q20 12.875 21 17.625Q21.875 21.875 15.5 21.75L14.375 16.125Z';
const tie = 'M10.5 13Q12 12.5 13.5 13L12.875 15.25L14 19.75L12 21.875L10 19.75L11.125 15.25Z';
const head = c(12, 6.75, 4);
const portrait = c(12, 6.75, 4.875);

const lens = c(17.125, 17.625, 2.5) + 'M18.9 19.4L21.25 21.75';
const lensFill = sign(['M2 .9L3.85 2.75C4.95 3.85 3.55 5.25 2.45 4.15L.6 2.3C-1.65 3.5 -4.5 1.95 -4.5 -.875C-4.5 -5.4 2.5 -5.4 2.5 -.875Q2.5 .125 2 .9Z'], 18.125, 18.5)[0] + c(17.125, 17.625, 1.5);
const shield = 'M0 -3.25Q1.5 -2.25 3 -2L3 -.5Q3 2 0 3.375Q-3 2 -3 -.5L-3 -2Q-1.5 -2.25 0 -3.25Z';

export default [
  badge('mail', 'email message contact surel surat kontak pesan', '', emailFill, email),
  transfer('download', 'export data save unduh ekspor simpan', 90),
  transfer('upload', 'import data add unggah impor', 270),
  symbol('more', 'options menu actions pilihan opsi lainnya tindakan', more, .57),
  symbol('share', 'send referral connection bagikan berbagi koneksi rujukan', share, .69),
  symbol('code', 'developer programmer coder kode pemrogram pengembang', code, .67),
  badge('voice', 'speaker talking audio sound suara pembicara bicara', wave, waveFill),
  badge('question', 'unknown guest anonymous help tanya bantuan tamu anonim',
    question, questionFill + c(18.625, 13.125, 1.125), c(18.625, 13.125, 1.125)),
  layeredIcon('user-book', 'users', 'address contacts directory book buku alamat daftar kontak pengguna',
    cover + binding, [coverFill + photo, rings(5.75)], { light: cover, dark: photo + rings(4.875) }, photo),
  layeredIcon('user-off', 'users', 'disabled inactive hidden removed pengguna sembunyikan dinonaktifkan nonaktif',
    upper + lower + 'M3 3L21 21', [upperFill, lowerFill, diagonal(3, 3, 21, 21)],
    { lightStroke: upper + lower, darkStroke: 'M3 3L21 21' }),
  layeredIcon('user-tie', 'users', 'employee professional executive manager suit business pegawai karyawan dasi jas manajer bisnis',
    head + collar, [portrait, shoulders, tie], { light: shoulders, dark: portrait + tie }, tie),
  teamAction('search', 'find lookup people search cari orang pencarian', [lens, lensFill]),
  teamAction('shield', 'safety security protected private perisai keamanan perlindungan pribadi',
    [sign([shield], 18.625, 18.5, .95)[0], sign([shield], 18.625, 18.5, 1.225)[1]]),
  teamAction('x', 'dismiss remove cancel reject hapus tolak batal', cross(18.625, 18.5, .92)),
  teamAction('heart', 'favorite friends family like love favorit teman keluarga suka hati',
    [sign(favorite, 18.625, 18.25, .62)[0], sign(favorite, 18.625, 18.25, .8)[1]]),
];
