import { c, r, layeredIcon } from '../draw.mjs';
import { bagArt, cartArt, cardArt, coinArt, tagShape, fullTag } from './commerce-parts.mjs';
import { arrow, bolt, cross, favorite, lock, sign, tick } from './controls-parts.mjs';
import { clock, search, share, star, sync } from './file-symbols.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const shop = (id, words, ...art) => layeredIcon(id, 'shopping', 'shopping belanja ' + words, ...art);

// Raise the scalloped edge slightly to leave room for a sign in the window.
const awning = 'M3 7.25L4.5 4Q5.1 2.75 7 2.75H17Q18.9 2.75 19.5 4L21 7.25C21 10.9 15 11.05 15 7.25C15 11.8 9 11.8 9 7.25C9 11.05 3 10.9 3 7.25Z';
const canopy = 'M2 7L3.5 3.75Q4.25 2 7 2H17Q19.75 2 20.5 3.75L22 7C22 10.3 16.75 10.5 16.75 7.5C16.75 6.3 14.75 6.3 14.75 7.5C14.75 11 9.25 11 9.25 7.5C9.25 6.3 7.25 6.3 7.25 7.5C7.25 10.5 2 10.3 2 7Z';
const front = 'M4.5 9.75V16.5Q4.5 20 8 20.5Q12 21.3 16 20.5Q19.5 20 19.5 16.5V9.75';
const wall = 'M3.5 11Q5.8 11.8 8 10.5Q12 13.25 16 10.5Q18.2 11.8 20.5 11V16.5Q20.5 21 16.5 21.5Q12 22.5 7.5 21.5Q3.5 21 3.5 16.5Z';
const cursor = 'M9.25 13.75Q8.75 12.5 10 13L15 14.75Q16.25 15.25 15 15.75L12.75 16.5L12 18Q11.5 19 11 18Z';
function store(id, words, [line, cut], fill = false) {
  return shop('store-' + id, 'shop market store toko gerai kios ' + words,
    awning + front + line, [canopy, wall + cut],
    { light: front + 'Z', dark: fill ? [awning, line] : awning, darkStroke: fill ? '' : line });
}

const stores = [
  store('online', 'online ecommerce web click toko daring internet klik', [cursor, cursor], true),
  store('closed', 'closed unavailable toko tutup libur tidak tersedia', cross(12, 15.9, .8)),
  store('verified', 'verified trusted official toko terverifikasi resmi tepercaya centang', sign(tick, 12, 15.8, .9)),
  store('favorite', 'favorite saved love heart toko favorit simpan suka', sign(favorite, 12, 15.8, .68), true),
  store('pickup', 'pickup collect order ambil di toko pesanan pengambilan',
    [r(8.5, 13, 7, 5.25, 1.25) + 'M12 13V14.75', r(8, 12.875, 8, 6.25, 1.375) + v(12, 13.25, 2.625, 1.75)]),
];

function product(id, words, mark) {
  const [outline, solid, bag] = bagArt('', mark);
  return shop('product-' + id, 'product bag item produk tas barang ' + words, outline, solid,
    { light: bag, dark: mark, darkStroke: outline.slice(bag.length) }, mark);
}
const topArrow = sign(arrow, 16.5, 6.25, .8);
const bottomArrow = sign(arrow, 7.5, 17.75, .8, 180);
const compareA = r(3, 3, 6, 8.75, 2);
const compareB = r(15, 12.25, 6, 8.75, 2);
const shirt = 'M7 3H9C9 6.25 15 6.25 15 3H17L21 6.5Q22 7.5 21 8.5L19.5 10Q18.75 10.75 17.75 10L17.25 9.5V14.5Q12 16 6.75 14.5V9.5L6.25 10Q5.25 10.75 4.5 10L3 8.5Q2 7.5 3 6.5Z';
const measure = r(3, 18, 18, 3.5, 1);
const swatch = r(3, 3, 7.25, 7.25, 1.875);
const diamond = 'M13.5 16.25L16.25 13.5Q17.25 12.5 18.25 13.5L21 16.25Q22 17.25 21 18.25L18.25 21Q17.25 22 16.25 21L13.5 18.25Q12.5 17.25 13.5 16.25Z';
const triangle = 'M13.75 8.75L16.5 3.75Q17.25 2.25 18 3.75L20.75 8.75Q21.5 10.25 20 10.25H14.5Q13 10.25 13.75 8.75Z';
const circle = c(6.625, 17.25, 3.625);

