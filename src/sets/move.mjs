import { c, r, icon } from '../draw.mjs';

// For the directional family, keep the same optical weight at every angle.
// These masters use absolute coordinate pairs (M, L, Q, C) about (12, 12).
function turn(d, quarters = 0, mirror = false) {
  return d.replace(/([\d.]+) ([\d.]+)/g, (_, a, b) => {
    let x = mirror ? 24 - +a : +a, y = +b;
    for (let i = 0; i < quarters; i++) [x, y] = [24 - y, x];
    return `${+x.toFixed(2)} ${+y.toFixed(2)}`;
  });
}

const arrow = [
  'M3 12L20.75 12M14.25 5.25L20.5 11.5Q21 12 20.5 12.5L14.25 18.75',
  'M4.2 10.4L16.1 10.4L12.1 6.4C10.57 4.87 12.84 2.6 14.37 4.13L21.02 10.78Q22.24 12 21.02 13.22L14.37 19.87C12.84 21.4 10.57 19.13 12.1 17.6L16.1 13.6L4.2 13.6C2.05 13.6 2.05 10.4 4.2 10.4Z',
  'M14.25 5.25L21 12L14.25 18.75Q13.5 19.5 13.5 18.4L13.5 5.6Q13.5 4.5 14.25 5.25Z',
];
const chevron = [
  'M8.5 5.25L14.55 11.3Q15.25 12 14.55 12.7L8.5 18.75',
  'M7.3 6.6C5.6 4.9 8.1 2.4 9.8 4.1L16.25 10.55Q17.7 12 16.25 13.45L9.8 19.9C8.1 21.6 5.6 19.1 7.3 17.4L12.7 12Z',
  'M8.5 5.25L15.25 12L8.5 18.75Q7.5 19.75 7.5 18L7.5 6Q7.5 4.25 8.5 5.25Z',
];
const directions = [
  ['left', 'left back previous return kiri kembali sebelumnya mundur', 2],
  ['right', 'right forward next continue kanan berikutnya lanjut maju', 0],
  ['up', 'up ascend top atas naik awal', 3],
  ['down', 'down descend bottom bawah turun akhir', 1],
];
function point(prefix, tags, paths) {
  return directions.map(([name, keywords, q]) =>
    icon(`${prefix}-${name}`, 'navigation', `${tags} ${keywords}`, ...paths.map(d => turn(d, q))));
}
const corners = d => [0, 1, 2, 3].map(q => turn(d, q)).join('');
const pair = d => d + turn(d, 2);

const rotate = [
  'M20.5 10.25C19.65 6.05 16.4 3.5 12 3.5C7.3 3.5 3.5 7.3 3.5 12C3.5 16.7 7.3 20.5 12 20.5C15.5 20.5 18.3 18.65 19.75 15.5M20.5 5.25L20.5 10.25L15.5 10.25',
  'M19.25 5.55L19.25 4.25C19.25 2.52 21.9 2.52 21.9 4.25L21.9 10Q21.9 11.5 20.4 11.5L14.8 11.5C13 11.5 13 8.8 14.8 8.8L17.98 8.8C16.92 6.6 14.75 5.15 12 5.15C8.22 5.15 5.15 8.22 5.15 12C5.15 15.78 8.22 18.85 12 18.85C14.85 18.85 17.04 17.28 18.16 14.93C19 13.15 21.87 14.3 20.96 16.29C19.43 19.64 16.03 21.88 12 21.88C6.55 21.88 2.12 17.45 2.12 12C2.12 6.55 6.55 2.12 12 2.12C14.96 2.12 17.43 3.34 19.25 5.55Z',
  'M12 12L12 3.5C7.3 3.5 3.5 7.3 3.5 12C3.5 16.7 7.3 20.5 12 20.5C16.7 20.5 20.5 16.7 20.5 12Z',
];
const map = 'M3 7.15Q3 5.95 4.1 5.5L9 3.5L15 6L19.65 4.05Q21 3.5 21 5V16.85Q21 18.05 19.9 18.5L15 20.5L9 18L4.35 19.95Q3 20.5 3 19Z';
const needle = 'M20.55 4.8L14.3 20Q13.72 21.45 12.96 20.05L10.1 14.75Q9.9 14.25 9.25 13.9L3.95 11.04Q2.55 10.28 4 9.7L19.2 3.45Q21.5 2.5 20.55 4.8Z';

