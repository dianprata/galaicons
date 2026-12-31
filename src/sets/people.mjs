import { c, r, icon, layeredIcon } from '../draw.mjs';
import {
  screen, screenFill, shield, shieldFill, laptop, laptopFill, laptopBase, laptopBaseFill,
  handsetFrame, handsetFrameFill, speakerSlot,
} from './device-forms.mjs';
import {
  avatar as member, avatarFill as memberFill, bust as torso, envelope, envelopeFill,
  handset, handsetFill, face, faceFill, eyes, smile, grin,
} from './shared-shapes.mjs';
import { chat, chatFill } from './smile-forms.mjs';

// People and conversations
const shoulders = 'M4.75 17.9C6.3 12.15 17.7 12.15 19.25 17.9C20.6 22.25 3.4 22.25 4.75 17.9Z';
const shouldersFill = 'M3.75 17.65C5.5 11 18.5 11 20.25 17.65C22 23.55 2 23.55 3.75 17.65Z';
const meridian = 'M12 3C6.7 6.4 6.7 17.6 12 21C17.3 17.6 17.3 6.4 12 3Z';
const mention =
  'M11.8 15.6A5.2 5.2 0 1 1 17.2 10.4C17.2 13.3 14.9 14.2 13.4 12.65A2.6 2.6 0 1 1 14.6 10.4C14.6 12.1 15.6 12 15.6 10.4A3.6 3.6 0 1 0 11.8 14A.8.8 0 0 1 11.8 15.6Z' + c(12, 10.4, 1);
const foldedLetter = 'M3.25 7.1Q12 17.5 20.75 7.1';
const hand = 'M7.5 10C11 6 10.25 3 12.5 3C15 3 15 6.5 14.25 8.75L17.5 8.75Q21.75 8.75 21 13L20.3 16.25Q19.5 20.5 16 20.85Q11.5 21.45 7.5 20Z';
const handFill = 'M8.5 9.5C11 6.5 10 2 12.75 2Q16.5 2.15 15.5 7.75L17.5 7.75Q23 7.75 22 13L21.3 16.5Q20.35 21.5 16 21.85Q12.25 22.5 8.5 21Z';
const reverseHand = path => path.replace(/\d+(?:\.\d+)?/g, n => String(+(24 - Number(n)).toFixed(2)));
const quoteLeft = 'M3 13.8C3 9.5 5.75 6.5 8.6 5.7Q9.25 5.5 9.5 6.25L10 7.4Q10.25 8 9.5 8.4Q7 9.75 6.75 11.5C11.5 11 11.65 18.5 6.75 18.5Q3 18.5 3 13.8Z';
const quoteRight = 'M13.5 13.8C13.5 9.5 16.25 6.5 19.1 5.7Q19.75 5.5 20 6.25L20.5 7.4Q20.75 8 20 8.4Q17.5 9.75 17.25 11.5C22 11 22.15 18.5 17.25 18.5Q13.5 18.5 13.5 13.8Z';

// Devices and systems
const keys = [8, 12].map(y => [6, 10, 14, 18].map(x => c(x, y, 1.125)).join('')).join('');
const mouse = 'M5.25 10Q5.25 2.75 12 2.75T18.75 10V14Q18.75 21.25 12 21.25T5.25 14Z';
const cell = r(2.5, 6.5, 16, 11, 3.75);
const cellFill = r(1.75, 5.5, 17.75, 13, 4.75);
const terminal = r(20.75, 9, 2, 6, 1);
// Keep the bolt clear of the battery even with the heaviest outline.
const charge = 'M11.25 8.75L7.5 12Q6.65 13 7.95 13H9.125Q10 13 9.65 13.75L9.1 14.85Q8.65 16.25 9.85 15.25L13.6 12Q14.45 11 13.15 11H11.975Q11.1 11 11.45 10.25L12 9.15Q12.45 7.75 11.25 8.75Z';
const chip = r(5, 5, 14, 14, 4.25);
const pins = [9, 15].map(i => 'M'+i+' 2.5V5M'+i+' 19V21.5M2.5 '+i+'H5M19 '+i+'H21.5').join('');
const pinFill = [9, 15].flatMap(i => [
  r(i - 1, 1.5, 2, 4, 1), r(i - 1, 18.5, 2, 4, 1),
  r(1.5, i - 1, 4, 2, 1), r(18.5, i - 1, 4, 2, 1),
]);
const sunbeams = 'M12 2.5V4M12 20V21.5M2.5 12H4M20 12H21.5M5.25 5.25L6.4 6.4M17.6 17.6L18.75 18.75M5.25 18.75L6.4 17.6M17.6 6.4L18.75 5.25';
const moon = 'M19.6 14.25Q21.75 13.65 20.75 15.75A9.5 9.5 0 1 1 8.25 3.25Q10.35 2.25 9.75 4.4A7.8 7.8 0 0 0 19.6 14.25Z';
// Both colors meet at the rounded tips of the crescent. The inner band
// extends under the outer one so their curved join has no hairline.
const moonArc = radius => 'A' + radius + ' ' + radius + ' 0 1 1 8.9 2.2';
const crescent = radius => 'M20.5 13.25Q22.75 12.65 21.8 15.1' + moonArc(radius) +
  'Q11.35 1.25 10.75 3.5A7.5 7.5 0 0 0 20.5 13.25Z';
