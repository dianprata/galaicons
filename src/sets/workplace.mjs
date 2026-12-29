import { c, layeredIcon, r } from '../draw.mjs';
import { invoiceArt } from './commerce-parts.mjs';
import { cross, lock, pen, plus, sign, warning } from './controls-parts.mjs';
import { search, user } from './file-symbols.mjs';
import { board, boardFill, boardTone, clip } from './shared-shapes.mjs';
import { diagonal, dots, h, v } from './studio-common.mjs';

const work = (id, ...parts) => layeredIcon(id, 'business', ...parts);

// Hiring and employment.
const resume = r(4, 2.5, 16, 19, 4.25);
const candidate = sign([user], 9.5, 9.25, .8)[0];
const details = 'M14.5 7.75H17M14.5 11H17M7.75 16.75H16.25';
const bio = h(13.75, 7.75, 4, 1.75) + h(13.75, 11, 4, 1.75) + h(7, 16.75, 10, 2);
const face = c(7.5, 10, 3.125);
const shoulders = 'M2.5 19C2.5 14 12.5 14 12.5 19Q12.5 21.25 7.5 21.25T2.5 19Z';
const applicant = c(7.5, 10, 3.875) + 'M1.5 19.25C1.5 13 13.5 13 13.5 19.25Q13.5 22.25 7.5 22.25T1.5 19.25Z';
const chat = 'M13 6Q13 2.75 16.25 2.75H18.25Q21.5 2.75 21.5 6V7.75Q21.5 11 18.25 11H17L14.25 13Q13 14 13 12.25Z';
const bubble = 'M12.25 6Q12.25 1.75 16.25 1.75H18.25Q22.5 1.75 22.5 6V7.75Q22.5 12 18.25 12H17.5L14.5 14.25Q12.25 15.75 12.25 13Z';
const answer = h(15, 7, 4.75, 1.875);
const cottage = 'M3.5 19V10Q3.5 8.25 5 7.25L10 3.5Q12 2 14 3.5L19 7.25Q20.5 8.25 20.5 10V19';
const home = 'M2.5 18.5V10Q2.5 7.75 4.5 6.25L9.5 2.5Q12 .75 14.5 2.5L19.5 6.25Q21.5 7.75 21.5 10V18.5Z';
const laptop = r(7.5, 10.25, 9, 6.5, 1.5);
const keyboard = 'M6.5 16.75H17.5M2.5 20.5H21.5';
const computer = 'M6.5 15.75V11Q6.5 9.25 8.5 9.25H15.5Q17.5 9.25 17.5 11V15.75a1 1 0 0 1 0 2H6.5a1 1 0 0 1 0-2Z';
const screen = r(8.5, 11.25, 7, 4.5, .5);
const monitors = r(2.5, 4, 7.75, 7, 2.25) + r(13.75, 4, 7.75, 7, 2.25);
const displays = r(1.5, 3, 9.5, 9, 2.75) + r(13, 3, 9.5, 9, 2.75);
const stands = 'M6.5 11V15M17.5 11V15';
const desk = 'M2.5 15H21.5M4 15V20.5M20 15V20.5';

