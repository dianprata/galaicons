import { c, r, icon } from '../draw.mjs';
import { bagArt, cartArt, walletArt, cardArt, receiptArt, ticketArt, tagShape, fullTag, trendArt } from './commerce-parts.mjs';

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
  'M3.25 12L20 12M14 5.5L19.25 10.75Q20.5 12 19.25 13.25L14 18.5',
  'M4.2 10.4L14.87 10.4Q16.1 10.4 15.23 9.53L12.1 6.4C10.45 4.75 12.72 2.48 14.37 4.13L20.35 10.11Q22.24 12 20.35 13.89L14.37 19.87C12.72 21.52 10.45 19.25 12.1 17.6L15.23 14.47Q16.1 13.6 14.87 13.6L4.2 13.6C1.88 13.6 1.88 10.4 4.2 10.4Z',
  'M14 5.5L19.25 10.75Q20.5 12 19.25 13.25L14 18.5Q13 19.5 13 18L13 6Q13 4.5 14 5.5Z',
];
const chevron = [
  'M8.5 5.25L14.13 10.88Q15.25 12 14.13 13.12L8.5 18.75',
  'M7.3 6.6C5.46 4.76 7.96 2.26 9.8 4.1L15.58 9.88Q17.87 12 15.58 14.12L9.8 19.9C7.96 21.74 5.46 19.24 7.3 17.4L11.92 12.78Q12.7 12 11.92 11.22Z',
  'M8.5 5.25L14.47 11.22Q15.25 12 14.47 12.78L8.5 18.75Q7.5 19.75 7.5 18L7.5 6Q7.5 4.25 8.5 5.25Z',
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
  'M20.5 10.25C19.58 5.71 16.75 3.5 12 3.5C6.92 3.5 3.5 6.92 3.5 12C3.5 17.08 6.92 20.5 12 20.5C15.78 20.5 18.18 18.9 19.75 15.5M20.5 5.25L20.5 9.15Q20.5 10.25 19.4 10.25L15.5 10.25',
  'M19.25 5.08L19.25 4.25C19.25 2.52 21.9 2.52 21.9 4.25L21.9 9.1Q21.9 11.5 19.5 11.5L14.8 11.5C13 11.5 13 8.8 14.8 8.8L17.1 8.8Q17.98 8.8 17.55 8.04C16.39 6.27 14.42 5.15 12 5.15C7.92 5.15 5.15 7.92 5.15 12C5.15 16.08 7.92 18.85 12 18.85C15.08 18.85 16.95 17.47 18.16 14.93C19.07 13.01 21.94 14.14 20.96 16.29C19.31 19.91 16.35 21.88 12 21.88C6.15 21.88 2.12 17.85 2.12 12C2.12 6.15 6.15 2.12 12 2.12C14.8 2.12 17.16 3.21 18.95 5.2Q19.25 5.55 19.25 5.08Z',
  'M12 10.9L12 4.6Q12 3.5 10.92 3.57C6.73 4.1 3.5 7.67 3.5 12C3.5 17.08 6.92 20.5 12 20.5C16.33 20.5 19.9 17.27 20.43 13.08Q20.5 12 19.4 12L13.1 12Q12 12 12 10.9Z',
];
const map = 'M3 7.15Q3 5.5 4.6 5.05L9 3.5L15 6L19.65 4.05Q21 3.25 21 5.75V16.85Q21 18.5 19.4 18.95L15 20.5L9 18L4.35 19.95Q3 20.75 3 18.25Z';
const needle = 'M18.75 3.25Q22 2 20.75 5.25L14.5 20Q13.5 22.5 12.25 20L10 15.75Q9.4 14.6 8.25 14L4 11.75Q1.5 10.5 4 9.5Z';
const compassPoint = 'M16.15 7.85Q15.8 10.6 14.45 13.25Q14 14 13.25 14.45Q10.6 15.8 7.85 16.15Q8.2 13.4 9.55 10.75Q10 10 10.75 9.55Q13.4 8.2 16.15 7.85Z';

