import { c, contours, layeredIcon, r } from '../draw.mjs';
import { cardArt, walletArt } from './commerce-parts.mjs';
import { arrow, favorite, lock, sign, spark, tick } from './controls-parts.mjs';
import { handsetFrame, handsetFrameFill, shield, shieldFill } from './device-forms.mjs';
import { clock, link, star, user } from './file-symbols.mjs';
import { house } from './smile-forms.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const finance = (id, terms, ...paths) => layeredIcon(id, 'finance', terms, ...paths);
const stamp = (symbol, x, y, size, angle = 0) => sign([symbol], x, y, size, angle)[0];

// The flap and stripe use the original wallet and credit card silhouettes.
function wallet(id, words, [line, cut], ink = '') {
  const [outline, solid, light] = walletArt(line, cut);
  return finance('wallet-' + id, words + ' money balance dompet digital saldo uang',
    outline, solid, { light, dark: [solid[0], ink].filter(Boolean), darkStroke: line }, ink);
}
function card(id, words, line, cut, ink = '') {
  const [outline, solid, stripe] = cardArt(line, cut);
  return finance(id, words + ' credit debit payment kartu kredit debit pembayaran',
    outline, solid, { light: contours(outline)[0], dark: [stripe, ink].filter(Boolean), darkStroke: line }, ink);
}

const smallClock = stamp(clock, 12, 14.5, .875);
const low = r(6.5, 11.75, 11, 5, 2) + 'M10.25 12V16.5';
const lowCut = r(5.5, 11.25, 13, 6, 2.5) + r(7.25, 12.75, 2.25, 3, .875);
const backPurse = 'M6 7V6Q6 2.5 9.5 2.5H18Q21.5 2.5 21.5 6V13Q21.5 16 18 16';
const backPurseFill = 'M5.5 5.25Q5.5 1.5 9.5 1.5H18Q22.5 1.5 22.5 6V13Q22.5 16 20.25 16V10Q20.25 5.25 15.5 5.25Z';
const frontPurse = r(2.5, 8, 15.5, 13, 3.5);
const buckle = 'M18 12H14.5a2.5 2.5 0 0 0 0 5H18';
const bankMark = 'M8.75 9L11.375 7Q12 6.5 12.625 7L15.25 9ZM10 12V14.75M14 12V14.75M9 17.75H15';
const bankCut = 'M7.5 8.75L11.125 6.125Q12 5.5 12.875 6.125L16.5 8.75Q18 10.125 16 10.125H8Q6 10.125 7.5 8.75Z' +
  v(10, 11.75, 3.75, 2) + v(14, 11.75, 3.75, 2) + h(7.75, 18, 8.5, 2);

const qrPoints = [[3, 3], [13.75, 3], [3, 13.75]];
const qrFrames = qrPoints.map(([x, y]) => r(x, y, 7.25, 7.25, 2)).join('');
const qrCores = qrPoints.map(([x, y]) => r(x + 2.5, y + 2.5, 2.25, 2.25, .75)).join('');
const qrTiles = qrPoints.map(([x, y]) => r(x - .75, y - .75, 8.75, 8.75, 2.75) +
  r(x + 2, y + 2, 3.25, 3.25, .875)).join('');
const [confirm, confirmFill] = sign(tick, 17.625, 17.625, .975);

const parcel = 'M11.25 20.75L5.25 18.5Q2.75 17.5 2.75 15V9Q2.75 6.5 5 5.5L10 3.25Q12 2.25 14 3.25L19 5.5Q21.25 6.5 21.25 9V10';
const fold = 'M3.5 7L12 11L20.5 7M7.5 4.5L16.25 9M12 11V13.75';
const foldedBox = 'M3.125 8.75L10.875 12.25V20.75L5 18.75Q2 17.75 2 14.75V9.5Q2 8.25 3.125 8.75Z' +
  'M3 6.25L7 4.5L14.25 8.125L12 9.375Q11.25 9.75 10.5 9.375ZM9.5 3.25L10.5 2.75Q12 1.875 13.5 2.625L21 6L16.75 7.375Z' +
  'M12.875 12.25L20.75 8.625Q22 8.125 22 9.25V10.875Q17.25 8.875 12.875 12.25Z';