// A crescent above a partial clock distinguishes overtime from a timesheet.
const dial = 'M10 4A8.75 8.75 0 1 0 20 14';
const hands = 'M10 9.5V13.5L13.5 15.5';
const handsFill = 'M8.75 9.5a1.125 1.125 0 0 1 2.25 0V13L14 14.75a1.125 1.125 0 0 1-1 2L9.5 14.75Q8.75 14.5 8.75 13.75Z';
const shift = 'M10.5 3A9.75 9.75 0 1 0 21 13.5Q21.25 12.5 20 12.5Q11.5 12.5 11.5 4Q11.5 2.75 10.5 3Z';
const moon = 'M16.75 2.5A4.25 4.25 0 1 0 21.5 7.25Q16.75 7.75 16.75 2.5Z';
const suitcase = r(2.5, 7.25, 19, 13.5, 4);
const handle = 'M8.5 7V5.5Q8.5 3 11 3H13Q15.5 3 15.5 5.5V7';
const jet = 'M16.25 10.75C17.75 9.75 19 11 17.75 12.25L15.25 14L15.5 17.25Q15.5 18.25 14.5 18L12.25 15.25L9.75 16.75Q8 17.75 7 16.25L5.75 14.25Q5.5 13.25 6.5 13.5L9 14.25L11 12.75L8 11Q7.25 10 8.75 10L13.75 11.75Z';
const calendar = r(3, 5, 18, 16.25, 4.25);
const binding = 'M7.5 2.75V7M16.5 2.75V7';
const rings = v(7.5, 1.75, 6.25, 2.25) + v(16.5, 1.75, 6.25, 2.25);
const sunshine = c(12, 13.75, 2.5) + dots([[12, 9.125], [16, 11.5], [16, 16], [12, 18.375], [8, 16], [8, 11.5]], .875);
const letter = 'M17 6.5Q17 3 13.5 3H7Q3 3 3 7V17Q3 21 7 21H12';
const heading = 'M7.5 7.25H12M7.5 11H9';
const exit = 'M11 15H21.5M17.75 11.25L21.5 15L17.75 18.75';
const exitFill = 'M11 13.75H18.5L16.75 12Q15.5 10.75 17 9.75Q17.75 9.25 18.75 10.25L22 13.5Q23.25 15 22 16.5L18.75 19.75Q17.25 21.25 16.5 19.5Q16.25 18.75 17 18L18.75 16.25H11a1.25 1.25 0 0 1 0-2.5Z';
const notice = 'M18 6.5Q18 8.25 16.5 8.75L13 10.5Q12 11 12 12H10.5A3 3 0 0 0 10.5 18H12Q14 18 14 20T12 22H7Q2 22 2 17V7Q2 2 7 2H13.5Q18 2 18 6.5Z';
const rise = 'M18.25 18V3M15 6.25L18.25 3L21.5 6.25';
const riseFill = 'M17 6L15.75 7.25a1.125 1.125 0 0 1-1.5-1.75L17.5 2.25Q18.25 1.5 19 2.25L22.25 5.5a1.125 1.125 0 0 1-1.5 1.75L19.5 6V18a1.25 1.25 0 0 1-2.5 0Z';
const graph = 'M8 17.5V15.75M12 17.5V13M16 17.5V10.75';
const growth = v(8, 14.5, 4, 2.25) + v(12, 12, 6.5, 2.25) + v(16, 9.5, 9, 2.25);