export const lockBody = r(4, 10, 16, 11, 4.25);
export const lockShackle = 'M6.25 9.1V7A5.75 5.75 0 0 1 17.75 7V9.1Q17.75 10 16.85 10H16.15Q15.25 10 15.25 9.1V7A3.25 3.25 0 0 0 8.75 7V9.1Q8.75 10 7.85 10H7.15Q6.25 10 6.25 9.1Z';
export const openShackle = 'M6.25 9.1V7A5.75 5.75 0 0 1 17.6 5.7A1.25 1.25 0 0 1 15.2 6.3A3.25 3.25 0 0 0 8.75 7V9.1Q8.75 10 7.85 10H7.15Q6.25 10 6.25 9.1Z';
const keyhole = c(12, 15, 1.75);
const lockFill = r(3, 9, 18, 13, 5.25) + 'M11 16.3A1.9 1.9 0 1 1 13 16.3V17.3A1 1 0 0 1 11 17.3Z';
export const keyFill = 'M7.65 11A7.2 7.2 0 1 1 13 16.35L11.1 18.25Q10.8 18.5 10.3 18.5H9.5V19.6Q9.5 20 9.1 20.4L7.8 21.7Q7.5 22 7 22H3.6Q2 22 2 20.4V17Q2 16.55 2.4 16.2Z' + c(16.25, 7.75, 2);
export const key = 'M8.6 11.3A6.2 6.2 0 1 1 12.7 15.4L10.6 17.5H9.26Q8.5 17.5 8.5 18.26V19.6L7 21H4.1Q3 21 3 19.9V17Z';

