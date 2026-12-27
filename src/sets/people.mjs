import { c, r, icon } from '../draw.mjs';

// People and conversations
const shoulders = 'M4.5 19.5C4.5 16 7.5 14 12 14S19.5 16 19.5 19.5Q19.5 21 18 21H6Q4.5 21 4.5 19.5Z';
const shouldersFill = 'M3.5 19.5C3.5 15.5 7 13 12 13S20.5 15.5 20.5 19.5Q20.5 22 18 22H6Q3.5 22 3.5 19.5Z';
const member = c(9, 7.5, 3.5);
const torso = 'M3 19C3 15.9 5.5 14 9 14S15 15.9 15 19Q15 20.5 13.5 20.5H4.5Q3 20.5 3 19Z';
const memberFill = c(9, 7.5, 4.25) + 'M2 19C2 15.2 5 13 9 13S16 15.2 16 19Q16 21.5 13.5 21.5H4.5Q2 21.5 2 19Z';
const bubble = 'M3 8A5 5 0 0 1 8 3H16A5 5 0 0 1 21 8V13A5 5 0 0 1 16 18H11L6.5 21Q5.5 21.6 5.5 20.4V17.3A5 5 0 0 1 3 13Z';
const bubbleFill = 'M2 8A6 6 0 0 1 8 2H16A6 6 0 0 1 22 8V13A6 6 0 0 1 16 19H11.4L6.8 22Q4.5 23.4 4.5 20.6V17.9A6 6 0 0 1 2 13Z';
const foldedLetter = 'M3.2 7L10.2 12.3Q12 13.65 13.8 12.3L20.8 7';
const handset = 'M3.5 5.4L5 3.9Q6.2 2.7 7.6 3.7L10 6.6Q10.9 7.8 9.85 9.1L8.65 10.4Q10.25 13.75 13.6 15.35L14.9 14.15Q16.2 13.1 17.4 14L20.3 16.4Q21.3 17.8 20.1 19L18.6 20.5C15.5 23.6.4 8.5 3.5 5.4Z';
const handsetFill = 'M2.8 4.7L4.35 3.15Q6.3 1.25 8.3 3.05L10.8 6Q12.15 7.95 10.55 9.8L9.8 10.6Q11.05 12.95 13.4 14.2L14.2 13.45Q16.05 11.85 18 13.2L20.95 15.7Q22.75 17.7 20.85 19.65L19.3 21.2C14.85 25.65-1.65 9.15 2.8 4.7Z';
const hand = 'M7.5 10L10 6.8Q10.7 5.9 11 4.2Q11.3 2.6 12.8 3C15 3.5 15 6 14 9L18.5 9Q21.5 9 20.9 12L19.4 18.6Q18.9 21 16.2 21L11.5 21Q9.6 21 7.5 20L7.5 10Z';
const handFill = 'M8.5 9.4L9.8 7.5Q11.1 5.8 11.4 3.6Q11.7 1.8 13.3 2.1C16.1 2.7 16.4 5.2 15.4 8L18.5 8Q22.7 8 21.9 12.2L20.4 18.9Q19.7 22 16.2 22L11.5 22Q10 22 8.5 21.3Z';
const reverseHand = path => path.replace(/\d+(?:\.\d+)?/g, n => String(+(24 - Number(n)).toFixed(2)));
const eyes = c(8.5, 10, 1.25) + c(15.5, 10, 1.25);
const quoteLeft = 'M3 13.3C3 9.7 4.9 7 8.8 6L10.1 8.6Q6.8 9.8 6.8 12H9Q10 12 10 13V17Q10 18 9 18H4Q3 18 3 17Z';
const quoteRight = 'M14 13.3C14 9.7 15.9 7 19.8 6L21.1 8.6Q17.8 9.8 17.8 12H20Q21 12 21 13V17Q21 18 20 18H15Q14 18 14 17Z';