const parcelFace = 'M3 7.5L12 11L21.25 7V11A7 7 0 0 0 11.25 20.75L5.25 18.5Q2.75 17.5 2.75 15Z';

const digital = stamp(spark[0], 12, 14.375, .9);
const pixels = dots([[6.5, 15.75], [17.5, 12.5]], 1);
const verification = dots([[13, 14.5], [15.75, 14.5], [18.5, 14.5]], .875);
const sliders = 'M6.5 12.25H17.5M6.5 16.75H17.5M9.75 11V13.5M14.25 15.5V18';
const sliderCut = 'M6.5 11.375H8.75V11a1 1 0 0 1 2 0V11.375H17.5a.875 .875 0 0 1 0 1.75H10.75V13.5a1 1 0 0 1-2 0V13.125H6.5a.875 .875 0 0 1 0-1.75Z' +
  'M6.5 15.875H13.25V15.5a1 1 0 0 1 2 0V15.875H17.5a.875 .875 0 0 1 0 1.75H15.25V18a1 1 0 0 1-2 0V17.625H6.5a.875 .875 0 0 1 0-1.75Z';
const favoriteCard = stamp(star, 12, 14.625, .77);
const creditLine = 'M6 17A6.125 6.125 0 0 1 18 17M12 17L13.25 15.75';
const limitCut = 'M5 16.875A7.125 7.125 0 0 1 19 16.875a1.125 1.125 0 0 1-2.25 .375A4.875 4.875 0 0 0 7.25 17.25a1.125 1.125 0 0 1-2.25-.375Z';
const payLink = stamp(link, 12, 14.5, .98);