const bin = 'M2.75 7.75Q2.5 6 4.5 6.25Q12 7.75 19.5 6.25Q21.5 6 21.25 7.75L20 17Q19.5 20.5 16 20.75Q12 21.25 8 20.75Q4.5 20.5 4 17Z';
const lid = 'M4 2.75Q12 4 20 2.75';
const lidFill = 'M4 1.75Q12 3 20 1.75A1.1 1.1 0 0 1 20.25 3.9Q12 5.25 3.75 3.9A1.1 1.1 0 0 1 4 1.75Z';
const low = 'M7.5 14.5V16.75M12 12V16.75M16.5 10V16.75';
const levels = [v(7.5, 13.5, 4.25, 2.375), v(12, 11, 6.75, 2.375), v(16.5, 9, 8.75, 2.375)];
const sold = 'M8.25 3.25Q12 3.5 20 2.75M11.5 7Q15.5 7.25 19.5 6.25Q21.5 6 21.25 7.75L20.25 15.5M3 7.5L4 17Q4.5 20.5 8 20.75Q12 21.25 16 20.75';
const slash = 'M3 3L21 21';

const products = [
  product('search', 'search find browse cari produk telusuri pencarian', sign([search], 12, 14, 1.075)[0]),
  shop('product-compare', 'compare products side by side bandingkan produk perbandingan barang',
    compareA + compareB + topArrow[0] + bottomArrow[0],
    [r(2, 2, 8, 10.75, 2.75), r(14, 11.25, 8, 10.75, 2.75), topArrow[1], bottomArrow[1]],
    { light: compareA + compareB, darkStroke: topArrow[0] + bottomArrow[0] }),
  product('rating', 'rating star review score penilaian produk ulasan nilai bintang', sign([star], 12, 14, .95)[0]),
  shop('size-guide', 'size chart guide ruler clothing shirt panduan ukuran baju kaus penggaris',
    shirt + measure + 'M7.5 18V19M12 18V19M16.5 18V19',
    [shirt, r(2, 17.25, 20, 5, 1.5) + v(7, 17.75, 2.5, 1.75) + v(12, 17.75, 2.5, 1.75) + v(17, 17.75, 2.5, 1.75)],
    { light: shirt, dark: measure + v(7.5, 18, 2, 1.5) + v(12, 18, 2, 1.5) + v(16.5, 18, 2, 1.5) }),
  shop('product-variants', 'product variants options shape color pilihan varian produk variasi bentuk warna',
    swatch + triangle + circle + diamond,
    r(2.25, 2.25, 8.75, 8.75, 2.5) + triangle + c(6.625, 17.25, 4.375) + diamond,
    { light: triangle + circle, dark: swatch + diamond }),
  shop('stock-low', 'inventory stock low quantity running out stok menipis persediaan hampir habis',
    bin + lid + low, [bin + levels.join(''), lidFill],
    { light: bin + levels[1] + levels[2], darkStroke: lid, dark: levels[0] }),
  shop('sold-out', 'sold out unavailable empty stock stok habis kosong terjual tidak tersedia',
    sold + slash,
    ['M7 2.1Q12 3 20 1.75A1.1 1.1 0 0 1 20.25 3.9Q14 4.9 9.25 4.35Z' +
      'M10.5 7Q15.5 7.25 19.5 6.25Q21.5 6 21.25 7.75L20 16.5Z' +
      'M2.75 6.25L4 17Q4.5 20.5 8 20.75Q12 21.25 16 20.75L17.25 20.75Z', diagonal(3, 3, 21, 21, 1.125)],
    { light: bin, lightStroke: lid, darkStroke: slash }),
];

function cart(id, words, mark) {
  const [outline, solid, basket, wheels] = cartArt('', mark);
  return shop('cart-' + id, 'shopping cart basket checkout keranjang belanja troli ' + words,
    outline, solid, { light: basket, dark: wheels + mark, darkStroke: outline.slice(0, -basket.length) }, wheels + mark);
}
const hole = c(6.5, 6.5, 1.25);
function tag(id, words, [line, cut], filled = false) {
  return shop(id, 'price tag sale label harga diskon ' + words, tagShape + line, fullTag + hole + cut,
    { light: tagShape, dark: filled ? hole + cut : hole, darkStroke: filled ? '' : line }, hole);
}
const bellLine = 'M10.3 14Q11.15 12.9 11.15 12.1C11.15 9.65 14.85 9.65 14.85 12.1Q14.85 12.9 15.7 14Q16.2 14.6 15.25 14.75Q13 15.2 10.75 14.75Q9.8 14.6 10.3 14Z';
const bell = 'M9.5 14Q10.25 13 10.25 12C10.25 8.5 15.75 8.5 15.75 12Q15.75 13 16.5 14Q17.25 15.25 15.75 15.5Q13 16.25 10.25 15.5Q8.75 15.25 9.5 14Z';
const voucher = r(2.5, 5, 19, 14, 3.75);
const one = 'M5.5 10L7 8.75V15.25M16 10L17.5 8.75V15.25';
const ones = 'M4.75 9.25L6.5 7.75Q8 6.5 8 8.5V15.25a1.125 1.125 0 0 1-2.25 0V10.9Q3.75 11.75 4.75 9.25Z' +
  'M15.25 9.25L17 7.75Q18.5 6.5 18.5 8.5V15.25a1.125 1.125 0 0 1-2.25 0V10.9Q14.25 11.75 15.25 9.25Z';
