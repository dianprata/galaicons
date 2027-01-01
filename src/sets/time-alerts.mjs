import { c, contours, layeredIcon, r } from '../draw.mjs';
import { cross, hands, play, plus, minus, sign, tick, warning } from './controls-parts.mjs';
import { clock, search, star, compactSync, user } from './file-symbols.mjs';
import { bellFrame, calendarFrame } from './smile-forms.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const time = (id, words, ...paths) => layeredIcon(id, 'datetime', words, ...paths);
const alert = (id, words, ...paths) => layeredIcon(id, 'notifications', words, ...paths);
const stamp = (symbol, x, y, scale) => sign([symbol], x, y, scale)[0];

// Match schedule.mjs. The curved header leaves a six-unit pocket for the mark.
function date(id, words, mark) {
  const [outline, solid, header] = calendarFrame('', mark, mark, id === 'year');
  const [face, left, right] = contours(outline);
  return time('calendar-' + id, words + ' date event schedule kalender tanggal jadwal acara',
    outline, solid, { light: face, dark: [header, mark], darkStroke: left + right }, mark);
}
const pencil = 'M8.75 17.625L12 14.375L14 16.375L10.75 19.375H8.75ZM12.875 13.5Q13.875 12.5 15 13.5Q15.875 14.5 14.875 15.5Z';
const recurring = 'M14 14A3.25 3.25 0 1 0 15.25 17.25a.8125 .8125 0 0 0-1.625-.25A1.625 1.625 0 1 1 12.5 15L12.125 15.375Q11.25 16.25 12.5 16.25H15Q15.625 16.25 15.625 15.625V13.375Q15.625 12.375 14.875 13.125Z';
const flag = 'M9 13.875Q9 13.125 10 13.125H14.875Q16 13.125 15.375 14L14.5 15.25L15.375 16.5Q16 17.375 15 17.375H10.75V18.75a.875 .875 0 0 1-1.75 0Z';
const padlock = 'M9.375 15.5A2.625 2.625 0 0 1 14.625 15.5Q15.625 15.5 15.625 16.5V18.25Q15.625 19.25 14.625 19.25H9.375Q8.375 19.25 8.375 18.25V16.5Q8.375 15.5 9.375 15.5ZM11 15.5A1 1 0 0 1 13 15.5Z';
const location = 'M11.375 19.375C10.25 18.375 9 17.125 9 15.75A3 3 0 0 1 15 15.75C15 17.125 13.75 18.375 12.625 19.375Q12 20 11.375 19.375Z' + c(12, 15.75, 1.125);
const blocked = 'M12 12.875a3.375 3.375 0 1 0 0 6.75a3.375 3.375 0 1 0 0-6.75ZM11.25 14.375a2 2 0 0 1 2.625 2.625ZM12.75 18.125a2 2 0 0 1-2.625-2.625Z';
// One column per quarter, with room for the bottom corners at maximum stroke.
const months = dots([12.75, 15.75, 18.5].flatMap(y => [6.5, 9.75, 14.25, 17.5].map(x => [x, y])), .8125);

// The open clock face reserves the bottom-right corner for a separate action.
const dial = 'M10.75 21.25A9.375 9.375 0 1 1 21.25 10.75';
const dialFill = 'M11 22.25A10.375 10.375 0 1 1 22.25 11Q22.125 12 21 12H18.5Q12 12 12 18.5V21Q12 22.125 11 22.25Z';
const hand = 'M11.5 6.375V10.625Q11.5 11.25 10.75 11.75L8 13.5';
const handCut = 'M10.5 6.375a1 1 0 0 1 2 0V10.625Q12.5 11.875 11.5 12.5L8.625 14.375a1.075 1.075 0 0 1-1.25-1.75L10.5 10.625Z';
function watch(id, words, [line, fill, ink = '']) {
  return time('clock-' + id, words + ' time clock jam waktu',
    dial + hand + line, [dialFill + handCut, fill], { light: dialFill, darkStroke: hand + line, dark: ink }, ink);
}
const slow = 'M5 5.5A9.5 9.5 0 1 1 5 18.5';
const slowFill = 'M6 3.5A10.5 10.5 0 1 1 6 20.5Q5 19.75 6 18.25Q9.75 12 6 5.75Q5 4.25 6 3.5Z';
const slowTicks = [[3, 9], [2.5, 12.125], [3, 15.375]];
const [slowHand, slowHandCut] = sign(hands, 13, 12, 1.25, 25);
const slowFace = slowFill + slowHandCut;
const slowDots = dots(slowTicks, 1.25);
const globe = 'M10.25 20.5A9 9 0 1 1 20.5 10M3 11.5H10.75M11.75 2.5Q5.5 11 10.25 20.5M11.75 2.5Q14.25 5.5 14.75 8';
const globeFill = 'M2 10.5Q2.75 4 9 2.25Q6.5 5.5 6.5 10.5ZM8.5 10.5Q8.5 5.25 11.75 1.5Q14 4.25 14.875 9.125Q12.5 9.625 11.75 10.5ZM16.75 9Q16.25 5 14.5 2.25Q20.25 4 21.5 10.5Q19.5 9 16.75 9ZM2 12.5H6.5Q6.75 17.75 9.25 21Q3 19 2 12.5Z';
const zoneClock = stamp(clock, 16.75, 16.5, 1.25);

