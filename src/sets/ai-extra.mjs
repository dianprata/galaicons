import { c, layeredIcon, r } from '../draw.mjs';
import { favorite, play, plus, sign } from './controls-parts.mjs';
import { shield, shieldFill } from './device-forms.mjs';
import { clock, code, search } from './file-symbols.mjs';
import { scanFrame, scanFrameFill } from './shared-shapes.mjs';
import { diagonal, dots, h, sparkle, v } from './studio-common.mjs';
import development from './ai-extra-development.mjs';

const ai = (id, words, ...art) => layeredIcon(id, 'ai', 'ai kecerdasan buatan ' + words, ...art);

// The robot family shares a round face, narrow antenna and 3.25-unit light.
const head = r(3, 6.5, 18, 14, 5.25);
const antenna = 'M12 3V6.5';
const light = c(12, 3, 1.625);
const mast = [v(12, 3, 4), c(12, 3.25, 2)];
const robot = (id, words, line, cut, ink = '') =>
  ai('robot-' + id, 'assistant bot asisten mesin ' + words, head + antenna + line,
    [r(2.25, 5.75, 19.5, 15.5, 6) + cut, ...mast], { light: head, darkStroke: antenna + line, dark: light + ink }, light + ink);

const smile = 'M9 15.5Q12 18.82 15 15.5';
const smileFill = 'M8.25 16.25A1 1 0 0 1 9.75 14.75Q12 17.24 14.25 14.75A1 1 0 0 1 15.75 16.25Q12 20.39 8.25 16.25Z';
const wink = 'M14.25 11.875Q16 9.5 17.75 11.875';
const winkFill = 'M13.5 11.25Q16 8 18.5 11.25a1 1 0 0 1-1.5 1.25Q16 11.25 15 12.5a1 1 0 0 1-1.5-1.25Z';
const pupil = c(8, 11.5, 1.375);
const [heart] = sign(favorite, 12, 13.5, .9);
const thought = 'M9.5 11.875C10 9.25 14.75 9.25 14.75 11.75C14.75 13.25 12.25 13.25 12.25 14.25';
const thoughtFill = 'M8.25 11.5C9 7 16 7.25 16 11.5C16 14.25 13.5 13.875 13.25 14.75a1 1 0 0 1-2-.25C11.25 12.5 14 12.625 14 11.5C14 9.875 10.5 9.875 10.25 12a1.04 1.04 0 0 1-2-.5Z';
const point = c(12.25, 17.5, 1.125);
const glint = sparkle(17.5, 6.25, 3.75);
const star = sparkle(17.5, 6.5, 4.875);
const agent = 'M10 6H8Q3 6 3 11V15Q3 20 8 20.5Q12 21 16 20.5Q21 20 21 15V14';
const mask = 'M10 5H8Q2 5 2 11V15Q2 21 8 21.5Q12 22 16 21.5Q22 21 22 15V13.5Q22 12 20.5 12.5Q12 14.5 11.5 6.5Q11.5 5 10 5Z';
const eyes = v(8, 12.75, 3.75) + v(14, 12.75, 3.75);
const agentTip = c(8, 3.375, 1.625);
const broken = 'M10.75 6.5H15.75Q21 6.5 21 11.75V15Q21 15.75 20.75 16.5M16 20.5H8.25Q3 20.5 3 15.25V11.75Q3 9 5 7.5';
const brokenFill = [
  'M9.75 6.5Q9 5.75 10.5 5.75H15.75Q21.75 5.75 21.75 11.75V17Q21.75 18.5 20.75 17.5Z',
  'M4.25 7.75Q2.25 9 2.25 11.75V15.25Q2.25 21.25 8.25 21.25H16.5Q18 21.25 17 20.25Z',
];