const plus = 'M10 12H14M12 10V14';
const crossCut = 'M11.125 10a.875 .875 0 0 1 1.75 0v1.125H14a.875 .875 0 0 1 0 1.75h-1.125V14a.875 .875 0 0 1-1.75 0v-1.125H10a.875 .875 0 0 1 0-1.75h1.125Z';
const heart = sign(favorite, 8.875, 14.25, .8)[0];
const heartLine = heart + sign(favorite, 8.875, 14.25, .425)[0];
const [card, cardFill, band] = cardArt('M15 12.5H17.5M15 16.25H16.5', heart + h(14, 12.5, 5, 1.75) + h(14, 16.25, 4, 1.75));
const prize = sign([star], 12, 11.75, 1.1)[0];
const [reward, rewardFill, coin] = coinArt(prize, prize);
const offers = [
  cart('share', 'share link send bagikan keranjang kirim tautan', sign([share], 13, 10.875, .65)[0]),
  cart('clock', 'pending saved later wait keranjang tertunda simpan nanti waktu jam', sign([clock], 13, 11, .74)[0]),
  tag('price-drop', 'price drop reduction lower discount harga turun potongan murah', sign(arrow, 13, 13, .825, 90)),
  tag('price-alert', 'alert notification watch bell notifikasi harga peringatan lonceng',
    [bellLine + 'M12.525 17.5H13.475', bell + h(11.625, 17.5, 2.75, 1.5)], true),
  tag('flash-sale', 'flash sale deal lightning promo kilat penawaran terbatas', ['M14 8.75L9.875 12.875H16.125L12 17', sign(bolt, 13, 12.875, .925)[1]], true),
  shop('buy-one-get-one', 'buy one get one free bogo deal offer beli satu gratis satu penawaran promo bonus',
    voucher + one + plus, r(1.75, 4.25, 20.5, 15.5, 4.5) + ones + crossCut, { light: voucher, dark: ones + crossCut }),
  shop('loyalty-card', 'loyalty card member rewards customer kartu pelanggan anggota setia keanggotaan',
    card, cardFill, { light: r(2.75, 4, 18.5, 16, 4), dark: band + heart, darkStroke: 'M15 12.5H17.5M15 16.25H16.5' }, heartLine),
  shop('reward-points', 'reward points bonus coin redeem loyalty poin hadiah koin bonus tukar', reward, rewardFill, { light: coin, dark: prize }),
];