const alarmFace = c(12, 13, 8.375);
const alarmTop = 'M3 6L6 3M18 3L21 6';
const feet = 'M6.87 19.67L5.5 21.5M17.13 19.67L18.5 21.5';
const alarmFill = [diagonal(3, 6, 6, 3, 1.5), diagonal(18, 3, 21, 6, 1.5), diagonal(6.87, 19.67, 5.5, 21.5), diagonal(17.13, 19.67, 18.5, 21.5)];
const snooze = 'M9.5 10H14.5L9.5 16H14.5';
const snoozeCut = 'M9.5 9H14.5Q16.75 9 15.25 10.75L11.625 15H14.5a1 1 0 0 1 0 2H9.5Q7.25 17 8.75 15.25L12.375 11H9.5a1 1 0 0 1 0-2Z';
const ring = 'M2.5 8Q3.25 4.25 7.5 2.5M21.5 8Q20.75 4.25 16.5 2.5';
const ringFill = 'M1.5 7.75Q2.5 2.75 7.25 1.5C8.75 1 9.5 3 8 3.75Q4.75 5.125 3.75 8.25C3.25 9.75 1 9.25 1.5 7.75Z' +
  'M22.5 7.75Q21.5 2.75 16.75 1.5C15.25 1 14.5 3 16 3.75Q19.25 5.125 20.25 8.25C20.75 9.75 23 9.25 22.5 7.75Z';
const ringingFace = c(12, 13.5, 7);
const ringFeet = 'M8.125 19.375L6.5 21.25M15.875 19.375L17.5 21.25';
const [alarmHands, alarmHandsCut] = sign(hands, 12, 13.5, 1.025);
const crown = 'M9.25 2.5H14.75M12 2.5V5';
const crownFill = [h(8.5, 2.5, 7, 2), v(12, 2, 4.5, 2.5)];
const timer = c(12, 13.5, 8.375);
const timerFill = c(12, 13.5, 9.125);
const begin = stamp(play[0], 11.75, 13.5, .875);
const restore = 'M4 11.5A8.25 8.25 0 1 1 4 15.5M3 7V11.5H7.5';
const restoreFill = 'M2.875 11.25A9.375 9.375 0 1 1 2.875 15.75a1.125 1.125 0 0 1 2.25-.5A7.125 7.125 0 1 0 5.125 11.75Z';
const restoreHead = 'M2 7.375Q2 5.5 3.5 6.875L8 11Q9.5 12.5 7.375 12.5H3.25Q2 12.5 2 11.25Z';
const lap = 'M9.75 18V9.5H15.75L14.5 12L15.75 14.5H9.75';
const lapCut = 'M8.75 18V9.5Q8.75 8.5 9.75 8.5H16Q17.75 8.5 16.875 10L15.75 12L16.875 14Q17.75 15.5 16 15.5H10.75V18a1 1 0 0 1-2 0Z';
const panel = r(2.25, 5, 19.5, 14, 4.25);
const colon = c(10, 10.75, .75) + c(10, 13.625, .75);
const timeCode = 'M5.25 8.5H8Q9.125 8.5 8.875 9.5L7.25 15a.8125 .8125 0 0 1-1.625-.5L7 10.125H5.25a.8125 .8125 0 0 1 0-1.625Z' +
  [11.25, 16].map(x => r(x, 8.5, 3.875, 7.125, 1.625) + r(x + 1.375, 10, 1.125, 4.125, .5)).join('') + colon;