export default [
  icon('user', 'social', 'person avatar account profile pengguna orang akun profil anggota',
    c(12, 7, 4.125) + shoulders,
    c(12, 7, 4.75) + shouldersFill,
    shoulders),
  icon('users', 'social', 'group team people friends members community grup tim orang teman komunitas anggota',
    member + torso + 'M16.25 3.75C21.5 4.25 21.75 10.35 16.25 11M17.5 14Q21.5 15.25 21.5 18.5Q21.5 20.25 18 20.5',
    memberFill + 'M13.65 3.5C21.8 1.75 22.7 12.8 13.65 11.25Q16 7.5 13.65 3.5ZM15.75 13.25C23.5 13.75 24.5 21.8 16.5 21.5Q18.5 17.8 15.75 13.25Z',
    torso + 'M17.5 14Q21.5 15.25 21.5 18.5Q21.5 20.25 18 20.5Q18.75 17 17.5 14Z'),
  icon('user-plus', 'social', 'add invite friend signup register member tambah undang teman daftar pengguna',
    member + torso + 'M18.75 5.5V11.5M15.75 8.5H21.75',
    [memberFill, r(17.75, 4.5, 2, 8, 1), r(14.75, 7.5, 8, 2, 1)],
    torso),
  icon('user-check', 'social', 'verified member approve accept follow profil pengguna terverifikasi disetujui ikuti',
    member + torso + 'M15.75 8.65L17.75 10.65L21.5 6.5',
    memberFill + 'M14.95 9.4A1 1 0 0 1 16.45 7.9L17.75 9.15L20.75 5.8A1 1 0 0 1 22.25 7.2L18.5 11.35A1 1 0 0 1 17 11.35Z',
    torso),
  icon('contact', 'social', 'id name card profile person business kontak kartu nama identitas profil',
    envelope + 'M14.75 10H17.5M14.75 14H16.5',
    envelopeFill + c(8.5, 9.75, 2.35) + 'M5 15.55C5.7 12.65 11.3 12.65 12 15.55C12.55 17.5 4.45 17.5 5 15.55Z' + r(13.75, 9, 5.75, 2, 1) + r(13.75, 13, 4, 2, 1),
    'M3 9Q3 4.25 7.75 4.25H12.75V20.17Q10 20.25 7 19.75Q3 19 3 15Z',
    c(8.75, 9.75, 2.625) + c(8.75, 9.75, 1) +
      'M5.4 15.5C6.5 12.2 11 12.2 12.1 15.5C12.5 16.7 11 17.25 10.5 16.1C9.75 14.3 7.75 14.3 7 16.1C6.5 17.25 5 16.7 5.4 15.5Z'),
  icon('chat', 'social', 'message conversation comment talk bubble pesan obrolan komentar percakapan',
    chat + 'M8 11Q12 15.5 16 11',
    chatFill +
      'M8.8 10.3Q12 13.9 15.2 10.3C16.15 9.25 17.8 10.65 16.8 11.75Q12 17.15 7.2 11.75C6.2 10.65 7.85 9.25 8.8 10.3Z',
    chat),
  icon('messages', 'social', 'chats conversations bubbles discussion talk reply thread pesan diskusi balas percakapan',
    'M9.75 3Q17 3 17 8.5C17 12.2 14 14 9.25 14Q7.75 15.5 5.65 16Q4.5 16.25 4.85 15L5.25 13Q2.75 11.75 2.75 8.5Q2.75 3 9.75 3ZM9.75 17.5Q11.5 18.5 14.5 18.5Q16 20.25 18.25 20.75Q19.5 21 19 19.75L18.5 17.5C21.6 16.25 22 11.75 20.5 10',
    'M9.75 2Q18 2 18 8.5Q18 14.5 9.75 15Q8.25 16.5 5.5 17Q3.5 17.25 4 15L4.2 13.5Q1.75 11.75 1.75 8.5Q1.75 2 9.75 2ZM9 17.5Q10 17.25 10.5 16.75Q20 16 20 8.5C23 10.25 23.5 16.25 19.75 18L20 19.75Q20.75 22.25 18.25 21.75Q15.75 21.25 14 19.5Q10.5 19.5 9 17.5Z',
    'M9.75 17.5Q11.5 18.5 14.5 18.5Q16 20.25 18.25 20.75Q19.5 21 19 19.75L18.5 17.5C21.6 16.25 22 11.75 20.5 10Q19 8.5 17 8.5C17 12.2 14 14 9.25 14Z'),
  icon('send', 'social', 'paper plane message submit share kirim bagikan pesawat kertas pesan',
    'M4.25 9Q11.5 5 18 3.5Q21.25 2.75 20.5 6Q19 12.5 15 19.75Q13.5 22.5 12.25 19.5L10.25 13.75L4.5 11.75Q1.5 10.5 4.25 9ZM10.25 13.75L15.5 8.5',
    'M3.75 8Q11 4 17.75 2.5Q22.75 1.25 21.5 6.25Q20 13 16 20.25Q13.5 24.75 11.4 20L9.6 14.4L16 8A1 1 0 0 0 14.5 6.5L7.65 13.35L4 12.6Q-.75 10.5 3.75 8Z',
    'M10.25 13.75L20.15 3.85Q20.85 4.35 20.5 6Q19 12.5 15 19.75Q13.5 22.5 12.25 19.5Z'),
  icon('mail', 'social', 'letter email envelope inbox closed surat kotak masuk amplop surel',
    envelope + foldedLetter,
    envelopeFill + 'M4.65 8.9A1 1 0 0 1 6.15 7.5Q12 14.7 17.85 7.5A1 1 0 0 1 19.35 8.9Q12 17.5 4.65 8.9Z',
    foldedLetter + 'Q20 4.25 16.25 4.25H7.75Q4 4.25 3.25 7.1Z'),
  icon('mail-open', 'social', 'email envelope opened read inbox surat amplop terbuka baca surel',
    'M3 10Q3 8 5 6.75L9.75 3.75Q12 2.3 14.25 3.75L19 6.75Q21 8 21 10V16Q21 20.25 17 20.75Q12 21.5 7 20.75Q3 20.25 3 16ZM3.25 8.85Q12 19.25 20.75 8.85',
    'M2 10Q2 7.5 4.5 5.95L9.25 2.9Q12 1.15 14.75 2.9L19.5 5.95Q22 7.5 22 10V16Q22 21 17.25 21.75Q12 22.5 6.75 21.75Q2 21 2 16ZM4.65 10.65A1 1 0 0 1 6.15 9.25Q12 16.45 17.85 9.25A1 1 0 0 1 19.35 10.65Q12 19.25 4.65 10.65Z',
    'M3.25 8.85Q12 19.25 20.75 8.85Q21 9.5 21 10V16Q21 20.25 17 20.75Q12 21.5 7 20.75Q3 20.25 3 16V10Q3 9.5 3.25 8.85Z'),
  icon('phone', 'social', 'telephone receiver handset call contact telepon panggilan kontak gagang',
    handset, handsetFill, handset),
  icon('phone-call', 'social', 'telephone ringing calling voice talk telepon berdering panggilan suara',
    handset + 'M14 3A7.5 7.5 0 0 1 21 10M14 7A3.5 3.5 0 0 1 17 10',
    handsetFill + 'M14 2A8.5 8.5 0 0 1 22 10A1 1 0 0 1 20 10A6.5 6.5 0 0 0 14 4A1 1 0 0 1 14 2ZM14 6A4.5 4.5 0 0 1 18 10A1 1 0 0 1 16 10A2.5 2.5 0 0 0 14 8A1 1 0 0 1 14 6Z',
    handset),
  icon('at-sign', 'social', 'email handle mention address username tag alamat surel sebut pengguna tanda',
    c(11.5, 11.75, 3.5) + 'M15 8.25V13C15 17.25 21.25 16.75 21.25 11.75C21.25 -.5 2.75 -.25 2.75 11.75C2.75 19 10.5 23.75 17 19.75',
    [c(11.5, 11.75, 4.5) + c(11.5, 11.75, 2.25), 'M14 8.25A1 1 0 0 1 16 8.25V13C16 15.75 20.25 15.25 20.25 11.75C20.25 1 3.75 1.25 3.75 11.75C3.75 18.5 10.5 22.25 16.5 18.9A1 1 0 0 1 17.5 20.6C10.5 25 1.75 20 1.75 11.75C1.75 -1.75 22.25 -2 22.25 11.75C22.25 18.25 14 18.75 14 13Z'],
    c(11.5, 11.75, 3.5)),
  icon('thumbs-up', 'social', 'like good feedback approve favorite suka bagus setuju jempol naik',
    r(3, 10, 4.5, 11, 2.25) + hand, r(2, 9, 4.5, 13, 2.25) + handFill, hand),
  icon('thumbs-down', 'social', 'dislike bad feedback reject tidak suka buruk tolak jempol turun',
    r(16.5, 3, 4.5, 11, 2.25) + reverseHand(hand), r(17.5, 2, 4.5, 13, 2.25) + reverseHand(handFill), reverseHand(hand)),
  icon('smile', 'social', 'happy face emoji emotion positive smiley senang senyum wajah bahagia',
    face + smile, faceFill + eyes + grin, face, eyes),
  icon('frown', 'social', 'sad face unhappy emoji emotion negative upset sedih cemberut wajah kecewa',
    face + 'M8.25 16.75Q12 12.25 15.75 16.75',
    faceFill + eyes + 'M7.45 16.05C6.55 17.25 8.1 18.5 9.05 17.45Q12 13.75 14.95 17.45C15.9 18.5 17.45 17.25 16.55 16.05Q12 10.45 7.45 16.05Z',
    face, eyes),
  icon('mention-bubble', 'social', 'mention tag at message speech chat pesan tandai sebut obrolan komentar',
    chat, chatFill + mention, chat, mention),
  icon('megaphone', 'social', 'broadcast announce announcement news bullhorn promotion pengumuman promosi berita pengeras suara',
    'M6 8H10L16.9 4.55Q18 4 18 5.23V16.77Q18 18 16.9 17.45L10 14H6A3 3 0 0 1 6 8ZM10 8V14M5.5 14L6.73 18.93Q7 20 8.1 20H9.9Q11 20 10.73 18.93L9.5 14M21 10V12',
    ['M6 7H7.92Q9 7 9 8.08V13.92Q9 15 7.92 15H6A4 4 0 0 1 6 7ZM11.97 5.89L17.3 3.1Q19 2.3 19 4V18Q19 19.7 17.3 18.9L11.97 16.11Q11 15.6 11 14.5V7.5Q11 6.4 11.97 5.89Z', 'M4.77 15.07L6.1 20.2Q6.3 21 7.1 21H10.4Q11.6 21 11.2 19.8L9.56 15.04Q9.2 14 8.1 14H5.6Q4.5 14 4.77 15.07Z',r(20.5, 8.5, 2, 5, 1)],
    'M10.98 7.51L16.9 4.55Q18 4 18 5.23V16.77Q18 18 16.9 17.45L10.98 14.49Q10 14 10 12.9V9.1Q10 8 10.98 7.51Z'),
  icon('quote', 'social', 'quotation speech blockquote testimonial text tanda kutip kutipan testimoni',
    quoteLeft + quoteRight,
    'M2 13.8Q2 6.8 8.4 4.8Q9.85 4.35 10.35 5.7L11 7.2Q11.6 8.5 10 9.3Q8.5 10.15 8.25 10.85C13.1 12 12.2 19.5 6.75 19.5Q2 19.5 2 13.8ZM12.5 13.8Q12.5 6.8 18.9 4.8Q20.35 4.35 20.85 5.7L21.5 7.2Q22.1 8.5 20.5 9.3Q19 10.15 18.75 10.85C23.6 12 22.7 19.5 17.25 19.5Q12.5 19.5 12.5 13.8Z',
    quoteLeft + quoteRight),

  icon('monitor', 'system', 'desktop screen computer display pc layar komputer perangkat meja',
    screen + 'M12 17.125V21M8 21h8',
    [screenFill + 'M9.5 12.75q2.5 1 5 0a1 1 0 0 1 .75 2q-3.25 1.25-6.5 0a1 1 0 0 1 .75-2Z', r(10.5, 16, 3, 6), r(6.75, 19.875, 10.5, 2.25, 1.125)],
    screen),
  icon('laptop', 'system', 'notebook computer device portable screen komputer jinjing layar perangkat',
    laptop + laptopBase,
    [laptopFill, laptopBaseFill],
    laptop + 'Z'),
  icon('smartphone', 'system', 'mobile device phone screen android ios hp ponsel telepon genggam gawai',
    handsetFrame + 'M10 5Q12 5.75 14 5',
    handsetFrameFill + speakerSlot,
    handsetFrame),
  icon('tablet', 'system', 'device landscape mobile display pad perangkat layar sentuh mendatar',
    r(2.5, 5, 19, 14, 4.25) + 'M18 10.5V13.5',
    r(1.5, 4, 21, 16, 5.25) + r(17, 9.5, 2, 5, 1),
    r(2.5, 5, 19, 14, 4.25)),
  icon('keyboard', 'system', 'typing input text keys shortcuts papan ketik tombol pintasan mengetik',
    r(2.5, 4.5, 19, 15, 4.25) + 'M8.5 15.25Q12 17.25 15.5 15.25',
    r(1.5, 3.5, 21, 17, 5.25) + keys + r(8, 15, 8, 2, 1),
    r(2.5, 4.5, 19, 15, 4.25), keys),
  icon('mouse', 'system', 'cursor scroll click computer device tetikus klik gulir kursor komputer',
    mouse + 'M12 6.5V10',
    r(4.25, 2, 15.5, 20, 7.25) + r(11, 5.5, 2, 5.5, 1),
    'M5.25 10Q5.25 2.75 12 2.75T18.75 10V11Q12 14.5 5.25 11Z'),
  icon('wifi', 'system', 'wireless network signal internet connection hotspot jaringan nirkabel sinyal koneksi',
    'M3 8Q12 -0.1 21 8M6 11.5Q12 6.1 18 11.5M9 15Q12 12.3 15 15',
    'M2.25 7Q12 -1.64 21.75 7Q22.5 7.8 21.8 8.6L21.1 9.35Q20.5 10 19.65 9.3Q12 2.82 4.35 9.3Q3.5 10 2.9 9.35L2.2 8.6Q1.5 7.8 2.25 7ZM6.2 11.45Q12 6.27 17.8 11.45Q18.6 12.1 17.9 13L17.2 13.8Q16.6 14.5 15.8 13.85Q12 10.72 8.2 13.85Q7.4 14.5 6.8 13.8L6.1 13Q5.4 12.1 6.2 11.45ZM9.8 16.05Q12 14.11 14.2 16.05Q15 16.75 14.25 17.6L12.8 19.4Q12 20.4 11.2 19.4L9.75 17.6Q9 16.75 9.8 16.05Z',
    'M3.85 7.33Q12 1.17 20.15 7.33Q21 8 20.28 8.84L12.72 17.66Q12 18.5 11.28 17.66L3.72 8.84Q3 8 3.85 7.33Z', c(12, 18.5, 1.375)),
  icon('bluetooth', 'system', 'wireless connect pairing transmission headset sambung nirkabel pasangkan perangkat',
    'M6.5 7.5L16.65 15.8Q17.5 16.5 16.65 17.2L12.95 20.22Q12 21 12 19.77V4.23Q12 3 12.95 3.78L16.65 6.8Q17.5 7.5 16.65 8.2L6.5 16.5',
    'M10.75 3Q10.75 1 12.6 2.1L18.45 6.65Q19.5 7.5 18.45 8.35L14.85 11.3Q14 12 14.85 12.7L18.45 15.65Q19.5 16.5 18.45 17.35L12.6 21.9Q10.75 23 10.75 21V15.83Q10.75 14.6 9.8 15.39L7.25 17.5A1.25 1.25 0 0 1 5.75 15.5L9.15 12.7Q10 12 9.15 11.3L5.75 8.5A1.25 1.25 0 0 1 7.25 6.5L9.8 8.61Q10.75 9.4 10.75 8.17ZM13.15 6.73V8.39Q13.15 9.5 14 8.78L14.68 8.2Q15.5 7.5 14.65 6.83L14 6.32Q13.15 5.65 13.15 6.73ZM13.15 15.61V17.27Q13.15 18.35 14 17.68L14.65 17.17Q15.5 16.5 14.68 15.8L14 15.22Q13.15 14.5 13.15 15.61Z',
    'M12.95 3.78L16.65 6.8Q17.5 7.5 16.65 8.2L12.95 11.22Q12 12 12 10.77V4.23Q12 3 12.95 3.78ZM12.95 12.78L16.65 15.8Q17.5 16.5 16.65 17.2L12.95 20.22Q12 21 12 19.77V13.23Q12 12 12.95 12.78Z'),
  icon('battery', 'system', 'power energy full level cell daya baterai energi penuh',
    cell + 'M21.5 10.5V13.5',
    cellFill + terminal, cell),
  icon('battery-charging', 'system', 'power thunder bolt lightning electric energy daya isi ulang baterai petir listrik',
    cell + 'M21.5 10.5V13.5',
    cellFill + terminal + charge,
    cell, charge),
  icon('plug', 'system', 'power electricity charging cable socket connector daya listrik steker colokan kabel',
    'M7.5 7.75Q12 9 16.5 7.75Q19 7.25 19 10C19 20 5 20 5 10Q5 7.25 7.5 7.75ZM9 3V8M15 3V8M12 17.5V21',
    ['M7.25 6.75Q12 8 16.75 6.75Q20 6 20 10C20 21.5 4 21.5 4 10Q4 6 7.25 6.75Z', r(8, 2, 2, 6, 1), r(14, 2, 2, 6, 1), r(10.75, 17, 2.5, 5, 1.25)],
    'M7.5 7.75Q12 9 16.5 7.75Q19 7.25 19 10C19 20 5 20 5 10Q5 7.25 7.5 7.75Z'),
  icon('cpu', 'system', 'chip memory processor digital hardware microchip cip memori prosesor perangkat keras',
    chip + r(9, 9, 6, 6, 2.125) + pins,
    [r(4, 4, 16, 16, 5.25) + r(9, 9, 6, 6, 2.125), ...pinFill],
    chip + r(9, 9, 6, 6, 2.125)),
  icon('sun', 'system', 'day brightness weather light mode daylight sky matahari siang terang kecerahan cuaca',
    c(12, 12, 4.75) + sunbeams,
    c(12, 12, 5.75) + r(11, 1.5, 2, 4, 1) + r(11, 18.5, 2, 4, 1) + r(1.5, 11, 4, 2, 1) + r(18.5, 11, 4, 2, 1) +
      'M4.5 5.9A1 1 0 0 1 5.9 4.5L7.2 5.8A1 1 0 0 1 5.8 7.2ZM16.8 18.2A1 1 0 0 1 18.2 16.8L19.5 18.1A1 1 0 0 1 18.1 19.5ZM4.5 18.1L5.8 16.8A1 1 0 0 1 7.2 18.2L5.9 19.5A1 1 0 0 1 4.5 18.1ZM16.8 5.8L18.1 4.5A1 1 0 0 1 19.5 5.9L18.2 7.2A1 1 0 0 1 16.8 5.8Z',
    c(12, 12, 4.75)),
  layeredIcon('moon', 'system', 'night crescent dark theme mode sleep weather bulan sabit malam gelap tidur cuaca',
    moon, crescent(10.25),
    { light: crescent(9.5), dark: 'M21.8 15.1' + moonArc(10.25) + 'A9.15 9.15 0 0 0 21.8 15.1Z' }),
  icon('globe', 'system', 'world network web language international internet earth bumi dunia jaringan bahasa global',
    c(12, 12, 9) + meridian + 'M3.2 10.1Q12 15.9 20.8 10.1',
    c(12, 12, 10) +
      'M8.95 11.6Q9 7.5 11.2 4.7Q12 3.6 12.8 4.7Q15 7.5 15.05 11.6Q12 12.35 8.95 11.6Z' +
      'M9.15 13.65Q12 14.35 14.85 13.65Q14.55 17.05 12.8 19.3Q12 20.4 11.2 19.3Q9.45 17.05 9.15 13.65Z' +
      'M4.45 9.4Q5.35 6.7 8.6 4.8Q7.1 7.2 6.95 11Q5.65 10.5 4.45 9.4ZM4 11.55Q5.25 12.45 7 13.05Q7.1 16.8 8.6 19.2Q4 16.8 4 11.55Z' +
      'M19.55 9.4Q18.65 6.7 15.4 4.8Q16.9 7.2 17.05 11Q18.35 10.5 19.55 9.4ZM20 11.55Q18.75 12.45 17 13.05Q16.9 16.8 15.4 19.2Q20 16.8 20 11.55Z',
    c(12, 12, 9) + meridian),
  icon('shield', 'system', 'protect security guard safe defense privacy lindungi perisai keamanan pertahanan privasi',
    shield + 'M12 7V16.5',
    shieldFill + r(11, 6.75, 2, 10.5, 1),
    'M12 2.625Q15.5 4.25 18.5 4.75Q20.25 5 20.25 7V10Q20.25 17 13.5 21Q12.75 21.375 12 21.375Z'),
  icon('lock', 'system', 'password secure privacy closed padlock private gembok kunci keamanan sandi terkunci',
    lockBody + 'M7.5 10V7A4.5 4.5 0 0 1 16.5 7V10M12 15V17',
    [lockFill, lockShackle],
    lockBody, keyhole),
  icon('unlock', 'system', 'password access open padlock security public buka gembok akses sandi terbuka',
    lockBody + 'M7.5 10V7A4.5 4.5 0 0 1 16.5 6M12 15V17',
    [lockFill, openShackle],
    lockBody, keyhole),
  icon('key', 'system', 'secret access secure password token authentication kunci akses sandi rahasia otentikasi',
    key,
    keyFill,
    key, c(16.25, 7.75, 1.5)),
  icon('fingerprint', 'system', 'biometrics identity touch login scan security id authentication sidik jari biometrik pindai masuk',
    'M3 12A9 9 0 0 1 21 12V14.5M6 17Q7 15 7 12A5 5 0 0 1 17 12Q17 16 15.5 20M12 11.5Q12.1 17.08 9.5 20.5M19.5 19L20 18',
    'M2 12A10 10 0 0 1 22 12V14.5A1 1 0 0 1 20 14.5V12A8 8 0 0 0 4 12A1 1 0 0 1 2 12ZM5 16.6Q6 14.5 6 12A6 6 0 0 1 18 12Q18 16.5 16.5 20.4A1 1 0 0 1 14.5 19.6Q16 15.9 16 12A4 4 0 0 0 8 12Q8 15 7 17.4A1.08 1.08 0 0 1 5 16.6ZM11 11.5Q11.09 16.89 8.65 19.9A1.04 1.04 0 0 0 10.35 21.1Q13.11 17.6 13 11.5A1 1 0 0 0 11 11.5ZM18.55 18.7L19.05 17.7A1 1 0 0 1 20.95 18.3L20.45 19.3A1 1 0 0 1 18.55 18.7Z',
    c(12, 12, 9.75)),
];