// The document and its two signature lines echo the original contract.
// Keep the lower right open for each action instead of reducing the type.
const contractPage = 'M8.5 21H7.5Q3 21 3 16.5V7.5Q3 3 7.5 3H13Q17.5 3 17.5 7.5';
const writing = 'M7.25 7.5H13M7.25 11.75H9';
const paper = 'M8 22H7.5Q2 22 2 16.5V7.5Q2 2 7.5 2H13Q18.5 2 18.5 7.25Q18.5 8.5 17.25 8.5Q10 8.5 10 16V20Q10 22 8 22Z';
const script = h(6, 6.75, 7.5, 1.875) + h(6, 10.75, 3.625, 1.875);
function contract(action, words, [mark, fill, ink = '']) {
  return work('contract-' + action, 'agreement legal terms document perjanjian syarat dokumen ' + words,
    contractPage + writing + mark, [paper + script, fill],
    { light: paper, darkStroke: writing + mark, dark: ink }, ink);
}
const renewal = 'M21 14.5A4.5 4.5 0 1 0 20.5 18.75M21.25 11.25V14.75H17.75';
const refresh = 'M20 11.5V11.25a1 1 0 0 1 2 0V15Q22 16 21 16H17.5a1 1 0 0 1 0-2H19A3.5 3.5 0 1 0 19 18a1.125 1.125 0 1 1 2 1A5.625 5.625 0 1 1 20 11.5Z';
const lens = sign([search], 16.875, 16.125, 1.2)[0];
const quote = 'M3 8Q3 3.5 7.5 3.5H16.5Q21 3.5 21 8V13Q21 17.5 16.5 17.5H13L8 21Q6 22 6 20V17.25Q3 16.5 3 13Z';
const message = 'M2 8Q2 2.5 7.5 2.5H16.5Q22 2.5 22 8V13Q22 18.5 16.5 18.5H13L8.25 21.75Q5 23.5 5 20V18Q2 17 2 13Z';
const dollar = 'M14.5 7.5H11Q9 7.5 9 9T11 10.5H13Q15 10.5 15 12T13 13.5H9.5M12 6V7.5M12 13.5V15';
const price = 'M11 6.5V6a1 1 0 0 1 2 0V6.5H14.5a1 1 0 0 1 0 2H11a.5 .5 0 0 0 0 1H13a2.5 2.5 0 0 1 0 5V15a1 1 0 0 1-2 0V14.5H9.5a1 1 0 0 1 0-2H13a.5 .5 0 0 0 0-1H11a2.5 2.5 0 0 1 0-5Z';
const order = 'M7 11H8L9.25 15H14.75L16 11H8';
const cart = 'M7.5 10H8Q8.75 10 9 11L9.75 14H14L14.75 12H11.25a1 1 0 0 1 0-2H16Q17.5 10 17 11.5L15.75 15.25Q15.5 16 14.5 16H9.5Q8.75 16 8.5 15.25L7.25 12Q6 11.25 7.5 10Z';
const wheels = dots([[10, 18], [14, 18]], 1.125);

// Preserve the scalloped edge and header shared by the existing invoices.
function invoice(action, words, [mark, fill, ink = '']) {
  const [outline, solid, slip] = invoiceArt('M8.5 7H15.5' + mark, h(7.5, 7, 9, 2) + fill);
  return work('invoice-' + action, 'bill payment transaction faktur tagihan transaksi ' + words,
    outline, solid, { light: slip, darkStroke: outline.slice(slip.length), dark: ink }, ink);
}
const bell = 'M8.25 15.5Q9.5 14.5 9.5 12.75C9.5 9 14.5 9 14.5 12.75Q14.5 14.5 15.75 15.5Q16.5 16.25 15.25 16.25H8.75Q7.5 16.25 8.25 15.5Z';
const chime = c(12, 18, 1.125);
const printer = 'M9 5.5V2.75H15V5.5M6.5 16H5.75Q2.5 16 2.5 12.75V9.25Q2.5 5.5 6.25 5.5H17.75Q21.5 5.5 21.5 9.25V12.75Q21.5 16 18.25 16H17.5';
const tray = 'M6.5 12H17.5V20Q17.5 21.75 16 20.75Q14.5 19.75 13.25 20.75Q12 21.75 10.75 20.75Q9.5 19.75 8 20.75Q6.5 21.75 6.5 20Z';
const printBody = 'M1.5 9.25Q1.5 4.5 6.25 4.5H17.75Q22.5 4.5 22.5 9.25V12.75Q22.5 17 19 17V12.5Q19 10.5 17 10.5H7Q5 10.5 5 12.5V17Q1.5 17 1.5 12.75Z';
const printDot = c(17.5, 8.25, 1);
const printLine = h(9, 15.75, 6, 1.875);
const bills = 'M3 17V7Q3 3 7 3H15';
const stack = 'M7 19.75V11Q7 7 11 7H17Q21 7 21 11V19.75Q21 22 19 20.75Q17.5 19.75 16 20.75Q14 22 12 20.75Q10.5 19.75 9 20.75Q7 22 7 19.75Z';
const copies = 'M2 17V7Q2 2 7 2H15a1.25 1.25 0 0 1 0 2.5H9Q4.5 4.5 4.5 9V17a1.25 1.25 0 0 1-2.5 0Z';
const lines = 'M11 11.5H17M11 15.5H15';
const lineCuts = h(10, 11.5, 8, 2) + h(10, 15.5, 6, 2);

