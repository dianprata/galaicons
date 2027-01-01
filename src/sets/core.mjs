import {icon,c,r} from '../draw.mjs';
import { house, heart, bellFrame, calendarFrame } from './smile-forms.mjs';
import { bin, binLid, binTopFill, binFill } from './shared-shapes.mjs';
import { sign } from './controls-parts.mjs';
import { diagonal } from './studio-common.mjs';

const main=(id,...parts)=>icon(id,'general',...parts);
const act=(id,...parts)=>icon(id,'actions',...parts);
const entry = 'M9.25 20.68V16a2.75 2.75 0 0 1 5.5 0v4.68';
const star='M9.75 5Q12 .25 14.25 5L15.1 6.8Q15.5 7.7 16.6 7.85L19.1 8.2Q23.75 8.9 20.25 12.2L18.6 13.75Q17.75 14.5 18 15.7L18.45 18Q19.25 22.75 15.15 20.45L13 19.3Q12 18.75 11 19.3L8.85 20.45Q4.75 22.75 5.55 18L6 15.7Q6.25 14.5 5.4 13.75L3.75 12.2Q.25 8.9 4.9 8.2L7.4 7.85Q8.5 7.7 8.9 6.8Z';
const mark='M5 7.25Q5 3 9.25 3H14.75Q19 3 19 7.25V19Q19 22.5 16.25 20.5L13.65 18.65Q12 17.5 10.35 18.65L7.75 20.5Q5 22.5 5 19Z';
const point='M19.5 10C19.5 16.15 13.78 21.25 12 21.25C10.22 21.25 4.5 16.15 4.5 10A7.5 7.5 0 0 1 19.5 10Z';
const gear='M10.2 3.7Q10.5 2.4 12 2.4Q13.5 2.4 13.8 3.7Q14.39 6.01 16.8 5.23Q18.3 4.77 19.18 6.25L20.4 8.4Q21.1 9.64 19.9 10.65Q18.37 12 19.9 13.35Q21.1 14.36 20.4 15.6L19.18 17.75Q18.3 19.23 16.8 18.77Q14.39 17.99 13.8 20.3Q13.5 21.6 12 21.6Q10.5 21.6 10.2 20.3Q9.61 17.99 7.2 18.77Q5.7 19.23 4.82 17.75L3.6 15.6Q2.9 14.36 4.1 13.35Q5.63 12 4.1 10.65Q2.9 9.64 3.6 8.4L4.82 6.25Q5.7 4.77 7.2 5.23Q9.61 6.01 10.2 3.7Z';
export const cards=[r(3,3,7,7,2.875),r(14,3,7,7,2.875),r(3,14,7,7,2.875),r(14,14,7,7,2.875)];
export const funnel='M3 6Q3 3.75 5.5 3.75H18.5Q21 3.75 21 6Q21 7.25 19.5 8.75L15.5 12.75Q14.5 13.75 14.5 15V17.75Q14.5 19 13.25 19.65L11.5 20.5Q9.5 21.5 9.5 19.25V15Q9.5 13.75 8.5 12.75L4.5 8.75Q3 7.25 3 6Z';
const layer='M9.5 3.75Q12 2.5 14.5 3.75L20.25 6.5Q23 7.85 20.25 9.25L14.5 12Q12 13.25 9.5 12L3.75 9.25Q1 7.85 3.75 6.5Z';
const eye='M2.89 11.07Q6.31 5.5 12 5.5Q17.69 5.5 21.11 11.07Q21.65 12 21.11 12.93Q17.69 18.5 12 18.5Q6.31 18.5 2.89 12.93Q2.35 12 2.89 11.07Z';
// The pupil and lid end 3.2 units from the slash. The filled edge follows
// the 0.9-unit round caps, leaving the same 1.4-unit gap at default weight.
const hiddenEyeHalf = [
  'M10.17 5.65Q11.06 5.5 12 5.5Q17.69 5.5 21.11 11.07Q21.65 12 21.11 12.93Q20.39 14.11 19.56 15.04' +
    'M13.34 8.82C14.17 9.17 14.83 9.83 15.18 10.66',
  'M10.02 4.76Q10.98 4.6 12 4.6Q18.18 4.6 21.88 10.6Q22.69 12 21.88 13.4Q21.1 14.68 20.23 15.64' +
    'C19.89 16.03 19.29 16.04 18.92 15.68L15.44 12.2C15.56 10.14 13.86 8.44 11.8 8.56L9.53 6.29C9.02 5.77 9.3 4.88 10.02 4.76Z',
];
const [oppositeLid, oppositeFill] = sign(hiddenEyeHalf, 24, 24, 1, 180);
const hiddenEyeFills = [hiddenEyeHalf[1], oppositeFill];
const flag='M4.5 5C9.75 .25 14 8.5 18.75 4.75Q20.5 3.5 20.5 5.75V12.75Q20.5 14 19.5 14.75C14.25 18.75 9.75 10.5 4.5 15Z';
const sparkle = 'M9.55 4.5Q10.45 2 11.35 4.5C12.45 8.3 13.9 9.9 17.2 11.3Q19.45 12.3 17.2 13.3C13.9 14.7 12.45 16.3 11.35 20.1Q10.45 22.6 9.55 20.1C8.45 16.3 7 14.7 3.7 13.3Q1.45 12.3 3.7 11.3C7 9.9 8.45 8.3 9.55 4.5Z';
const smallSparkle = 'M18.5 2.45Q19.25 1.25 20 2.45Q20.6 4 21.9 4.3Q23.15 5 21.9 5.7Q20.6 6 20 7.55Q19.25 8.75 18.5 7.55Q17.9 6 16.6 5.7Q15.35 5 16.6 4.3Q17.9 4 18.5 2.45Z';
const pen='M4.25 14.5L15.25 3.5Q17.5 1.25 19.75 3.5L20.5 4.25Q22.75 6.5 20.5 8.75L9.5 19.75Q9 20.25 8 20.5L5 21Q2.5 21.5 3 19L3.5 16Q3.75 15 4.25 14.5Z';
const tray='M3.5 15V16.75Q3.5 19.5 6.5 20.25Q12 21.75 17.5 20.25Q20.5 19.5 20.5 16.75V15';
const trayBold='M2.25 15.5a1.35 1.35 0 0 1 2.7 0v1.25q0 1.75 2 2.2Q12 20.3 17.05 18.95q2-.45 2-2.2V15.5a1.35 1.35 0 0 1 2.7 0v1.25q0 3.95-4 4.85Q12 23 6.25 21.6q-4-.9-4-4.85Z';
const shareNodes = c(6,12,3.25)+c(18,5.5,3.25)+c(18,18.5,3.25);
// Stop each round cap on the ring, along the line between the two centers.
const shareLinks = 'M8.88 10.44L15.12 7.06M8.88 13.56L15.12 16.94';
const chain='M9.5 7.75H6.75a4.25 4.25 0 0 0 0 8.5H9.5M14.5 7.75h2.75a4.25 4.25 0 0 1 0 8.5H14.5';
const door='M10 3H7.72Q3.5 3 3.5 7.22V16.78Q3.5 21 7.72 21H10';
const entrance='M3 6.95Q3 2.5 7.45 2.5H10.06Q12.5 2.5 13.25 4.25Q13.75 5.5 12.5 5.5Q11 5.5 10 6.5L6.5 10Q4.5 12 6.5 14L10 17.5Q11 18.5 12.5 18.5Q13.75 18.5 13.25 19.75Q12.5 21.5 10.06 21.5H7.45Q3 21.5 3 17.05Z';
const body='M3 6.95Q3 2.5 7.45 2.5H10.06Q13.5 2.5 13.5 5.94V8.06Q13.5 8.9 12.4 8.9H9A3.1 3.1 0 0 0 9 15.1H12.4Q13.5 15.1 13.5 15.94V18.06Q13.5 21.5 10.06 21.5H7.45Q3 21.5 3 17.05Z';
const tick='M5.15 12.3L9.12 16.27Q9.9 17.05 10.68 16.27L19.25 7.7';
const tickSmall='M7.75 12.15L9.97 14.33Q10.75 15.1 11.53 14.32L16.6 9.25';
const alert='M9.7 4.63Q12 0.28 14.3 4.63L21.1 16.9Q23.24 20.64 19 20.5Q12 22.08 5 20.5Q0.76 20.64 2.9 16.9Z';
const cap='M9.5 9.4C10.04 5.94 15.08 6.55 14.65 9.9C14.42 11.74 12 11.66 12 13.5';
const orb=c(12,12,9.75);
const dot=(x,y)=>c(x,y,1.08);
function glass(id,words,kind=''){
  const disc=c(10.5,10.5,8);
  const h='M7.4 10.5H13.6';
  return icon(id,kind?'actions':'general',words,disc+'M16.18 16.18L20.75 20.75'+(kind?h:'')+(kind==='plus'?'M10.5 7.4V13.6':''),
    [c(10,10,8.375)+c(10,10,5.625),'M14.98 15.97L15.97 14.98Q16.75 14.2 17.53 14.98L21.33 18.8A1.8 1.8 0 0 1 18.8 21.33L14.98 17.53Q14.2 16.75 14.98 15.97Z',...(kind?[r(6.7,9.1,6.6,1.8,.9)]:[]),...(kind==='plus'?[r(9.1,6.7,1.8,6.6,.9)]:[])],disc);
}
export default [
  main('home', 'house rumah beranda awal',
    house + entry,
    'M2.25 11Q2.1 8.65 4.3 7L9.6 3Q12 1.2 14.4 3L19.7 7Q21.9 8.65 21.75 11L21.3 16.75Q20.95 20.45 17.25 21.25L15.9 21.55Q14.75 21.75 14.75 20.6V16a2.75 2.75 0 0 0-5.5 0v4.6Q9.25 21.75 8.1 21.55L6.75 21.25Q3.05 20.45 2.7 16.75Z',
    house + entry + 'Q12 21.06 9.25 20.68Z'),
  glass('search','cari pencarian temukan kaca pembesar find'),
  main('heart','hati cinta suka favorit love like',heart,heart,heart),
  main('star','bintang nilai rating favorit favorite',star,star,star),
  main('bell', 'notification lonceng notifikasi alert pengingat reminder',
    ...bellFrame()),
  main('bookmark','simpan penanda tandai favorit save',mark,mark,mark),
  main('calendar', 'kalender date tanggal agenda jadwal',
    ...calendarFrame(
      '',
      c(7.5,16,1.25) + c(12,16,1.25) + c(16.5,16,1.25),
      dot(7.5,16) + dot(12,16) + dot(16.5,16))),
  main('clock','time jam waktu history riwayat',orb+'M12 6.5V10.9Q12 12 12.94 12.57L15.75 14.25',c(12,12,10.5)+'M11 6.5A1 1 0 0 1 13 6.5V10.3Q13 11.4 13.94 11.97L16.3 13.4A1 1 0 0 1 15.24 15.1L11.95 13.14Q11 12.58 11 11.48Z','M12 10.9V2.5A9.5 9.5 0 0 1 20.23 16.75L12.95 12.55Q12 12 12 10.9Z'),
  main('location','pin map tempat peta lokasi alamat marker',point+c(12,10,3),point+c(12,10,3),point+c(12,10,3)),
  main('settings','gear pengaturan preferensi setelan roda gigi',gear+c(12,12,3.5),gear+c(12,12,3.5),gear+c(12,12,3.5)),
  main('grid','kisi galeri aplikasi layout apps tiles',cards,cards,[cards[0],cards[3]]),
  main('list','daftar menu baris bullets','M9 5.5H21M9 12H21M9 18.5H17',[5.5,12,18.5].flatMap(y=>[r(8,y-1.4,y>15?10:13.5,2.8,1.4),c(4,y,2)]),[5.5,12,18.5].map(y=>r(8,y,y>15?10:14,2.5,1.25)),[5.5,12,18.5].map(y=>dot(4,y))),
  main('menu','hamburger garis bar navigasi','M3 5.5H21M3 12H21M3 18.5H14',[r(2.5,4,19,3,1.5),r(2.5,10.5,19,3,1.5),r(2.5,17,12.5,3,1.5)],[r(2.5,5.5,19,2.8,1.3),r(2.5,12,19,2.8,1.3),r(2.5,18.5,12.5,2.8,1.4)]),
  main('more','ellipsis dots opsi titik lainnya horizontal',[5,12,19].map(x=>c(x,12,1.125)),[5,12,19].map(x=>c(x,12,2.5)),r(1.8,8.4,20.4,7.2,3.6),[5,12,19].map(x=>c(x,12,1.125))),
  main('filter','saring corong sortir',funnel,funnel,'M3.72 4H20.28Q21 4 21 4.72V6L18 10H6L3 6V4.72Q3 4 3.72 4Z'),
  main('layers','lapisan tumpukan stack',layer+'M3 12.4L10.6 16.2Q12 16.9 13.4 16.2L21 12.4M3 16.7L10.6 20.5Q12 21.2 13.4 20.5L21 16.7',[layer,...[12.4,16.7].map(y=>'M3.7 '+(y-1)+'l7 3.5q1.3.65 2.6 0l7-3.5a1.1 1.1 0 0 1 1 2l-8 4q-1.3.65-2.6 0l-8-4a1.1 1.1 0 0 1 1-2Z')],layer),
  main('eye','show lihat mata tampil tampilkan visible',eye+c(12,12,3),eye+c(12,12,3.75),eye+c(12,12,3)),
  main('eye-off','hide sembunyi rahasia mata private',
    'M3 3L21 21' + hiddenEyeHalf[0] + oppositeLid,
    [...hiddenEyeFills, diagonal(3, 3, 21, 21, .9)], hiddenEyeFills),
  main('flag','bendera mark report lapor',flag+'M4.5 15V21',[r(3.4,3.3,2.2,18.7,1.1),flag],flag),
  main('sparkles', 'kilau bintang ajaib ai magic',
    sparkle, [sparkle, smallSparkle], sparkle, smallSparkle),
  act('plus','add buat tambah new','M12 4.5V19.5M4.5 12H19.5',[r(10.25,3,3.5,18,1.75),r(3,10.25,18,3.5,1.75)],r(2,2,20,20,7.25)),
  act('minus','remove kurang hapus subtract','M4.5 12H19.5',r(3,10.25,18,3.5,1.75),r(2,2,20,20,7.25)),
  act('check','centang benar sukses selesai done confirm',tick,'M4.7 13.48A1.55 1.55 0 0 1 6.9 11.28L9 13.38Q9.78 14.16 10.56 13.38L17.5 7.25A1.55 1.55 0 0 1 19.7 9.45L11.54 16.68Q9.78 18.44 8.02 16.68Z',r(2,2,20,20,7.25)),
  act('close','x cancel tutup batal silang','M5.5 5.5L18.5 18.5M5.5 18.5L18.5 5.5',['M4 6.2A1.75 1.75 0 0 1 6.2 4L20 17.8A1.75 1.75 0 0 1 17.8 20Z','M4 17.8A1.75 1.75 0 0 0 6.2 20L20 6.2A1.75 1.75 0 0 0 17.8 4Z'],r(2,2,20,20,7.25)),
  act('edit','pen pencil pensil tulis sunting ubah',pen+'M13.6 5.4L18.6 10.4M13.5 20.25Q17.25 21.5 21 20.25',[pen+'M13.45 6.45L17.55 10.55Q18 11 18.45 10.55L18.8 10.2Q19.25 9.75 18.8 9.3L14.7 5.2Q14.25 4.75 13.8 5.2L13.45 5.55Q13 6 13.45 6.45Z','M13.5 19Q17.25 20.25 21 19a1.2 1.2 0 0 1 .5 2.3q-4.25 1.4-8.5 0a1.2 1.2 0 0 1 .5-2.3Z'],'M4.98 13.97L12.82 6.18Q13.6 5.4 14.38 6.18L17.82 9.62Q18.6 10.4 17.82 11.18L10.03 19.02Q9.25 19.8 8.47 19.02L4.98 15.53Q4.2 14.75 4.98 13.97Z'),
  act('trash','delete bin hapus sampah',bin+binLid+'M9.75 11L10 16.25M14.25 11L14 16.25',
    [...binTopFill, binFill+r(9,11,1.8,7,.9)+r(13.2,11,1.8,7,.9)],binFill),
  act('copy','duplicate duplikat salin',r(8,8,13,13,4.75)+'M4.7 15.25Q2.8 14.35 2.8 11.8V7.45Q2.8 2.8 7.45 2.8H12Q14.55 2.8 15.35 4.8',[r(7.8,7.8,13.8,13.8,4.85),'M4.98 14.92Q2.4 14.47 2.4 11.5V6.95Q2.4 2.4 6.95 2.4H11.5Q14.47 2.4 14.92 4.98Q15 6 14.13 6H11.45Q6 6 6 11.45V14.13Q6 15 4.98 14.92Z'],r(8,8,13,13,4.75)),
  act('download','unduh simpan turun',tray+'M12 3V14.5M7 10L11.22 14.22Q12 15 12.78 14.22L17 10',[trayBold,'M10.65 3.5A1.35 1.35 0 0 1 13.35 3.5V9.77Q13.35 11 14.22 10.13L16.1 8.25A1.35 1.35 0 0 1 18 10.15L13.6 14.55Q12 16.15 10.4 14.55L6 10.15A1.35 1.35 0 0 1 7.9 8.25L9.78 10.13Q10.65 11 10.65 9.77Z'],tray+'Z'),
  act('upload','unggah kirim naik',tray+'M12 15V3.5M7 8L11.22 3.78Q12 3 12.78 3.78L17 8',[trayBold,'M10.65 14.5A1.35 1.35 0 0 0 13.35 14.5V8.23Q13.35 7 14.22 7.87L16.1 9.75A1.35 1.35 0 0 0 18 7.85L13.6 3.45Q12 1.85 10.4 3.45L6 7.85A1.35 1.35 0 0 0 7.9 9.75L9.78 7.87Q10.65 7 10.65 8.23Z'],tray+'Z'),
  act('share','bagikan kirim jaringan',shareNodes+shareLinks,[c(6,12,4),c(18,5.5,3.75),c(18,18.5,3.75),'M6.82 10.25L17.16 4.65Q18 4.2 18 5.15V5.9Q18 6.85 17.16 7.3L9.49 11.42Q8.4 12 9.49 12.58L17.16 16.7Q18 17.15 18 18.1V18.85Q18 19.8 17.16 19.35L6.82 13.75Q6 13.3 6 12.36V11.64Q6 10.7 6.82 10.25Z'],shareNodes),
  act('link','tautan koneksi rantai url chain',chain+'M8.5 12H15.5',['M9 6.5a1.2 1.2 0 0 1 0 2.4H7a3.1 3.1 0 0 0 0 6.2H9a1.2 1.2 0 0 1 0 2.4H7a5.5 5.5 0 0 1 0-11Z','M15 6.5a1.2 1.2 0 0 0 0 2.4H17a3.1 3.1 0 0 1 0 6.2H15a1.2 1.2 0 0 0 0 2.4H17a5.5 5.5 0 0 0 0-11Z',r(6.5,10.6,11,2.8,1.4)],chain),
  act('log-in','login masuk sign in',door+'M21 12H9M13 7.5L9.28 11.22Q8.5 12 9.28 12.78L13 16.5',[entrance,'M20.5 11A1 1 0 0 1 20.5 13H11.92Q10.8 13 11.59 13.79L13 15.2A1 1 0 0 1 11.6 16.6L8.12 13.12Q7 12 8.12 10.88L11.6 7.4A1 1 0 0 1 13 8.8L11.59 10.21Q10.8 11 11.92 11Z'],body),
  act('log-out','logout keluar sign out',door+'M8.5 12H20.5M16.5 7.5L20.22 11.22Q21 12 20.22 12.78L16.5 16.5',[body,'M9 11A1 1 0 0 0 9 13H17.58Q18.7 13 17.91 13.79L16.5 15.2A1 1 0 0 0 17.9 16.6L21.38 13.12Q22.5 12 21.38 10.88L17.9 7.4A1 1 0 0 0 16.5 8.8L17.91 10.21Q18.7 11 17.58 11Z'],door+'Z'),
  glass('zoom-in','perbesar tambah kaca pembesar','plus'),
  glass('zoom-out','perkecil kurang kaca pembesar','minus'),
  act('check-circle','success berhasil selesai centang valid',orb+tickSmall,c(12,12,10.5)+'M7 12.9A1.1 1.1 0 0 1 8.55 11.35L9.96 12.73Q10.75 13.5 11.53 12.73L15.9 8.4A1.1 1.1 0 0 1 17.45 9.95L12.03 15.37Q10.75 16.65 9.47 15.37Z',orb),
  act('alert','peringatan warning bahaya error tanda seru',alert+'M12 9V13',alert+r(11,8.5,2,5,1)+c(12,16.5,1.25),alert,dot(12,16.5)),
  act('info','informasi detail keterangan',orb+'M11.2 11.5H12V16.75',c(12,12,10.5)+c(12,7.8,1.375)+r(10.9,10.55,2.2,7,1.1),orb,dot(12,7.7)),
  act('help','bantuan question tanya faq',orb+cap,c(12,12,10.5)+'M8.5 9.2C9.36 4.02 16.67 5.01 15.7 10.35C15.38 12.13 13 12.53 13 13.5A1 1 0 0 1 11 13.5C11 11.34 13.7 11.22 13.7 9.6C13.7 7.71 10.93 7.5 10.5 9.5A1 1 0 0 1 8.5 9.2Z'+c(12,16.95,1.25),orb,dot(12,16.95)),
  act('ban','blokir dilarang stop larangan',orb+'M5.13 5.13L18.87 18.87',c(12,12,10.5)+'M5.95 7.7A7.4 7.4 0 0 0 16.3 18.05ZM7.7 5.95A7.4 7.4 0 0 1 18.05 16.3Z','M5.106 5.106A9.75 9.75 0 0 0 18.894 18.894Z')
];