const glass = 'M7 3H17Q19 3 19 5C19 8.75 14.5 10 14.5 12S19 15.25 19 19Q19 21 17 21H7Q5 21 5 19C5 15.25 9.5 14 9.5 12S5 8.75 5 5Q5 3 7 3Z';
const sand = 'M5.25 18Q6.75 14.75 12 14.75Q17.25 14.75 18.75 18Q20 21 17 21H7Q4 21 5.25 18Z';
const elapsed = 'M7 2H17Q20 2 20 5C20 8.75 16 10.25 15.5 12C16 13.75 20 15.25 20 19Q20 22 17 22H7Q4 22 4 19C4 15.25 8 13.75 8.5 12C8 10.25 4 8.75 4 5Q4 2 7 2Z' +
  'M7 4.25H17Q18 4.25 17.5 5.75C17 7.625 14 9.25 13 11.25Q12 12.875 11 11.25C10 9.25 7 7.625 6.5 5.75Q6 4.25 7 4.25Z';
const sundial = 'M7 12.25C-.5 14.25 1 21 12 21S24.5 14 16 12';
const gnomon = 'M7.25 16.5L14.25 7Q15 6 15 7.25V16Q11.25 17 7.25 16.5Z';
const sun = c(6, 6, 2.75);
const sundialFill = 'M6 11.5Q.75 12.75 1.75 17C3 23.5 21 23.5 22.25 17Q23 13 17 11.25V16Q17 17.5 15.5 17.875Q10.5 19 5.5 18Q3.875 17.75 5 16.25L7.25 13Q8.5 11 6 11.5Z';

// Keep the clapper and the mark independent from the light bell body.
function bell(id, words, mark) {
  const [outline, solid, body] = bellFrame('', mark, mark);
  return alert('bell-' + id, words + ' bell notification reminder lonceng notifikasi pengingat',
    outline, solid, { light: body, dark: [solid[1], mark] }, mark);
}
const settings = 'M7.875 8.375Q7.875 7.625 8.625 7.625H9.25V7.25a.875 .875 0 0 1 1.75 0V7.625H15.375a.75 .75 0 0 1 0 1.5H11V9.5a.875 .875 0 0 1-1.75 0V9.125H8.625Q7.875 9.125 7.875 8.375Z' +
  'M7.875 12.25Q7.875 11.5 8.625 11.5H13V11.125a.875 .875 0 0 1 1.75 0V11.5H15.375a.75 .75 0 0 1 0 1.5H14.75V13.375a.875 .875 0 0 1-1.75 0V13H8.625Q7.875 13 7.875 12.25Z';