// Stack saved prompts. Leave a clear lower corner in the single-prompt versions.
const deck = r(3, 7.5, 18, 13.5, 4);
const edge = 'M6.25 3.75Q12 1.75 17.75 3.75';
const edgeFill = 'M6 2.625Q12 .625 18 2.625a1.125 1.125 0 0 1-.75 2.125Q12 3 6.75 4.75A1.125 1.125 0 0 1 6 2.625Z';
const promptMark = 'M-1.5 -2.5L.5 -.5Q1 0 .5 .5L-1.5 2.5';
const promptCut = 'M-2.25 -1.75C-3.25 -2.75 -1.75 -4.25 -.75 -3.25L1.75 -.75Q2.5 0 1.75 .75L-.75 3.25C-1.75 4.25 -3.25 2.75 -2.25 1.75L-.5 0Z';
const [cursor, cursorFill] = sign([promptMark, promptCut], 8.5, 14.25);
const prompt = 'M8.25 19.5H7.5Q2.5 19.5 2.5 14.5V8.5Q2.5 3.5 7.5 3.5H15.5Q20.5 3.5 20.5 8.5';
const promptFill = 'M9.5 19Q9.5 20.5 8 20.5Q1.5 20.5 1.5 14.5V8.5Q1.5 2.5 7.5 2.5H15.5Q21.5 2.5 21.5 8.5Q21.5 10 20 10H17Q9.5 10 9.5 17.5Z';
const [input, arrow] = sign([promptMark, promptCut], 8.5, 10.5);
function command(id, words, line, fill, ink = '') {
  return ai('prompt-' + id, 'command instruction perintah instruksi ' + words, prompt + input + line,
    [promptFill + arrow, fill], { light: promptFill, dark: arrow + ink, darkStroke: line }, ink);
}
const run = sign(play, 16.75, 16.75, .875)[0];
const add = sign(plus, 17.25, 16.75, 1);
const time = sign([clock], 17.25, 17, 1.1)[0];
const dial = c(17.25, 17, 5.125) + c(17.25, 17, 3.25);
const hands = 'M16.5 15.5a.75 .75 0 0 1 1.5 0V16.625L19 17.25a.75 .75 0 0 1-.875 1.25L16.875 17.75Q16.5 17.5 16.5 17Z';

// Keep the generation sparkle in the same upper-right corner as write-ai.
function magic(id, words, path, fill, ink = '') {
  return ai(id + '-ai', 'generative automatic otomatis ' + words,
    glint + path, [star, ...[fill].flat()], { light: star, darkStroke: path, dark: ink }, ink);
}
const summary = 'M3 4.5H9M3 9H9M3 13.75H20M3 18L6 21L9 18M13 19.5H20';
const letter = 'M3 20L8 6Q8.75 4 9.5 6L14.5 20M5 15H12.5M18 15L21 20M21 15L18 20';
const expand = 'M9 4H4.5Q3 4 3 5.5V10M3 15V19Q3 21 5 21H9M15 21H19Q21 21 21 19V15M4 20L11.25 12.75';
const expandCorner = 'M-10.125 -3L-10.125 -7.5Q-10.125 -10.125 -7.5 -10.125L-3 -10.125C-1.5 -10.125 -1.5 -7.875 -3 -7.875L-7.5 -7.875Q-7.875 -7.875 -7.875 -7.5L-7.875 -3C-7.875 -1.5 -10.125 -1.5 -10.125 -3Z';
const expandCorners = [0, 180, 270].map(turn => sign([expandCorner], 12, 12, 1, turn)[0]);
const rubber = 'M3.5 12.5L7.5 8.5Q8.75 7.25 10 8.5L15.5 14Q16.75 15.25 15.5 16.5L11 21H8L3 16Q1.5 14.5 3.5 12.5Z';

function scan(id, words, line, fill, ink = '') {
  return ai('scan-' + id, 'scanner detect pemindai pindai deteksi ' + words,
    scanFrame + line, [scanFrameFill, fill], { lightStroke: scanFrame, dark: ink, darkStroke: line }, ink);
}
const card = r(6.75, 8, 10.5, 8, 2);
const stripe = h(9, 11.75, 6, 1.75);
const doc = r(7.5, 6.5, 9, 11, 2.5);
const print = h(10, 10, 4, 1.625) + h(10, 13.75, 3, 1.625);
const focus = c(12, 12, 5.5);
const [love] = sign(favorite, 12, 12, 1.02);

