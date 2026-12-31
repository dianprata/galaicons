import { c, r, icon } from '../draw.mjs';
import { coinArt, trendArt, invoiceArt } from './commerce-parts.mjs';

const finance = (id, ...parts) => icon(id, 'finance', ...parts);
const coin = c(12, 15.75, 5.75);
const growth = 'M12 10Q4 11 3.5 4.25Q3.4 3 4.75 3Q11.75 3 12 10ZM12 10Q12.25 3 19.25 3Q20.6 3 20.5 4.25Q20 11 12 10Z';
const candles = r(2.5, 10.5, 4, 7, 2) + r(10, 6, 4, 7, 2) + r(17.5, 8.5, 4, 9, 2);
const pair = c(7.25, 7.25, 4.75) + c(16.75, 16.75, 4.75);
const pig =
  'M4.8 10Q5.75 8 7.25 7.25V4.75Q7.25 3.2 8.75 3.65Q10.75 4.3 12 5.5Q20 5.5 20 12Q20 15.65 17.5 17.25V19Q17.5 20.75 15.75 20.75Q14 20.75 13.4 18.5Q11.75 19.1 10.1 18.5Q9.5 20.75 7.75 20.75Q6 20.75 6 19V17Q3 15.25 3 11.8Q3 10 4.8 10Z';
const note = 'M2.75 8.25Q2.75 4.25 7 4.9Q12 5.7 17 4.9Q21.25 4.25 21.25 8.25V15Q21.25 18.25 17.5 18.8Q12 19.7 6.5 18.8Q2.75 18.25 2.75 15Z';
const vault = r(3, 3, 18, 17, 5);
const dial = c(10, 11.5, 3.5);
const purse = 'M8.5 8C2 12 1 20 8 20.9Q12 21.4 16 20.9C23 20 22 12 15.5 8Q12 9.5 8.5 8Z';
const knot = 'M8.5 8L6.75 4.75Q5.65 2.3 8 2.85Q12 3.9 16 2.85Q18.35 2.3 17.25 4.75L15.5 8Q12 9.5 8.5 8Z';
const miniDollar =
  'M14 12.25h-2.75a1.25 1.25 0 0 0 0 2.5h1.5a1.25 1.25 0 0 1 0 2.5H10M12 11v1.25M12 17.25v1.25';
const cash = 'M6 8H18V17Q18 20 15 20.5Q12 21.25 9 20.5Q6 20 6 17Z';
const machine = 'M6 12Q2.65 12 2.65 8.5V6.565A3.415 3.415 0 0 1 6.065 3.15H17.935A3.415 3.415 0 0 1 21.35 6.565V8.5Q21.35 12 18 12V8H6Z';
const dollar = 'M15 8H11Q9 8 9 10T11 12H13Q15 12 15 14T13 16H9M12 6V8M12 16v2';
const dollarCut =
  'M11 7V6a1 1 0 0 1 2 0V7H15a1 1 0 0 1 0 2H11a1 1 0 0 0 0 2H13a3 3 0 0 1 0 6V18a1 1 0 0 1-2 0V17H9a1 1 0 0 1 0-2H13a1 1 0 0 0 0-2H11a3 3 0 0 1 0-6Z';
const rp =
  'M6.5 15.5V8.25H9Q11.25 8.25 11.25 10.25T9 12.25H6.5M9 12.25l2.5 3.25M14.25 17.5V10.75H16Q18.25 10.75 18.25 13T16 15.25H14.25';
const euro =
  'M15.5 7.75Q14.25 6.75 13 6.75Q9 6.75 9 12T13 17.25Q14.25 17.25 15.5 16.25M7 10.5h7M7 13.5h6';
const yen = 'M8 7.25L12 12.5L16 7.25M8.5 12.5h7M8.5 15.5h7M12 12.5v5.25';
const ledger = r(4, 4, 16, 17, 4.5);
const stack = r(2.5, 3.25, 19, 10, 3.5);
const pot =
  'M6.5 10V11.5Q4.5 12.75 4.5 15.5V16Q4.5 21 9.5 21H14.5Q19.5 21 19.5 16V15.5Q19.5 12.75 17.5 11.5V10Z';
const card = r(2.5, 5.5, 7.5, 15, 3.5);
const reader = r(5, 5.5, 14, 16, 4.5);