// Commerce silhouettes. Reuse the same edges in the tinted areas.
const bag = 'M4.35 9.2Q4.55 7 6.85 7H17.15Q19.45 7 19.65 9.2L20.6 17.55Q20.95 21 17.4 21H6.6Q3.05 21 3.4 17.55Z';
const awning = 'M3 8.5L4.75 4.2Q5.2 3.2 6.45 3.2H17.55Q18.8 3.2 19.25 4.2L21 8.5C21 12.55 15 12.55 15 8.5C15 12.55 9 12.55 9 8.5C9 12.55 3 12.55 3 8.5Z';
const slip = 'M4.5 20V6Q4.5 3 7.5 3H16.5Q19.5 3 19.5 6V20Q19.5 21.7 18.15 20.7L15.7 18.9L12.65 21Q12 21.5 11.35 21L8.3 18.9L5.85 20.7Q4.5 21.7 4.5 20Z';
const pass = 'M21 9.4C17.7 9.4 17.7 14.6 21 14.6V17Q21 19.5 18.5 19.5H5.5Q3 19.5 3 17V14.6C6.3 14.6 6.3 9.4 3 9.4V7Q3 4.5 5.5 4.5H18.5Q21 4.5 21 7Z';
const label = 'M3 6Q3 3 6 3H11.6Q13.05 3 14.05 4L20.25 10.2Q22.35 12.3 20.25 14.4L14.4 20.25Q12.3 22.35 10.2 20.25L4 14.05Q3 13.05 3 11.6Z';
const parcel = 'M3.5 8.2Q3.5 6.75 4.8 6.1L10.7 3.15Q12 2.5 13.3 3.15L19.2 6.1Q20.5 6.75 20.5 8.2V15.8Q20.5 17.25 19.2 17.9L13.3 20.85Q12 21.5 10.7 20.85L4.8 17.9Q3.5 17.25 3.5 15.8Z';
const truckCab = 'M14 8H16.9Q18 8 18.6 9.1L20.6 12.35Q21 13 21 14V16Q21 17.5 19.75 17.5H19.25';
const pie = 'M10 3.5A8.8 8.8 0 1 0 20.5 14H11.2Q10 14 10 12.8Z';
const wedge = 'M13.75 2.75A8.6 8.6 0 0 1 21.25 10.25H14.75Q13.75 10.25 13.75 9.25Z';
const bars = [r(3, 11, 4, 10, 1.5), r(10, 3, 4, 18, 1.5), r(17, 7, 4, 14, 1.5)];
const ribbon = 'M6.75 13.4L4.6 20.35Q4.35 21.5 5.35 21L8 19.7L9.7 21.45Q10.5 22.15 10.7 21L12 15.9L13.3 21Q13.5 22.15 14.3 21.45L16 19.7L18.65 21Q19.65 21.5 19.4 20.35L17.25 13.4';

