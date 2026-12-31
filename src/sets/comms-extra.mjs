import { c, layeredIcon } from '../draw.mjs';
import { lines, minus, pen, sign } from './controls-parts.mjs';
import { clock, image, search, star, user } from './file-symbols.mjs';
import { chat as speech, chatFill } from './smile-forms.mjs';
import { envelope, envelopeFill } from './shared-shapes.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';
import calls from './comms-extra-calls.mjs';

const chat = (name, words, ...parts) => layeredIcon('chat-' + name, 'communication',
  'message conversation bubble pesan obrolan percakapan ' + words, ...parts);

// The bubble is wider than it is tall. Align marks above the tail and use
// slightly wider cuts on the filled version, so the counters stay legible.
function symbol(name, words, shape, scale = 1) {
  const ink = sign([shape], 12, 10.75, scale)[0];
  const hole = sign([shape], 12, 10.75, scale * 1.12)[0];
  return chat(name, words, speech, chatFill + hole, { light: speech, dark: ink }, ink);
}
function drawn(name, words, [line, cut]) {
  return chat(name, words, speech + line, chatFill + cut, { light: speech, darkStroke: line });
}
const tack = sign([
  'M-2.75 -4.25Q-3.5 -5.25 -2.25 -5.25L2.25 -5.25Q3.5 -5.25 2.75 -4.25L2.3 -3.5L2.3 -.75' +
  'L3.65 .75Q4.3 1.75 3.1 1.75L.85 1.75L.85 4.6C.85 5.75 -.85 5.75 -.85 4.6L-.85 1.75L-3.1 1.75' +
  'Q-4.3 1.75 -3.65 .75L-2.3 -.75L-2.3 -3.5Z',
], 0, 0, 1, 42)[0];
const question = 'M-3.6 -2.7C-2.85 -6.45 3.45 -6.12 3.45 -2.3C3.45 .4 1 0 .95 1.5' +
  'C.9 2.75 -1.1 2.75 -1.1 1.45C-1.1 -.98 1.25 -.88 1.25 -2.4C1.25 -3.9 -1.25 -3.95 -1.6 -2.3' +
  'C-1.9 -.95 -3.95 -1.4 -3.6 -2.7ZM-1.3 4.25C-1.3 2.6 1.2 2.6 1.2 4.25C1.2 5.9 -1.3 5.9 -1.3 4.25Z';
const secure = 'M-3.3 -.75L-3.3 -1.65C-3.3 -6.25 3.3 -6.25 3.3 -1.65L3.3 -.75Q4.25 -.6 4.25 .75L4.25 3' +
  'Q4.25 4.75 2.5 4.75L-2.5 4.75Q-4.25 4.75 -4.25 3L-4.25 .75Q-4.25 -.6 -3.3 -.75Z' +
  'M-1.55 -.75L1.55 -.75L1.55 -1.7C1.55 -3.95 -1.55 -3.95 -1.55 -1.7Z';
const respond = [
  'M-1 -4L-4 -1L-1 2M-4 -1L0 -1Q4 -1 4 3',
  'M-1.65 -4.65C-.65 -5.65 .65 -4.35 -.35 -3.35L-1.95 -1.9L0 -1.9Q5 -1.9 5 3C5 4.35 3 4.35 3 3' +
  'Q3 0 0 0L-1.85 0L-.35 1.35C.65 2.35 -.65 3.65 -1.65 2.65L-4.75 -.35Q-5.4 -1 -4.75 -1.65Z',
];
const forward = respond.map(d => d.replace(/([-.\d]+) ([-.\d]+)/g, (_, x, y) => -Number(x) + ' ' + y));
const slash = 'M3 3L21 21';
const strike = diagonal(3, 3, 21, 21, 1.1);
// Keep the same bubble in both fills. Solid splits the two diagonal curves
// where x - y equals ±3.7, leaving equal gutters on both sides of the slash.
const bubbleEdge = 'C18.756 2.1 22.15 5.1 22.15 10.75';
const tail = 'Q9.5 21.4 6 21.9Q3.6 22.15 4.25 19.75L5 17.45Q1.85 15 1.85 10.75';
const mutedBubble = 'M12 2.1' + bubbleEdge + 'C22.15 16.294 18.3 19.4 12 19.4' + tail + 'C1.85 5.1 5.244 2.1 12 2.1Z';
const muted =
  'M6.664 2.964C8.115 2.391 9.894 2.1 12 2.1' + bubbleEdge + 'C22.15 13.113 21.45 15.034 20.159 16.459Z' +
  'M15.359 19.059C14.337 19.285 13.214 19.4 12 19.4' + tail + 'C1.85 9.078 2.147 7.639 2.74 6.44Z';
const sound = (weight) => [3.25, 8.75, 5.5, 3].map((length, i) => v(6.75 + i * 3.5, 10.75 - length / 2, length, weight)).join('');
const expression = dots([[9.25, 9], [14.75, 9]], 1.1);
const smile = 'M9.25 12.5Q12 15 14.75 12.5';
const grin = 'M8.5 13.2a1 1 0 0 1 1.5-1.4Q12 13.75 14 11.8a1 1 0 0 1 1.5 1.4Q12 16.5 8.5 13.2Z';

// Lift the flap for the centered symbols. Larger stamps sit in an open
// corner, each with its own silhouette rather than a background mask.
const mail = (name, words, ...parts) => layeredIcon('mail-' + name, 'communication',
  'email letter envelope surat surel amplop ' + words, ...parts);
