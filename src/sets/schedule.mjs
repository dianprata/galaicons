import { c, icon, layeredIcon } from '../draw.mjs';
import { bellFrame, calendarFrame } from './smile-forms.mjs';
import { arrow, favorite, plus, sign } from './controls-parts.mjs';
import { clock, search, star } from './file-symbols.mjs';
import { dots, h, v } from './studio-common.mjs';

// Fixed-size marks stay clear of the curved seam at every outline width.
function calendar(id, words, path) {
  return icon('calendar-' + id, 'datetime', 'date schedule event tanggal kalender jadwal acara ' + words,
    ...calendarFrame('', path, path));
}
const stamp = (symbol, size, angle = 0) => sign([symbol], 12, 16.25, size, angle)[0];
// Keep the four stems away from shared pixel boundaries at 16 px.
const week = [6.75, 10.125, 13.875, 17.25].map(x => v(x, 14.25, 4.25, 1.75)).join('');
const month = dots([14.875, 17.75].flatMap(y => [8, 12, 16].map(x => [x, y])), 1);
const remind = (id, words, ...art) =>
  icon('bell-' + id, 'notifications', 'notification reminder alert notifikasi lonceng pengingat ' + words, ...bellFrame(...art));
const z = 'M9.5 7.5H14.5L9.5 12.5H14.5';
const zCut = 'M9.5 6.5H14.5Q16.75 6.5 15.25 8.25L12 11.5H14.5a1 1 0 0 1 0 2H9.5Q7.25 13.5 8.75 11.75L12 8.5H9.5a1 1 0 0 1 0-2Z';
const ring = 'M2.25 8Q2.5 4.75 5 2.75M21.75 8Q21.5 4.75 19 2.75';
const ringFill = 'M1.25 8Q1.5 4.25 4.25 2a1.05 1.05 0 0 1 1.5 1.5Q3.5 5.5 3.25 8a1 1 0 0 1-2 0ZM22.75 8Q22.5 4.25 19.75 2a1.05 1.05 0 0 0-1.5 1.5Q20.5 5.5 20.75 8a1 1 0 0 0 2 0Z';
const [chime, chimeFill, shade] = bellFrame(ring);

const elapsed = 'M12 2.75A9.25 9.25 0 1 1 2.75 12';
const ticks = [[3.5, 8.5], [5.5, 5.5], [8.5, 3.5]];
const sector = 'M12 1.75A10.25 10.25 0 1 1 1.75 12Q1.75 11 3 11H11V3Q11 1.75 12 1.75Z';
const tickFill = dots(ticks, 1.25);
const rush = 'M7 5.375a9 9 0 1 1 0 13.25';
const speed = 'M3 9.75H7M3 14.25H6';
const fastHand = 'M12.75 7.75V11Q12.75 12 13.75 12.5L16 13.75';
const fastFill = 'M5.75 4.75a10 10 0 1 1 0 14.5Q4.25 17.75 6.25 17.75H7a3.5 3.5 0 0 0 2.25-6.2A3.5 3.5 0 0 0 7 6.25H6.25Q4.25 6.25 5.75 4.75Z';
const handCut = 'M11.75 7.75a1 1 0 0 1 2 0V11.25L16.75 13a1 1 0 0 1-1 1.75L12.25 12.75Q11.75 12.5 11.75 11.75Z';
const fastFace = fastFill + handCut;
const fastLines = [h(2, 9.75, 6), h(2, 14.25, 5)];

export default [
  calendar('clock', 'appointment time reminder janji waktu jam', stamp(clock, .68)),
  calendar('search', 'find lookup cari pencarian', stamp(search, .69)),
  calendar('heart', 'favorite anniversary love favorit hari jadi cinta', stamp(favorite[0], .65)),
  calendar('star', 'important special holiday penting istimewa libur', stamp(star, .55)),
  calendar('week', 'weekly days minggu mingguan pekan', week),
  calendar('month', 'monthly grid bulan bulanan', month),
  calendar('previous', 'back yesterday left kemarin lalu sebelumnya kiri', stamp(arrow[1], .56, 180)),
  calendar('next', 'forward tomorrow right besok mendatang berikutnya kanan', stamp(arrow[1], .56)),
  layeredIcon('clock-fast', 'datetime', 'time speed urgent deadline fast forward waktu jam cepat tenggat',
    rush + speed + fastHand, [fastFace, ...fastLines],
    { light: fastFace, dark: fastLines }),
  layeredIcon('timer', 'datetime', 'countdown duration interval time penghitung mundur pewaktu durasi jam',
    elapsed + 'M12 2.75V12H2.75', sector + tickFill,
    { light: tickFill, dark: sector }, dots(ticks, 1)),
  remind('x', 'disable dismiss mute off matikan senyap tutup', ...sign(plus, 12, 10, .82, 45)),
  icon('bell-ring', 'notifications', 'notification sound ringing active lonceng notifikasi berdering bunyi aktif',
    chime, [...chimeFill, ringFill], shade),
  remind('snooze', 'pause silent sleep tunda tidur senyap', z, zCut),
  remind('dot', 'new unread baru belum dibaca', '', c(12, 10, 2.25), c(12, 10, 1.875)),
  remind('heart', 'favorite like love favorit suka hati', '', sign(favorite, 12, 10.5, .82)[0], sign(favorite, 12, 10.5, .72)[0]),
];