// The folded strip and corner radius match the other parcel actions.
const carton = r(3, 3, 18, 18, 4.5);
const tape = 'M9 3V7.5Q12 9.5 15 7.5V3';
const cartonFill = r(2, 2, 20, 20, 5.5) + 'M9 3.75V7.5Q12 9.5 15 7.5V3.75Z';
function parcel(id, words, [line, cut], filled = false) {
  return shop('package-' + id, 'package parcel box delivery paket kotak kiriman ' + words,
    carton + tape + line, cartonFill + cut,
    { light: carton, dark: tape + 'Z' + (filled ? cut : ''), darkStroke: filled ? '' : line });
}
const pin = 'M10.75 17.875C8.75 16.25 8.5 15.25 8.5 14.25C8.5 9.75 15.5 9.75 15.5 14.25C15.5 15.25 15.25 16.25 13.25 17.875Q12 19 10.75 17.875Z';
const shield = 'M8.25 12Q10.25 12 12 11Q13.75 12 15.75 12C15.75 15.5 15 17 12 18.25C9 17 8.25 15.5 8.25 12Z';
const weight = 'M8.5 13.875Q8.75 13.25 9.5 13.25H14.5Q15.25 13.25 15.5 13.875L16.75 17.25Q17 18.25 16 18.25H8Q7 18.25 7.25 17.25Z';
const handle = 'M10.5 13.25a1.5 1.5 0 1 1 3 0';
const width = 'M7 14.75H17M9.5 12.25L7 14.75L9.5 17.25M14.5 12.25L17 14.75L14.5 17.25';
const widthCut = 'M6.25 14L9.25 11a1 1 0 0 1 1.4 1.4L9.3 13.75H14.7L13.35 12.4a1 1 0 0 1 1.4-1.4L17.75 14Q18.5 14.75 17.75 15.5L14.75 18.5a1 1 0 0 1-1.4-1.4L14.7 15.75H9.3L10.65 17.1a1 1 0 0 1-1.4 1.4L6.25 15.5Q5.5 14.75 6.25 14Z';
const crack = 'M13.5 10.75L10 14H14L10.5 18.25';
const broken = 'M12.75 10.25Q13.5 9.5 14.25 10.25Q15 11 14.25 11.75L12.75 13H14Q16.5 13 15.25 14.75L11.25 19Q10.5 19.75 9.75 19Q9 18.25 9.75 17.5L11.5 15.25H10Q7 15.25 8.75 13.5Z';
const label = r(4.25, 2.75, 15.5, 18.5, 3.75);
const bars = [8, 12, 16].map(x => v(x, 12.875, 5.25, x === 12 ? 2.5 : 1.75)).join('');
const roll = c(10.25, 9.75, 7.65);
const shell = 'M2.75 14.5Q2.75 11 5 10Q7.25 9 10.5 10.75L13.75 12.5Q15.25 13.25 17 13.25H21.25V18.5Q21.25 20.25 19.5 20.25H6.5Q2.75 20.25 2.75 16.5Z';
const shellFill = 'M1.85 14.5Q1.85 10.4 4.65 9.2Q7.25 7.95 10.95 9.95L14.2 11.7Q15.45 12.35 17 12.35H22.15V18.5Q22.15 21.15 19.5 21.15H6.5Q1.85 21.15 1.85 16.5Z';
const rollTop = 'M3.25 11Q2.875 3 10 3Q18 3 17 13.25';
const parcels = [
  parcel('track', 'track location shipment map pin lacak paket pelacakan lokasi pengiriman',
    [pin, pin + c(12, 14, 1.375)], true),
  parcel('lock', 'locked secure padlock protection paket terkunci kunci aman', [r(8.5, 14, 7, 4.5, 1.25) + 'M10 14V13a2 2 0 1 1 4 0V14', lock(12, 14)[1]]),
  parcel('insurance', 'insurance security protection shield asuransi paket perlindungan jaminan perisai',
    [shield, shield], true),
  parcel('weight', 'weight heavy load mass kilogram berat paket beban timbangan',
    [weight + handle, weight + 'M9.75 13.25a2.25 2.25 0 0 1 4.5 0H12.75a.75 .75 0 0 0-1.5 0Z'], true),
  parcel('dimensions', 'size width measurement length dimensi paket ukuran lebar panjang', [width, widthCut]),
  parcel('delay', 'delay pending clock late paket terlambat pengiriman tertunda waktu',
    [c(12, 14.75, 3.625) + 'M12 13.375V14.75L13.125 15.5', sign([clock], 12, 14.75, 1.025)[0]], true),
  parcel('damaged', 'damaged broken cracked paket rusak retak pecah', [crack, broken]),
  shop('shipping-label', 'shipping label barcode address delivery label pengiriman alamat kode batang resi kurir',
    label + 'M8 6.75H15.75M8 10H12.5', r(3.5, 2, 17, 20, 4.5) + h(7, 6.75, 10, 2) + h(7, 10.25, 6, 2) + bars,
    { light: label, dark: bars, darkStroke: 'M8 6.75H15.75M8 10H12.5' }, bars),
  parcel('exchange', 'exchange replace swap products tukar barang penggantian retur pesanan',
    ['M16.75 13H7.25L9.25 11M7.25 16.5H16.75L14.75 18.5', sign([sync], 12, 14.75, .8)[0]]),
  shop('packing-tape', 'packing tape dispenser adhesive roll shipping dispenser lakban kemasan perekat selotip gulungan',
    rollTop + shell + 'M21.25 13.25V10.25M7.5 15H10.5',
    ['M2.25 8.25C3.75 -.5 18.5 0 18 10.55Q16 10.75 14 9.6L11 8C8.5 6.65 4.5 6.5 2.25 8.25Z',
      shellFill + h(6.5, 15, 5.25, 2.25), v(21, 9.5, 7, 2.25)],
    { light: roll, dark: shellFill + h(6.5, 15, 5.25, 2.25), darkStroke: 'M21.25 13.25V10.25' }),
];

export default [...stores, ...products, ...offers, ...parcels];
