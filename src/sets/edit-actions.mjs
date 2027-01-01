import { c, r, layeredIcon } from '../draw.mjs';
import { arrow, cross, plus, sign, tick } from './controls-parts.mjs';
import { bin, binLid, binTopFill, binFill, clip } from './shared-shapes.mjs';

const action = (id, ...parts) => layeredIcon(id, 'actions', ...parts);
// The solid body has room for a slightly heavier negative-space arrow.
const restore = ['M12 17.25L12 11.25M9.5 13.75L12 11.25L14.5 13.75', sign(arrow, 12, 15, 0.75, 270)[1]];
const trash = (id, keywords, [mark, cut]) =>
  action('trash-' + id, 'bin sampah ' + keywords,
    bin + binLid + mark, [...binTopFill, binFill + cut],
    { light: binFill, dark: binTopFill, darkStroke: sign([mark], 0, .75)[0] });

// Split the pin along the slash, leaving one open edge on the far side.
const lower = 'M6.75 6.75Q7 8.25 7 11Q7 12 5.75 13L4.5 14.25Q2.75 16 5.25 16.5Q12 17.75 16.8 16.8';
const upper = 'M8 3H18Q21 3 19.5 5.25L18.25 7Q17 8.75 17 11Q17 12 18.25 13L19.5 14.25';
const slash = 'M3 3L21 21';
const pinTip = 'M12 17.2V21.75';
const pinSlash = 'M2.25 3.75A1.06 1.06 0 0 1 3.75 2.25L21.75 20.25A1.06 1.06 0 0 1 20.25 21.75Z';
const pinTop = 'M8.5 2H18Q22.5 2 20.25 5.75L19 7.5Q16.9 10.45 19 12.25L21 14.25Q22.5 15.75 20.75 16.25Q20 16.5 19 15.5L7.5 4Q5.5 2 8.5 2Z';
const pinBottom = 'M6 6V11Q6 11.5 5 12.5L3.5 14Q1 16.75 5 17.5Q12 18.75 17.75 17.75Z';
const linkEnds = 'M9 10.5H6.75a4.25 4.25 0 0 0 0 8.5H9M15 10.5H17.25a4.25 4.25 0 0 1 0 8.5H15';
const linkBar = 'M8 14.75H16';
const [addLink] = sign(plus, 12, 5.5, 0.75);
const addLinkFill = r(11, 1.5, 2, 8, 1);
const chain = 'M9 9.25a1.25 1.25 0 0 1 0 2.5H7a3 3 0 0 0 0 6H9a1.25 1.25 0 0 1 0 2.5H7a5.5 5.5 0 0 1 0-11ZM15 9.25a1.25 1.25 0 0 0 0 2.5H17a3 3 0 0 1 0 6H15a1.25 1.25 0 0 0 0 2.5H17a5.5 5.5 0 0 0 0-11Z';

// A loose note in front of the clipboard, with a gap between the solid sheets.
const pasteBoard = 'M8 4.75Q3.5 4.75 3.5 9.25V15Q3.5 19.5 7 19.5M16 4.75Q19.25 4.75 19.25 7.25';
const note = r(10.5, 10.75, 10.75, 10.75, 3.25);
const noteText = r(13, 13.375, 5.75, 1.75, 0.875) + r(13, 17.125, 4, 1.75, 0.875);
const noteFill = note + noteText;
const pasteBase = 'M7 3.75V5Q7 7.85 12 7.85Q17 7.85 17 5V3.75Q20.25 4 20.25 7.75Q20.25 8.875 19.125 8.875H14Q8.5 8.875 8.5 14V19Q8.5 20.75 7 20.5Q2.5 20 2.5 15V9.25Q2.5 4 7 3.75Z';
const rear = 'M4 15Q2.5 14.5 2.5 12V6.95Q2.5 2.5 6.95 2.5H12Q14.5 2.5 15 4';
const rearFill = 'M4.48 15.92Q1.5 15.45 1.5 12V6.95Q1.5 1.5 6.95 1.5H12Q15.45 1.5 15.92 4.48Q16 5.5 15.07 5.5H10.95Q5.5 5.5 5.5 10.95V15.07Q5.5 16 4.48 15.92Z';
const front = r(7.5, 7.5, 13.5, 13.5, 4.75);
const [duplicate] = sign(plus, 14.25, 14.25, 0.75);
const [, duplicateCut] = sign(plus, 14.25, 14.25, 0.9);