const bellLock = 'M9.25 9.5V9A2.75 2.75 0 0 1 14.75 9V9.5Q15.75 9.5 15.75 10.5V13Q15.75 14 14.75 14H9.25Q8.25 14 8.25 13V10.5Q8.25 9.5 9.25 9.5ZM11 9.5H13V9A1 1 0 0 0 11 9Z';
const banner = r(2.5, 5, 19, 14, 4.25);
const bannerFill = r(1.75, 4.25, 20.5, 15.5, 5);
const preview = 'M6.25 10H10M6.25 14H8.25';
const previewCut = h(5.25, 10, 6, 2.125) + h(5.25, 14, 4, 2.125);
function notice(id, words, [line, fill]) {
  // Divide the banner between the text and the pin, leaving both cutouts clear.
  const layers = id === 'pin' ? {
    light: 'M6.75 4.25H13Q12.25 12 10.9 19.75H6.75a5 5 0 0 1 -5 -5v-5.5a5 5 0 0 1 5 -5Z' + previewCut,
    dark: 'M12.25 4.25H17.25a5 5 0 0 1 5 5v5.5a5 5 0 0 1 -5 5H10Q11.75 12 12.25 4.25Z' + fill,
  } : { light: banner, darkStroke: preview + line };
  return alert('notification-' + id, words + ' notification banner message notifikasi pesan pemberitahuan',
    banner + preview + line, bannerFill + previewCut + fill, layers);
}
const stacked = r(2.5, 10, 19, 11, 3.5);
const layers = 'M5 6.25H19M7.5 2.5H16.5';
const pin = 'M14 8H18.5M15 8L14.5 12L13.25 13.75H19.25L18 12L17.5 8M16.25 13.75V16.5';
const pinFill = 'M13.875 7.125H18.625a1 1 0 0 1 0 2H18.5L18.875 11.75L20 13.125Q21.125 14.75 19.25 14.75H17.25V16.75a1 1 0 0 1-2 0V14.75H13.25Q11.375 14.75 12.5 13.125L13.625 11.75L14 9.125H13.875a1 1 0 0 1 0-2Z';
const stop = 'M9 2.5H15Q16.25 2.5 17.25 3.5L20.5 6.75Q21.5 7.75 21.5 9V15Q21.5 16.25 20.5 17.25L17.25 20.5Q16.25 21.5 15 21.5H9Q7.75 21.5 6.75 20.5L3.5 17.25Q2.5 16.25 2.5 15V9Q2.5 7.75 3.5 6.75L6.75 3.5Q7.75 2.5 9 2.5Z';
const [warnLine, warnFill, warnDot] = sign(warning, 12, 12, 1.2);
const square = r(3, 3, 18, 18, 5.5);
const squareFill = r(2, 2, 20, 20, 6.25);
const info = 'M11 11.5H12V16.75';
const query = 'M9.5 9.4C10.04 5.94 15.08 6.55 14.65 9.9C14.42 11.74 12 11.66 12 13.5';
const queryFill = 'M8.5 9.2C9.36 4.02 16.67 5.01 15.7 10.35C15.38 12.13 13 12.53 13 13.5A1 1 0 0 1 11 13.5C11 11.34 13.7 11.22 13.7 9.6C13.7 7.71 10.93 7.5 10.5 9.5A1 1 0 0 1 8.5 9.2Z';
const slash = 'M3 3L21 21';
const grip = 'M5.5 14L6.75 19Q7 20 8 20H10Q11 20 10.75 19L9.5 14';
const gripFill = 'M4.75 14L6 20Q6.25 21 7.25 21H10.25Q11.75 21 11.5 19.5L9.75 14Z';
const handle = 'M6 8H10V14H6A3 3 0 0 1 6 8Z';
const cone = 'M10 8L15 5.5Q16 5 16 6.25V15.75Q16 17 15 16.5L10 14Z';
const hornBase = 'M6 7H8Q9 7 9 8V14Q9 15 8 15H6A4 4 0 0 1 6 7Z';
const coneLine = 'M10 8L13.625 5.5Q14.625 5 14.625 6.25V15.75Q14.625 17 13.625 16.5L10 14Z';
const coneFill = 'M11 8Q11 7 12 6.5L14.25 4.75Q15.75 4 15.75 5.75V16.25Q15.75 18 14.25 17.25L12 15.5Q11 15 11 14Z';
const mute = 'M6 8H8M6 8A3 3 0 0 0 6 14H10L14 16M10 10V14M12 7L16.9 4.55Q18 4 18 5.25V13.75M21 10V12';
// Cut along y = x ± 3.5, keeping the lower lip and barrel in one contour.
const muted =
  'M3.32 8.03Q3.96 7.46 4.57 8.07L12.25 15.75A.8 .8 0 0 1 11.33 17.03L8.77 15.75Q7.27 15 6 15A4 4 0 0 1 3.32 8.03Z' +
  'M11.8 5.98L17.3 3.1Q19 2.3 19 4V13.45A.85 .85 0 0 1 17.55 14.05L11.48 7.98Q10.28 6.78 11.8 5.98Z';
const [announce] = sign(plus, 20, 10.875, .55);
const announceFill = 'M19.25 8.5a.875 .875 0 0 1 1.75 0V10H22a.875 .875 0 0 1 0 1.75H21V13.25a.875 .875 0 0 1-1.75 0V11.75H18a.875 .875 0 0 1 0-1.75H19.25Z';
const hanger = 'M18.25 7.5C17 -0.25 5.75 1.375 5.75 8V17.25Q5.75 21 9.5 21H14.5Q18.25 21 18.25 17.25V12.75Q18.25 11 16.5 11H12A2.75 2.75 0 1 1 14.75 8Q14.75 9 15.75 9H17Q18.5 9 18.25 7.5Z';
const hangerFill = 'M19.25 7.625C18.5 -1 4.75 -.5 4.75 8V17.25Q4.75 22 9.5 22H14.5Q19.25 22 19.25 17.25V12.5Q19.25 10.75 17.25 10.75H12A2.75 2.75 0 1 1 14.75 8Q14.75 9 15.75 9H17.75Q19.375 9 19.25 7.625Z';