// A vector space with three differently sized clusters.
const points = [[4, 7], [9, 4], [13, 8], [16.5, 15], [20.5, 11], [20, 20], [4, 18], [9, 16]];
const clusters = [[4, 7], [16.5, 15], [9, 16]];
const rays = 'M4 7L9 4L13 8M16.5 15L20.5 11M16.5 15L20 20M4 18L9 16';
const cube = 'M10.5 3Q12 2.25 13.5 3L19.5 6.25Q21 7 21 8.5V15.5Q21 17 19.5 17.75L13.5 21Q12 21.75 10.5 21L4.5 17.75Q3 17 3 15.5V8.5Q3 7 4.5 6.25Z';
const tuning = 'M7.25 10H16.75M7.25 14H16.75';
const knobs = c(10, 10, 1.875) + c(14, 14, 1.875);
const tuningFill = 'M7 9H8.2A2 2 0 0 1 11.8 9H17a1 1 0 0 1 0 2H11.8A2 2 0 0 1 8.2 11H7a1 1 0 0 1 0-2Z' +
  'M7 13H12.2A2 2 0 0 1 15.8 13H17a1 1 0 0 1 0 2H15.8A2 2 0 0 1 12.2 15H7a1 1 0 0 1 0-2Z';
const split = 'M11 3.25Q12 2.25 13 3.25L15.75 6Q16.75 7 15.75 8L13 10.75Q12 11.75 11 10.75L8.25 8Q7.25 7 8.25 6Z';
const branches = 'M5 15.15V9.25A2.25 2.25 0 0 1 7.25 7H8.625M19 15.025V9.25A2.25 2.25 0 0 0 16.75 7H15.375';
const branchFill = 'M4.1 17V9.25A3.15 3.15 0 0 1 7.25 6.1H16.75A3.15 3.15 0 0 1 19.9 9.25V17H17.5V9.25A.75 .75 0 0 0 16.75 8.5H7.25A.75 .75 0 0 0 6.5 9.25V17Z';
const leaves = r(2.4, 15.15, 5.45, 5.45, 1.1) + c(19, 17.875, 2.85);
const memory = 'M4 7Q4 3 8 3H16Q20 3 20 7V17Q20 21 16 21H8Q4 21 4 17Z';
const ribbon = 'M8.5 3V11Q8.5 12.5 9.75 11.75L12 10.25L14.25 11.75Q15.5 12.5 15.5 11V3';
const tab = 'M8.5 2.5V11Q8.5 12.5 9.75 11.75L12 10.25L14.25 11.75Q15.5 12.5 15.5 11V2.5Z';