// Salary, reimbursement and bidding.
const pay = 'M2.5 9Q2.5 4.25 7 5Q12 5.75 17 5Q21.5 4.25 21.5 9V15Q21.5 18.5 17.5 19Q12 20 6.5 19Q2.5 18.5 2.5 15Z';
const cheque = 'M1.5 9Q1.5 3.25 7 4Q12 4.75 17 4Q22.5 3.25 22.5 9V15Q22.5 19.25 17.5 20Q12 21 6.5 20Q1.5 19.25 1.5 15Z';
const employee = sign([user], 12, 12, 1.075)[0];
const marks = 'M6 11V13M18 11V13';
const coin = c(13.25, 6.75, 4);
const palm = 'M3 13.75H5.5Q7.25 12 9.25 12.75L13 14Q15.75 15 13.75 17H10.5M14.5 16L19 13.75C21.5 12.5 22.75 15.25 20.25 17L15.5 20.25Q13.5 21.75 10.5 20.75L5.5 19.25H3M3 12.5V20.5';
const hand = 'M3.5 13H5.25Q7.25 11.25 9.75 12L13 13.25Q15.5 14 13.5 15.5H10.25a1 1 0 0 0 0 2H13Q15 17.5 16.25 15.5L19 13.75C22 12 24 15.25 21 17.5L16 21Q13.75 22.75 10.25 21.75L5.5 20.25H3.5Z';
const block = 'M3.5 21H13';
const gavel = 'M5 9.25L11 3.25Q12 2.25 13 3.25L16.5 6.75Q17.5 7.75 16.5 8.75L10.5 14.75Q9.5 15.75 8.5 14.75L5 11.25Q4 10.25 5 9.25Z';
const haft = 'M13.5 11.75L21 19.25';
const mallet = 'M4.25 8.5L10.25 2.5Q12 .75 13.75 2.5L17.25 6Q19 7.75 17.25 9.5L11.25 15.5Q9.5 17.25 7.75 15.5L4.25 12Q2.5 10.25 4.25 8.5Z';
const stripe = diagonal(8.25, 7.25, 11.75, 10.75, .875);

