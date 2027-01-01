import { c, r, layeredIcon } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { arrow, sign, tick } from './controls-parts.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const shipping = (id, terms, ...art) => layeredIcon(id, 'shopping', terms + ' shipping delivery paket pengiriman', ...art);
const canopy = 'M3 12C3 1.5 21 1.5 21 12Q18.75 10 16.5 12Q14.25 10 12 12Q9.75 10 7.5 12Q5.25 10 3 12Z';
const handle = 'M12 12V18.5a2.5 2.5 0 0 0 5 0';
const rain = 'M4 3L3 5';
const up = x => sign(arrow, x, 9.5, 1.075, -90);
const [left, leftFill] = up(7);
const [right, rightFill] = up(17);
const locker = panel(2.9, 2.9, 18.2, 18.2, 4);
const handles = 'M6.5 7.5H8M6.5 16.5H8M15.75 11V13';
const hat = 'M5.5 8Q5.5 2.5 12 2.5T18.5 8Z';
const bust = 'M3.5 21Q4 16 12 16T20.5 21Z';
const wheel = x => c(x, 18.5, 2.5);
const hub = x => c(x, 18.5, 3.25) + c(x, 18.5, 1.125);
const parcel = r(2.5, 5.5, 8, 6, 1.75);
const fork = 'M18.5 16L16.5 5.5Q16.25 4 14.75 4H13';
const chassis = 'M3.5 16.75Q3.5 11.5 8.75 11.5H11.5L12.75 16.5Q16.25 14.5 17.5 10';
const van = 'M4.75 17H3V7Q3 4 6 4H11Q14 4 14 7V17H9.75';
const cab = 'M14 8H17Q18.5 8 19.5 10L21.5 14V17H20M14 17H15';
const cargo = 'M2 7Q2 3 6 3H11Q15 3 15 7V16H10Q7.25 13.75 4.5 16H2Z';
const cabin = 'M16.5 7H17.5Q19.5 7 20.5 9L22.25 13Q22.75 14.25 22.25 16.25H20.5Q18.5 14.5 16.5 15Z';
const wheels = c(7.25, 17.5, 2.5) + c(17.5, 17.5, 2.5);
const wheelsFill = c(7.25, 18.25, 2.75) + c(17.5, 18.25, 2.75);
const truck = (id, terms, [line, cut], ink = '') => shipping(id, terms + ' truck truk logistik',
  van + cab + wheels + line, [cargo + cut, cabin, wheelsFill],
  { light: van + 'Z', dark: [wheels, 'M14 8H17Q18.5 8 19.5 10L21.5 14V17H14Z', ink], darkStroke: line }, ink);
const route = 'M6 11.5H9.75a1.5 1.5 0 0 0 0-3H7';
const stops = c(6, 11.5, 1) + c(7, 8.5, 1);
const dock = 'M3 20.5V7Q3 3 7 3H17Q21 3 21 7V20.5M3 7.5H21M2 20.5H22';
const crate = r(7, 11.5, 10, 9, 2);
const door = 'M4 20.5V6Q4 3 7 3H14Q17 3 17 6V9.25M2.5 20.5H8';
const delivery = r(11, 12.5, 10.5, 8, 2);