export default [
  date('edit', 'ubah acara edit appointment pencil reschedule sunting ganti pensil', pencil),
  date('repeat', 'acara berulang recurring repeat loop recurrence rutin ulangi', recurring),
  date('event', 'acara bertanda bendera flag event milestone tandai agenda penting', flag),
  date('alert', 'peringatan jadwal reminder deadline alert pengingat tenggat', v(12, 12.875, 4, 1.875) + c(12, 18.75, 1)),
  date('lock', 'kalender privat lock private secure terkunci gembok rahasia', padlock),
  date('user', 'jadwal pribadi user personal appointment pengguna janji temu', stamp(user, 12, 16.25, .6875)),
  date('pin', 'lokasi acara venue pin location map tempat peta', location),
  date('off', 'tanggal tidak tersedia disabled unavailable blocked libur tutup nonaktif', blocked),
  date('sync', 'sinkronisasi kalender sync update refresh perbarui sinkron', stamp(compactSync, 12, 16.25, .625)),
  date('year', 'tampilan tahunan yearly year overview annual tahun dua belas bulan', months),
  watch('plus', 'tambah waktu add extend duration perpanjang durasi', sign(plus, 17.75, 17.75, .95)),
  watch('minus', 'kurangi waktu subtract shorten duration potong durasi', sign(minus, 17.75, 17.75, .95)),
  watch('check', 'tepat waktu punctual on time done complete selesai berhasil', sign(tick, 17.375, 17.75, 1)),
  watch('alert', 'batas waktu deadline overdue warning timeout tenggat peringatan terlambat', sign(warning, 17.75, 17.5, .95)),
  watch('pause', 'jeda waktu pause hold stop tunda berhenti', ['M15.75 14.5V21M20.25 14.5V21', v(15.75, 13.25, 8.75) + v(20.25, 13.25, 8.75)]),
  time('clock-slow', 'perlambat waktu slow time delay speed jam pelan lambat tunda',
    slow + slowHand, slowFace + slowDots,
    { light: slowFace, dark: slowDots }, dots(slowTicks, 1)),
  time('world-clock', 'jam dunia world clock time zone global international zona waktu internasional',
    globe + c(16.75, 16.5, 5.125) + 'M16.75 14V16.5L18.75 17.5', [globeFill, zoneClock],
    { light: globeFill, dark: zoneClock }),
  time('alarm-snooze', 'tunda alarm snooze sleep later clock tidur jam pengingat',
    alarmFace + alarmTop + feet + snooze, [alarmFace + snoozeCut, ...alarmFill],
    { light: alarmFace, darkStroke: alarmTop + feet + snooze }),
  time('alarm-ring', 'alarm berbunyi ringing wake up sound active bunyi bangun jam aktif',
    ringingFace + ring + alarmHands + ringFeet,
    [c(12, 13.5, 7.875) + alarmHandsCut, ringFill, diagonal(8, 19.25, 6.5, 21.25), diagonal(16, 19.25, 17.5, 21.25)],
    { light: ringingFace, darkStroke: ring + alarmHands + ringFeet }),
  time('timer-start', 'mulai hitung mundur start play timer countdown pewaktu durasi waktu',
    timer + crown + begin, [timerFill + begin, ...crownFill], { light: timer, dark: begin, darkStroke: crown }),
  time('timer-reset', 'atur ulang penghitung waktu timer reset restart countdown ulangi pewaktu mundur',
    restore + crown + alarmHands, [restoreFill, restoreHead, ...crownFill, alarmHandsCut],
    { lightStroke: restore + crown, darkStroke: alarmHands }),
  time('stopwatch-lap', 'catat waktu putaran stopwatch lap split race time olahraga lomba pengukur detik',
    timer + crown + 'M18 7.75L20 5.75' + lap, [timerFill + lapCut, ...crownFill, diagonal(18, 7.75, 20, 5.75, 1.125)],
    { light: timer, dark: lapCut, darkStroke: crown + 'M18 7.75L20 5.75' }),
  time('digital-clock', 'jam digital display digits numbers time angka tampilan waktu',
    panel, r(1.5, 4.25, 21, 15.5, 4.625) + timeCode, { light: panel, dark: timeCode }, timeCode),
  time('hourglass-end', 'waktu habis hourglass timeout elapsed expired sand jam pasir kedaluwarsa selesai',
    glass + 'M6.5 15.5Q12 13.75 17.5 15.5', elapsed, { light: glass, dark: sand }),
  time('sundial', 'jam matahari sundial sun shadow time ancient bayangan surya waktu',
    sundial + gnomon + sun, [sundialFill, gnomon, c(6, 6, 3.625)],
    { light: sundialFill, dark: gnomon + sun }),

  bell('settings', 'pengaturan notifikasi settings preferences controls sliders kontrol kelola', settings),
  bell('clock', 'notifikasi terjadwal scheduled time clock later jam waktu jadwal', stamp(clock, 12, 10.25, .875)),
  bell('star', 'notifikasi prioritas important priority favorite star bintang penting utama', stamp(star, 12, 10.5, .8)),
  bell('lock', 'notifikasi privat private secure lock gembok terkunci rahasia', bellLock),
  bell('search', 'cari notifikasi search find lookup pencarian telusuri', stamp(search, 12, 10.375, .85)),
  alert('notification-stack', 'tumpukan notifikasi stacked notifications group messages grup pemberitahuan pesan',
    stacked + layers + 'M10.5 15.5H17', r(1.75, 9.5, 20.5, 12.25, 4) + c(6.75, 15.5, 1.5) + h(9.75, 15.5, 8, 2.25) + h(4, 6.125, 16, 2.25) + h(6.5, 2.625, 11, 2.125),
    { light: stacked, darkStroke: layers + 'M10.5 15.5H17', dark: c(6.75, 15.5, 1.5) }, c(6.75, 15.5, 1.25)),
  notice('read', 'tandai notifikasi telah dibaca mark read done check selesai centang', sign(tick, 16.25, 12.125, .75)),
  notice('clear', 'hapus notifikasi clear dismiss close remove tutup bersihkan', cross(16.25, 12, .84)),
  notice('pin', 'sematkan notifikasi pin sticky keep prioritaskan simpan', [pin, pinFill]),
  alert('do-not-disturb', 'jangan ganggu do not disturb dnd quiet focus silent silence notifications hotel door hanger senyap hening fokus pintu',
    hanger + 'M9.25 16H14.75', hangerFill + h(8, 16, 8),
    { light: hanger, darkStroke: 'M9.25 16H14.75' }),
  alert('alert-octagon', 'peringatan segi delapan warning stop danger octagon error bahaya berhenti perhatian',
    stop + warnLine, stop + warnFill, { light: stop, dark: warnDot, darkStroke: warnLine }, warnDot),
  alert('info-square', 'informasi dalam kotak information detail square keterangan rincian',
    square + info, squareFill + c(12, 7.75, 1.5) + v(12, 10.5, 7.5),
    { light: square, dark: c(12, 7.75, 1.375), darkStroke: info }, c(12, 7.75, 1.25)),
  alert('help-square', 'bantuan dalam kotak question square faq support tanda tanya pertanyaan dukungan',
    square + query, squareFill + queryFill + c(12, 17, 1.375),
    { light: square, dark: c(12, 17, 1.375), darkStroke: query }, c(12, 17, 1.25)),
  alert('megaphone-off', 'bisukan pengumuman mute announcement off bullhorn sound senyap pengeras suara mati',
    mute + grip + slash, [muted, gripFill, v(21.5, 9, 4), diagonal(3, 3, 21, 21, 1.125)],
    { light: muted, lightStroke: grip, darkStroke: slash + 'M21 10V12' }),
  alert('megaphone-plus', 'tambah pengumuman add announcement new broadcast bullhorn siaran baru pengeras suara',
    handle + grip + coneLine + announce, [hornBase, gripFill, coneFill, announceFill],
    { light: [handle, gripFill], dark: cone, darkStroke: announce }),
];