export default [
  work('job-resume', 'daftar riwayat hidup cv curriculum vitae profile candidate application pelamar lamaran kerja profil',
    resume + details, r(3, 1.5, 18, 21, 5.25) + candidate + bio, { light: resume, dark: candidate + bio }, candidate),
  work('job-interview', 'wawancara kerja question hiring candidate recruitment conversation hr rekrutmen pelamar tanya jawab',
    face + shoulders + chat, [applicant, bubble + answer], { light: applicant, dark: bubble + answer }, answer),
  work('work-from-home', 'kerja dari rumah wfh remote laptop home office telecommute kantor jarak jauh daring',
    cottage + laptop + keyboard, [home + computer + screen, h(1.5, 21, 21, 2.25)],
    { light: home, dark: computer + screen, darkStroke: 'M2.5 20.5H21.5' }),
  work('coworking', 'ruang kerja bersama co working desks shared workspace office monitors meja kantor komputer',
    monitors + stands + desk, [displays, v(6.5, 11, 4), v(17.5, 11, 4), h(1.5, 15, 21), v(4, 15, 7), v(20, 15, 7)],
    { light: displays, darkStroke: stands + desk }),
  work('overtime', 'lembur work late night shift extra hours clock waktu tambahan kerja malam jam',
    dial + hands + moon, [shift + handsFill, moon], { light: shift, dark: moon, darkStroke: hands }),
  work('business-trip', 'perjalanan dinas travel flight briefcase suitcase meeting kerja pesawat koper bisnis',
    suitcase + handle, [r(1.5, 6.25, 21, 15.5, 5) + jet, r(7.5, 2, 9, 6, 2.75) + r(9.5, 4, 5, 3.5, 1)],
    { light: suitcase, dark: jet, darkStroke: handle }, jet),
  work('annual-leave', 'cuti tahunan vacation holiday pto calendar time off liburan kalender istirahat',
    calendar + binding, [r(2, 4, 20, 18.25, 5.25) + sunshine, rings],
    { light: calendar, dark: sunshine + rings }, sunshine),
  work('resignation', 'pengunduran diri resignation resign quit exit leave notice berhenti kerja keluar mundur',
    letter + heading + exit, [notice + h(6.5, 7, 6.5, 1.75), exitFill], { light: notice, darkStroke: heading, dark: exitFill }),
  work('job-promotion', 'kenaikan jabatan promotion career raise employee rank up promosi karier pangkat karyawan',
    face + shoulders + rise, [applicant, riseFill], { light: applicant, dark: riseFill }),
  work('business-plan', 'rencana bisnis strategy clipboard growth chart projection proposal strategi pertumbuhan grafik proyeksi',
    board + clip + graph, [clip, boardFill + growth], { light: boardTone, dark: clip + growth }),
  contract('add', 'buat kontrak create new add tambah baru', sign(plus, 16.75, 16.25)),
  contract('search', 'cari kontrak find review lookup tinjau telusuri', ['', lens, lens]),
  contract('renew', 'perpanjang kontrak renew extend refresh pembaruan masa berlaku', [renewal, refresh]),
  contract('end', 'akhiri kontrak cancel terminate expire batalkan putus berakhir', cross(16.75, 16.25, 1.125)),
  contract('lock', 'kontrak rahasia confidential protect secure private aman kunci privat', lock(16.75, 15.5)),
  work('price-quote', 'penawaran harga quotation estimate cost offer dollar estimasi biaya usulan dolar',
    quote + dollar, message + price, { light: message, darkStroke: dollar }),
  work('purchase-order', 'surat pesanan po procurement purchase order supply cart pengadaan pembelian belanja',
    board + clip + order, [boardFill + cart + wheels, clip], { light: boardTone, dark: clip + cart + wheels }, wheels),
  invoice('overdue', 'faktur lewat jatuh tempo unpaid late alert warning terlambat belum dibayar peringatan', sign(warning, 12, 14, .825)),
  invoice('edit', 'ubah faktur edit modify update pencil sunting perbarui pensil', sign(pen, 12, 14, .85)),
  invoice('reminder', 'pengingat tagihan reminder notification bell notifikasi lonceng', [bell, bell + chime, chime]),
  work('invoice-print', 'cetak faktur printer print bill payment receipt tagihan mesin pencetak kuitansi',
    printer + tray, [r(8, 1.75, 8, 4, 1.5), printBody + printDot, tray + printLine],
    { light: printBody, dark: [tray + printLine, printDot, r(8, 1.75, 8, 4, 1.5)] }, printDot + printLine),
  work('invoice-batch', 'kumpulan faktur billing invoices stack bulk payment batch banyak tagihan tumpukan massal',
    stack + bills + lines, [stack + lineCuts, copies], { light: stack, dark: copies + lineCuts }),
  work('payroll', 'penggajian salary paycheck staff compensation wages payment gaji pegawai karyawan upah bayaran',
    pay + marks, cheque + employee + v(6, 10, 4, 2) + v(18, 10, 4, 2), { light: pay, dark: employee, darkStroke: marks }, employee),
  work('expense-claim', 'klaim penggantian biaya reimbursement refund expense money cash hand uang pengeluaran dana',
    coin + palm, [c(13.25, 6.75, 5) + c(13.25, 6.75, 1.5), hand, v(3, 12, 9.5)],
    { light: hand, dark: [coin, v(3, 12, 9.5)] }),
  work('auction', 'lelang bid bidding gavel hammer offer sale penawaran palu jual',
    gavel + haft + block, [mallet + stripe, diagonal(14, 12.25, 21, 19.25, 1.5), h(2.5, 21, 11.5)],
    { light: mallet, dark: [stripe, diagonal(14, 12.25, 21, 19.25, 1.5), h(2.5, 21, 11.5)] }),
];