// Absolute pairs around the drawing origin let opposite arms share the same curves.
const repeat = (shape, angles, scale = 1) => angles.map(deg => sign(shape, 12, 12, scale, deg));
const mirror = d => d.replace(/([\d.]+) ([\d.]+)/g, (_, x, y) => 24 - x + ' ' + y);
const [replaceTop, replaceBottom] = repeat([
  'M2 -7.5L3 -7.5Q7.5 -7.5 7.5 -3L7.5 -2M5 -4L7 -2Q7.5 -1.5 8 -2L10 -4',
  'M2 -8.75L3 -8.75Q8.5 -8.75 8.75 -4.25L9.25 -4.75C10.3 -5.8 11.8 -4.3 10.75 -3.25L8.5 -1Q7.5 0 6.5 -1L4.25 -3.25C3.2 -4.3 4.7 -5.8 5.75 -4.75L6.25 -4.25Q6 -6.25 3 -6.25L2 -6.25C.3 -6.25 .3 -8.75 2 -8.75Z',
], [0, 180], 0.95);
const objects = r(2.75, 2.75, 7.5, 7.5, 2.625) + c(17.5, 17.5, 3.75);

const loops = radius => c(6.5, 18, radius) + c(17.5, 18, radius);
const blades = 'M8.68 15.59L18.5 4.75M15.32 15.59L5.5 4.75';
const bladeFill = 'M7.75 14.75L17.5 4Q19.25 2.25 19.5 4.75Q19.5 6 18.25 7.25L9.25 16.5Z';
const cutDots = r(11.125, 1.5, 1.75, 3.5, 0.875) + c(12, 7, 0.875);

// The short interruptions in the border distinguish a selection from a form field.
const quarters = [0, 90, 180, 270];
const corners = repeat([
  'M-9 -5.25L-9 -6Q-9 -9 -6 -9L-5.25 -9',
  'M-10.25 -5.25L-10.25 -6Q-10.25 -10.25 -6 -10.25L-5.25 -10.25C-3.55 -10.25 -3.55 -7.75 -5.25 -7.75L-6 -7.75Q-7.75 -7.75 -7.75 -6L-7.75 -5.25C-7.75 -3.55 -10.25 -3.55 -10.25 -5.25Z',
], quarters);
const frame = corners.map(([line]) => line).join('');
const frameFill = corners.map(([, fill]) => fill).join('');
const screen = r(6.25, 7.25, 11.5, 9.5, 2.875);
const border = frame + 'M10.75 3H13.25M10.75 21H13.25M3 10.75V13.25M21 10.75V13.25';
const borderFill = frameFill +
  r(9.5, 1.75, 5, 2.5, 1.25) + r(9.5, 19.75, 5, 2.5, 1.25) +
  r(1.75, 9.5, 2.5, 5, 1.25) + r(19.75, 9.5, 2.5, 5, 1.25);
const select = (id, words, [mark, fill]) =>
  action(id, 'selection marquee seleksi pilihan ' + words, border + mark, borderFill + fill,
    { lightStroke: border, darkStroke: mark });

const arms = repeat([
  'M-3 -6.5L-.75 -8.75Q0 -9.5 .75 -8.75L3 -6.5',
  'M-3.9 -7.3L-1.2 -10Q0 -11.2 1.2 -10L3.9 -7.3C5.1 -6.1 3.4 -4.4 2.2 -5.6L1.3 -6.5L1.3 0L-1.3 0L-1.3 -6.5L-2.2 -5.6C-3.4 -4.4 -5.1 -6.1 -3.9 -7.3Z',
], quarters);
const axes = 'M12 2.875V21.125M2.875 12H21.125';
const tips = arms.map(([head]) => head).join('');