const seam = 'M3.25 6.75Q12 12.55 20.75 6.75';
const crease = 'M4.75 8C3.75 7.25 4.75 5.75 5.85 6.5Q12 11.25 18.15 6.5C19.25 5.75 20.25 7.25 19.25 8Q12 13.75 4.75 8Z';
const pocket = 'M9 20H7.5Q3 20 3 15.5V9Q3 4.25 7.75 4.25H16.25Q21 4.25 21 9V10.5';
const pocketFill = 'M8.5 21H7.5Q2 21 2 15.5V9Q2 3.25 7.75 3.25H16.25Q22 3.25 22 9V10Q22 11 20.75 11' +
  'H14.5Q10.5 11 10 19.5Q10 21 8.5 21Z';
const flap = 'M3.25 6.75Q12 12.55 20.75 6.75Q20 4.25 16.25 4.25H7.75Q4 4.25 3.25 6.75Z';
const cutTop = 'M4.9 7.8C3.85 7.05 5 5.7 6 6.4Q12 10.65 18 6.4C19 5.7 20.15 7.05 19.1 7.8Q12 12.9 4.9 7.8Z';
function label(id, words, ink, cut) {
  return mail(id, words, envelope + seam, envelopeFill + crease + cut, { light: envelope, dark: [flap, ink] }, ink);
}
function stamp(id, words, shape, scale) {
  const seal = sign([shape], 17.5, 17, scale)[0];
  return mail(id, words, pocket + seam, [pocketFill + cutTop, seal],
    { light: pocketFill, dark: seal, darkStroke: seam }, seal);
}
const send = 'M-4.2 -4Q-4.7 -5.5 -3.1 -4.75L4.75 -.9Q6.35 0 4.75 .9L-3.1 4.75Q-4.7 5.5 -4.2 4L-3.25 1L.3 0L-3.25 -1Z';
const download = 'M-1 -4C-1 -5.4 1 -5.4 1 -4L1 1.25L3.15 -.9C4.1 -1.85 5.55 -.4 4.6 .55L.7 4.45Q0 5.15 -.7 4.45L-4.6 .55C-5.55 -.4 -4.1 -1.85 -3.15 -.9L-1 1.25Z';
const mutedMail =
  'M7.5 3.5H16.25Q22 3.5 22 9V15Q22 17 21 17.25ZM2.75 6.25Q2 7.5 2 9V15Q2 21 8 21H16.25Q17 21 17.25 20.75Z';
const mutedFold = 'M14.25 9.75Q16 9 18 7A1 1 0 0 1 19.5 8.5Q18 10 15.75 11.25Z';

export default [
  drawn('minus', 'remove delete reduce hapus kurang kurangi', sign(minus, 12, 10.75, 1.05)),
  drawn('text', 'comment sms written feedback komentar tulisan teks masukan', sign(lines, 12, 10.75, 1.04)),
  symbol('pin', 'pinned save thumbtack semat sematkan disematkan tersemat simpan', tack, .95),
  symbol('star', 'favorite important rating favorit penting bintang', star),
  symbol('search', 'find lookup history cari pencarian riwayat', search, 1.03),
  symbol('clock', 'scheduled pending later time jam waktu nanti terjadwal tertunda jadwal', clock, 1.07),
  symbol('lock', 'private encrypted secure gembok kunci privat aman enkripsi', secure),
  symbol('edit', 'compose pencil draft tulis pensil sunting ubah draf', pen[1], .8),
  chat('voice', 'audio sound recording note suara rekaman gelombang', speech, chatFill + sound(2.125),
    { light: speech, dark: sound(1.875) }, sound(1.875)),
  symbol('image', 'picture photo attachment gambar foto lampiran', image, .92),
  symbol('user', 'direct person profile participant pengguna pribadi profil peserta', user, 1.1),
  symbol('question', 'ask support help faq tanya pertanyaan bantuan', question, .92),
  drawn('reply', 'answer respond back balas jawab tanggapi', sign(respond, 12, 10.75, 1.05)),
  drawn('forward', 'resend redirect continue teruskan lanjutkan kirim ulang', sign(forward, 12, 10.75, 1.05)),
  chat('smile', 'happy face reaction emoji wajah senyum senang reaksi',
    speech + smile, chatFill + expression + grin, { light: speech, dark: expression, darkStroke: smile }, expression),
  chat('off', 'disabled muted silence block mati nonaktif bisu blokir',
    speech + slash, [muted, diagonal(3.2, 3.2, 20.8, 20.8, 1.1)], { light: mutedBubble, darkStroke: slash }),
  label('minus', 'remove unsubscribe delete hapus berhenti berlangganan kurang',
    h(8.5, 15.25, 7, 1.875), h(8, 15.875, 8, 2)),
  label('alert', 'warning spam important error peringatan penting kesalahan',
    v(12, 12.45, 3, 1.8) + c(12, 17.25, 1), v(12, 12.65, 3.65, 2) + c(12, 18.1, 1.1)),
  label('star', 'favorite important starred bintang favorit penting',
    sign([star], 12, 15.1, .56)[0], sign([star], 12, 15.5, .68)[0]),
  stamp('search', 'find inbox lookup cari pencarian masuk', search, .92),
  stamp('lock', 'private secure encrypted gembok aman kunci enkripsi', secure, .9),
  stamp('clock', 'scheduled time later pending jam terjadwal waktu nanti tertunda jadwal', clock, .965),
  stamp('send', 'outgoing sent deliver kirim keluar terkirim', send, .89),
  stamp('download', 'receive attachment save terima lampiran simpan unduh', download, .99),
  stamp('edit', 'write compose draft pencil tulis draf konsep sunting pensil', pen[1], .7),
  mail('off', 'disabled blocked muted bounce mati nonaktif blokir bisu',
    envelope + 'M12 11.75Q16 11.75 20.75 7.1' + slash, [mutedMail + mutedFold, strike],
    { light: envelope, darkStroke: 'M12 11.75Q16 11.75 20.75 7.1' + slash }),
  ...calls,
];