const pans = 'M2 13C2 19.25 9 19.25 9 13Q5.5 14.5 2 13ZM15 13C15 19.25 22 19.25 22 13Q18.5 14.5 15 13Z';

export default [
  finance(
    'investment',
    'investasi keuangan finance pertumbuhan modal reksa dana reksadana imbal hasil return money fund growth seed',
    growth + coin + 'M12 14v3.5',
    [
      'M11 8.65Q3.25 9.35 2.5 3.25Q2.25 1.75 3.75 1.75Q11 1.75 11 8.65ZM13 8.65Q20.75 9.35 21.5 3.25Q21.75 1.75 20.25 1.75Q13 1.75 13 8.65Z',
      c(12, 16, 6.25) + r(10.75, 13, 2.5, 6, 1.25),
    ],
    growth,
  ),
  finance(
    'stock',
    'saham keuangan finance bursa grafik harga pasar candlestick candle market trading chart securities',
    candles + 'M4.5 6v4.5M4.5 17.5V21M12 2.5V6M12 13v5M19.5 5v3.5M19.5 17.5V21',
    [
      r(2, 10, 5, 8, 2.5) + r(9.5, 5.5, 5, 8, 2.5) + r(17, 8, 5, 10, 2.5),
      r(3.5, 5, 2, 17, 1) + r(11, 2, 2, 17, 1) + r(18.5, 4, 2, 18, 1),
    ],
    r(2.5, 10.5, 4, 7, 2) + r(17.5, 8.5, 4, 9, 2),
  ),
  finance(
    'exchange',
    'tukar valuta asing kurs uang penukaran transfer konversi currency rate forex convert',
    pair + 'M14.5 3.5H16Q20.5 3.5 20.5 8V9.5L18 7M9.5 20.5H8Q3.5 20.5 3.5 16V14.5L6 17',
    [
      c(7.25, 7.25, 5.5) + c(7.25, 7.25, 2) + c(16.75, 16.75, 5.5) + c(16.75, 16.75, 2),
      'M14.5 2.5H16Q21.5 2.5 21.5 8V9.5Q21.5 11.5 19.75 10.25L17.25 7.75A1 1 0 0 1 18.7 6.3L18.85 6.45Q19.42 7.02 19.08 6.27Q18.28 4.5 16 4.5H14.5a1 1 0 0 1 0-2Z',
      'M9.5 21.5H8Q2.5 21.5 2.5 16V14.5Q2.5 12.5 4.25 13.75L6.75 16.25A1 1 0 0 1 5.3 17.7L5.15 17.55Q4.58 16.98 4.92 17.73Q5.72 19.5 8 19.5H9.5a1 1 0 0 1 0 2Z',
    ],
    pair,
    c(7.25, 7.25, 1.25) + c(16.75, 16.75, 1.25),
  ),
  finance(
    'piggy-bank',
    'celengan babi menabung simpanan hemat tabungan uang savings deposit thrift money',
    pig + 'M12.25 9.1Q14 10.5 15.75 9.1M20 12Q22.25 12 21.5 9.5',
    [
      'M4.25 9.5Q5 7.75 6.75 6.75V3.75Q6.75 2.4 8 2.6Q10.25 2.75 12.5 4.75C22.25 4.75 22.25 14.75 18.25 17.5V19Q18.25 21.75 15.75 21.75Q13.5 21.75 12.75 19.6Q11.75 19.9 10.75 19.6Q10 21.75 7.75 21.75Q5 21.75 5 19V17.25Q2 15.15 2 12V10.75Q2 9.5 3.25 9.5Z' +
        c(8.5, 11, 1.375) +
        'M12.85 8.3Q14 9.25 15.15 8.3A1 1 0 0 1 16.35 9.9Q14 11.8 11.65 9.9A1 1 0 0 1 12.85 8.3Z',
      'M19.25 11Q21 11 20.5 9.5a1 1 0 0 1 2-.3Q23 13 19.25 13Z',
    ],
    pig,
    c(8.5, 11, 1.125),
  ),
  finance(
    'banknote',
    'uang kertas tunai lembar dana pembayaran cash bill money currency payment',
    note + c(12, 12, 3),
    [
      'M1.75 8.25Q1.75 3.1 7 3.9Q12 4.7 17 3.9Q22.25 3.1 22.25 8.25V15Q22.25 19 17.5 19.75Q12 20.75 6.5 19.75Q1.75 19 1.75 15Z' + c(12, 12, 4) + c(5.25, 12, 1.125) + c(18.75, 12, 1.125),
      c(12, 12, 2),
    ],
    note + c(12, 12, 3),
    c(5.75, 12, 1) + c(18.25, 12, 1),
  ),
  finance(
    'safe',
    'brankas lemari besi penyimpanan harta aman kotak deposit vault safe box protection',
    vault + dial + 'M10 6.5V8M6 14L7.03 13.37M14 14L12.97 13.37M17 9v5M6 19.58V21.5M18 19.58V21.5',
    [
      r(2, 2, 20, 18.5, 5.75) + c(10, 11.5, 4.5) + r(16.25, 8.25, 2.25, 6.5, 1.125),
      c(10, 11.5, 2.5),
      r(4.75, 19.5, 3.25, 3, 1) + r(16, 19.5, 3.25, 3, 1),
    ],
    vault + dial,
  ),
  finance(
    'money-bag',
    'kantong uang keuangan finance dana modal kekayaan laba kas cash sack wealth fund profit',
    purse + knot + miniDollar,
    [
      'M8.25 7L6 3.75Q5 1.5 7.75 2.1Q12 3 16.25 2.1Q19 1.5 18 3.75L15.75 7Q12 8.5 8.25 7Z',
      'M8 8.75Q12 10.25 16 8.75C22 12 24 21 16 21.85Q12 22.35 8 21.85C0 21 2 12 8 8.75Z' +
        'M11 11.5Q11 10.25 12 10.25T13 11.5H14a.85.85 0 0 1 0 1.7H11.25a.4.4 0 0 0 0 .8H12.75a2.15 2.15 0 0 1 .25 4.3Q13 19.65 12 19.65T11 18.3H10a.85.85 0 0 1 0-1.7H12.75a.4.4 0 0 0 0-.8H11.25a2.15 2.15 0 0 1-.25-4.3Z',
    ],
    purse,
  ),
  finance(
    'atm',
    'mesin anjungan tunai mandiri tarik uang bank setor cash dispenser withdrawal deposit',
    machine + cash + 'M5 8H19M9.5 17.25Q12 18.5 14.5 17.25' + c(12, 12.5, 2),
    [
      'M4 12.5Q1.75 12 1.75 9.5V6.565A4.315 4.315 0 0 1 6.065 2.25H17.935A4.315 4.315 0 0 1 22.25 6.565V9.5Q22.25 12 20 12.5V8.25Q20 6.5 18.25 6.5H5.75Q4 6.5 4 8.25Z',
      'M5.75 8.25H18.25V17Q18.25 20.9 15 21.5Q12 22.25 9 21.5Q5.75 20.9 5.75 17Z' +
        c(12, 12.75, 2.75) +
        'M9.75 16.75Q12 18 14.25 16.75C15.5 16.05 16.5 17.8 15.25 18.5Q12 20.25 8.75 18.5C7.5 17.8 8.5 16.05 9.75 16.75Z',
    ],
    cash,
  ),
  finance(
    'dollar',
    'dolar amerika usd kurs mata uang currency us dollar money',
    ...coinArt(dollar, dollarCut),
  ),
  finance(
    'rupiah',
    'rp rupiah indonesia uang idr kurs mata uang indonesian currency money',
    ...coinArt(rp,
      'M5.25 15.5V8.25Q5.25 7.25 6.25 7.25H9C12.5 7.25 13.25 11.35 10.75 12.85L12.25 14.9a1 1 0 0 1-1.6 1.2L8.5 13.25H7.25V15.5a1 1 0 0 1-2 0ZM7.25 9.25V11.25H9a1 1 0 0 0 0-2Z' +
      'M13.5 17.5V10.5Q13.5 9.5 14.5 9.5H16Q19.5 9.5 19.5 12.875T16 16.25H15.5V17.5a1 1 0 0 1-2 0ZM15.5 11.5V14.25H16Q17.5 14.25 17.5 12.875T16 11.5Z'),
  ),
  finance(
    'euro',
    'eur eropa mata uang kurs european currency money',
    ...coinArt(euro,
      'M8.4 9.5C9.3 5.8 13 4.6 16.1 6.95a1 1 0 0 1-1.2 1.6Q12.2 6.6 10.6 9.5H14a.9.9 0 0 1 0 1.8H10v1.4h3a.9.9 0 0 1 0 1.8H10.6Q12.2 17.4 14.9 15.45a1 1 0 0 1 1.2 1.6C13 19.4 9.3 18.2 8.4 14.5H7a.9.9 0 0 1 0-1.8H8v-1.4H7a.9.9 0 0 1 0-1.8Z'),
  ),
  finance(
    'yen',
    'jpy jepang yuan cny tiongkok mata uang kurs japanese currency money',
    ...coinArt(yen,
      'M7.2 7.85a1 1 0 0 1 1.6-1.2L12 10.85l3.2-4.2a1 1 0 0 1 1.6 1.2L14 11.5h1.5a.9.9 0 0 1 0 1.8H13v1.4h2.5a.9.9 0 0 1 0 1.8H13v1.25a1 1 0 0 1-2 0V16.5H8.5a.9.9 0 0 1 0-1.8H11v-1.4H8.5a.9.9 0 0 1 0-1.8H10Z'),
  ),
  finance(
    'trending-down',
    'turun rugi kerugian grafik penurunan harga pasar saham tren anjlok loss fall decline market chart',
    ...trendArt(true),
  ),
  finance(
    'budget',
    'anggaran keuangan finance catatan pembukuan belanja rencana pengeluaran bulanan ledger spending expense planner',
    ledger + 'M8 2.5V6M16 2.5V6M8 9.5Q12 11 16 9.5M8 13.5h5M8 17h3',
    [
      'M3.1 8.5A5.4 5.4 0 0 1 6 3.714V5.75Q6 8 8 8T10 5.75V3.1H14V5.75Q14 8 16 8T18 5.75V3.714A5.4 5.4 0 0 1 20.9 8.5V16.5A5.4 5.4 0 0 1 15.5 21.9H8.5A5.4 5.4 0 0 1 3.1 16.5Z' +
        'M8.25 8.75Q12 10.25 15.75 8.75C17 8.2 17.75 10.2 16.5 10.65Q12 12.25 7.5 10.65C6.25 10.2 7 8.2 8.25 8.75Z' +
        r(7, 13.25, 7.5, 2, 1) +
        r(7, 17, 4.75, 2, 1),
      r(7, 1.6, 2, 4.5, 1) + r(15, 1.6, 2, 4.5, 1),
    ],
    'M4 8.5Q12 11.5 20 8.5V16.5a4.5 4.5 0 0 1-4.5 4.5H8.5A4.5 4.5 0 0 1 4 16.5Z',
  ),
  finance(
    'cash-stack',
    'tumpukan bundel uang kertas tunai gaji pendapatan stack banknotes cash salary income',
    stack + c(12, 8.25, 2.5) + 'M4 16Q12 18.5 20 16M6.5 20Q12 21.75 17.5 20',
    [
      r(1.75, 2.5, 20.5, 11, 4) + c(12, 8.5, 2.75) + c(5.75, 8.5, 1) + c(18.25, 8.5, 1),
      'M4.25 15Q12 17.5 19.75 15C21 14.6 21.75 16.5 20.25 17Q12 19.5 3.75 17C2.25 16.5 3 14.6 4.25 15ZM6.75 19Q12 20.75 17.25 19C18.75 18.5 19.25 20.55 17.75 21Q12 22.75 6.25 21C4.75 20.55 5.25 18.5 6.75 19Z',
    ],
    'M4 12.62A3.5 3.5 0 0 0 6 13.25H18A3.5 3.5 0 0 0 20 12.62V16L17.5 20Q12 21.75 6.5 20L4 16Z',
  ),
  finance(
    'savings-jar',
    'toples koin tabungan simpan celengan menabung dana darurat fund saving deposit spare change',
    pot + c(12, 5, 2.75) + 'M5.5 10h13M8.5 15.75Q12 18.5 15.5 15.75',
    [
      c(12, 4.75, 3) + c(12, 4.75, 1),
      'M6 9.5H18Q19.5 9.5 19.5 10.5T18.5 11.5Q20.5 13.25 20.5 15.5V16Q20.5 22 14.5 22H9.5Q3.5 22 3.5 16V15.5Q3.5 13.25 5.5 11.5Q4.5 11.5 4.5 10.5T6 9.5Z' +
        'M9 15Q12 17.25 15 15C16 14.25 17.25 15.75 16 16.75Q12 19.75 8 16.75C6.75 15.75 8 14.25 9 15Z',
    ],
    [c(12, 5, 2.75), 'M5 13.125Q12 15.5 19 13.125Q19.5 14.125 19.5 15.5V16Q19.5 21 14.5 21H9.5Q4.5 21 4.5 16V15.5Q4.5 14.125 5 13.125Z'],
  ),
  finance(
    'contactless',
    'nirsentuh kartu pembayaran nfc tap bayar debit kredit wireless card payment pay',
    card + 'M6 9v4M13.5 8q2 2.5 0 5M16.5 5.75q4 4.75 0 9.5M19.5 3.5q5 7 0 14',
    [
      r(1.75, 4.75, 8.5, 16.5, 4.25) + r(5, 8, 2, 6, 1),
      'M12.75 8.75a1 1 0 0 1 1.5-1.5q2.5 3.25 0 6.5a1 1 0 0 1-1.5-1.5q1.1-1.75 0-3.5Z',
      'M15.75 6.5a1 1 0 0 1 1.5-1.5q4.5 5.5 0 11a1 1 0 0 1-1.5-1.5q3-4 0-8Z',
      'M18.75 4.25a1 1 0 0 1 1.5-1.5q5.5 7.75 0 15.5a1 1 0 0 1-1.5-1.5q4.2-6.25 0-12.5Z',
    ],
    card,
  ),
  finance(
    'payment-terminal',
    'mesin kartu edc kasir gesek pembayaran bayar transaksi pos debit card reader checkout',
    reader + 'M8 5.75V2.5H16V5.75M8.5 9Q12 10.75 15.5 9',
    [
      r(8, 1.75, 8, 5, 1.25),
      r(4.25, 5.25, 15.5, 17, 5) +
        r(7, 8, 10, 3, 1.5) +
        c(8.5, 14, 1.125) +
        c(12, 14, 1.125) +
        c(15.5, 14, 1.125) +
        c(8.5, 17.75, 1.125) +
        r(11, 16.625, 5.625, 2.25, 1.125),
    ],
    'M5 11Q12 13 19 11V17a4.5 4.5 0 0 1-4.5 4.5h-5A4.5 4.5 0 0 1 5 17Z',
    c(8.5, 14, 1) + c(12, 14, 1) + c(15.5, 14, 1) + c(8.5, 17.5, 1) + r(11, 16.5, 5.5, 2, 1),
  ),
  finance(
    'invoice',
    'tagihan faktur pajak persen biaya dokumen utang pembayaran tax bill debt fee discount',
    ...invoiceArt('M9 13.75L15 7.75',
      'M8.25 13l6-6a1 1 0 0 1 1.5 1.5l-6 6a1 1 0 0 1-1.5-1.5Z' + c(9, 7.75, 1.25) + c(15, 13.75, 1.25),
      c(9, 7.75, 1.125) + c(15, 13.75, 1.125)),
  ),
  finance(
    'balance-scale',
    'neraca keuangan finance saldo timbangan perbandingan seimbang aset kewajiban accounting comparison scales justice',
    pans + 'M2 13L5.5 5L9 13M15 13L18.5 5L22 13M3.5 5H20.5M12 2.5V21M8 21h8',
    [
      'M1.25 13Q1.25 12.5 1.5 12L4.5 4.5H6.5L9.25 12Q9.5 12.5 9.5 13Q9.5 18 5.5 18Q1.25 18 1.25 13ZM3.5 12H7.25L5.5 7.25Z',
      'M14.5 13Q14.5 12.5 14.75 12L17.5 4.5H19.5L22.5 12Q22.75 12.5 22.75 13Q22.75 18 18.5 18Q14.5 18 14.5 13ZM16.75 12H20.5L18.5 7.25Z',
      r(11, 1.5, 2, 20, 1),
      r(2.5, 4, 19, 2, 1),
      r(7, 20, 10, 2.25, 1.125),
    ],
    pans,
  ),
];