// Reverse both arrows around their own centers, keeping the margins identical.
function resize(id, words, angle) {
  const diagonal = [
    'M-3.25 3.25L3.45 -3.45M-2.25 -3.75L2.55 -3.75Q3.75 -3.75 3.75 -2.55L3.75 2.25',
    'M-4.25 2.25L.4 -2.4L-2.25 -2.4C-4.05 -2.4 -4.05 -5.1 -2.25 -5.1L2.65 -5.1Q5.1 -5.1 5.1 -2.65L5.1 2.25C5.1 4.05 2.4 4.05 2.4 2.25L2.4 -.4L-2.25 4.25C-3.55 5.55 -5.55 3.55 -4.25 2.25Z',
  ];
  const [a, first] = sign(diagonal, 17, 7, 1, angle);
  const [b, second] = sign(diagonal, 7, 17, 1, 180 + angle);
  return action(id, 'resize diagonal ukuran ' + words, a + b, [first, second],
    { lightStroke: a, darkStroke: b });
}

function history(id, words, flip) {
  const reflect = d => flip ? mirror(d) : d;
  const disc = c(12, 12, 9.75);
  const bend = reflect('M7 11L12.25 11Q17 11 17 15.75M10.25 7.5L7.25 10.5Q6.75 11 7.25 11.5L10.25 14.5');
  const inset = reflect('M6.5 10L9.5 7C10.5 6 12 7.5 11 8.5L9.5 10L12.25 10Q18 10 18 15.75C18 17.25 16 17.25 16 15.75Q16 12 12.25 12L9.5 12L11 13.5C12 14.5 10.5 16 9.5 15L6.5 12Q5.5 11 6.5 10Z');
  return action(id, 'history circle riwayat lingkaran ' + words, disc + bend, disc + inset,
    { light: disc, darkStroke: bend });
}

// The missing corner of the disk leaves room for the pencil and its white space.
const disk = 'M8.5 21H7Q3 21 3 17V7Q3 3 7 3H14Q15.25 3 16.25 4L20.5 8.25';
const slot = 'M8 3V6.5C8 9.5 15 9.5 15 6.5V3.25';
const diskBody = 'M2 7Q2 2 7 2H14Q15.75 2 17 3.25L21.25 7.5Q22.75 9 20.5 9H19Q17.25 9 15.5 10.75L10.75 15.5Q9.5 16.75 9.5 18.25V20.75Q9.5 22 8.25 22H7Q2 22 2 17Z';
const penTip = 'L16 20.5Q15.5 21 15 21L12.75 21.25Q11.5 21.5 11.75 20.25L12 18Q12 17.5 12.5 17Z';
const penEnd = 'L17.5 12Q19 10.5 20.5 12L21 12.5Q22.5 14 21 15.5';
const pen = 'M12.5 17' + penEnd + penTip;
const penEdge = 'M15.5 14L16.5 13L20 16.5L19 17.5Z';
const cap = 'M16.5 13' + penEnd + 'L20 16.5Z';
const barrel = 'M12.5 17L15.5 14L19 17.5' + penTip;

// The angled ring clears both the check and the edges at the widest stroke.
const orbit = repeat([
  'M4.5 7.75C7.25 6.25 9 3.25 9 0C9 -5 5 -9 .25 -9M2.65 -6.5L.5 -8.5Q0 -9 .5 -9.5L2.25 -10.875',
  'M5.1 8.85C8.25 7 10.25 3.75 10.25 0C10.25 -5 7 -8.75 3 -9.75L3 -10.25C4 -11.75 2.75 -12.75 1.25 -11.75L-1 -10Q-2 -9 -1 -8L1.75 -5.25C3 -4 4.75 -5.75 3.5 -7L3 -7.5C6 -6.5 7.75 -3.25 7.75 0C7.75 2.75 6.25 5.25 3.9 6.65C2.5 7.5 3.7 9.75 5.1 8.85Z',
], [46, 226]);
const syncArrows = orbit.map(([line]) => line).join('');
const [synced] = sign(tick, 11.875, 12.125, 0.75);
const [, syncedFill] = sign(tick, 12, 12, 0.875);

