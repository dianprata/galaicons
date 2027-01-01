import { c, contours, layeredIcon, r } from '../draw.mjs';
import { board, boardFill, boardTone, clip } from './shared-shapes.mjs';
import { plus, sign, tick } from './controls-parts.mjs';
import { search, clock } from './file-symbols.mjs';
import { diagonal, h, v } from './studio-common.mjs';
import base from './move.mjs';

const work = (id, ...parts) => layeredIcon(id, 'business', ...parts);

// Leave the front panel clear for the larger marks, keeping the same
// handle and rounded corners as the plain briefcase.
const [bag, handle] = contours(base.find(item => item.id === 'briefcase').outline);
const bagFill = r(2, 5.5, 20, 15.875, 5.25);
const handleFill = r(7.5, 2, 9, 6, 3) + r(9.5, 4, 5, 3.5, 1);
const job = (id, words, [line, fill, ink = '']) =>
  work('briefcase-' + id, 'work job portfolio business kerja pekerjaan tas bisnis ' + words,
    bag + handle + line, [handleFill, bagFill + fill],
    { light: bag, darkStroke: handle + line, dark: ink }, ink);
const padlock = 'M9 12.5V12a3 3 0 0 1 6 0v.5Q16 12.5 16 13.75V16Q16 17.75 14.25 17.75H9.75Q8 17.75 8 16V13.75Q8 12.5 9 12.5Z' +
  'M10.625 12.5V12a1.375 1.375 0 0 1 2.75 0v.5Z';

const headers = 'M3 3.5H6M10.5 3.5H13.5M18 3.5H21';
const cards = [[4.5, 7.5, 6], [4.5, 17, 4], [12, 7.5, 11], [19.5, 7.5, 8]];
const tickets = cards.map(([x, y, height]) => r(x - 2, y, 4, height, 1.625));
const ganttRows = [[3, 5, 10], [7, 12, 10], [14.5, 19, 6.5]];
const durations = ganttRows.map(([x, y, width]) => h(x, y, width, 3.5));
const today = 'M10.5 6.75V10.25M10.5 13.75V15M10.5 18.75V21.25';

const start = c(5.5, 18.75, 2.5);
const flag = 'M13.5 7Q15.5 6 17.5 7Q21 8.5 21 6.5V3Q19 4 17.25 3Q15 1.75 13.5 3Z';
const pole = 'M13.5 7V8.5';
const flagFill = 'M12.5 9V3Q12.5 2.25 13.5 2Q15.5 1.25 17.5 2.25Q19.25 3 20.75 2.25Q22 1.75 22 3V6Q22 8.75 18 7.75Q15.5 6.75 14.5 7.5V9a1 1 0 0 1-2 0Z';
const route = 'M8 18.75H17.5C22.25 18.75 22.25 12 17.5 12H6.5C1.75 12 1.75 5.5 6.5 5.5H9';
const road = 'M8 17.5H17.5C20.5 17.5 20.5 13.25 17.5 13.25H6.5C.25 13.25 .25 4.25 6.5 4.25H9a1.25 1.25 0 0 1 0 2.5H6.5C3.75 6.75 3.75 10.75 6.5 10.75H17.5C24 10.75 24 20 17.5 20H8Z';
const crosses = 'M3.25 3.25L7.75 7.75M3.25 7.75L7.75 3.25M16.25 16.25L20.75 20.75M16.25 20.75L20.75 16.25';
const crossFill = [3.25, 16.25].flatMap(p => [
  diagonal(p, p, p + 4.5, p + 4.5), diagonal(p, p + 4.5, p + 4.5, p),
]);
const turn = 'M9 18C15 18 9 6 16 6H20.75M17.75 3L20.75 6L17.75 9';
const turnFill = 'M9 16.75C13 16.75 7.25 4.75 16 4.75H17.75L17 4C15.9 2.9 17.55 1.25 18.65 2.35L21.4 5.1Q22.3 6 21.4 6.9L18.65 9.65C17.55 10.75 15.9 9.1 17 8L17.75 7.25H16C10.75 7.25 16.75 19.25 9 19.25Z';
const ring = c(12, 12, 9.1);
const goal = c(12, 12, 4.1);