// Devices and systems
const screen = r(3, 3.5, 18, 13, 2.5);
const keys = [8, 12].map(y => [6, 10, 14, 18].map(x => c(x, y, 1)).join('')).join('');
const mouse = r(5.5, 3, 13, 18, 6.5);
const cell = r(2.5, 6.5, 16, 11, 2.5);
const cellFill = r(1.75, 5.5, 17.75, 13, 3.5);
const terminal = r(20.75, 9, 2, 6, 1);
const chip = r(5, 5, 14, 14, 3);
const pins = [9, 15].map(i => 'M'+i+' 2.5V5M'+i+' 19V21.5M2.5 '+i+'H5M19 '+i+'H21.5').join('');
const pinFill = [9, 15].flatMap(i => [
  r(i - 1, 1.5, 2, 4, 1), r(i - 1, 18.5, 2, 4, 1),
  r(1.5, i - 1, 4, 2, 1), r(18.5, i - 1, 4, 2, 1),
]);
const sunbeams = 'M12 2.5V4M12 20V21.5M2.5 12H4M20 12H21.5M5.25 5.25L6.4 6.4M17.6 17.6L18.75 18.75M5.25 18.75L6.4 17.6M17.6 6.4L18.75 5.25';
const moon = 'M20.7 14.4A9 9 0 1 1 9.6 3.3A8.3 8.3 0 0 0 20.7 14.4Z';
const shield = 'M12 2.5Q15.2 4.6 20 5.5V10Q20 17.6 12 21.5Q4 17.6 4 10V5.5Q8.8 4.6 12 2.5Z';
const lockBody = r(4, 10, 16, 11, 3);
const keyhole = c(12, 15, 1.6);
const lockFill = r(3, 9, 18, 13, 4) + 'M11 16.3A1.9 1.9 0 1 1 13 16.3V17.3A1 1 0 0 1 11 17.3Z';
const key = 'M8.6 11.3A6.2 6.2 0 1 1 12.7 15.4L10.6 17.5H8.5V19.6L7 21H3V17Z';