// Leave an aperture in the top of the cylinder for incoming and outgoing data.
const cylinder = 'M5 7.75Q3.25 8.5 3.25 10.25V17.5C3.25 22.75 20.75 22.75 20.75 17.5V10.25Q20.75 8.5 19 7.75';
const seam = 'M3.25 10.25C3.25 15.5 20.75 15.5 20.75 10.25';
const data = 'M2.25 13.25C6 16.75 18 16.75 21.75 13.25V17.5C21.75 24 2.25 24 2.25 17.5Z';
const rim = 'M6 6.75C.75 7.75 .5 12 8.5 12.75Q10.5 12.75 8.5 10.75L7.25 9.5Q5.75 8.25 6 6.75ZM18 6.75C23.25 7.75 23.5 12 15.5 12.75Q13.5 12.75 15.5 10.75L16.75 9.5Q18.25 8.25 18 6.75Z';
function transfer(id, words, angle) {
  const [line, fill] = sign(arrow, 12, 6.375, 0.775, angle);
  return action(id, 'transfer database data ' + words, cylinder + seam + line, [data, rim, fill],
    { light: [data, rim], darkStroke: line });
}

export { rear, rearFill, front, linkEnds, linkBar, chain };

export default [
  trash('restore', 'recover undelete pulihkan kembalikan', restore),
  trash('x', 'empty permanent delete kosongkan buang permanen', cross(12, 14.25, 0.95)),
  layeredIcon('pin-off', 'general', 'unpin pushpin lepas sematan cabut pin',
    lower + upper + pinTip + slash,
    [pinBottom, pinTop, 'M10.75 16H13.25L12.375 21.75Q12 23 11.625 21.75Z', pinSlash],
    { light: [pinBottom, pinTop], dark: ['M11.08 18.171Q12.012 18.204 12.917 18.191L12.375 21.75Q12 23 11.625 21.75Z', pinSlash] }),
  action('link-plus', 'create add url chain tambah buat tautan rantai',
    linkEnds + linkBar + addLink,
    [chain, r(6.75, 13.5, 10.5, 2.5, 1.25), addLinkFill, r(8, 4.5, 8, 2, 1)],
    { lightStroke: linkEnds, darkStroke: linkBar + addLink }),
  action('paste', 'clipboard insert tempel tempelkan sisipkan papan klip',
    pasteBoard + clip + note,
    [pasteBase, clip, noteFill],
    { light: pasteBase, dark: [clip, noteFill] }, noteText),
  action('duplicate', 'copy plus clone add salin duplikat gandakan',
    rear + front + duplicate, [rearFill, front + duplicateCut],
    { light: front, dark: rearFill, darkStroke: duplicate }),
  action('replace', 'substitute swap exchange ganti tukar ubah',
    objects + replaceTop[0] + replaceBottom[0],
    [r(2, 2, 9, 9, 3.5), c(17.5, 17.5, 4.5), replaceTop[1], replaceBottom[1]],
    { light: objects, darkStroke: replaceTop[0] + replaceBottom[0] }),
  action('cut', 'scissors snip trim potong gunting pisahkan',
    loops(3.25) + blades,
    [loops(4.25) + loops(1.875), bladeFill, mirror(bladeFill), cutDots],
    { lightStroke: blades, light: cutDots, dark: loops(4) + loops(2) }, cutDots),
  select('select-all', 'choose everything pilih semua', sign(tick, 12, 12, 1.125)),
  select('deselect', 'unselect clear none batalkan lepas pilihan', cross(12, 12, 1.175)),
  action('move', 'drag reposition four directions pindah geser seret empat arah',
    axes + tips, arms.map(([, fill]) => fill), { lightStroke: axes, darkStroke: tips }),
  resize('maximize', 'expand enlarge perbesar maksimalkan', 0),
  resize('shrink', 'contract reduce perkecil ciutkan', 180),
  action('fullscreen', 'full screen display video layar penuh tampilan',
    frame + screen, screen + frameFill,
    { light: screen, darkStroke: frame }),
  history('undo-circle', 'reverse revert urungkan batal', false),
  history('redo-circle', 'repeat ulangi kembalikan', true),
  action('save-as', 'disk floppy edit rename pencil simpan sebagai ganti nama disket',
    disk + slot + pen,
    [diskBody + 'M8 4H15V6.5C15 9.5 8 9.5 8 6.5Z', cap, barrel],
    { light: diskBody, dark: [slot + 'Z', cap, barrel] }, penEdge),
  action('sync', 'synchronize update check sinkron sinkronisasi perbarui',
    syncArrows + synced, [...orbit.map(([, fill]) => fill), syncedFill],
    { lightStroke: syncArrows, darkStroke: synced }),
  transfer('import', 'load receive impor masukkan terima', 90),
  transfer('export', 'extract send ekspor keluarkan kirim', 270),
];