const noteDot = c(5.875, 9.875, .875);
const [receive, receiveFill] = sign(arrow, 17.5, 17, 1, 135);
const partialBill = 'M11 17.5H7Q2.75 17.5 2.75 13.25V8Q2.75 3.75 7 3.75H17Q21.25 3.75 21.25 8V10.75';
const billBody = partialBill + 'A7 7 0 0 0 11 17.5Z';
const stepBars = r(2.75, 15, 4.25, 6, 1.75) + r(10, 10.5, 4.25, 10.5, 1.75) + r(17.25, 4, 4.25, 17, 1.75);
const repayments = r(2, 14.25, 5.5, 7.5, 2.5) + r(9.25, 9.75, 5.5, 12, 2.5) + r(16.5, 3.25, 5.5, 18.5, 2.5);
const refund = 'M20.5 8.25Q20 5 16 5H5M8 2.5L5 5L8 7.5';
const refundFill = 'M21.625 8Q21 3.875 16 3.875H9V2.75Q9 1 7.5 1.875L3.25 4.25Q2 5 3.25 5.75L7.5 8Q9 8.75 9 7.25V6.125H16Q19 6.125 19.375 8.5a1.15 1.15 0 0 0 2.25-.5Z';
const cashback = r(2.75, 10.75, 18.5, 10.25, 3.5);
// Small coins use one central minted groove even at 24 px.
const groove = (x, y) => v(x, y - 2.125, 4.25, 2);
const coin = (x, y, size = 5) => c(x, y, size) + groove(x, y);
const target = 'M20.75 11.25A9 9 0 1 1 12.75 3.25';
const dart = 'M11.75 12.25L16.5 7.5L16.75 5L20 2.5V4.25H21.75L19 7.25L16.5 7.5';
const dartTip = 'M15.5 8.5L15.75 5Q15.75 4.5 16.25 4L19.75 1.75Q21 1 21 2.5V3H21.5Q23 3 22.25 4.25L20 7.75Q19.5 8.25 19 8.25Z';
const targetFill = 'M21.875 11.25A10.125 10.125 0 1 1 12.75 2.125a1.125 1.125 0 0 1 0 2.25A7.875 7.875 0 1 0 19.625 11.25a1.125 1.125 0 0 1 2.25 0Z';
const bankRoof = 'M4.25 8Q1.75 7.75 4 6.5L10.5 3Q12 2.25 13.5 3L20 6.5Q22.25 7.75 19.75 8Q12 9.5 4.25 8Z';
const roofFill = 'M3.25 9Q.5 8.5 2.75 6.25L10.25 2.25Q12 1.375 13.75 2.25L21.25 6.25Q23.5 8.5 20.75 9Q12 10.5 3.25 9Z';
const columns = 'M5.75 12V16.5M9.75 12.5V16.5M3 20Q7 20.75 11 20';
const columnFill = v(5.25, 11.25, 6.25, 2.5) + v(9.625, 11.75, 5.75, 2.5) + h(2.25, 20.25, 9.5, 2.25);
const [padlock, padlockFill] = lock(17.5, 15.625);
const jointProfiles = stamp(user, 7.25, 16.25, .94) + stamp(user, 16.75, 16.25, .94);
const jointHeads = c(7.25, 13.375, 2.125) + c(16.75, 13.375, 2.125);
const shoulders = 'M3.5 20.5C3.75 16.25 10.75 16.25 11 20.5ZM13 20.5C13.25 16.25 20.25 16.25 20.5 20.5Z';
const ledger = 'M4 7Q4 2.75 8.25 2.75H15.75Q20 2.75 20 7V16.5Q20 20.5 16.25 21Q12 21.75 7.75 21Q4 20.5 4 16.5Z';
const record = 'M8.25 7.75H15.75M8.25 12.5H11M8.25 16.5H11';
const subtotals = c(15.75, 12.5, 1.125) + c(15.75, 16.5, 1.125);
const flow = ['M-7 0L7 0M4 -2.5L7 0L4 2.5',
  'M-7 -1L3.5 -1L3.5 -2.5Q3.5 -4.25 5 -3.25L8.25 -.75Q9.25 0 8.25 .75L5 3.25Q3.5 4.25 3.5 2.5L3.5 1L-7 1C-8.5 1 -8.5 -1 -7 -1Z'];
const [inflow, inFill] = sign(flow, 12, 4.5, .925);
const [outflow, outFill] = sign(flow, 12, 19.5, .925, 180);
const cash = r(5, 9, 14, 6, 2.25);
const supporters = c(12, 13.75, 2.5) + c(5.25, 12, 1.875) + c(18.75, 12, 1.875);
const crowd = 'M7.75 21Q8.5 18 12 18Q15.5 18 16.25 21M2.25 18.75Q2.75 15.5 6.25 16M21.75 18.75Q21.25 15.5 17.75 16';
const crowdFill = 'M7 20.5C7.5 16.25 16.5 16.25 17 20.5Q17.25 22 15.5 22H8.5Q6.75 22 7 20.5Z' +
  'M1.5 18C1.75 15.25 5 14.25 7.5 16Q5.75 17.25 5.25 19.5H3Q1.25 19.5 1.5 18ZM22.5 18C22.25 15.25 19 14.25 16.5 16Q18.25 17.25 18.75 19.5H21Q22.75 19.5 22.5 18Z';

const palm = 'M3 13.25L6 12.25Q7.75 11.75 9.25 12.25L13.25 13.5C15.5 14.25 14.5 17.25 12.25 16.5L9.5 15.75' +
  'M14.25 15.25L19 13C21.25 12 22.75 14.75 20.5 16.25L14.25 20.5Q12.5 21.75 10.25 21L3 18.5Z';