export default [
  icon('user', 'social', 'person avatar account profile pengguna orang akun profil anggota',
    c(12, 7, 4) + shoulders,
    c(12, 7, 4.75) + shouldersFill,
    shoulders),
  icon('users', 'social', 'group team people friends members community grup tim orang teman komunitas anggota',
    member + torso + 'M15 4A3.5 3.5 0 1 1 15 11M17 14.4Q21 15.5 21 19Q21 20.5 19.5 20.5H18',
    memberFill + 'M13.9 3.7A4.25 4.25 0 1 1 13.9 11.3Q16.35 7.5 13.9 3.7ZM15 13Q22 13 22 19Q22 21.5 19.5 21.5H17Q19.1 16.7 15 13Z',
    torso + 'M17 14.4Q21 15.5 21 19Q21 20.5 19.5 20.5H18Q18.6 17.5 17 14.4Z'),
  icon('user-plus', 'social', 'add invite friend signup register member tambah undang teman daftar pengguna',
    member + torso + 'M18.5 6.5V12.5M15.5 9.5H21.5',
    [memberFill, r(17.5, 5.5, 2, 8, 1), r(14.5, 8.5, 8, 2, 1)],
    torso),
  icon('user-check', 'social', 'verified member approve accept follow profil pengguna terverifikasi disetujui ikuti',
    member + torso + 'M15 9L17.3 11.3L21.5 6.8',
    memberFill + 'M14.3 9.7A1 1 0 0 1 15.7 8.3L17.3 9.85L20.75 6.1A1 1 0 0 1 22.25 7.5L18.05 12A1 1 0 0 1 16.6 12Z',
    torso),
  icon('contact', 'social', 'id name card profile person business kontak kartu nama identitas profil',
    r(2.5, 5, 19, 14, 3) + c(8.5, 10.5, 2) + 'M5.5 15.7C6.3 13.4 10.7 13.4 11.5 15.7M14.5 10H18.5M14.5 14H17.5',
    r(1.5, 4, 21, 16, 4) + c(8.5, 10, 2.5) + 'M4.8 15.6C5.6 12.5 11.4 12.5 12.2 15.6Q12.5 16.6 11.5 16.6H5.5Q4.5 16.6 4.8 15.6Z' + r(14, 9, 5.5, 2, 1) + r(14, 13, 4, 2, 1),
    'M2.5 8A3 3 0 0 1 5.5 5H12.8V19H5.5A3 3 0 0 1 2.5 16Z'),
  icon('chat', 'social', 'message conversation comment talk bubble pesan obrolan komentar percakapan',
    bubble + 'M8 9H16M8 13H13',
    bubbleFill + r(7, 8, 10, 2, 1) + r(7, 12, 7, 2, 1),
    bubble),
  icon('messages', 'social', 'chats conversations bubbles discussion talk reply thread pesan diskusi balas percakapan',
    'M3 6.5Q3 3 6.5 3H13.5Q17 3 17 6.5V10Q17 13.5 13.5 13.5H9.5L5 16V13.2Q3 12.5 3 10ZM9 16.5Q9.8 18 12 18H14.5L19 21V17.7Q21.5 17 21.5 14.5V11Q21.5 9 20 8',
    'M2 6.5Q2 2 6.5 2H13.5Q18 2 18 6.5V10Q18 14.5 13.5 14.5H9.8L5.6 16.9Q4 17.8 4 16V13.8Q2 12.7 2 10ZM9.3 16.5H13.5Q20 16.5 20 10V7.5Q22.5 8.3 22.5 11V14.5Q22.5 17.4 20 18.4V21Q20 22.9 18.4 21.9L14.2 19H12Q9.8 19 8.5 17Z',
    'M9 13.5H13.5Q17 13.5 17 10V7.5H18Q21.5 7.5 21.5 11V14.5Q21.5 17 19 17.7V21L14.5 18H12Q9 18 9 15Z'),
  icon('send', 'social', 'paper plane message submit share kirim bagikan pesawat kertas pesan',
    'M3.8 9.5L19.5 3Q21.7 2.2 20.9 4.5L14.5 20.2Q13.6 22.2 12.8 20.1L10.3 13.7L3.9 11.2Q1.8 10.4 3.8 9.5ZM10.3 13.7L15.5 8.5',
    'M3.4 8.6L19.2 2.1Q23 1 21.85 4.85L15.4 20.6Q13.7 24.4 11.9 20.5L9.7 14.8L16.35 8.15A.8.8 0 0 0 15.2 7L8.4 13.8L3.5 12.1Q-.4 10.3 3.4 8.6Z',
    'M10.3 13.7L20.9 3.1L14.5 20.2Q13.6 22.2 12.8 20.1Z'),
  icon('mail', 'social', 'letter email envelope inbox closed surat kotak masuk amplop surel',
    r(2.5, 5, 19, 14, 3) + foldedLetter,
    r(1.5, 4, 21, 16, 4) + 'M4.6 8.3A.9.9 0 0 1 5.7 6.9L10.8 10.8Q12 11.7 13.2 10.8L18.3 6.9A.9.9 0 0 1 19.4 8.3L14.3 12.25Q12 14 9.7 12.25Z',
    foldedLetter + 'Q20.4 5 18.5 5H5.5Q3.6 5 3.2 7Z'),
  icon('mail-open', 'social', 'email envelope opened read inbox surat amplop terbuka baca surel',
    'M3 10Q3 8.4 4.4 7.5L10 3.8Q12 2.5 14 3.8L19.6 7.5Q21 8.4 21 10V18Q21 21 18 21H6Q3 21 3 18ZM3.5 9L10.5 13.5Q12 14.5 13.5 13.5L20.5 9',
    'M2 10Q2 8 3.9 6.7L9.5 3Q12 1.3 14.5 3L20.1 6.7Q22 8 22 10V18Q22 22 18 22H6Q2 22 2 18ZM4.5 10.7L10 14.25Q12 15.6 14 14.25L19.5 10.7A.9.9 0 0 0 18.5 9.2L13 12.75Q12 13.4 11 12.75L5.5 9.2A.9.9 0 0 0 4.5 10.7Z',
    'M3 9L10.5 13.5Q12 14.5 13.5 13.5L21 9V18Q21 21 18 21H6Q3 21 3 18Z'),
  icon('phone', 'social', 'telephone receiver handset call contact telepon panggilan kontak gagang',
    handset, handsetFill, handset),
  icon('phone-call', 'social', 'telephone ringing calling voice talk telepon berdering panggilan suara',
    handset + 'M14 3A7.5 7.5 0 0 1 21 10M14 7A3.5 3.5 0 0 1 17 10',
    handsetFill + 'M14 2A8.5 8.5 0 0 1 22 10A1 1 0 0 1 20 10A6.5 6.5 0 0 0 14 4A1 1 0 0 1 14 2ZM14 6A4.5 4.5 0 0 1 18 10A1 1 0 0 1 16 10A2.5 2.5 0 0 0 14 8A1 1 0 0 1 14 6Z',
    handset),
  icon('at-sign', 'social', 'email handle mention address username tag alamat surel sebut pengguna tanda',
    c(12, 12, 3.5) + 'M15.5 8.5V13.5C15.5 17.5 21 16.5 21 12A9 9 0 1 0 16 20',
    [c(12, 12, 4.5) + c(12, 12, 2.35), 'M14.5 8.5A1 1 0 0 1 16.5 8.5V13.5C16.5 16.1 20 15.2 20 12A8 8 0 1 0 15.55 19.16A1 1 0 0 1 16.45 20.95A10 10 0 1 1 22 12C22 18.1 14.5 18.75 14.5 13.5Z'],
    c(12, 12, 3.5)),
  icon('thumbs-up', 'social', 'like good feedback approve favorite suka bagus setuju jempol naik',
    r(3, 10, 4.5, 11, 1.5) + hand, r(2, 9, 4.5, 13, 1.5) + handFill, hand),
  icon('thumbs-down', 'social', 'dislike bad feedback reject tidak suka buruk tolak jempol turun',
    r(16.5, 3, 4.5, 11, 1.5) + reverseHand(hand), r(17.5, 2, 4.5, 13, 1.5) + reverseHand(handFill), reverseHand(hand)),
  icon('smile', 'social', 'happy face emoji emotion positive smiley senang senyum wajah bahagia',
    c(12, 12, 9) + 'M8.5 14Q12 18 15.5 14',
    c(12, 12, 10) + eyes + 'M7.8 14.6Q12 19.5 16.2 14.6A.95.95 0 0 0 14.8 13.4Q12 16.7 9.2 13.4A.95.95 0 0 0 7.8 14.6Z',
    c(12, 12, 9), eyes),
  icon('frown', 'social', 'sad face unhappy emoji emotion negative upset sedih cemberut wajah kecewa',
    c(12, 12, 9) + 'M8.5 16Q12 12 15.5 16',
    c(12, 12, 10) + eyes + 'M7.8 15.4Q12 10.5 16.2 15.4A.95.95 0 0 1 14.8 16.6Q12 13.3 9.2 16.6A.95.95 0 0 1 7.8 15.4Z',
    c(12, 12, 9), eyes),
  icon('mention-bubble', 'social', 'mention tag at message speech chat pesan tandai sebut obrolan komentar',
    bubble + c(12, 10.4, 1.65) + 'M13.65 9V11C13.65 13.3 16.4 12.7 16.4 10.4A4.4 4.4 0 1 0 11.8 14.8',
    bubbleFill + 'M11.8 15.6A5.2 5.2 0 1 1 17.2 10.4C17.2 13.3 14.9 14.2 13.4 12.65A2.6 2.6 0 1 1 14.6 10.4C14.6 12.1 15.6 12 15.6 10.4A3.6 3.6 0 1 0 11.8 14A.8.8 0 0 1 11.8 15.6Z' + c(12, 10.4, 1),
    bubble),
  icon('megaphone', 'social', 'broadcast announce announcement news bullhorn promotion pengumuman promosi berita pengeras suara',
    'M6 8H10L18 4V18L10 14H6A3 3 0 0 1 6 8ZM10 8V14M5.5 14L7 20H11L9.5 14M21 10V12',
    ['M6 7H9V15H6A4 4 0 0 1 6 7ZM11 6.4L17.3 3.1Q19 2.3 19 4V18Q19 19.7 17.3 18.9L11 15.6Z', 'M4.5 14L6.1 20.2Q6.3 21 7.1 21H10.4Q11.6 21 11.2 19.8L9.2 14Z',r(20.5, 8.5, 2, 5, 1)],
    'M10 8L18 4V18L10 14Z'),
  icon('quote', 'social', 'quotation speech blockquote testimonial text tanda kutip kutipan testimoni',
    quoteLeft + quoteRight,
    'M2 13.3Q2 6.7 8.7 5Q9.6 4.8 10 5.6L11 8Q11.5 8.9 10.6 9.5Q8.8 10.2 8.45 11H9Q11 11 11 13V17Q11 19 9 19H4Q2 19 2 17ZM13 13.3Q13 6.7 19.7 5Q20.6 4.8 21 5.6L22 8Q22.5 8.9 21.6 9.5Q19.8 10.2 19.45 11H20Q22 11 22 13V17Q22 19 20 19H15Q13 19 13 17Z',
    quoteLeft + quoteRight),

  icon('monitor', 'system', 'desktop screen computer display pc layar komputer perangkat meja',
    screen + 'M12 16.5V20.5M8 20.5H16',
    [r(2, 2.5, 20, 15, 3.5) + r(10, 13.5, 4, 1.5, .75), r(10.5, 17, 3, 4), r(7, 19.5, 10, 2, 1)],
    screen),
  icon('laptop', 'system', 'notebook computer device portable screen komputer jinjing layar perangkat',
    'M4.5 16V7Q4.5 4.5 7 4.5H17Q19.5 4.5 19.5 7V16M2.5 16H21.5L20.6 18.4Q20 20 18 20H6Q4 20 3.4 18.4Z',
    'M3.5 14.5V7Q3.5 3.5 7 3.5H17Q20.5 3.5 20.5 7V14.5ZM2.5 16.5H9.5L10.5 17.8H13.5L14.5 16.5H21.5Q23 16.5 22.4 17.8L21.8 19Q20.8 21 18 21H6Q3.2 21 2.2 19L1.6 17.8Q1 16.5 2.5 16.5Z',
    'M4.5 16V7Q4.5 4.5 7 4.5H17Q19.5 4.5 19.5 7V16Z'),
  icon('smartphone', 'system', 'mobile device phone screen android ios hp ponsel telepon genggam gawai',
    r(6, 2.5, 12, 19, 3) + 'M10.5 18H13.5',
    r(5, 1.5, 14, 21, 4) + r(9.5, 17, 5, 2, 1),
    r(6, 2.5, 12, 19, 3)),
  icon('tablet', 'system', 'device landscape mobile display pad perangkat layar sentuh mendatar',
    r(2.5, 5, 19, 14, 3) + 'M18 10.5V13.5',
    r(1.5, 4, 21, 16, 4) + r(17, 9.5, 2, 5, 1),
    r(2.5, 5, 19, 14, 3)),
  icon('keyboard', 'system', 'typing input text keys shortcuts papan ketik tombol pintasan mengetik',
    r(2.5, 4.5, 19, 15, 3) + 'M9 16H15',
    r(1.5, 3.5, 21, 17, 4) + keys + r(8, 15, 8, 2, 1),
    r(2.5, 4.5, 19, 15, 3), keys),
  icon('mouse', 'system', 'cursor scroll click computer device tetikus klik gulir kursor komputer',
    mouse + 'M12 6.5V10',
    r(4.5, 2, 15, 20, 7.5) + r(11, 5.5, 2, 5.5, 1),
    'M5.5 9.5A6.5 6.5 0 0 1 18.5 9.5V12H5.5Z'),
  icon('wifi', 'system', 'wireless network signal internet connection hotspot jaringan nirkabel sinyal koneksi',
    'M3 8Q12 .5 21 8M6 11.5Q12 6.5 18 11.5M9 15Q12 12.5 15 15',
    'M2.25 7Q12-1 21.75 7Q22.5 7.8 21.8 8.6L21.1 9.35Q20.5 10 19.65 9.3Q12 3.3 4.35 9.3Q3.5 10 2.9 9.35L2.2 8.6Q1.5 7.8 2.25 7ZM6.2 11.45Q12 6.65 17.8 11.45Q18.6 12.1 17.9 13L17.2 13.8Q16.6 14.5 15.8 13.85Q12 10.95 8.2 13.85Q7.4 14.5 6.8 13.8L6.1 13Q5.4 12.1 6.2 11.45ZM9.8 16.05Q12 14.25 14.2 16.05Q15 16.75 14.25 17.6L12.8 19.4Q12 20.4 11.2 19.4L9.75 17.6Q9 16.75 9.8 16.05Z',
    'M3 8Q12 .5 21 8L12 18.5Z', c(12, 18.5, 1.25)),
  icon('bluetooth', 'system', 'wireless connect pairing transmission headset sambung nirkabel pasangkan perangkat',
    'M6.5 7.5L17.5 16.5L12 21V3L17.5 7.5L6.5 16.5',
    'M10.75 3Q10.75 1 12.6 2.1L18.45 6.65Q19.5 7.5 18.45 8.35L14 12L18.45 15.65Q19.5 16.5 18.45 17.35L12.6 21.9Q10.75 23 10.75 21V14.6L7.25 17.5A1.25 1.25 0 0 1 5.75 15.5L10 12L5.75 8.5A1.25 1.25 0 0 1 7.25 6.5L10.75 9.4ZM13.15 5.65V9.5L15.5 7.5ZM13.15 14.5V18.35L15.5 16.5Z',
    'M12 3L17.5 7.5L12 12ZM12 12L17.5 16.5L12 21Z'),
  icon('battery', 'system', 'power energy full level cell daya baterai energi penuh',
    cell + 'M21.5 10.5V13.5',
    cellFill + terminal, cell),
  icon('battery-charging', 'system', 'power thunder bolt lightning electric energy daya isi ulang baterai petir listrik',
    cell + 'M21.5 10.5V13.5M11.5 9.5L9 12.2H12L9.5 15',
    cellFill + terminal + 'M11.5 8.2L7.25 12.2Q6.4 13.25 7.7 13.25H10L9 15.4Q8.5 16.9 9.7 15.9L14 11.9Q14.85 10.9 13.55 10.9H11.25L12.25 8.8Q12.8 7.3 11.5 8.2Z',
    cell),
  icon('plug', 'system', 'power electricity charging cable socket connector daya listrik steker colokan kabel',
    'M5.5 8H18.5V11A6.5 6.5 0 0 1 5.5 11ZM9 3V8M15 3V8M12 17.5V21',
    ['M5.5 7H18.5Q19.5 7 19.5 8V11A7.5 7.5 0 0 1 4.5 11V8Q4.5 7 5.5 7Z', r(8, 2, 2, 6, 1), r(14, 2, 2, 6, 1), r(10.75, 17, 2.5, 5, 1.25)],
    'M5.5 8H18.5V11A6.5 6.5 0 0 1 5.5 11Z'),
  icon('cpu', 'system', 'chip memory processor digital hardware microchip cip memori prosesor perangkat keras',
    chip + r(9, 9, 6, 6, 1.5) + pins,
    [r(4, 4, 16, 16, 4) + r(9, 9, 6, 6, 1.5), ...pinFill],
    chip + r(9, 9, 6, 6, 1.5)),
  icon('sun', 'system', 'day brightness weather light mode daylight sky matahari siang terang kecerahan cuaca',
    c(12, 12, 4.5) + sunbeams,
    c(12, 12, 5.5) + r(11, 1.5, 2, 4, 1) + r(11, 18.5, 2, 4, 1) + r(1.5, 11, 4, 2, 1) + r(18.5, 11, 4, 2, 1) +
      'M4.5 5.9A1 1 0 0 1 5.9 4.5L7.2 5.8A1 1 0 0 1 5.8 7.2ZM16.8 18.2A1 1 0 0 1 18.2 16.8L19.5 18.1A1 1 0 0 1 18.1 19.5ZM4.5 18.1L5.8 16.8A1 1 0 0 1 7.2 18.2L5.9 19.5A1 1 0 0 1 4.5 18.1ZM16.8 5.8L18.1 4.5A1 1 0 0 1 19.5 5.9L18.2 7.2A1 1 0 0 1 16.8 5.8Z',
    c(12, 12, 4.5)),
  icon('moon', 'system', 'night crescent dark theme mode sleep weather bulan sabit malam gelap tidur cuaca',
    moon,
    'M21.65 14.65A10 10 0 1 1 9.35 2.35Q11.3 1.85 10.5 3.7A7.3 7.3 0 0 0 20.3 13.5Q22.15 12.7 21.65 14.65Z',
    moon),
  icon('globe', 'system', 'world network web language international internet earth bumi dunia jaringan bahasa global',
    c(12, 12, 9) + 'M3 12H21M12 3C6.5 7.5 6.5 16.5 12 21C17.5 16.5 17.5 7.5 12 3Z',
    c(12, 12, 10) + 'M11 4.6Q9 7.2 8.8 11H15.2Q15 7.2 13 4.6Q12 3.4 11 4.6ZM8.8 13Q9 16.8 11 19.4Q12 20.6 13 19.4Q15 16.8 15.2 13ZM4 11Q4.3 7.3 8 5Q6.9 7.3 6.8 11ZM4 13H6.8Q6.9 16.7 8 19Q4.3 16.7 4 13ZM20 11H17.2Q17.1 7.3 16 5Q19.7 7.3 20 11ZM20 13Q19.7 16.7 16 19Q17.1 16.7 17.2 13Z',
    c(12, 12, 9) + 'M12 3C6.5 7.5 6.5 16.5 12 21C17.5 16.5 17.5 7.5 12 3Z'),
  icon('shield', 'system', 'protect security guard safe defense privacy lindungi perisai keamanan pertahanan privasi',
    shield + 'M12 7V16.5',
    'M11.5 1.7Q12 1.4 12.5 1.7Q15.9 3.8 20.2 4.5Q21 4.6 21 5.5V10Q21 18.2 12.5 22.35Q12 22.6 11.5 22.35Q3 18.2 3 10V5.5Q3 4.6 3.8 4.5Q8.1 3.8 11.5 1.7Z',
    'M12 2.5Q15.2 4.6 20 5.5V10Q20 17.6 12 21.5Z'),
  icon('lock', 'system', 'password secure privacy closed padlock private gembok kunci keamanan sandi terkunci',
    lockBody + 'M7.5 10V7A4.5 4.5 0 0 1 16.5 7V10M12 15V17',
    [lockFill, 'M6.25 10V7A5.75 5.75 0 0 1 17.75 7V10H15.25V7A3.25 3.25 0 0 0 8.75 7V10Z'],
    lockBody, keyhole),
  icon('unlock', 'system', 'password access open padlock security public buka gembok akses sandi terbuka',
    lockBody + 'M7.5 10V7A4.5 4.5 0 0 1 16.5 6M12 15V17',
    [lockFill, 'M6.25 10V7A5.75 5.75 0 0 1 17.6 5.7A1.25 1.25 0 0 1 15.2 6.3A3.25 3.25 0 0 0 8.75 7V10Z'],
    lockBody, keyhole),
  icon('key', 'system', 'secret access secure password token authentication kunci akses sandi rahasia otentikasi',
    key,
    'M7.65 11A7.2 7.2 0 1 1 13 16.35L11.1 18.25Q10.8 18.5 10.3 18.5H9.5V19.6Q9.5 20 9.1 20.4L7.8 21.7Q7.5 22 7 22H3Q2 22 2 21V17Q2 16.55 2.4 16.2Z' + c(16.25, 7.75, 1.75),
    key, c(16.25, 7.75, 1.4)),
  icon('fingerprint', 'system', 'biometrics identity touch login scan security id authentication sidik jari biometrik pindai masuk',
    'M3 12A9 9 0 0 1 21 12V14.5M6 17Q7 15 7 12A5 5 0 0 1 17 12Q17 16 15.5 20M12 11.5Q12 17 9.5 20.5M19.5 19L20 18',
    'M2 12A10 10 0 0 1 22 12V14.5A1 1 0 0 1 20 14.5V12A8 8 0 0 0 4 12A1 1 0 0 1 2 12ZM5 16.6Q6 14.5 6 12A6 6 0 0 1 18 12Q18 16.5 16.5 20.4A1 1 0 0 1 14.5 19.6Q16 15.9 16 12A4 4 0 0 0 8 12Q8 15 7 17.4A1.08 1.08 0 0 1 5 16.6ZM11 11.5Q11 16.8 8.65 19.9A1.04 1.04 0 0 0 10.35 21.1Q13 17.5 13 11.5A1 1 0 0 0 11 11.5ZM18.55 18.7L19.05 17.7A1 1 0 0 1 20.95 18.3L20.45 19.3A1 1 0 0 1 18.55 18.7Z',
    c(12, 12, 9)),
];