export default [
  ...point('arrow', 'arrow direction panah arah', arrow),
  icon('arrow-up-right', 'navigation', 'arrow northeast diagonal external open panah kanan atas serong keluar',
    'M5.5 18.5L18.5 5.5M7.75 5.5H17.6Q18.5 5.5 18.5 6.4V16.25',
    'M7.5 3.9H18.15Q20.1 3.9 20.1 5.85V16.5C20.1 18.6 16.9 18.6 16.9 16.5V9.4L6.65 19.65C5.1 21.2 2.8 18.9 4.35 17.35L14.6 7.1H7.5C5.4 7.1 5.4 3.9 7.5 3.9Z',
    'M7.75 5.5H18.5V16.25L7.75 5.5Z'),
  ...point('chevron', 'chevron caret dropdown menu panah arah', chevron),
  icon('expand', 'navigation', 'maximize fullscreen enlarge resize perbesar layar penuh luas',
    corners('M3 9L3 5Q3 3 5 3L9 3'),
    corners('M2 9L2 5.5Q2 2 5.5 2L9 2C10.8 2 10.8 4.8 9 4.8L6 4.8Q4.8 4.8 4.8 6L4.8 9C4.8 10.8 2 10.8 2 9Z'),
    corners('M3 9L3 5Q3 3 5 3L9 3Z')),
  icon('minimize', 'navigation', 'collapse shrink restore resize exit fullscreen perkecil kecilkan layar ciutkan',
    corners('M3 9L7 9Q9 9 9 7L9 3'),
    corners('M2.95 10.3C1.15 10.3 1.15 7.5 2.95 7.5L6.45 7.5Q7.5 7.5 7.5 6.45L7.5 2.95C7.5 1.15 10.3 1.15 10.3 2.95L10.3 6.8Q10.3 10.3 6.8 10.3Z'),
    corners('M3 9L7 9Q9 9 9 7L9 3Z')),
  icon('external-link', 'navigation', 'link share popout open new tab keluar buka tautan bagikan tab baru',
    'M10 5H7Q3 5 3 9V17Q3 21 7 21H15Q19 21 19 17V14M11 13L21 3M14.5 3H21V9.5',
    ['M11.75 4.5L8.5 4.5Q2.2 4.5 2.2 10.8V16Q2.2 21.8 8 21.8H14Q19.5 21.8 19.5 16.3V12.25L16.45 12.25L13.6 15.1C10.35 18.35 5.65 13.65 8.9 10.4L11.75 7.55Z',
      'M15.2 2H20.3Q22 2 22 3.7V8.8C22 10.55 19.4 10.55 19.4 8.8V6.8L11.95 14.25C10.5 15.7 8.3 13.5 9.75 12.05L17.2 4.6H15.2C13.45 4.6 13.45 2 15.2 2Z'],
    'M10 5H7Q3 5 3 9V17Q3 21 7 21H15Q19 21 19 17V14L14 14Q10 14 10 10Z'),
  icon('refresh', 'navigation', 'sync reload update cycle repeat ulang segarkan muat perbarui sinkron',
    pair('M3.5 9.25C4.6 5.95 7.8 3.25 12 3.25C15.9 3.25 19.1 5.45 20.5 9.25M20.5 4.75L20.5 9.25L16 9.25'),
    pair('M18.95 4.85L18.95 4.2C18.95 2.4 21.8 2.4 21.8 4.2L21.8 9.25Q21.8 10.65 20.4 10.65L15.4 10.65C13.6 10.65 13.6 7.95 15.4 7.95L17.7 7.95C16.35 6 14.45 4.95 12 4.95C8.55 4.95 6 6.96 4.85 9.74C4.14 11.47 1.44 10.5 2.13 8.68C3.65 4.75 7.4 2 12 2C14.73 2 17.21 3.05 18.95 4.85Z'),
    pair('M3.5 9.25C4.6 5.95 7.8 3.25 12 3.25C15.9 3.25 19.1 5.45 20.5 9.25Z')),
  icon('swap', 'navigation', 'exchange transfer switch reverse horizontal tukar pindah ganti arah alih',
    pair('M3 7.5L21 7.5M17.5 4L21 7.5L17.5 11'),
    pair('M3.65 6L17.25 6L16.15 4.9C14.9 3.65 16.75 1.8 18 3.05L21.46 6.51Q22.45 7.5 21.46 8.49L18 11.95C16.75 13.2 14.9 11.35 16.15 10.1L17.25 9L3.65 9C1.65 9 1.65 6 3.65 6Z'),
    pair('M17.5 4L21 7.5L17.5 11L3 7.5Z')),
  icon('rotate-left', 'navigation', 'counterclockwise undo restore left putar kiri batal urungkan kembali', ...rotate.map(d => turn(d, 0, true))),
  icon('rotate-right', 'navigation', 'clockwise redo rotate right putar kanan ulang lakukan lagi', ...rotate),
  icon('map', 'navigation', 'atlas travel directions location peta denah lokasi perjalanan petunjuk',
    map + 'M9 3.5V18M15 6V20.5',
    'M2.15 7Q2.15 5.35 3.75 4.7L8 2.95V18.65L3.75 20.55Q2.15 21.25 2.15 19.4ZM9.9 2.95L14.1 4.7V21.05L9.9 19.3ZM16 5.35L20.25 3.45Q21.85 2.75 21.85 4.6V17Q21.85 18.65 20.25 19.3L16 21.05Z',
    'M9 3.5L15 6V20.5L9 18Z'),
  icon('navigation', 'navigation', 'locator pointer position gps current location direction navigasi posisi lokasi saya arah',
    needle, 'M21.65 4.45L14.95 20.8Q13.95 23.05 12.7 20.95L9.4 15L3.05 11.3Q.95 10.05 3.2 9.05L19.55 2.35Q23.2 .8 21.65 4.45Z',
    'M20.55 3.45L10 14.25L12.96 20.05Q13.72 21.45 14.3 20Z'),
  icon('compass', 'navigation', 'direction orientation discover explore travel north kompas utara arah jelajah',
    c(12,12,9)+'M16.5 7.5L14 14L7.5 16.5L10 10Z',
    [c(12,12,10)+'M17.9 6.1L14.65 14.65L6.1 17.9L9.35 9.35Z','M16.1 7.9L11 10.9L13.1 13Z'],
    c(12,12,9)+'M16.5 7.5L14 14L7.5 16.5L10 10Z'),
  icon('route', 'navigation', 'path trip journey itinerary distance directions rute jalur perjalanan tujuan jarak',
    c(5.5,5.5,2.5)+c(18.5,18.5,2.5)+'M8 5.5H17.5C21.9 5.5 21.9 12 17.5 12H6.5C2.1 12 2.1 18.5 6.5 18.5H16',
    [c(5.5,5.5,3.5)+c(5.5,5.5,1.24)+c(18.5,18.5,3.5)+c(18.5,18.5,1.24),
      'M8.5 4.2H17.4C23.46 4.2 23.46 13.3 17.4 13.3H6.6C4 13.3 4 17.2 6.6 17.2H15.5V19.8H6.6C.54 19.8 .54 10.7 6.6 10.7H17.4C20 10.7 20 6.8 17.4 6.8H8.5Z'],
    c(5.5,5.5,2.5)+c(18.5,18.5,2.5)),

  icon('shopping-bag', 'commerce', 'bag purchase retail order store belanja tas toko pesanan beli',
    bag+'M8.5 10V6.5C8.5 1.7 15.5 1.7 15.5 6.5V10',
    'M7.2 6C7.2 .55 16.8 .55 16.8 6H17.5Q20.25 6 20.6 9L21.55 17.45Q22.1 21.75 17.7 21.75H6.3Q1.9 21.75 2.45 17.45L3.4 9Q3.75 6 6.5 6ZM9.45 6H14.55C14.55 3.1 9.45 3.1 9.45 6Z'+r(7.2,7.9,2.25,3.6,1.1)+r(14.55,7.9,2.25,3.6,1.1),
    bag),
  icon('cart', 'commerce', 'shopping trolley basket ecommerce checkout keranjang troli belanja beli',
    'M2.75 3.5H4.4Q5.55 3.5 5.8 4.7L7.9 14.3Q8.2 15.5 9.6 15.5H17.9Q19.3 15.5 19.65 14.1L21.2 8.1Q21.5 7 20.25 7H6.3',
    ['M3 2.5H4.55Q6.55 2.5 6.95 4.6L7.25 6H20.35Q22.7 6 22.15 8.2L20.45 14.65Q19.9 16.6 17.85 16.6H9.5Q7.3 16.6 6.85 14.5L4.7 4.7H3C1.5 4.7 1.5 2.5 3 2.5Z', c(9.25,20,1.85)+c(17.9,20,1.85)],
    'M6.3 7H20.25Q21.5 7 21.2 8.1L19.65 14.1Q19.3 15.5 17.9 15.5H9.6Q8.2 15.5 7.9 14.3Z',
    c(9.25,19.75,1.45)+c(17.9,19.75,1.45)),
  icon('store', 'commerce', 'storefront shop building marketplace retail market toko pasar kios kedai jual',
    awning+'M4.5 11.2V18Q4.5 21 7.5 21H16.5Q19.5 21 19.5 18V11.2M9.5 21V16Q9.5 15 10.5 15H13.5Q14.5 15 14.5 16V21',
    'M2 8.45L4 3.6Q4.6 2.2 6.3 2.2H17.7Q19.4 2.2 20 3.6L22 8.45Q22 11 19.4 11Q16.8 11 16.8 8.5C16.8 7.5 15.2 7.5 15.2 8.5C15.2 11.95 8.8 11.95 8.8 8.5C8.8 7.5 7.2 7.5 7.2 8.5Q7.2 11 4.6 11Q2 11 2 8.45ZM3.75 12.6Q6 13.1 8 11.45Q12 14.2 16 11.45Q18 13.1 20.25 12.6V18Q20.25 21.8 16.45 21.8H14.5V16.6Q14.5 15 12.9 15H11.1Q9.5 15 9.5 16.6V21.8H7.55Q3.75 21.8 3.75 18Z',
    awning+'M9.5 21V16Q9.5 15 10.5 15H13.5Q14.5 15 14.5 16V21Z'),
  icon('wallet', 'commerce', 'cash balance purse payment money finance dompet saldo pembayaran uang',
    'M3 8V17Q3 20.5 6.5 20.5H17Q20 20.5 20 17.5V16.5M20 11.5V10.5Q20 7.5 17 7.5H4.7C2.5 7.5 2.8 5.1 4.8 4.8L14.7 3.2Q17 2.8 17 5V7.5M21 11.5H16.5C13.1 11.5 13.1 16.5 16.5 16.5H21Z',
    ['M2.1 7Q2.1 4.3 5.15 3.8L14.6 2.15Q17.95 1.6 17.95 5V6.5H16V4.9Q16 4 15 4.2L5.2 5.95Q4 6.2 5.25 6.8H17.2Q20.85 6.8 20.85 10.25H16.6C11.3 10.25 11.3 17.8 16.6 17.8H20.85Q20.85 21.4 17.15 21.4H6Q2.1 21.4 2.1 17.45Z',
      'M22 12.05H16.65C13.95 12.05 13.95 16 16.65 16H22Z'+c(16.85,14,0.85)],
    'M3 8V17Q3 20.5 6.5 20.5H17Q20 20.5 20 17.5V16.5H16.5C13.1 16.5 13.1 11.5 16.5 11.5H20V10.5Q20 7.5 17 7.5H3Z'),
  icon('credit-card', 'commerce', 'payment debit visa bank money finance kartu kredit debit bayar pembayaran',
    r(2.75,5,18.5,14,3.25)+'M2.75 10H21.25M6.5 15.5H10.5',
    'M1.85 9Q1.85 4.1 6.25 4.1H17.75Q22.15 4.1 22.15 9ZM1.85 11.2H22.15V15.6Q22.15 19.9 17.85 19.9H6.15Q1.85 19.9 1.85 15.6Z'+r(5.5,14.4,6.1,2.1,1.05),
    'M2.75 10V8.25Q2.75 5 6 5H18Q21.25 5 21.25 8.25V10Z'),
  icon('bank', 'commerce', 'institution landmark government finance savings museum building bank lembaga tabungan gedung pilar',
    'M3.5 9Q2.1 9 3.3 8.25L11 3.5Q12 2.85 13 3.5L20.7 8.25Q21.9 9 20.5 9ZM6 12.5V17M12 12.5V17M18 12.5V17M3 20.5H21',
    ['M3.3 10Q.6 10 2.65 8.15L10.7 2.85Q12 2.05 13.3 2.85L21.35 8.15Q23.4 10 20.7 10Z'+c(12,6.8,1.2),
      r(4.15,11.6,3.45,6.1,0.85)+r(10.25,11.6,3.5,6.1,0.85)+r(16.4,11.6,3.45,6.1,0.85)+r(2.05,19.2,19.9,2.6,1.3)],
    'M3 9L12 3L21 9Z'),
  icon('receipt', 'commerce', 'invoice check bill order transaction payment struk nota tagihan bukti transaksi bayar',
    slip+'M8.5 8H15.5M8.5 12.5H12.5',
    'M3.65 20.35V6Q3.65 2 7.65 2H16.35Q20.35 2 20.35 6V20.35Q20.35 22.75 18.35 21.6L15.65 19.95L13.05 21.65Q12 22.3 10.95 21.65L8.35 19.95L5.65 21.6Q3.65 22.75 3.65 20.35Z'+r(7.45,7,9.1,2,1)+r(7.45,11.5,6,2,1),
    'M4.5 16H19.5V20Q19.5 21.7 18.15 20.7L15.7 18.9L12.65 21Q12 21.5 11.35 21L8.3 18.9L5.85 20.7Q4.5 21.7 4.5 20Z'),
  icon('ticket', 'commerce', 'coupon voucher pass admission event promo discount tiket kupon diskon masuk acara',
    pass+'M14 4.5V7.1M14 11V13M14 16.9V19.5',
    'M22 9.1C18 9.1 18 14.9 22 14.9V17Q22 20.5 18.5 20.5H15V17C15 15.7 13 15.7 13 17V20.5H5.5Q2 20.5 2 17V14.9C6 14.9 6 9.1 2 9.1V7Q2 3.5 5.5 3.5H13V7C13 8.3 15 8.3 15 7V3.5H18.5Q22 3.5 22 7Z'+r(13,10,2,4,1),
    'M14 4.5H18.5Q21 4.5 21 7V9.4C17.7 9.4 17.7 14.6 21 14.6V17Q21 19.5 18.5 19.5H14Z'),
  icon('tag', 'commerce', 'price label sale discount deal mark harga jual diskon penanda label',
    label+c(8.25,8.25,1.5),
    'M2 6Q2 2 6 2H11.3Q13.5 2 14.85 3.35L20.9 9.4Q23.7 12.2 20.9 15L15 20.9Q12.2 23.7 9.4 20.9L3.35 14.85Q2 13.5 2 11.3Z'+c(8.25,8.25,2.15),
    'M7 17.05L17.05 7L20.25 10.2Q22.35 12.3 20.25 14.4L14.4 20.25Q12.3 22.35 10.2 20.25Z'),
  icon('gift', 'commerce', 'box surprise prize present reward birthday hadiah kado kejutan ulang tahun bonus',
    r(3,8,18,4.75,1.25)+'M4.5 12.75V18Q4.5 21 7.5 21H16.5Q19.5 21 19.5 18V12.75M12 8V21M12 8C12 1 5.5 2 6.5 5.75Q7.2 8 12 8C12 1 18.5 2 17.5 5.75Q16.8 8 12 8Z',
    ['M3.65 14.1H10.95V21.95H7.25Q3.65 21.95 3.65 18.35ZM13.05 14.1H20.35V18.35Q20.35 21.95 16.75 21.95H13.05Z',
      'M3.5 12.35Q2 12.35 2 10.85V8.7Q2 7.15 3.55 7.15H6.15C3.2 1.85 10 .45 12 4.45C14 .45 20.8 1.85 17.85 7.15H20.45Q22 7.15 22 8.7V10.85Q22 12.35 20.5 12.35H13.05V8.25H10.95V12.35ZM10.8 7.15C10 2.75 4.55 4.45 8.75 7.15ZM13.2 7.15C14 2.75 19.45 4.45 15.25 7.15Z'],
    'M4.5 12.75V18Q4.5 21 7.5 21H16.5Q19.5 21 19.5 18V12.75Z'),
  icon('package', 'commerce', 'box shipment delivery parcel cube shipping inventory paket kotak kiriman pengiriman barang',
    parcel+'M4 7L12 11L20 7M12 11V21M7.75 4.75L16.25 9',
    'M4 5.85L10.55 2.5Q12 1.75 13.45 2.5L20 5.85L12 9.95ZM2.5 7.35L11.05 11.7V21.75L4.15 18.25Q2.5 17.45 2.5 15.75ZM21.5 7.35L12.95 11.7V21.75L19.85 18.25Q21.5 17.45 21.5 15.75Z',
    'M12 11L20.2 6.9L20.5 8.2V15.8Q20.5 17.25 19.2 17.9L13.3 20.85L12 21Z'),
  icon('truck', 'commerce', 'delivery shipping logistics vehicle transport truk pengiriman ekspedisi kendaraan',
    'M4.75 17.5H4.25Q2.5 17.5 2.5 15.75V7Q2.5 4.5 5 4.5H11.5Q14 4.5 14 7V17.5H9.25M14 17.5H14.75'+truckCab+'M14 13H20.8'+c(7,17.8,2.25)+c(17,17.8,2.25),
    ['M2 15.5V7Q2 3.5 5.5 3.5H11Q14.5 3.5 14.5 7H17Q18.8 7 19.6 8.35L21.6 11.9Q22 12.6 22 13.6V16.45Q22 18.5 20.5 18.5H20.35C20.85 12.6 13.15 12.6 13.65 18.5H10.35C10.85 12.6 3.15 12.6 3.65 18.5Q2 18.5 2 15.5ZM14.5 9.1V12.5H19.6L17.65 9.1Z',
      c(7,18.15,2.2)+c(17,18.15,2.2)],
    'M4.75 17.5H4.25Q2.5 17.5 2.5 15.75V7Q2.5 4.5 5 4.5H11.5Q14 4.5 14 7V17.5H9.25A2.3 2.3 0 0 0 4.75 17.5Z'),
  icon('briefcase', 'commerce', 'business work office job suitcase portfolio bisnis kerja kantor tas koper pekerjaan',
    r(3,6.5,18,14,3)+'M8.5 6.5V5Q8.5 3 10.5 3H13.5Q15.5 3 15.5 5V6.5M3 11Q12 15 21 11M12 13V15',
    ['M2 10.25V9.6Q2 5.6 6 5.6H7.45Q7.45 2 10.6 2H13.4Q16.55 2 16.55 5.6H18Q22 5.6 22 9.6V10.25Q12 14.25 2 10.25ZM9.6 5.6H14.4Q14.4 4 13 4H11Q9.6 4 9.6 5.6Z',
      'M2 12.45Q6 14.15 10.85 14.3V15.5C10.85 17.1 13.15 17.1 13.15 15.5V14.3Q18 14.15 22 12.45V17.4Q22 21.4 18 21.4H6Q2 21.4 2 17.4Z'],
    'M3 11Q12 15 21 11V17.5Q21 20.5 18 20.5H6Q3 20.5 3 17.5Z'),
  icon('chart-bar', 'commerce', 'graph analytics statistics data histogram report grafik batang analisis statistik laporan',
    bars.join(''), r(2,10,5.25,12,1.7)+r(9.35,2,5.3,20,1.7)+r(16.75,6,5.25,16,1.7), bars[1]),
  icon('chart-pie', 'commerce', 'analytics statistics graph report share diagram lingkaran grafik analisis data laporan',
    pie+wedge,
    'M10.75 2.5A9.75 9.75 0 1 0 21.5 13.25H12Q10.75 13.25 10.75 12ZM13 2A9.8 9.8 0 0 1 22 11H14.2Q13 11 13 9.8Z',wedge),
  icon('trending-up', 'commerce', 'growth chart increase arrow profit finance trend naik laba tren pertumbuhan grafik',
    'M3 17.5L8.45 12.05Q9.15 11.35 9.85 12.05L12.65 14.85Q13.35 15.55 14.05 14.85L21 7.9M15.25 7.5H21V13.25',
    'M2.65 16.4L7.95 11.1Q9.15 9.9 10.35 11.1L13.3 14.05L18.65 8.7H15.1C13.4 8.7 13.4 6 15.1 6H20.65Q22 6 22 7.35V13.1C22 14.95 19.3 14.95 19.3 13.1V11.95L14.55 16.7Q13.3 17.95 12.05 16.7L9.15 13.8L4.65 18.3C3.25 19.7 1.25 17.8 2.65 16.4Z',
    'M3 17.5L9.15 11.35L13.35 15.55L21 7.9V19H3Z'),
  icon('calculator', 'commerce', 'math sum calculation accounting numbers kalkulator hitung jumlah angka akuntansi',
    r(4.5,3,15,18,3.25)+'M8.5 7.5H15.5',
    r(3.55,2,16.9,20,4)+r(7,5.5,10,3.75,1.2)+c(8,13,1.05)+c(12,13,1.05)+c(16,13,1.05)+c(8,17.25,1.05)+c(12,17.25,1.05)+c(16,17.25,1.05),
    'M4.5 10.6H19.5V17.75Q19.5 21 16.25 21H7.75Q4.5 21 4.5 17.75Z',
    c(8.25,13.4,1.05)+c(12,13.4,1.05)+c(15.75,13.4,1.05)+c(8.25,17.3,1.05)+c(12,17.3,1.05)+c(15.75,17.3,1.05)),
  icon('coins', 'commerce', 'money cash currency savings stack finance payment koin uang tabungan saldo pembayaran',
    'M4 6.75C4 2.1 20 2.1 20 6.75C20 11.4 4 11.4 4 6.75ZM4 6.75V17.25C4 21.9 20 21.9 20 17.25V6.75M4 12C4 16.65 20 16.65 20 12',
    'M3 6.1C3 1.05 21 1.05 21 6.1C21 11.15 3 11.15 3 6.1ZM3 9.7C7.35 12.65 16.65 12.65 21 9.7V12C21 17.05 3 17.05 3 12ZM3 15.6C7.35 18.55 16.65 18.55 21 15.6V17.9C21 22.95 3 22.95 3 17.9Z',
    'M4 6.75C4 2.1 20 2.1 20 6.75C20 11.4 4 11.4 4 6.75Z'),
  icon('percent', 'commerce', 'percentage discount rate tax sale price promo persen diskon pajak bunga potongan harga',
    c(7,7,3)+c(17,17,3)+'M4.5 19.5L19.5 4.5',
    c(6.75,6.75,4)+c(6.75,6.75,1.45)+c(17.25,17.25,4)+c(17.25,17.25,1.45)+'M3.1 18.9L18.9 3.1C20.25 1.75 22.25 3.75 20.9 5.1L5.1 20.9C3.75 22.25 1.75 20.25 3.1 18.9Z',
    c(7,7,3)+c(17,17,3)),
  icon('award', 'commerce', 'badge medal reward achievement certified quality prize ribbon penghargaan medali hadiah sertifikat juara',
    c(12,9.5,6.7)+c(12,9.5,2.9)+ribbon,
    c(12,9.3,7.3)+c(12,9.3,3.3)+c(12,9.3,1.6)+'M5 14.55Q7.35 17.65 11.15 18L10.3 21.45Q10 22.65 9.15 21.95L7 20.1L4.5 21.15Q2.85 21.8 3.4 20.05ZM19 14.55Q16.65 17.65 12.85 18L13.7 21.45Q14 22.65 14.85 21.95L17 20.1L19.5 21.15Q21.15 21.8 20.6 20.05Z',
    c(12,9.5,6.7)+c(12,9.5,2.9)),
];
