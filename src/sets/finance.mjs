import { c, r, icon } from '../draw.mjs';

const finance = (id, ...parts) => icon(id, 'finance', ...parts);
const coin = c(12, 15.75, 5.75);
const growth = 'M12 10Q3.75 10 3.75 3Q11.5 3 12 10ZM12 10Q12.5 3 20.25 3Q20.25 10 12 10Z';
const candles = r(2.5, 10.5, 4, 7, 1) + r(10, 6, 4, 7, 1) + r(17.5, 8.5, 4, 9, 1);
const pair = c(7, 7, 4.5) + c(17, 17, 4.5);
const pig =
  'M4.75 10Q5.5 8 7.5 7V3.5Q10.25 3.5 12.25 5.5Q20 5.5 20 12Q20 15.5 17.5 17.25V20.5H14L13.25 18.5H10L9.25 20.5H5.75V17Q4 16 3 14V10Z';
const note = r(2.5, 5, 19, 14, 3.25);
const vault = r(3, 3, 18, 17, 3.5);
const dial = c(10, 11.5, 3.25);
const purse = 'M8.5 8C6 10 3.5 13 3.5 16.5Q3.5 21 9 21H15Q20.5 21 20.5 16.5C20.5 13 18 10 15.5 8Z';
const knot = 'M9 8L6.75 4.25Q6 2.75 7.75 2.75H16.25Q18 2.75 17.25 4.25L15 8Z';
const miniDollar =
  'M14 12.25h-2.75a1.25 1.25 0 0 0 0 2.5h1.5a1.25 1.25 0 0 1 0 2.5H10M12 11v1.25M12 17.25v1.25';
const cash = 'M6 8H18V18Q18 21 15 21H9Q6 21 6 18Z';
const machine = 'M6 12H5Q2.5 12 2.5 9.5V5.5Q2.5 3 5 3H19Q21.5 3 21.5 5.5V9.5Q21.5 12 19 12H18V8H6Z';
const round = c(12, 12, 9.5);
const dollar = 'M15 8H11Q9 8 9 10T11 12H13Q15 12 15 14T13 16H9M12 6V8M12 16v2';
const dollarCut =
  'M11 7V6a1 1 0 0 1 2 0V7H15a1 1 0 0 1 0 2H11a1 1 0 0 0 0 2H13a3 3 0 0 1 0 6V18a1 1 0 0 1-2 0V17H9a1 1 0 0 1 0-2H13a1 1 0 0 0 0-2H11a3 3 0 0 1 0-6Z';
const rp =
  'M6.5 15.5V8.25H9Q11.25 8.25 11.25 10.25T9 12.25H6.5M9 12.25l2.5 3.25M14.25 17.5V10.75H16Q18.25 10.75 18.25 13T16 15.25H14.25';
const euro =
  'M15.5 7.75Q14.25 6.75 13 6.75Q9 6.75 9 12T13 17.25Q14.25 17.25 15.5 16.25M7 10.5h7M7 13.5h6';
const yen = 'M8 7.25L12 12.5L16 7.25M8.5 12.5h7M8.5 15.5h7M12 12.5v5.25';
const drop = 'M2.5 5.5L9 12L13 8L21.5 16.5M15 16.5H21.5V10';
const ledger = r(4, 4, 16, 17, 3);
const stack = r(2.5, 3.75, 19, 10, 2.5);
const pot =
  'M6.5 10V11.5Q4.5 12.75 4.5 15.5V18Q4.5 21 7.5 21H16.5Q19.5 21 19.5 18V15.5Q19.5 12.75 17.5 11.5V10Z';
const card = r(2.5, 5.5, 7.5, 15, 2.25);
const reader = r(5, 5.5, 14, 16, 3);
const invoice = 'M5 5.5Q5 2.75 7.75 2.75H16.25Q19 2.75 19 5.5V21L15.5 18.75L12 21L8.5 18.75L5 21Z';
const pans = 'M2 13A3.5 3.5 0 0 0 9 13ZM15 13A3.5 3.5 0 0 0 22 13Z';