const palmFill = 'M2 14Q2 12.75 3.25 12.25L6 11.5Q7.75 11 9 11.5L13.125 12.75C15 13.375 14.125 15.875 12.375 15.25L9.5 14.5' +
  'C8.25 14.125 7.75 15.875 9 16.25L11.875 17C14 17.625 15.875 16.25 16 14L19.5 12.5C22.25 11.25 23.5 15 21.25 16.75L14.5 21.375Q12.375 22.75 10 22L3.5 19.75Q2 19.25 2 17.75Z';
const gift = stamp(favorite[0], 12, 6.25, .9);
const percent = 'M9.25 16.5L14.75 10.5';
const percentDots = c(9, 10.875, 1.125) + c(15, 16.125, 1.125);
const plane = 'M12 6.75V16M7.75 12L12 9.5L16.25 12M10 16.25L12 15L14 16.25';
const planeCut = 'M10.875 7C10.875 5.25 13.125 5.25 13.125 7V9L17 11.25Q18.5 13.75 16 13L13.125 11.5V14.25L14.75 15.375' +
  'C16 16.25 14.75 18 13.5 17L12 16.25L10.5 17C9.25 18 8 16.25 9.25 15.375L10.875 14.25V11.5L8 13Q5.5 13.75 7 11.25L10.875 9Z';
const ingot = ['M-4 2L-2.875 -2Q-2.625 -3 -1.5 -3L1.5 -3Q2.625 -3 2.875 -2L4 2Q4.25 3 3 3L-3 3Q-4.25 3 -4 2Z'];
const gold = (scale) => [[12, 7.75], [7, 16.5], [17, 16.5]].map(([x, y]) => sign(ingot, x, y, scale)[0]);
const bars = gold(1);
const portfolio = r(2.5, 7, 19, 14, 4.5);
const handle = 'M8.25 7V6Q8.25 3 11.25 3H12.75Q15.75 3 15.75 6V7';
const rising = 'M6.75 16L9.25 13.5Q10 12.75 10.75 13.5L12 14.75Q12.75 15.5 13.5 14.75L17.5 10.75';
const trendCut = 'M6 15.25L9 12.25Q10 11.25 11 12.25L12.75 14L16.75 10Q19 9.25 18.25 11.5L13.75 16Q12.75 17 11.75 16L10 14.25L7.5 16.75A1.06 1.06 0 0 1 6 15.25Z';
const split = 'M12 11.5V12Q12 14.5 9.5 14.5H8Q5.5 14.5 5.5 17V21M12 12Q12 14.5 14.5 14.5H16Q18.5 14.5 18.5 17V21M2.75 18.25L5.5 21L8.25 18.25M15.75 18.25L18.5 21L21.25 18.25';
const splitFill = 'M10.75 12Q10.75 13.5 9 13.5H8Q4.5 13.5 4.5 17V18H3.5Q1 18 3 20L4.75 22Q5.5 22.75 6.25 22L8 20Q10 18 7.5 18H6.5V17Q6.5 15.625 8 15.625H9Q11 15.625 12 14.5Q13 15.625 15 15.625H16Q17.5 15.625 17.5 17V18H16.5Q14 18 16 20L17.75 22Q18.5 22.75 19.25 22L21 20Q23 18 20.5 18H19.5V17Q19.5 13.5 16 13.5H15Q13.25 13.5 13.25 12Z';
const canopy = 'M2.75 10.25C3.75 .5 20.25 .5 21.25 10.25Q21.375 11.625 20 11Q18 10.25 16.5 11Q15 11.75 13.5 11Q12 10.25 10.5 11Q9 11.75 7.5 11Q6 10.25 4 11Q2.625 11.625 2.75 10.25Z';
const ribs = 'M8.25 11.25Q8.25 6.5 12 3Q15.75 6.5 15.75 11.25';
const centerPanel = 'M9 11Q9 6.5 12 3Q15 6.5 15 11Q12 10 9 11Z';
const panels = 'M1.875 10.5Q2.625 4 10 2.25Q7.375 5.75 7.375 11.5Q5.25 11 3 11.75Q1.5 12.25 1.875 10.5Z' +
  'M22.125 10.5Q21.375 4 14 2.25Q16.625 5.75 16.625 11.5Q18.75 11 21 11.75Q22.5 12.25 22.125 10.5Z';

