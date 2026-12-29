import { c, layeredIcon, r } from '../draw.mjs';
import { invoiceArt, receiptArt } from './commerce-parts.mjs';
import { arrow, plus, sign } from './controls-parts.mjs';
import { clock, search } from './file-symbols.mjs';
import { diagonal, h, v } from './studio-common.mjs';

const office = (id, ...args) => layeredIcon(id, 'business', ...args);
function receipt(id, keywords, [line, cut, ink = '']) {
  const [outline, solid, slip] = receiptArt(line, cut);
  return office('receipt-' + id, 'bill payment order struk pembayaran nota ' + keywords,
    outline, solid, { light: slip, darkStroke: outline.slice(slip.length), dark: ink }, ink);
}
const stamp = glyph => {
  const mark = sign([glyph], 12, 14.75, .8)[0];
  return ['', mark, mark];
};
const refund = [
  'M10.5 12L8.5 14L10.5 16M8.5 14H13.25Q15.75 14 15.75 16.5V16.75',
  'M10 11a.95 .95 0 0 1 1.375 1.375L10.75 13H13.5Q17 13 17 16.5V17.5a1 1 0 0 1-2 0V16.5Q15 15 13.5 15H10.75L11.375 15.625a.95 .95 0 0 1-1.375 1.375L7.75 14.75Q7 14 7.75 13.25Z',
];
const points = c(9.5, 12.5, 1.125) + c(14.5, 17, 1.125);
function invoice(id, words, angle) {
  const [symbol, cut] = sign(arrow, 12, 14, .775, angle);
  const [outline, solid, slip] = invoiceArt('M8.5 7H15.5' + symbol, h(7.5, 7, 9, 2) + cut);
  return office('invoice-' + id, 'bill payment transaction faktur tagihan transaksi ' + words,
    outline, solid, { light: slip, darkStroke: outline.slice(slip.length) });
}

const knot = 'M9 3H15Q17 3 16 4.75L14 8H10L8 4.75Q7 3 9 3Z';
const tie = 'M10 8L7.75 17Q7.5 18 8.5 18.75L11 20.75Q12 21.5 13 20.75L15.5 18.75Q16.5 18 16.25 17L14 8';
const back = 'M7 12.5L6.5 6.75Q6 2.5 10 2.5H14Q18 2.5 17.5 6.75L17 12.5';
const seat = r(5, 12.5, 14, 4, 2);
const rests = 'M3 9.5V11Q3 14.5 5 14.5M21 9.5V11Q21 14.5 19 14.5';
const feet = 'M12 16.5V20M7 21.25Q12 18.75 17 21.25';
const stem = 'M10.75 16H13.25V19Q15.75 19 17.5 20.25a1.125 1.125 0 0 1-1 2Q12 20 7.5 22.25a1.125 1.125 0 0 1-1-2Q8.25 19 10.75 19Z';
const table = 'M3.25 15.5L5.25 12.25Q5.75 11.5 7 11.5H17Q18.25 11.5 18.75 12.25L20.75 15.5Q22 17.5 19.5 17.5H4.5Q2 17.5 3.25 15.5Z';
const chairs = [7.25, 16.75].map(x => r(x - 3, 3.5, 6, 8, 2.5)).join('');
const legs = 'M5 17.5V21M19 17.5V21';

export default [
  receipt('plus', 'add create tambah buat', sign(plus, 12, 14.75, .65)),
  receipt('search', 'search lookup audit cari telusuri', stamp(search)),
  receipt('refund', 'return money back pengembalian dana retur uang', refund),
  receipt('percent', 'discount tax promo sale pajak diskon potongan persen',
    ['M9.75 17L14.25 12.5', diagonal(9.5, 17.25, 14.5, 12.25, 1) + points, points]),
  receipt('clock', 'pending history time tertunda riwayat waktu jam', stamp(clock)),
  invoice('send', 'send submit issue kirim terbitkan', -45),
  invoice('download', 'download save export unduh simpan', 90),
  office('necktie', 'tie formal work dress business dasi pakaian kerja kantor',
    knot + tie, ['M8.5 2H15.5Q18.25 2 16.75 4.5L15 7.25H9L7.25 4.5Q5.75 2 8.5 2Z',
      'M9 9H15L17.25 17Q17.75 18.5 16.25 19.5L13 21.875Q12 22.625 11 21.875L7.75 19.5Q6.25 18.5 6.75 17Z'],
    { light: tie + 'Z', dark: knot }),
  office('office-chair', 'desk seat swivel workspace furniture kursi kantor duduk putar kerja',
    back + seat + rests + feet, ['M6 10.5L5.5 6.75Q5 1.5 10 1.5H14Q19 1.5 18.5 6.75L18 10.5Z',
      r(3, 12, 18, 5, 2.5), v(3, 8.5, 6), v(21, 8.5, 6), stem],
    { light: back + 'Z', dark: seat, darkStroke: rests + feet }),
  office('meeting-room', 'conference room office table team ruang rapat pertemuan meja tim kantor',
    table + chairs + legs, [r(3.25, 2.5, 7.5, 7.5, 2.5), r(13.25, 2.5, 7.5, 7.5, 2.5),
      'M2.25 15.5L4.5 12.25Q5 11.5 6.5 11.5H17.5Q19 11.5 19.5 12.25L21.75 15.5Q23.5 18.5 20 18.5H4Q.5 18.5 2.25 15.5Z',
      v(5, 17, 5), v(19, 17, 5)], { light: chairs, dark: table, darkStroke: legs }),
];