export default [
  finance(
    'investment',
    'investasi keuangan finance pertumbuhan modal reksa dana reksadana imbal hasil return money fund growth seed',
    growth + coin + 'M12 14v3.5',
    [
      'M11 9.25Q2.75 9.25 2.75 2Q11 2 11 9.25ZM13 9.25Q21.25 9.25 21.25 2Q13 2 13 9.25Z',
      c(12, 16, 6.25) + r(10.75, 13, 2.5, 6, 1.25),
    ],
    growth,
  ),
  finance(
    'stock',
    'saham keuangan finance bursa grafik harga pasar candlestick candle market trading chart securities',
    candles + 'M4.5 6v4.5M4.5 17.5V21M12 2.5V6M12 13v5M19.5 5v3.5M19.5 17.5V21',
    [
      r(2, 10, 5, 8, 1.25) + r(9.5, 5.5, 5, 8, 1.25) + r(17, 8, 5, 10, 1.25),
      r(3.5, 5, 2, 17, 1) + r(11, 2, 2, 17, 1) + r(18.5, 4, 2, 18, 1),
    ],
    r(2.5, 10.5, 4, 7, 1) + r(17.5, 8.5, 4, 9, 1),
  ),
  finance(
    'exchange',
    'tukar valuta asing kurs uang penukaran transfer konversi currency rate forex convert',
    pair + 'M14.5 3.5H16Q20.5 3.5 20.5 8V9.5L18 7M9.5 20.5H8Q3.5 20.5 3.5 16V14.5L6 17',
    [
      c(7, 7, 5) + c(7, 7, 1.75) + c(17, 17, 5) + c(17, 17, 1.75),
      'M14.5 2.5H16Q21.5 2.5 21.5 8V9.5Q21.5 11.5 19.75 10.25L17.25 7.75A1 1 0 0 1 18.7 6.3L19.4 7Q19 4.5 16 4.5H14.5a1 1 0 0 1 0-2Z',
      'M9.5 21.5H8Q2.5 21.5 2.5 16V14.5Q2.5 12.5 4.25 13.75L6.75 16.25A1 1 0 0 1 5.3 17.7L4.6 17Q5 19.5 8 19.5H9.5a1 1 0 0 1 0 2Z',
    ],
    pair,
    c(7, 7, 1.125) + c(17, 17, 1.125),
  ),
  finance(
    'piggy-bank',
    'celengan babi menabung simpanan hemat tabungan uang savings deposit thrift money',
    pig + 'M12.5 9Q14 8.5 15.5 9.5M20 12Q22 12 21.5 9.5',
    [
      'M4.25 9.5Q5 7.75 6.75 6.75V3.75Q6.75 2.4 8 2.6Q10.25 2.75 12.5 4.75C22.25 4.75 22.25 14.75 18.25 17.5V20Q18.25 21.25 17 21.25H14.25Q13.4 21.25 13.1 20.5L12.6 19.25H10.5L10 20.5Q9.75 21.25 8.75 21.25H6.25Q5 21.25 5 20V17.25Q2 15.15 2 12V10.75Q2 9.5 3.25 9.5Z' +
        c(8.5, 11, 1.375) +
        'M12 8Q14.25 7.25 16 8.5A1 1 0 0 1 15 10.25Q14 9.5 12.5 10A1 1 0 0 1 12 8Z',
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
      r(1.75, 4.25, 20.5, 15.5, 4) + c(12, 12, 4) + c(5.25, 12, 1.125) + c(18.75, 12, 1.125),
      c(12, 12, 2),
    ],
    note + c(12, 12, 3),
    c(5.75, 12, 1) + c(18.25, 12, 1),
  ),
  finance(
    'safe',
    'brankas lemari besi penyimpanan harta aman kotak deposit vault safe box protection',
    vault + dial + 'M10 6.5v1.75M6 14l1.5-1M14 14l-1.5-1M17 9v5M6 20v1.5M18 20v1.5',
    [
      r(2.25, 2.25, 19.5, 18.25, 4) + c(10, 11.5, 4.5) + r(16.25, 8.25, 2.25, 6.5, 1.125),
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
      'M8.25 7L6 3.75Q5 2 7 2H17Q19 2 18 3.75L15.75 7Z',
      'M8 8.75H16Q21.25 12.5 21.25 17Q21.25 21.75 15 21.75H9Q2.75 21.75 2.75 17Q2.75 12.5 8 8.75Z' +
        'M11 11.5Q11 10.25 12 10.25T13 11.5H14a.85.85 0 0 1 0 1.7H11.25a.4.4 0 0 0 0 .8H12.75a2.15 2.15 0 0 1 .25 4.3Q13 19.65 12 19.65T11 18.3H10a.85.85 0 0 1 0-1.7H12.75a.4.4 0 0 0 0-.8H11.25a2.15 2.15 0 0 1-.25-4.3Z',
    ],
    purse,
  ),
  finance(
    'atm',
    'mesin anjungan tunai mandiri tarik uang bank setor cash dispenser withdrawal deposit',
    machine + cash + 'M5 8H19M9.5 18h5' + c(12, 12.5, 2),
    [
      'M4 12.5Q1.75 12 1.75 9.5V5.5Q1.75 2.25 5 2.25H19Q22.25 2.25 22.25 5.5V9.5Q22.25 12 20 12.5V8.25Q20 6.5 18.25 6.5H5.75Q4 6.5 4 8.25Z',
      'M5.75 8.25H18.25V18.5Q18.25 21.75 15 21.75H9Q5.75 21.75 5.75 18.5Z' +
        c(12, 12.75, 2.75) +
        r(9, 17.5, 6, 2, 1),
    ],
    cash,
  ),
  finance(
    'dollar',
    'dolar amerika usd kurs mata uang currency us dollar money',
    round + dollar,
    c(12, 12, 10.25) + dollarCut,
    round,
  ),
  finance(
    'rupiah',
    'rp rupiah indonesia uang idr kurs mata uang indonesian currency money',
    round + rp,
    c(12, 12, 10.25) +
      'M5.25 15.5V8.25Q5.25 7.25 6.25 7.25H9C12.5 7.25 13.25 11.35 10.75 12.85L12.25 14.9a1 1 0 0 1-1.6 1.2L8.5 13.25H7.25V15.5a1 1 0 0 1-2 0ZM7.25 9.25V11.25H9a1 1 0 0 0 0-2Z' +
      'M13.5 17.5V10.5Q13.5 9.5 14.5 9.5H16Q19.5 9.5 19.5 12.875T16 16.25H15.5V17.5a1 1 0 0 1-2 0ZM15.5 11.5V14.25H16Q17.5 14.25 17.5 12.875T16 11.5Z',
    round,
  ),
  finance(
    'euro',
    'eur eropa mata uang kurs european currency money',
    round + euro,
    c(12, 12, 10.25) +
      'M8.4 9.5C9.3 5.8 13 4.6 16.1 6.95a1 1 0 0 1-1.2 1.6Q12.2 6.6 10.6 9.5H14a.9.9 0 0 1 0 1.8H10v1.4h3a.9.9 0 0 1 0 1.8H10.6Q12.2 17.4 14.9 15.45a1 1 0 0 1 1.2 1.6C13 19.4 9.3 18.2 8.4 14.5H7a.9.9 0 0 1 0-1.8H8v-1.4H7a.9.9 0 0 1 0-1.8Z',
    round,
  ),
  finance(
    'yen',
    'jpy jepang yuan cny tiongkok mata uang kurs japanese currency money',
    round + yen,
    c(12, 12, 10.25) +
      'M7.2 7.85a1 1 0 0 1 1.6-1.2L12 10.85l3.2-4.2a1 1 0 0 1 1.6 1.2L14 11.5h1.5a.9.9 0 0 1 0 1.8H13v1.4h2.5a.9.9 0 0 1 0 1.8H13v1.25a1 1 0 0 1-2 0V16.5H8.5a.9.9 0 0 1 0-1.8H11v-1.4H8.5a.9.9 0 0 1 0-1.8H10Z',
    round,
  ),
  finance(
    'trending-down',
    'turun rugi kerugian grafik penurunan harga pasar saham tren anjlok loss fall decline market chart',
    drop,
    'M1.95 6.75a1.5 1.5 0 0 1 2.1-2.1L9 9.6L12 6.6Q13 5.6 14 6.6L19.5 12.1V10a1.5 1.5 0 0 1 3 0V17Q22.5 18.5 21 18.5H14a1.5 1.5 0 0 1 0-3H17.6L13 10.9L10.1 13.8Q9 14.9 7.9 13.8Z',
    'M2.5 5.5L9 12L13 8L21.5 16.5V20H2.5Z',
  ),
  finance(
    'budget',
    'anggaran keuangan finance catatan pembukuan belanja rencana pengeluaran bulanan ledger spending expense planner',
    ledger + 'M8 2.5V6M16 2.5V6M8 10h8M8 13.5h5M8 17h3',
    [
      'M3.5 7.5Q3.5 4 6 4V5.75Q6 8 8 8T10 5.75V4H14V5.75Q14 8 16 8T18 5.75V4Q20.5 4 20.5 7.5V18.5Q20.5 22 17 22H7Q3.5 22 3.5 18.5Z' +
        r(7, 9.5, 10, 2, 1) +
        r(7, 13.25, 7.5, 2, 1) +
        r(7, 17, 4.75, 2, 1),
      r(7, 1.75, 2, 4.25, 1) + r(15, 1.75, 2, 4.25, 1),
    ],
    'M4 8.5H20V18Q20 21 17 21H7Q4 21 4 18Z',
  ),
  finance(
    'cash-stack',
    'tumpukan bundel uang kertas tunai gaji pendapatan stack banknotes cash salary income',
    stack + c(12, 8.75, 2.25) + 'M4 17H20M6.5 20.5H17.5',
    [
      r(1.75, 3, 20.5, 11, 3.25) + c(12, 8.5, 2.75) + c(5.75, 8.5, 1) + c(18.25, 8.5, 1),
      r(3.25, 15.5, 17.5, 2.25, 1.125) + r(5.5, 19.25, 13, 2.25, 1.125),
    ],
    'M4 13.75H20V17L17.5 20.5H6.5L4 17Z',
  ),
  finance(
    'savings-jar',
    'toples koin tabungan simpan celengan menabung dana darurat fund saving deposit spare change',
    pot + c(12, 5, 2.75) + 'M5.5 10h13M8.5 16h7',
    [
      c(12, 4.75, 3) + c(12, 4.75, 1),
      'M6 9.5H18Q19.5 9.5 19.5 10.5T18.5 11.5Q20.5 13.25 20.5 15.5V18.5Q20.5 22 17 22H7Q3.5 22 3.5 18.5V15.5Q3.5 13.25 5.5 11.5Q4.5 11.5 4.5 10.5T6 9.5Z' +
        r(8, 15, 8, 2, 1),
    ],
    [c(12, 5, 2.75), 'M4.5 15.5Q9 13 12 15.5T19.5 15.5V18Q19.5 21 16.5 21H7.5Q4.5 21 4.5 18Z'],
  ),
  finance(
    'contactless',
    'nirsentuh kartu pembayaran nfc tap bayar debit kredit wireless card payment pay',
    card + 'M6 9v4M13.5 8q2 2.5 0 5M16.5 5.75q4 4.75 0 9.5M19.5 3.5q5 7 0 14',
    [
      r(1.75, 4.75, 8.5, 16.5, 2.5) + r(5, 8, 2, 6, 1),
      'M12.75 8.75a1 1 0 0 1 1.5-1.5q2.5 3.25 0 6.5a1 1 0 0 1-1.5-1.5q1.1-1.75 0-3.5Z',
      'M15.75 6.5a1 1 0 0 1 1.5-1.5q4.5 5.5 0 11a1 1 0 0 1-1.5-1.5q3-4 0-8Z',
      'M18.75 4.25a1 1 0 0 1 1.5-1.5q5.5 7.75 0 15.5a1 1 0 0 1-1.5-1.5q4.2-6.25 0-12.5Z',
    ],
    card,
  ),
  finance(
    'payment-terminal',
    'mesin kartu edc kasir gesek pembayaran bayar transaksi pos debit card reader checkout',
    reader + 'M8 5.5V2.5H16V5.5M8.5 9.5H15.5',
    [
      r(8, 1.75, 8, 5, 1.25),
      r(4.25, 5.25, 15.5, 17, 3.5) +
        r(7, 8, 10, 3, 1) +
        c(8.5, 14, 1.125) +
        c(12, 14, 1.125) +
        c(15.5, 14, 1.125) +
        c(8.5, 17.75, 1.125) +
        r(11, 16.625, 5.625, 2.25, 1.125),
    ],
    'M5 12H19V18.5Q19 21.5 16 21.5H8Q5 21.5 5 18.5Z',
    c(8.5, 14, 1) + c(12, 14, 1) + c(15.5, 14, 1) + c(8.5, 17.5, 1) + r(11, 16.5, 5.5, 2, 1),
  ),
  finance(
    'invoice',
    'tagihan faktur pajak persen biaya dokumen utang pembayaran tax bill debt fee discount',
    invoice + 'M9 13.25L15 7.25',
    'M4.25 5.5Q4.25 2 7.75 2H16.25Q19.75 2 19.75 5.5V20.5Q19.75 22.5 18 21.5L15.5 20L12.75 21.75Q12 22.25 11.25 21.75L8.5 20 6 21.5Q4.25 22.5 4.25 20.5Z' +
      'M8.25 12.75l6-6a1 1 0 0 1 1.5 1.5l-6 6a1 1 0 0 1-1.5-1.5Z' +
      c(9, 7.5, 1.25) +
      c(15, 13.5, 1.25),
    invoice,
    c(9, 7.25, 1.125) + c(15, 13.25, 1.125),
  ),
  finance(
    'balance-scale',
    'neraca keuangan finance saldo timbangan perbandingan seimbang aset kewajiban accounting comparison scales justice',
    pans + 'M2 13L5.5 5L9 13M15 13L18.5 5L22 13M3.5 5H20.5M12 2.5V21M8 21h8',
    [
      'M1.25 13Q1.25 12.5 1.5 12L4.5 4.5H6.5L9.25 12Q9.5 12.5 9.5 13Q9.5 17 5.5 17Q1.25 17 1.25 13ZM3.5 12H7.25L5.5 7.25Z',
      'M14.5 13Q14.5 12.5 14.75 12L17.5 4.5H19.5L22.5 12Q22.75 12.5 22.75 13Q22.75 17 18.5 17Q14.5 17 14.5 13ZM16.75 12H20.5L18.5 7.25Z',
      r(11, 1.5, 2, 20, 1),
      r(2.5, 4, 19, 2, 1),
      r(7, 20, 10, 2.25, 1.125),
    ],
    pans,
  ),
];
