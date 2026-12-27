import {icon,c,r} from '../draw.mjs';

const main=(id,...parts)=>icon(id,'general',...parts);
const act=(id,...parts)=>icon(id,'actions',...parts);
const house='M3.5 10.4Q3.5 8.9 4.85 7.9L10 3.95Q12 2.38 14 3.95L19.15 7.9Q20.5 8.9 20.5 10.4V17.5Q20.5 21 17 21H7Q3.5 21 3.5 17.5Z';
const heart='M12 21C10 19.9 2.5 14.5 2.5 9.05C2.5 3.55 8.55 2.1 12 6.55C15.45 2.1 21.5 3.55 21.5 9.05C21.5 14.5 14 19.9 12 21Z';
const star='M10.8 3.7Q12 1.25 13.2 3.7L15.42 8L20.3 8.77Q22.82 9.16 20.95 11L17.42 14.46L18.24 19.31Q18.7 21.93 16.31 20.68L12 18.39L7.69 20.68Q5.3 21.93 5.76 19.31L6.58 14.46L3.05 11Q1.18 9.16 3.7 8.77L8.58 8Z';
const bell='M12 3C8 3 5.75 5.83 5.75 10.1C5.75 13.43 3.5 13.67 3.5 15.8C3.5 17.5 6.3 17.5 12 17.5S20.5 17.5 20.5 15.8C20.5 13.67 18.25 13.43 18.25 10.1C18.25 5.83 16 3 12 3Z';
const mark='M5 6.5Q5 3 8.5 3H15.5Q19 3 19 6.5V19.5Q19 22 16.9 20.65L12 17.4L7.1 20.65Q5 22 5 19.5Z';
const point='M19.5 10C19.5 15.75 13.65 21.25 12 21.25S4.5 15.75 4.5 10a7.5 7.5 0 0 1 15 0Z';
const gear='M10.2 3.7Q10.5 2.4 12 2.4T13.8 3.7Q14.46 5.9 16.8 5.23Q18.3 4.77 19.18 6.25L20.4 8.4Q21.1 9.64 19.9 10.65Q18.37 12 19.9 13.35Q21.1 14.36 20.4 15.6L19.18 17.75Q18.3 19.23 16.8 18.77Q14.46 18.1 13.8 20.3Q13.5 21.6 12 21.6T10.2 20.3Q9.54 18.1 7.2 18.77Q5.7 19.23 4.82 17.75L3.6 15.6Q2.9 14.36 4.1 13.35Q5.63 12 4.1 10.65Q2.9 9.64 3.6 8.4L4.82 6.25Q5.7 4.77 7.2 5.23Q9.54 5.9 10.2 3.7Z';
const cards=[r(3,3,7,7,2),r(14,3,7,7,2),r(3,14,7,7,2),r(14,14,7,7,2)];
const funnel='M3 5.5Q3 4 4.5 4H19.5Q21 4 21 5.5V6.45Q21 7.25 20.2 8L14.5 13.7V18Q14.5 19 13.48 19.45L10.9 20.6Q9.5 21.23 9.5 19.6V13.7L3.8 8Q3 7.25 3 6.45Z';
const layer='M10.6 3.35Q12 2.65 13.4 3.35L20.65 7Q22.35 7.85 20.65 8.7L13.4 12.35Q12 13.05 10.6 12.35L3.35 8.7Q1.65 7.85 3.35 7Z';
const eye='M2.35 12Q5.85 5.5 12 5.5T21.65 12Q18.15 18.5 12 18.5T2.35 12Z';
const flag='M4.5 5C9 0 15 8.5 20 4V14C15 18.5 9 10 4.5 15Z';
const sparkle='M10 3.5C11.3 10.1 12 11.1 17.8 12.5C12 13.9 11.3 14.9 10 21.5C8.7 14.9 8 13.9 2.2 12.5C8 11.1 8.7 10.1 10 3.5Z';
const pen='M4.2 14.75L15.52 3.43Q17.43 1.5 19.4 3.5L20.5 4.6Q22.5 6.57 20.57 8.48L9.25 19.8L3 21Z';
const bin='M5 6.6L6 18Q6.2 21 9 21H15Q17.8 21 18 18L19 6.6Z';
const tray='M3.5 15.5V17.5Q3.5 21 7 21H17Q20.5 21 20.5 17.5V15.5';
const trayBold='M2.5 15.5a1.3 1.3 0 0 1 2.6 0V17Q5.1 19.4 7.5 19.4H16.5Q18.9 19.4 18.9 17V15.5a1.3 1.3 0 0 1 2.6 0V17Q21.5 22 16.5 22H7.5Q2.5 22 2.5 17Z';
const chain='M9 8L6.6 8Q2.5 8 2.5 12T6.6 16H9M15 8H17.4Q21.5 8 21.5 12T17.4 16H15';
const door='M10 3H7Q3.5 3 3.5 6.5V17.5Q3.5 21 7 21H10';
const body='M3 6Q3 2.5 6.5 2.5H11Q13.5 2.5 13.5 5V8.9H9a3.1 3.1 0 0 0 0 6.2H13.5V19Q13.5 21.5 11 21.5H6.5Q3 21.5 3 18Z';
const tick='M5.15 12.3L9.9 17.05L19.25 7.7';
const tickSmall='M7.75 12.15L10.75 15.1L16.6 9.25';
const alert='M9.7 4.63Q12 .6 14.3 4.63L21.1 16.9Q23 20.5 19 20.5H5Q1 20.5 2.9 16.9Z';
const cap='M9.5 9.4C10 6.2 15.05 6.8 14.65 9.9C14.44 11.6 12 11.8 12 13.5';
const orb=c(12,12,9.5);
const dot=(x,y)=>c(x,y,1.08);
function glass(id,words,kind=''){
  const disc=c(10.4,10.4,7.6);
  const h='M7.3 10.4H13.5';
  return icon(id,kind?'actions':'general',words,disc+'M16 16L21 21'+(kind?h:'')+(kind==='plus'?'M10.4 7.3V13.5':''),
    [c(10,10,8)+c(10,10,5.35),'M14.2 16.75L16.75 14.2L21.33 18.8A1.8 1.8 0 0 1 18.8 21.33Z',...(kind?[r(6.7,9.1,6.6,1.8,.9)]:[]),...(kind==='plus'?[r(9.1,6.7,1.8,6.6,.9)]:[])],disc);
}
export default [
  main('home','house rumah beranda awal',house+'M9.2 21V16.6a2.8 2.8 0 0 1 5.6 0V21','M2.5 10Q2.5 8.5 4 7.36L10 2.9Q12 1.35 14 2.9L20 7.36Q21.5 8.5 21.5 10V18Q21.5 21.5 18 21.5H14.5V16.8a2.5 2.5 0 0 0-5 0V21.5H6Q2.5 21.5 2.5 18Z',house+'M9.2 21V16.6a2.8 2.8 0 0 1 5.6 0V21Z'),
  glass('search','cari pencarian temukan kaca pembesar find'),
  main('heart','hati cinta suka favorit love like',heart,heart,heart),
  main('star','bintang nilai rating favorit favorite',star,star,star),
  main('bell','notification lonceng notifikasi alert pengingat reminder',bell+'M9.75 20Q12 22.8 14.25 20',[bell,'M9 19.25H15C14.45 22.65 9.55 22.65 9 19.25Z'],bell),
  main('bookmark','simpan penanda tandai favorit save',mark,mark,mark),
  main('calendar','kalender date tanggal agenda jadwal',r(3,5,18,16,3.4)+'M7.5 3V7M16.5 3V7M3.5 10.5H20.5',[r(2.5,4.5,19,17,3.6)+r(4.2,9.3,15.6,1.6,.8)+c(8,15,1.25)+c(12,15,1.25),r(6.25,2,2.5,5.5,1.25),r(15.25,2,2.5,5.5,1.25)],'M3 10.5V8.5Q3 5 6.5 5H17.5Q21 5 21 8.5V10.5Z',dot(8,15)+dot(12,15)),
  main('clock','time jam waktu history riwayat',orb+'M12 6.5V12L15.75 14.25',c(12,12,10)+'M11 6.5a1 1 0 0 1 2 0V11.4L16.3 13.4a1 1 0 0 1-1.06 1.7L11 12.58Z','M12 12V2.5A9.5 9.5 0 0 1 20.23 16.75Z'),
  main('location','pin map tempat peta lokasi alamat marker',point+c(12,10,2.8),point+c(12,10,2.7),point+c(12,10,2.8)),
  main('settings','gear pengaturan preferensi setelan roda gigi',gear+c(12,12,3.2),gear+c(12,12,3.26),gear+c(12,12,3.2)),
  main('grid','kisi galeri aplikasi layout apps tiles',cards,cards,[cards[0],cards[3]]),
  main('list','daftar menu baris bullets','M9 5.5H21M9 12H21M9 18.5H21',[5.5,12,18.5].flatMap(y=>[r(8,y-1.4,13.5,2.8,1.4),c(4,y,1.8)]),[5.5,12,18.5].map(y=>r(8.5,y,13,2.45,1.2)),[5.5,12,18.5].map(y=>dot(4,y))),
  main('menu','hamburger garis bar navigasi','M3 5.5H21M3 12H21M3 18.5H15',[r(2.5,4,19,3,1.5),r(2.5,10.5,19,3,1.5),r(2.5,17,13,3,1.5)],[r(2.5,5.5,19,2.8,1.3),r(2.5,12,19,2.8,1.3),r(2.5,18.5,13,2.8,1.3)]),
  main('more','ellipsis dots opsi titik lainnya horizontal',[5,12,19].map(x=>c(x,12,1)),[5,12,19].map(x=>c(x,12,2.35)),r(1.8,8.4,20.4,7.2,3.6)),
  main('filter','saring corong sortir',funnel,funnel,'M3 4H21V6L18 10H6L3 6Z'),
  main('layers','lapisan tumpukan stack',layer+'M3 12.4L10.6 16.2Q12 16.9 13.4 16.2L21 12.4M3 16.7L10.6 20.5Q12 21.2 13.4 20.5L21 16.7',[layer,...[12.4,16.7].map(y=>'M3.7 '+(y-1)+'l7 3.5q1.3.65 2.6 0l7-3.5a1.1 1.1 0 0 1 1 2l-8 4q-1.3.65-2.6 0l-8-4a1.1 1.1 0 0 1 1-2Z')],layer),
  main('eye','show lihat mata tampil tampilkan visible',eye+c(12,12,2.8),eye+c(12,12,3.5),eye+c(12,12,2.8)),
  main('eye-off','hide sembunyi rahasia mata private','M3 3L21 21M6.25 7.8Q3.9 9.1 2.35 12Q6 18.5 12 18.5Q14.65 18.5 16.5 17.1M10 5.7Q17.1 4.25 21.65 12L19.5 14.9M10 10a2.83 2.83 0 0 0 4 4',['M8.3 6.05Q16.2 3.1 21.95 12Q21.1 13.8 19.04 15.68L15.4 12.04A3.4 3.4 0 0 0 12 8.6ZM5 8.04Q3 9.6 2.05 12Q7.72 21 16 17.9L12.4 15.35A3.4 3.4 0 0 1 8.6 11.6Z','M2.45 3.96a1.07 1.07 0 0 1 1.51-1.51l17.59 17.59a1.07 1.07 0 0 1-1.51 1.51Z'],eye),
  main('flag','bendera mark report lapor',flag+'M4.5 15V21',[r(3.4,3.3,2.2,18.7,1.1),flag],flag),
  main('sparkles','kilau bintang ajaib ai magic',sparkle+'M19 2.5V7.5M16.5 5H21.5',[sparkle,'M19 1.5Q19.4 4.6 22.5 5Q19.4 5.4 19 8.5Q18.6 5.4 15.5 5Q18.6 4.6 19 1.5Z'],sparkle),
  act('plus','add buat tambah new','M12 4V20M4 12H20',[r(10.4,3,3.2,18,1.6),r(3,10.4,18,3.2,1.6)],r(2,2,20,20,6)),
  act('minus','remove kurang hapus subtract','M4 12H20',r(3,10.4,18,3.2,1.6),r(2,2,20,20,6)),
  act('check','centang benar sukses selesai done confirm',tick,'M3.5 13.1A1.55 1.55 0 0 1 5.7 10.9L9.6 14.8L18.35 6.05A1.55 1.55 0 0 1 20.55 8.25L10.7 18.1Q9.6 19.2 8.5 18.1Z',r(2,2,20,20,6)),
  act('close','x cancel tutup batal silang','M5 5L19 19M5 19L19 5',['M4 6.2A1.55 1.55 0 0 1 6.2 4L20 17.8A1.55 1.55 0 0 1 17.8 20Z','M4 17.8A1.55 1.55 0 0 0 6.2 20L20 6.2A1.55 1.55 0 0 0 17.8 4Z'],r(2,2,20,20,6)),
  act('edit','pen pencil pensil tulis sunting ubah',pen+'M13.6 5.4L18.6 10.4M13.5 21H21',[pen+'M13 6L18 11L19.25 9.75L14.25 4.75Z',r(12,19.5,10,2,1)],'M4.2 14.75L13.6 5.4L18.6 10.4L9.25 19.8Z'),
  act('trash','delete bin hapus sampah',bin+'M3 6.5H21M8.5 6V5Q8.5 3 10.5 3H13.5Q15.5 3 15.5 5V6M10 10.5V16.5M14 10.5V16.5',[r(2.25,4.7,19.5,2.2,1.1),r(8,2,8,4,2),'M4.4 8.5H19.6L18.7 18.75Q18.5 21.5 15.5 21.5H8.5Q5.5 21.5 5.3 18.75Z'+r(9,11,1.8,7,.9)+r(13.2,11,1.8,7,.9)],bin),
  act('copy','duplicate duplikat salin',r(8,8,13,13,3.5)+'M4.7 15.25Q2.8 14.35 2.8 11.8V6.5Q2.8 2.8 6.5 2.8H12Q14.55 2.8 15.35 4.8',[r(7.8,7.8,13.8,13.8,3.6),'M6 15Q2.4 15 2.4 11.5V6Q2.4 2.4 6 2.4H11.5Q15 2.4 15 6H10.5Q6 6 6 10.5Z'],r(8,8,13,13,3.5)),
  act('download','unduh simpan turun',tray+'M12 3V15M7 10L12 15L17 10',[trayBold,'M10.65 3.5a1.35 1.35 0 0 1 2.7 0V11L16.1 8.25a1.35 1.35 0 0 1 1.9 1.9L13 15.15Q12 16.15 11 15.15L6 10.15a1.35 1.35 0 0 1 1.9-1.9L10.65 11Z'],tray+'Z'),
  act('upload','unggah kirim naik',tray+'M12 15V3M7 8L12 3L17 8',[trayBold,'M10.65 14.5a1.35 1.35 0 0 0 2.7 0V7L16.1 9.75a1.35 1.35 0 0 0 1.9-1.9L13 2.85Q12 1.85 11 2.85L6 7.85a1.35 1.35 0 0 0 1.9 1.9L10.65 7Z'],tray+'Z'),
  act('share','bagikan kirim jaringan',c(6,12,3)+c(18,5.5,3)+c(18,18.5,3)+'M8.7 10.6L15.3 6.9M8.7 13.4L15.3 17.1',[c(6,12,3.7),c(18,5.5,3.5),c(18,18.5,3.5),'M6 10.7L18 4.2V6.85L8.4 12L18 17.15V19.8L6 13.3Z'],c(6,12,3)+c(18,5.5,3)+c(18,18.5,3)),
  act('link','tautan koneksi rantai url chain',chain+'M8.5 12H15.5',['M9 6.5a1.2 1.2 0 0 1 0 2.4H7a3.1 3.1 0 0 0 0 6.2H9a1.2 1.2 0 0 1 0 2.4H7a5.5 5.5 0 0 1 0-11Z','M15 6.5a1.2 1.2 0 0 0 0 2.4H17a3.1 3.1 0 0 1 0 6.2H15a1.2 1.2 0 0 0 0 2.4H17a5.5 5.5 0 0 0 0-11Z',r(7,10.8,10,2.4,1.2)],chain),
  act('log-in','login masuk sign in',door+'M21 12H8.5M13 7.5L8.5 12L13 16.5',[body,'M20.5 11a1 1 0 0 1 0 2H10.8L13 15.2a1 1 0 0 1-1.4 1.4l-3.9-3.9q-.7-.7 0-1.4l3.9-3.9a1 1 0 0 1 1.4 1.4L10.8 11Z'],door+'Z'),
  act('log-out','logout keluar sign out',door+'M8.5 12H21M16.5 7.5L21 12L16.5 16.5',[body,'M9 11a1 1 0 0 0 0 2H18.7L16.5 15.2a1 1 0 0 0 1.4 1.4l3.9-3.9q.7-.7 0-1.4l-3.9-3.9a1 1 0 0 0-1.4 1.4L18.7 11Z'],door+'Z'),
  glass('zoom-in','perbesar tambah kaca pembesar','plus'),
  glass('zoom-out','perkecil kurang kaca pembesar','minus'),
  act('check-circle','success berhasil selesai centang valid',orb+tickSmall,c(12,12,10)+'M7 12.9a1.1 1.1 0 0 1 1.55-1.55l2.2 2.15 5.15-5.1a1.1 1.1 0 0 1 1.55 1.55l-5.9 5.9q-.8.8-1.6 0Z',orb),
  act('alert','peringatan warning bahaya error tanda seru',alert+'M12 9V13',alert+r(11,8.5,2,5,1)+c(12,16.5,1.15),alert,dot(12,16.5)),
  act('info','informasi detail keterangan',orb+'M11.2 11.5H12V16.75',c(12,12,10)+c(12,7.8,1.3)+r(10.9,10.55,2.2,7,1.1),orb,dot(12,7.7)),
  act('help','bantuan question tanya faq',orb+cap,c(12,12,10)+'M8.5 9.2C9.3 4.4 16.6 5.4 15.7 10.35C15.4 12 13 12.6 13 13.5a1 1 0 0 1-2 0C11 11.5 13.7 11.1 13.7 9.6C13.7 7.85 10.9 7.65 10.5 9.5a1 1 0 0 1-2-.3Z'+c(12,16.95,1.18),orb,dot(12,16.95)),
  act('ban','blokir dilarang stop larangan',orb+'M5.35 5.35L18.65 18.65',c(12,12,10)+'M5.95 7.7A7.4 7.4 0 0 0 16.3 18.05ZM7.7 5.95A7.4 7.4 0 0 1 18.05 16.3Z','M5.35 5.35A9.4 9.4 0 0 0 18.65 18.65Z')
];