// Commerce silhouettes. Reuse the same edges in the tinted areas.
const awning = 'M3 8.45L4.5 4.75Q5.1 3.2 7 3.2H17Q18.9 3.2 19.5 4.75L21 8.45C21 12.1 15 12.25 15 8.45C15 13 9 13 9 8.45C9 12.25 3 12.1 3 8.45Z';
const parcel = 'M3.5 9Q3.5 6.7 5.5 5.8L10 3.6Q12 2.6 14 3.6L18.5 5.8Q20.5 6.7 20.5 9V15Q20.5 17.25 18.5 18.2L14 20.4Q12 21.4 10 20.4L5.5 18.2Q3.5 17.25 3.5 15Z';
const truckCab = 'M14 8H16.9Q18 8 18.6 9.1L20.6 12.35Q21 13 21 14V16Q21 17.5 19.75 17.5H19.25';
const pie = 'M10 4.65Q10 3.25 8.65 3.7A9 9 0 1 0 20.3 15.35Q20.75 14 19.35 14H12Q10 14 10 12Z';
const wedge = 'M13.5 4Q13.5 2.6 14.85 3A8.9 8.9 0 0 1 21 9.15Q21.4 10.5 20 10.5H15.5Q13.5 10.5 13.5 8.5Z';
const bars = [r(3, 11, 4, 10, 2), r(10, 3, 4, 18, 2), r(17, 7, 4, 14, 2)];
const storefront = 'M4.5 11.15V16.5Q4.5 20 8 20.5Q12 21.3 16 20.5Q19.5 20 19.5 16.5V11.15';
const door = 'M9.5 20.75V17a2.5 2.5 0 0 1 5 0v3.75';
const bankRoof = 'M4 8.85Q2.2 8.6 3.75 7.55L10.25 3.45Q12 2.35 13.75 3.45L20.25 7.55Q21.8 8.6 20 8.85Q12 10.35 4 8.85Z';
const ribbon = 'M6.75 13.8L4.5 20.3Q4.15 21.5 5.25 20.95L8 19.5L9.7 21.2Q10.45 22 10.7 21L12 16.4L13.3 21Q13.55 22 14.3 21.2L16 19.5L18.75 20.95Q19.85 21.5 19.5 20.3L17.25 13.8';
export default [
  ...point('arrow', 'arrow direction panah arah', arrow),
  icon('arrow-up-right', 'navigation', 'arrow northeast diagonal external open panah kanan atas serong keluar',
    'M5.5 18.5L18.5 5.5M7.75 5.5H17.4Q18.5 5.5 18.5 6.6V16.25',
    'M4.5 17.5L14.13 7.87Q15 7 13.77 7L7.75 7C5.59 7 5.59 4 7.75 4L17.6 4Q20 4 20 6.4L20 16.25C20 18.41 17 18.41 17 16.25L17 10.23Q17 9 16.13 9.87L6.5 19.5C5.1 20.9 3.1 18.9 4.5 17.5Z',
    'M8.98 5.5L17.4 5.5Q18.5 5.5 18.5 6.6L18.5 15.02Q18.5 16.25 17.63 15.38L8.62 6.37Q7.75 5.5 8.98 5.5Z'),
  ...point('chevron', 'chevron caret dropdown menu panah arah', chevron),
  icon('expand', 'navigation', 'maximize fullscreen enlarge resize perbesar layar penuh luas',
    corners('M3 9L3 5.95Q3 3 5.95 3L9 3'),
    corners('M2 9L2 6.34Q2 2 6.34 2L9 2C10.8 2 10.8 4.8 9 4.8L6.72 4.8Q4.8 4.8 4.8 6.72L4.8 9C4.8 10.8 2 10.8 2 9Z'),
    corners('M3 8.06L3 5.95Q3 3 5.95 3L8.06 3Q9 3 8.13 3.87L3.87 8.13Q3 9 3 8.06Z')),
  icon('minimize', 'navigation', 'collapse shrink restore resize exit fullscreen perkecil kecilkan layar ciutkan',
    corners('M3 9L6.05 9Q9 9 9 6.05L9 3'),
    corners('M2.95 10.3C1.15 10.3 1.15 7.5 2.95 7.5L5.82 7.5Q7.5 7.5 7.5 5.82L7.5 2.95C7.5 1.15 10.3 1.15 10.3 2.95L10.3 5.88Q10.3 10.3 5.88 10.3Z'),
    corners('M3.94 9L6.05 9Q9 9 9 6.05L9 3.94Q9 3 8.13 3.87L3.87 8.13Q3 9 3.94 9Z')),
  icon('external-link', 'navigation', 'link share popout open new tab keluar buka tautan bagikan tab baru',
    'M10 5L7.72 5Q3 5 3 9.72L3 16.05Q3 21 7.95 21L14.28 21Q19 21 19 16.28L19 14M11 13L21 3M14.5 3L19.9 3Q21 3 21 4.1L21 9.5',
    ['M10.92 4.5L9.28 4.5Q2.2 4.5 2.2 11.58L2.2 15.05Q2.2 21.8 8.95 21.8L13.05 21.8Q19.5 21.8 19.5 15.35L19.5 13.09Q19.5 12.25 18.4 12.25L16.45 12.25L13.6 15.1C10.09 18.61 5.39 13.91 8.9 10.4L11.75 7.55L11.75 5.6Q11.75 4.5 10.92 4.5Z',
      'M15.2 2L19.35 2Q22 2 22 4.65L22 8.8C22 10.55 19.4 10.55 19.4 8.8L19.4 7.52Q19.4 6.8 18.89 7.31L11.95 14.25C10.38 15.82 8.18 13.62 9.75 12.05L16.69 5.11Q17.2 4.6 16.48 4.6L15.2 4.6C13.45 4.6 13.45 2 15.2 2Z'],
    'M9.18 5L7.72 5Q3 5 3 9.72L3 16.05Q3 21 7.95 21L14.28 21Q19 21 19 16.28L19 14.82Q19 14 18.13 14L14.95 14Q10 14 10 9.05L10 5.87Q10 5 9.18 5Z'),
  icon('refresh', 'navigation', 'sync reload update cycle repeat ulang segarkan muat perbarui sinkron',
    pair('M3.5 9.25C4.69 5.69 7.46 3.25 12 3.25C16.21 3.25 18.99 5.15 20.5 9.25M20.5 4.75L20.5 8.15Q20.5 9.25 19.4 9.25L16 9.25'),
    pair('M18.95 4.85L18.95 4.2C18.95 2.4 21.8 2.4 21.8 4.2L21.8 8.41Q21.8 10.65 19.56 10.65L15.4 10.65C13.6 10.65 13.6 7.95 15.4 7.95L16.87 7.95Q17.7 7.95 17.21 7.31C15.9 5.77 14.16 4.95 12 4.95C8.27 4.95 6.09 6.74 4.85 9.74C4.14 11.47 1.44 10.5 2.13 8.68C3.77 4.44 7.03 2 12 2C14.95 2 17.07 2.91 18.95 4.85Z'),
    pair('M3.98 8.11C5.37 5.35 8.3 3.25 12 3.25C15.5 3.25 18.44 5.03 20.02 8.14Q20.5 9.25 19.27 9.25L4.73 9.25Q3.5 9.25 3.98 8.11Z')),
  icon('swap', 'navigation', 'exchange transfer switch reverse horizontal tukar pindah ganti arah alih',
    pair('M3 7.5L21 7.5M17.5 4L20.22 6.72Q21 7.5 20.22 8.28L17.5 11'),
    pair('M3.65 6L16.69 6Q17.25 6 16.85 5.6L16.15 4.9C14.9 3.65 16.75 1.8 18 3.05L20.87 5.92Q22.45 7.5 20.87 9.08L18 11.95C16.75 13.2 14.9 11.35 16.15 10.1L16.85 9.4Q17.25 9 16.69 9L3.65 9C1.49 9 1.49 6 3.65 6Z'),
    pair('M18.28 4.78L20.22 6.72Q21 7.5 20.22 8.28L18.28 10.22Q17.5 11 16.43 10.74L4.2 7.79Q3 7.5 4.2 7.21L16.43 4.26Q17.5 4 18.28 4.78Z')),
  icon('rotate-left', 'navigation', 'counterclockwise undo restore left putar kiri batal urungkan kembali', ...rotate.map(d => turn(d, 0, true))),
  icon('rotate-right', 'navigation', 'clockwise redo rotate right putar kanan ulang lakukan lagi', ...rotate),
  icon('map', 'navigation', 'atlas travel directions location peta denah lokasi perjalanan petunjuk',
    map + 'M9 3.5V18M15 6V20.5',
    'M2.15 7Q2.15 5.35 3.75 4.7L6.86 3.42Q8 2.95 8 4.18L8 17.55Q8 18.65 7 19.1L3.75 20.55Q2.15 21.25 2.15 19.4ZM11.04 3.42L13.08 4.28Q14.1 4.7 14.1 5.8L14.1 19.82Q14.1 21.05 12.96 20.58L10.92 19.72Q9.9 19.3 9.9 18.2L9.9 4.18Q9.9 2.95 11.04 3.42ZM17 4.9L20.25 3.45Q21.85 2.75 21.85 4.6L21.85 17Q21.85 18.65 20.25 19.3L17.14 20.58Q16 21.05 16 19.82L16 6.45Q16 5.35 17 4.9Z',
    'M10.14 3.97L13.98 5.58Q15 6 15 7.1L15 19.27Q15 20.5 13.86 20.03L10.02 18.42Q9 18 9 16.9L9 4.73Q9 3.5 10.14 3.97Z'),
  icon('navigation', 'navigation', 'locator pointer position gps current location direction navigasi posisi lokasi saya arah',
    needle, 'M18.5 2Q23 0.5 22 5L15.25 20.5Q13.5 24 11.75 20.75L9.25 16Q9 15.5 8 14.75L3.25 12.25Q0 10.5 3.5 8.75Z',
    'M20.5 3.5L9.75 14.5L12.25 20Q13.5 22.5 14.5 20L20.75 5.25Q21 4 20.5 3.5Z'),
  icon('compass', 'navigation', 'direction orientation discover explore travel north kompas utara arah jelajah',
    c(12,12,9.25) + compassPoint,
    c(12,12,10) + 'M16.45 6.45Q17.75 6.25 17.55 7.55Q16.6 11.8 15.2 14Q14.75 14.75 14 15.2Q11.8 16.6 7.55 17.55Q6.25 17.75 6.45 16.45Q7.4 12.2 8.8 10Q9.25 9.25 10 8.8Q12.2 7.4 16.45 6.45Z' + c(12,12,1.35),
    c(12,12,9.25) + compassPoint),
  icon('route', 'navigation', 'path trip journey itinerary distance directions rute jalur perjalanan tujuan jarak',
    c(5.5,5.5,2.75)+c(18.5,18.5,2.75)+'M8 5.5L17.5 5.5C22.25 5.5 22.25 12 17.5 12L6.5 12C1.75 12 1.75 18.5 6.5 18.5L16 18.5',
    [c(5.5,5.5,3.75)+c(5.5,5.5,1.375)+c(18.5,18.5,3.75)+c(18.5,18.5,1.375),
      'M9.44 4.2L17.4 4.2C23.86 4.2 23.86 13.3 17.4 13.3L6.6 13.3C3.79 13.3 3.79 17.2 6.6 17.2L14.56 17.2Q15.5 17.2 15.5 18.14L15.5 18.86Q15.5 19.8 14.56 19.8L6.6 19.8C0.14 19.8 0.14 10.7 6.6 10.7L17.4 10.7C20.21 10.7 20.21 6.8 17.4 6.8L9.44 6.8Q8.5 6.8 8.5 5.86L8.5 5.14Q8.5 4.2 9.44 4.2Z'],
    c(5.5,5.5,2.75)+c(18.5,18.5,2.75)),

  icon('shopping-bag', 'commerce', 'bag purchase retail order store belanja tas toko pesanan beli',
    ...bagArt('M8 12.5C8.9 17.25 15.1 17.25 16 12.5',
      'M7 12.7C6.75 11.4 8.75 11 9 12.3C9.7 16 14.3 16 15 12.3C15.25 11 17.25 11.4 17 12.7C15.85 18.65 8.15 18.65 7 12.7Z')),
  icon('cart', 'commerce', 'shopping trolley basket ecommerce checkout keranjang troli belanja beli',
    ...cartArt()),
  icon('store', 'commerce', 'storefront shop building marketplace retail market toko pasar kios kedai jual',
    awning + storefront + door,
    ['M2.1 8.3L3.6 4.35Q4.3 2.25 7 2.25H17Q19.7 2.25 20.4 4.35L21.9 8.3C21.9 11.65 16.65 11.8 16.65 8.8C16.65 7.6 14.85 7.6 14.85 8.8C14.85 12.4 9.15 12.4 9.15 8.8C9.15 7.6 7.35 7.6 7.35 8.8C7.35 11.8 2.1 11.65 2.1 8.3Z',
      'M3.5 12.5Q5.8 13.15 7.9 11.8Q12 14.7 16.1 11.8Q18.2 13.15 20.5 12.5V16.5Q20.5 21 16.5 21.5L14.5 21.75V17.7a2.5 2.5 0 0 0-5 0v4.05L7.5 21.5Q3.5 21 3.5 16.5Z'],
    awning + door + 'Z'),
  icon('wallet', 'commerce', 'cash balance purse payment money finance dompet saldo pembayaran uang',
    ...walletArt('M21 11.5H16.5A2.5 2.5 0 0 0 16.5 16.5H21',
      'M19.25 11.6H16.5C13.25 11.6 13.25 16.4 16.5 16.4H19.25Q20.25 16.4 20.25 15.4V12.6Q20.25 11.6 19.25 11.6Z' + c(16.75,14,.875))),
  icon('credit-card', 'commerce', 'payment debit visa bank money finance kartu kredit debit bayar pembayaran',
    ...cardArt('M6.5 15H11', r(5.5,14,6.5,2,1))),
  icon('bank', 'commerce', 'institution landmark government finance savings museum building bank lembaga tabungan gedung pilar',
    bankRoof + 'M6 12.5V16.75M12 13V17M18 12.5V16.75M3.5 20Q12 21.75 20.5 20',
    ['M3 9.5Q.75 9 2.8 7.35L10.4 2.45Q12 1.35 13.6 2.45L21.2 7.35Q23.25 9 21 9.5Q12 11.25 3 9.5Z' + c(12,6.625,1.5),
      r(4.25,11.5,3.5,6,1.75) + r(10.25,12,3.5,6,1.75) + r(16.25,11.5,3.5,6,1.75),
      'M3.5 19Q12 20.75 20.5 19C22.2 18.7 22.5 21 21 21.25Q12 23 3 21.25C1.5 21 1.8 18.7 3.5 19Z'],
    bankRoof),
  icon('receipt', 'commerce', 'invoice check bill order transaction payment struk nota tagihan bukti transaksi bayar',
    ...receiptArt('M8.5 13.25H12.5', r(7.5,12.25,6,2,1))),
  icon('ticket', 'commerce', 'coupon voucher pass admission event promo discount tiket kupon diskon masuk acara',
    ...ticketArt(14)),
  icon('tag', 'commerce', 'price label sale discount deal mark harga jual diskon penanda label',
    tagShape + c(8,8,1.75), fullTag + c(8,8,2.5), tagShape + c(8,8,1.75)),
  icon('gift', 'commerce', 'box surprise prize present reward birthday hadiah kado kejutan ulang tahun bonus',
    'M5 8H19Q21 8 21 10V10.5Q21 12 19.5 12.3Q12 14.4 4.5 12.3Q3 12 3 10.5V10Q3 8 5 8Z' +
      'M4.5 12.3V17.5Q4.5 21 8 21H16Q19.5 21 19.5 17.5V12.3M12 8V21' +
      'M12 8C11.25 .25 4 2.45 6.6 6.1Q8 8 12 8C12.75 .25 20 2.45 17.4 6.1Q16 8 12 8Z',
    ['M3.6 13.9Q7.25 15 10.95 15.1V22H8Q3.6 22 3.6 17.5ZM20.4 13.9Q16.75 15 13.05 15.1V22H16Q20.4 22 20.4 17.5Z',
      'M4 11.85Q2 11.35 2 10Q2 7 4.75 7H5.95C2.35 2.65 8.85 -.45 12 4.5C15.15 -.45 21.65 2.65 18.05 7H19.25Q22 7 22 10Q22 11.35 20 11.85Q16.55 12.9 13.05 13V8.5H10.95V13Q7.45 12.9 4 11.85Z' +
      'M10.65 7C9.6 1.75 4.2 5.1 10.65 7ZM13.35 7C14.4 1.75 19.8 5.1 13.35 7Z'],
    'M4.5 12.3Q12 14.4 19.5 12.3V17.5Q19.5 21 16 21H8Q4.5 21 4.5 17.5Z'),
  icon('package', 'commerce', 'box shipment delivery parcel cube shipping inventory paket kotak kiriman pengiriman barang',
    parcel + 'M4 7.35L10.1 10.2Q12 11.1 13.9 10.2L20 7.35M12 10.65V20.9M8 4.6L16 9.2',
    'M4 6L10.25 2.8Q12 1.9 13.75 2.8L20 6L13.75 8.95Q12 9.75 10.25 8.95Z' +
      'M2.75 7.7L11 11.5V22L5 19Q2.6 17.8 2.6 15ZM21.25 7.7L13 11.5V22L19 19Q21.4 17.8 21.4 15Z',
    'M12 10.65Q13 10.65 13.9 10.2L20 7.35Q20.5 8 20.5 9V15Q20.5 17.25 18.5 18.2L14 20.4Q13 20.9 12 20.9Z'),
  icon('truck', 'commerce', 'delivery shipping logistics vehicle transport truk pengiriman ekspedisi kendaraan',
    'M4.75 17.5H4.25Q2.5 17.5 2.5 15.75V8.5Q2.5 4.25 6.75 4.25H9.75Q14 4.25 14 8.5V17.5H9.25M14 17.5H14.75'+truckCab+'M14 12.5Q17.5 13.75 20.8 12.5'+c(7,17.8,2.25)+c(17,17.8,2.25),
    ['M2 15.5V8.4Q2 3.25 7 3.25H9.5Q14 3.25 14.5 7H17Q18.8 7 19.6 8.35L21.6 11.9Q22 12.6 22 13.6V16.45Q22 18.5 20.5 18.5H20.35C20.85 12.6 13.15 12.6 13.65 18.5H10.35C10.85 12.6 3.15 12.6 3.65 18.5Q2 18.5 2 15.5ZM14.5 9.1V12Q17.6 13.2 19.6 12L17.65 9.1Z',
      c(7,18.15,2.2)+c(17,18.15,2.2)],
    'M4.75 17.5H4.25Q2.5 17.5 2.5 15.75V8.5Q2.5 4.25 6.75 4.25H9.75Q14 4.25 14 8.5V17.5H9.25A2.3 2.3 0 0 0 4.75 17.5Z'),
  icon('briefcase', 'commerce', 'business work office job suitcase portfolio bisnis kerja kantor tas koper pekerjaan',
    r(3,6.5,18,14,4.5)+'M8.5 6.5V5Q8.5 3 10.5 3H13.5Q15.5 3 15.5 5V6.5M3 11Q12 16.5 21 11M12 13.75V15.75',
    ['M2 10.25V9.6Q2 5.6 6 5.6H7.45Q7.45 2 10.6 2H13.4Q16.55 2 16.55 5.6H18Q22 5.6 22 9.6V10.25Q12 15.5 2 10.25ZM9.6 5.6H14.4Q14.4 4 13 4H11Q9.6 4 9.6 5.6Z',
      'M2 12.45Q6 14.5 10.85 15V16C10.85 17.5 13.15 17.5 13.15 16V15Q18 14.5 22 12.45V16Q22 21.4 16.5 21.4H7.5Q2 21.4 2 16Z'],
    'M3 11Q12 16.5 21 11V16a4.5 4.5 0 0 1-4.5 4.5h-9A4.5 4.5 0 0 1 3 16Z'),
  icon('chart-bar', 'commerce', 'graph analytics statistics data histogram report grafik batang analisis statistik laporan',
    bars.join(''), r(2,10,5.5,12,2.75) + r(9.25,2,5.5,20,2.75) + r(16.5,6,5.5,16,2.75), bars[1]),
  icon('chart-pie', 'commerce', 'analytics statistics graph report share diagram lingkaran grafik analisis data laporan',
    pie + wedge,
    'M10.9 3.3Q10.9 2.1 9.55 2.45A9.9 9.9 0 1 0 21.55 14.45Q21.9 13.1 20.7 13.1H13Q10.9 13.1 10.9 11Z' +
      'M12.9 3.1Q12.9 1.6 14.5 2A10.1 10.1 0 0 1 22 9.5Q22.4 11.1 20.9 11.1H14.9Q12.9 11.1 12.9 9.1Z', wedge),
  icon('trending-up', 'commerce', 'growth chart increase arrow profit finance trend naik laba tren pertumbuhan grafik',
    ...trendArt(false)),
  icon('calculator', 'commerce', 'math sum calculation accounting numbers kalkulator hitung jumlah angka akuntansi',
    r(4.5,3,15,18,4.5)+'M8.5 7.5Q12 9.1 15.5 7.5',
    r(3.5,2,17,20,5.5)+'M7 7Q7 5.5 8.5 5.5H15.5Q17 5.5 17 7V8Q17 9 16 9.3Q12 10.5 8 9.3Q7 9 7 8Z'+c(8,13,1.05)+c(12,13,1.05)+c(16,13,1.05)+c(8,17.25,1.05)+c(12,17.25,1.05)+c(16,17.25,1.05),
    'M4.5 10.25Q12 12.25 19.5 10.25V16.5a4.5 4.5 0 0 1-4.5 4.5H9a4.5 4.5 0 0 1-4.5-4.5Z',
    c(8.25,13.4,1.05)+c(12,13.4,1.05)+c(15.75,13.4,1.05)+c(8.25,17.3,1.05)+c(12,17.3,1.05)+c(15.75,17.3,1.05)),
  icon('coins', 'commerce', 'money cash currency savings stack finance payment koin uang tabungan saldo pembayaran',
    'M4 6.75C4 1.55 20 1.55 20 6.75C20 11.95 4 11.95 4 6.75ZM4 6.75V17.25C4 22.65 20 22.65 20 17.25V6.75M4 12C4 17.35 20 17.35 20 12',
    'M3 6.1C3 .6 21 .6 21 6.1C21 11.6 3 11.6 3 6.1ZM3 9.7C7.35 13.5 16.65 13.5 21 9.7V12C21 17.05 3 17.05 3 12ZM3 15.6C7.35 19.45 16.65 19.45 21 15.6V17.9C21 22.95 3 22.95 3 17.9Z',
    'M4 6.75C4 1.55 20 1.55 20 6.75C20 11.95 4 11.95 4 6.75Z'),
  icon('percent', 'commerce', 'percentage discount rate tax sale price promo persen diskon pajak bunga potongan harga',
    c(6.75,6.75,3.25)+c(17.25,17.25,3.25)+'M4.5 19.5L19.5 4.5',
    c(6.75,6.75,4.25)+c(6.75,6.75,1.75)+c(17.25,17.25,4.25)+c(17.25,17.25,1.75)+'M3.1 18.9L18.9 3.1C20.25 1.75 22.25 3.75 20.9 5.1L5.1 20.9C3.75 22.25 1.75 20.25 3.1 18.9Z',
    c(6.75,6.75,3.25)+c(17.25,17.25,3.25)),
  icon('award', 'commerce', 'badge medal reward achievement certified quality prize ribbon penghargaan medali hadiah sertifikat juara',
    c(12,9.5,6.875)+c(12,9.5,3.375)+ribbon,
    c(12,9.25,7.625)+c(12,9.25,3.875)+c(12,9.25,2)+'M5 14.55Q7.35 17.65 11.15 18L10.3 21.45Q10 22.65 9.15 21.95L7 20.1L4.5 21.15Q2.85 21.8 3.4 20.05ZM19 14.55Q16.65 17.65 12.85 18L13.7 21.45Q14 22.65 14.85 21.95L17 20.1L19.5 21.15Q21.15 21.8 20.6 20.05Z',
    c(12,9.5,6.875)+c(12,9.5,3.375)),
];