// The upper hand clasps the thumb of the lower one. The small breaks
// between palms and cuffs are part of the solid silhouette.
const cuffs = 'M3 7V13M21 7V13';
const palm = 'M3 8L6.75 5.5Q8 4.75 9.5 5.5L11.25 6.5M3 12L10.5 19.5Q12 21 13.5 19.5L17.5 15.5Q18.75 14.25 17.5 13L13.25 8.75';
const clasp = 'M21 8L17 5.5Q14 3.75 11.25 6.5L8.75 9C7 10.75 9.25 13 11 11.25L13.25 9M21 12L18.25 14';
const fingers = 'M13.75 19.25L11.75 17.25M15.75 17.25L13.75 15.25';
const palmFill = 'M5.5 7.25L7 6.25Q8.5 5.25 9.75 6.25L7.75 8.25C4.75 11.25 9 15 11.9 12.1L13.25 10.75L17 14.5Q17.75 15.25 17 16L16.25 16.75L14.25 14.75a.75 .75 0 0 0-1.06 1.06L15.19 17.81L14 19L12 17a.75 .75 0 0 0-1.06 1.06L12.94 20.06Q11.7 21.25 10.5 20L5.5 15Z';
const claspFill = 'M18.5 7.25L16.5 5.75Q14 3.75 11.75 6L9 8.75C7.5 10.25 9.25 12 10.75 10.5L12.4 8.85Q13.25 8 14.1 8.85L18.5 13.25Z';

const screen = 'M3.75 3.5H20.25V12Q20.25 15 17.25 15.5Q12 16.5 6.75 15.5Q3.75 15 3.75 12Z';
const rail = 'M2.75 3.5H21.25';
const railFill = h(1.75, 3.5, 20.5);
const stand = 'M12 16V18.5M7.5 21L12 18.5L16.5 21';
const feet = 'V18L17 20C18.4 20.75 17.3 22.75 15.9 22L12 20L8.1 22C6.7 22.75 5.6 20.75 7 20L10.75 18Z';
const standFill = 'M10.75 15.5H13.25' + feet;
const exposedStand = 'M10.75 15.972Q12 16.028 13.25 15.972' + feet;
const trend = 'M7.5 11.5L10.25 8.75L13 11L16.75 7.25';
const trendFill = 'M6.75 10.75L9.5 8Q10.25 7.25 11 7.9L13 9.5L16 6.5a1.06 1.06 0 0 1 1.5 1.5L13.75 11.75Q13 12.5 12.25 11.85L10.25 10.25L8.25 12.25a1.06 1.06 0 0 1-1.5-1.5Z';

const document = 'M8.5 21H7.5Q3 21 3 16.5V7.5Q3 3 7.5 3H13Q17.5 3 17.5 7.5';
const writing = 'M7.25 7.5H13M7.25 11.75H10.5';
const page = 'M7.5 22Q2 22 2 16.5V7.5Q2 2 7.5 2H13Q18 2 18.25 6.75Q18.25 7.5 17.5 8.25L11 14.75Q10 15.75 9.75 17.25L9.25 20.5Q9 22 7.5 22Z';
const nib = 'M12 19.75L12.5 17.75Q12.75 17 13.5 16.25L18 11.75Q19.25 10.5 20.5 11.75L21 12.25Q22.25 13.5 21 14.75L16.5 19.25Q15.75 20 15 20.25L13 20.75Q11.75 21 12 19.75Z';

const grip = 'M10 12C10 9 8 8.5 8 6C8 1.25 16 1.25 16 6C16 8.5 14 9 14 12Z';
const stamp = 'M7 12H17Q20 12 20 15V16Q20 17 19 17Q12 18.25 5 17Q4 17 4 16V15Q4 12 7 12Z';
const card = r(3, 8.5, 18, 12.5, 3.75);
const strap = 'M7.75 2.75L12 8.5L16.25 2.75';
const strapFill = 'M6.75 3.5C5.75 2.1 7.75 .6 8.75 2L12 6.5L15.25 2C16.25 .6 18.25 2.1 17.25 3.5L12.75 9.5H11.25Z';
const portrait = c(8.75, 13, 1.625) + 'M6 17.25C6.5 14.5 11 14.5 11.5 17.25Q11.6 17.75 11 17.9Q8.75 18.5 6.5 17.9Q5.9 17.75 6 17.25Z';
const details = h(13, 13.25, 5.5, 1.625) + h(13, 16.5, 3.75, 1.625);
const dial = sign([clock], 12, 14.5, .95)[0];