const counter = r(2.5, 8.5, 19, 12.5, 3.5);
const notes = 'M5 8.5L6 4.5Q6.5 2.75 8.5 2.75H15.5Q17.5 2.75 18 4.5L19 8.5M9.5 8.5a2.5 2.5 0 0 1 5 0';
const loading = 'M4.125 6.75L5 4Q5.5 1.75 8.5 1.75H15.5Q18.5 1.75 19 4L19.875 6.75H14.5a2.5 2.5 0 0 0-5 0Z';
const slot = 'M6 16.25Q12 17.75 18 16.25';
const slotCut = 'M6.25 15.25Q12 16.75 17.75 15.25a1 1 0 0 1 .5 2Q12 18.75 5.75 17.25a1 1 0 0 1 .5-2Z';
const globe = 'M4.5 15A8 8 0 1 1 19.5 15M4 10.5H20M11.25 4.125Q7.25 8 9.25 14M12.75 4.125Q16.75 8 14.75 14';
const globeCut = 'M3 9.375Q3.75 4.125 9 2.25Q7.5 5.25 7.5 9.375ZM9.5 9.375Q9.5 5 12 1.75Q14.5 5 14.5 9.375ZM16.5 9.375Q16.5 5.25 15 2.25Q20.25 4.125 21 9.375Z' +
  'M3 11.375H7.5Q7.5 14 8.5 16H5Q3 14 3 11.375ZM9.5 11.375H14.5Q14.5 14 13.5 16H10.5Q9.5 14 9.5 11.375ZM16.5 11.375H21Q21 14 19 16H15.5Q16.5 14 16.5 11.375Z';
const [wire, wireFill] = sign(flow, 12, 19.25);