export default [
  ai('ai-agent', 'assistant autonomous bot agent automation agen otomatis asisten pintar robot tugas',
    agent + 'M8 6V3.5' + glint, [mask + eyes, v(8, 3, 4), c(8, 3.375, 2), star],
    { light: mask, dark: eyes + agentTip + star, darkStroke: 'M8 3.5V6' }, eyes + agentTip),
  robot('heart', 'love care favorite cinta hati suka', heart, sign(favorite, 12, 13.5, 1.23)[0]),
  robot('wink', 'playful friendly eye kedip ramah mata', wink + smile, winkFill + smileFill + pupil, pupil),
  robot('thinking', 'question ask uncertain curious tanya bingung berpikir penasaran', thought, thoughtFill + point, point),
  robot('code', 'programming developer coding coder kode pemrograman pengembang',
    'M9.5 10.5L6.5 13.5L9.5 16.5M14.5 10.5L17.5 13.5L14.5 16.5', sign([code], 12, 13.5)[0]),
  ai('robot-off', 'disabled assistant deactivate bot mesin asisten nonaktif mati',
    broken + antenna + 'M3 3L21 21', [...brokenFill, ...mast, diagonal(3, 3, 21, 21)],
    { light: [...brokenFill, ...mast], darkStroke: 'M3 3L21 21' }, light),

  ai('prompt-library', 'saved collection templates commands library koleksi pustaka templat perintah tersimpan',
    deck + edge + cursor + 'M13 16.75H17', [r(2, 6.75, 20, 15.25, 4.75) + cursorFill + h(12, 16.75, 6, 2), edgeFill],
    { light: deck, darkStroke: edge + cursor + 'M13 16.75H17' }),
  command('play', 'run start execute jalankan mulai eksekusi', run, sign(play, 16.75, 16.75, 1.1)[0]),
  command('plus', 'create new add buat baru tambah', ...add),
  command('history', 'recent time previous clock riwayat jam sebelumnya waktu', '', time, dial + hands),
  magic('summarize', 'summary short condense text ringkas rangkuman teks singkat',
    summary, [h(1.75, 4.5, 8.5), h(1.75, 9, 8.5), h(1.75, 13.5, 19.5), diagonal(3, 18, 6, 21), diagonal(6, 21, 9, 18), h(12, 19.5, 9)]),
  magic('translate', 'translation language penerjemah bahasa terjemah terjemahan terjemahkan',
    letter, [diagonal(3, 20, 8.75, 5), diagonal(14.5, 20, 8.75, 5), h(4.75, 15, 7.5), diagonal(18, 15, 21, 20), diagonal(21, 15, 18, 20)]),
  magic('expand', 'outpaint extend background grow image perluas gambar latar belakang',
    expand, [...expandCorners, diagonal(3.5, 20.5, 11.25, 12.75)]),
  magic('erase', 'eraser remove object retouch penghapus hapus objek gambar',
    rubber + 'M5.75 10.25L13.75 18.25M11 21H20',
    ['M6.125 8.625L7 7.75Q8.75 6 10.5 7.75L16.25 13.5Q18 15.25 16.25 17L15.375 17.875Z',
      'M4.75 10L14 19.25L11 22H7.5L2.5 17Q.5 15 2.5 12.25Z', h(7, 21, 14, 2.25)]),

  scan('card', 'payment credit bank kartu kredit debit pembayaran', card, r(5, 7, 14, 10, 2.5) + stripe, stripe),
  scan('document', 'OCR paper page document digital dokumen halaman kertas', doc, r(6.5, 5, 11, 14, 3) + print, print),
  scan('search', 'recognition identify image find cari identifikasi gambar',
    c(11, 11, 4.25) + 'M14 14L17.25 17.25', sign([search], 12, 12, 1.375)[0]),
  scan('target', 'focus center aim titik tengah sasaran bidik fokus',
    focus, c(12, 12, 6.5) + c(12, 12, 3.75) + c(12, 12, 1.875), c(12, 12, 1.75)),
  scan('heart', 'health pulse cardiac medical detak jantung kesehatan', love, sign(favorite, 12, 12, 1.35)[0]),

  ai('embeddings', 'vector space semantic meaning cluster data vektor ruang semantik makna kelompok',
    rays, [dots(points, 1.875), ...clusters.map(([x, y]) => c(x, y, 2.875)),
      diagonal(4, 7, 9, 4), diagonal(9, 4, 13, 8), diagonal(16.5, 15, 20.5, 11), diagonal(16.5, 15, 20, 20), diagonal(4, 18, 9, 16)],
    { lightStroke: rays, dark: [dots(points, 1.625), dots(clusters, 2.5)] }, [dots(points, 1.625), dots(clusters, 2.25)]),
  ai('model-tuning', 'fine tune settings adjust training parameter setelan pelatihan penyesuaian pengaturan',
    cube + tuning, cube + tuningFill, { light: cube, darkStroke: tuning, dark: knobs }, knobs),
  ai('decision-tree', 'flowchart branch classification logic model pohon keputusan cabang klasifikasi logika',
    'M11.25 4Q12 3.3 12.75 4L15 6.25Q15.75 7 15 7.75L12.75 10Q12 10.7 11.25 10L9 7.75Q8.25 7 9 6.25Z' + branches + leaves, [split, branchFill, r(1.5, 14.25, 7.25, 7.25, 2), c(19, 17.875, 3.75)],
    { lightStroke: branches, dark: split + leaves }),
  ai('ai-safety', 'security responsible safe protection moderation shield aman keamanan perlindungan perisai moderasi',
    shield + sparkle(12, 11.5, 4.25), shieldFill + sparkle(12, 11.5, 5.75), { light: shield, dark: sparkle(12, 11.5, 5.75) }),
  ai('ai-memory', 'remember context saved knowledge ingatan konteks simpan pengetahuan memori',
    memory + ribbon + 'M9 16.5H15', r(3, 2, 18, 20, 5) + tab + h(8, 16.5, 8, 2.25),
    { light: memory, dark: tab, darkStroke: 'M9 16.5H15' }),
  ...development,
];