export default [
  job('plus', 'new opening vacancy add tambah lowongan baru', sign(plus, 12, 13.5, .8)),
  job('check', 'approved hired done centang diterima selesai', sign(tick, 12, 13.5)),
  job('search', 'recruitment find career cari rekrutmen karier', ['', sign([search], 12, 13.5)[0], sign([search], 12, 13.5, .9)[0]]),
  job('lock', 'secure private confidential terkunci rahasia aman', ['', padlock, padlock]),
  work('kanban', 'papan tugas board task chart agile project workflow columns proyek kolom alur kerja',
    headers + tickets.join(''),
    [h(2, 3.5, 5, 2.25), h(9.5, 3.5, 5, 2.25), h(17, 3.5, 5, 2.25),
      ...cards.map(([x, y, height]) => r(x - 2.75, y - .5, 5.5, height + 1, 2))],
    { light: tickets, darkStroke: headers }),
  work('gantt', 'timeline schedule task chart planning duration jadwal proyek bagan diagram tugas waktu durasi perencanaan',
    durations.join('') + today,
    [...ganttRows.map(([x, y, width]) => h(x - 1, y, width + 2, 5.25)), v(10.5, 6, 10, 1.875), v(10.5, 18, 4, 1.875)],
    { light: durations, darkStroke: 'M10.5 3.25V15M10.5 18.75V21.25' }),
  work('roadmap', 'milestone goal plan route product destination peta jalan tujuan rencana produk tahapan',
    start + route + flag + pole, [c(5.5, 18.75, 3.375), road, flagFill], { lightStroke: route, dark: start + flagFill }),
  work('strategy', 'plan game tactics playbook strategi taktik rencana permainan',
    c(6, 18, 3) + crosses + turn, [c(6, 18, 3.75), ...crossFill, turnFill],
    { lightStroke: crosses, dark: c(6, 18, 3.5), darkStroke: turn }),
  work('target', 'goal objective aim bullseye kpi sasaran tujuan pencapaian indikator',
    ring + goal, c(12, 12, 10) + c(12, 12, 7.125) + c(12, 12, 5) + c(12, 12, 2.25),
    { light: ring, dark: goal + c(12, 12, 2) }, c(12, 12, 1.625)),
  work('handshake', 'deal partner agreement cooperation client jabat tangan mitra kesepakatan kerja sama klien',
    cuffs + palm + clasp + fingers,
    [v(2.875, 6.5, 9, 2.375), v(21.125, 6.5, 9, 2.375), claspFill, palmFill],
    { light: claspFill, dark: [palmFill, v(2.875, 6.5, 9, 2.375), v(21.125, 6.5, 9, 2.375)] }),
  work('presentation', 'meeting slide screen pitch report presentasi rapat layar laporan',
    screen + rail + stand + trend, [screen + trendFill, railFill, standFill],
    { light: screen, dark: [railFill, exposedStand], darkStroke: trend }),
  work('contract', 'kontrak sign document agreement legal terms dokumen perjanjian tanda tangan syarat',
    document + writing + nib + 'M17 12.75L20 15.75',
    [page + h(6.5, 7.5, 7.5, 2) + h(6.5, 11.75, 4.75, 2), nib],
    { light: page, dark: nib, darkStroke: writing }),
  work('stamp', 'seal approval verified official cap stempel persetujuan resmi pengesahan',
    grip + stamp + 'M5 21H19', [grip, stamp, h(3.5, 21, 17, 2.25)],
    { light: stamp, dark: grip, darkStroke: 'M5 21H19' }),
  work('employee-badge', 'id card staff identity lanyard pass kartu pegawai karyawan tanda pengenal identitas',
    strap + card, [strapFill, r(2, 7.75, 20, 14.25, 4.375) + portrait + details],
    { light: card, dark: [strapFill, portrait + details] }, portrait + details),
  work('timesheet', 'clock hour time log work attendance jam kerja absensi catatan waktu kehadiran',
    clip + board, [clip, boardFill + dial], { light: boardTone, dark: [clip, dial] }, dial),
];