export default [
  wallet('lock', 'kunci dompet secure frozen privacy gembok terkunci aman', lock(12, 13.5)),
  wallet('history', 'riwayat transaksi dompet history transaction log activity catatan aktivitas',
    [c(12, 14.25, 4) + 'M12 12.75V14.5L13.5 15.5', stamp(clock, 12, 14.25, 1.1)]),
  finance('wallets', 'beberapa dompet multiple wallets account balances akun saldo uang',
    backPurse + frontPurse + buckle, [backPurseFill, r(1.75, 7, 16.75, 15, 4.25) + r(10.25, 11.75, 6.75, 5.5, 2.75) + c(13, 14.5, 1)],
    { light: frontPurse, dark: [backPurseFill, buckle + 'Z'] }),
  wallet('low', 'saldo menipis insufficient low funds warning balance habis kurang peringatan', [low, lowCut]),
  finance('mobile-banking', 'perbankan seluler mobile banking bank smartphone digital aplikasi ponsel',
    handsetFrame + bankMark, handsetFrameFill + bankCut, { light: handsetFrame, dark: bankCut }),
  finance('qr-payment', 'konfirmasi pembayaran qr qris qr code scan pay verified pindai kode bayar berhasil',
    qrFrames + confirm, qrTiles + confirmFill, { light: qrFrames, dark: qrCores, darkStroke: confirm }, qrCores),
  finance('cash-on-delivery', 'bayar di tempat cash on delivery cod parcel payment paket tunai terima',
    parcel + fold + c(17, 16.75, 4.5) + 'M17 15.5V18', [foldedBox, coin(17, 16.75, 5.25)],
    { light: parcelFace, lightStroke: parcel, darkStroke: fold, dark: coin(17, 16.75, 4.75) }),
  card('card-virtual', 'kartu virtual online digital card sementara daring', '', digital + pixels, digital + pixels),
  card('card-expiry', 'masa berlaku kartu expiry date expiration clock kedaluwarsa tanggal berakhir',
    c(12, 14.5, 3.125) + 'M12 13.25V14.5L13 15.25', smallClock),
  card('card-back', 'sisi belakang kartu cvv cvc security code signature kode keamanan tanda tangan',
    'M6 14.5H10', h(5, 14.5, 6, 2.25) + verification, verification),
  card('card-settings', 'pengaturan kartu settings controls preferences sliders kontrol kelola', sliders, sliderCut),
  card('card-star', 'kartu utama default preferred primary favorite bintang prioritas favorit', '', favoriteCard, favoriteCard),
  card('card-limit', 'batas transaksi kartu limit spending maximum budget plafon maksimal belanja',
    creditLine, limitCut + diagonal(12, 17.25, 13.125, 15.75, 1)),
  card('payment-link', 'tautan pembayaran payment link url checkout bagikan bayar', '', payLink, payLink),
  finance('payment-request', 'minta pembayaran request incoming money collect payment uang tagih terima',
    partialBill + c(10.25, 9.875, 1.875) + receive, [billBody + c(10.25, 9.875, 2.375) + noteDot, receiveFill],
    { light: billBody, dark: c(10.25, 9.875, 1.875) + noteDot, darkStroke: receive }, noteDot),
  finance('pay-later', 'bayar nanti paylater bnpl deferred payment clock credit tunda cicilan kredit waktu',
    partialBill + c(10.25, 9.875, 1.875) + c(17.5, 17, 4.5) + 'M17.5 15.25V17L19 17.75',
    [billBody + c(10.25, 9.875, 2.375) + noteDot, stamp(clock, 17.5, 17, 1.125)],
    { light: billBody, dark: c(10.25, 9.875, 1.875) + noteDot + stamp(clock, 17.5, 17, 1.05) }, noteDot),
  finance('installments', 'cicilan installment repayment partial payment angsuran pembayaran bertahap',
    stepBars + c(6.25, 6.125, 3.5), repayments + coin(6.25, 6.125, 4.25),
    { light: stepBars, dark: coin(6.25, 6.125, 4) }, c(6.25, 6.125, 1.125)),
  finance('cashback', 'uang kembali rebate refund cash back reward imbalan pengembalian tunai',
    cashback + c(12, 15.875, 2.5) + refund, [r(1.75, 10, 20.5, 11.875, 4) + c(12, 15.875, 2.875), refundFill],
    { light: cashback, dark: c(12, 15.875, 2.75), darkStroke: refund }),
  finance('savings-goal', 'target tabungan goal savings bullseye money dart tujuan menabung sasaran',
    target + dart + c(11.75, 12.25, 4.5), [targetFill, c(11.75, 12.25, 5.25) + c(11.75, 12.25, 2.5), diagonal(11.75, 12.25, 17.25, 6.75), dartTip],
    { lightStroke: target, light: c(11.75, 12.25, 4.5), darkStroke: dart }),
  finance('time-deposit', 'deposito berjangka fixed term deposit bank clock savings jangka waktu simpanan',
    bankRoof + columns + c(17.5, 16.75, 4.25) + 'M17.5 15V16.75L19 17.5',
    roofFill + columnFill + stamp(clock, 17.5, 16.75, 1.1), { light: bankRoof, lightStroke: columns, dark: stamp(clock, 17.5, 16.75, 1.1) }),
  finance('joint-account', 'rekening bersama joint bank account shared family users bank pasangan keluarga',
    bankRoof + jointHeads + shoulders, roofFill + jointProfiles, { light: bankRoof, dark: jointProfiles }),
  finance('bank-statement', 'rekening koran bank statement transactions ledger laporan mutasi transaksi saldo',
    ledger + record, ledger + h(7.125, 7.75, 9.75, 2.25) + h(7.125, 12.5, 5) + h(7.125, 16.5, 5) + subtotals,
    { light: ledger, darkStroke: record, dark: subtotals }, subtotals),
  finance('cash-flow', 'arus kas cashflow income expense transfer uang masuk keluar pendapatan pengeluaran',
    inflow + outflow + cash, [inFill, outFill, r(4, 9, 16, 6, 2.75) + c(12, 12, 1.75)],
    { light: cash, dark: c(12, 12, 1.625), darkStroke: inflow + outflow }, c(12, 12, 1.375)),
  finance('crowdfunding', 'urun dana collective funding community donation patungan galang dana komunitas',
    supporters + crowd + c(12, 6, 3.25), supporters + crowdFill + coin(12, 5.75, 3.875),
    { light: supporters, lightStroke: crowd, dark: coin(12, 5.75, 3.875) }, c(12, 6, 1)),
  finance('donation', 'donasi charity giving heart hand support amal bantuan sumbangan sedekah',
    palm + gift, [palmFill, stamp(favorite[0], 12, 6, 1.05)], { light: palmFill, dark: gift }),
  finance('loan', 'pinjaman credit lend borrow money hand utang hutang dana kredit meminjam',
    palm + c(12, 6.375, 3.75) + 'M12 5.25V7.5', [palmFill, coin(12, 6.25, 4.25)],
    { light: palmFill, dark: coin(12, 6.25, 4.25) }),
  finance('mortgage', 'kredit rumah kpr mortgage home loan interest rate properti bunga pinjaman',
    house + percent, house + diagonal(9.25, 16.5, 14.75, 10.5, 1.125) + percentDots,
    { light: house, darkStroke: percent, dark: percentDots }, percentDots),
  finance('travel-insurance', 'asuransi perjalanan travel insurance flight plane protection perlindungan penerbangan wisata',
    shield + plane, shieldFill + planeCut, { light: shield, dark: planeCut }),
  finance('gold-bars', 'emas batangan gold bullion ingot bars precious metal logam mulia investasi',
    bars.join(''), gold(1.125), { light: bars[0], dark: bars.slice(1) }),
  finance('investment-portfolio', 'portofolio investasi asset portfolio stocks briefcase growth aset saham reksa dana',
    portfolio + handle + rising, [r(7.125, 2, 9.75, 7.25, 3.75) + r(9.125, 4, 5.75, 5, 1.75), r(1.75, 6.25, 20.5, 15.5, 5) + trendCut],
    { light: portfolio, darkStroke: handle + rising }),
  finance('dividend', 'dividen profit payout distribution share income saham laba hasil pembagian',
    c(12, 7, 4.5) + 'M12 5.75V8.25' + split, [coin(12, 6.5, 4.875), splitFill],
    { lightStroke: split, dark: coin(12, 7, 4.75) }),
  finance('pension-fund', 'dana pensiun retirement fund pension protection savings tabungan hari tua perlindungan',
    canopy + ribs + c(12, 17.5, 3.875), [panels + centerPanel, coin(12, 17.5, 4.5)],
    { light: canopy, dark: centerPanel + coin(12, 17.5, 4.25) }, c(12, 17.5, 1.125)),
  finance('escrow', 'rekening penampung escrow payment bank lock secure bersama jaminan dana aman',
    bankRoof + columns + padlock, roofFill + columnFill + padlockFill,
    { light: bankRoof, lightStroke: columns, dark: padlockFill }),
  finance('money-counter', 'mesin penghitung uang cash counter bill machine banknote tunai lembar hitung',
    counter + notes + slot, [loading, r(1.75, 8.125, 20.5, 13.875, 4.25) + slotCut + h(5.25, 12, 5, 2) + c(17, 12, 1.125)],
    { light: counter, dark: loading + h(5.25, 12, 5, 2) + c(17, 12, 1.125), darkStroke: slot }, h(5.25, 12, 5, 2) + c(17, 12, 1.125)),
  finance('international-transfer', 'transfer luar negeri remittance international transfer global wire money remitansi lintas negara uang',
    globe + wire, [globeCut, wireFill], { light: globeCut, darkStroke: wire }),
];