export default [
  shipping('keep-dry', 'jaga tetap kering rain umbrella fragile handle care payung hujan basah',
    canopy + rain + 'M21 2.5L20 4.5' + handle, [canopy, diagonal(4, 3, 3, 5, 1), diagonal(20, 3, 19, 5, 1),
      'M11 10H13V18.5a1.5 1.5 0 0 0 3 0a1 1 0 0 1 2 0a3.5 3.5 0 0 1-7 0Z'],
    { light: canopy, darkStroke: rain + 'M20 3L19 5' + handle }),
  shipping('this-side-up', 'sisi atas kemasan orientation arrows upright tegak panah penanganan',
    left + right + 'M3 20H21', [leftFill, rightFill, h(2, 20, 20)], { light: h(2, 20, 20), darkStroke: left + right }),
  shipping('parcel-locker', 'loker pengambilan paket cabinet pickup station storage lemari penyimpanan',
    locker + 'M12 3V21M3 12H12' + handles,
    [panel(2, 2, 9, 9, 4.9, 3.25, 3.25, 3.25) + h(5, 6.5, 3, 1.75),
      panel(2, 13, 9, 9, 3.25, 3.25, 3.25, 4.9) + h(5, 17.5, 3, 1.75),
      panel(13, 2, 9, 20, 3.25, 4.9, 4.9, 3.25) + v(16.5, 10, 4, 1.75)],
    { light: panel(2, 2, 20, 20, 4.9), darkStroke: 'M12 3.5V20.5M3.5 12H12' + handles }),
  shipping('courier', 'kurir messenger driver delivery person service pengantar petugas topi',
    hat + 'M18.5 8H21M7 8a5 5 0 0 0 10 0' + bust,
    [hat, h(4.5, 7.5, 17, 2), 'M6 10Q12 9.75 18 10C17 16.5 7 16.5 6 10Z',
      'M2.5 20.5Q3 16 12 16T21.5 20.5Q21.5 22 20 22H4Q2.5 22 2.5 20.5Z'],
    { light: [c(12, 8, 5), bust], dark: hat, darkStroke: 'M18 8H21' }),
  shipping('delivery-scooter', 'motor pengantar bike express moped motorcycle sepeda skuter kurir',
    parcel + fork + chassis + wheel(5.5) + wheel(18.5),
    [r(1.75, 4.75, 9.5, 6, 2), 'M2 15.75Q2 12 6.5 12H11.5L13 16Q16 14 17 10L18 14Q16 18.5 12 18.5H9Q8 14 2 15.75Z',
      h(12, 4, 5, 2), diagonal(16, 4, 18.3, 16, 1), hub(5.5), hub(18.5)],
    { light: parcel, lightStroke: chassis, dark: wheel(5.5) + wheel(18.5), darkStroke: fork }),
  truck('truck-route', 'rute pengiriman tracking transport journey lacak jalur',
    [route, 'M6 12.5a1 1 0 0 1 0-2H9.75a.5 .5 0 0 0 0-1H7a1 1 0 0 1 0-2H9.75a2.5 2.5 0 0 1 0 5Z'], stops),
  truck('shipping-cost', 'ongkir freight fee postage price tarif biaya ongkos kirim',
    [c(8.5, 9.75, 2.625), c(8.5, 9.75, 3.125) + c(8.5, 9.75, 1.125)], c(8.5, 9.75, .85)),
  truck('free-shipping', 'gratis ongkir no fee promo bebas biaya ongkos kirim', sign(tick, 8.5, 9.75, .8)),
  shipping('loading-dock', 'area bongkar muat warehouse cargo freight depot gudang barang kargo',
    dock + crate + 'M12 11.5V14.5',
    ['M2 21V6Q2 2 6 2H18Q22 2 22 6V21H20V9H4V21Z' + h(6, 5.5, 12, 1.75),
      r(6, 11, 12, 10, 2.5) + v(12, 12.5, 3.5, 2), h(1, 21, 22, 2)],
    { lightStroke: dock, dark: crate + v(12, 12.5, 3.25, 1.75) }),
  shipping('doorstep-delivery', 'antar ke depan pintu home contactless drop off rumah pesanan',
    door + delivery + 'M16.25 12.5V15',
    ['M3 21V6Q3 2 7 2H14Q18 2 18 6V10H13Q9 10 9 14V21Z' + c(6, 12, 1.125),
      r(10.75, 11.75, 11.5, 9.75, 2.5) + v(16.5, 13, 3.5, 2), h(1.5, 21, 7, 2)],
    { light: 'M4 20.5V6Q4 3 7 3H14Q17 3 17 6V20.5Z', dark: [delivery + v(16.25, 13.5, 3, 2), c(7, 12, 1.125)] },
    c(7, 12, 1.125)),
];
