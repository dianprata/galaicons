import { c, r, icon } from '../draw.mjs';

// The negative space in the solid landscape is the sky, not a second outline.
const picture = r(3, 3.5, 18, 17, 4);
const hills = 'M3 16l4.2-4.2q1.3-1.3 2.6 0l3.7 3.7 2.2-2.2q1.3-1.3 2.6 0L21 16';
const camera = 'M6 7q1.1 0 1.7-1.2l.3-.6Q8.6 4 10 4h4q1.4 0 2 1.2l.3.6Q16.9 7 18 7q3.5 0 3.5 3.5v6q0 3.5-3.5 3.5H6q-3.5 0-3.5-3.5v-6Q2.5 7 6 7Z';
const lens = 'M15 10.5l4.5-3q1.5-1 1.5.8v7.4q0 1.8-1.5.8l-4.5-3Z';
const triangle = 'M5.5 5.7q0-3.6 3.2-1.8l11 6.3q3.1 1.8 0 3.6l-11 6.3q-3.2 1.8-3.2-1.8Z';
const skipRight = 'M3.5 6.4Q3.5 3 6.4 4.8l9.2 5.6q2.6 1.6 0 3.2l-9.2 5.6q-2.9 1.8-2.9-1.6Z';
const skipLeft = 'M20.5 6.4q0-3.4-2.9-1.6l-9.2 5.6q-2.6 1.6 0 3.2l9.2 5.6q2.9 1.8 2.9-1.6Z';
const speaker = 'M3 10q0-2 2-2h2.2l4.1-3.2Q13 3.5 13 5.7v12.6q0 2.2-1.7.9L7.2 16H5q-2 0-2-2Z';
const note = 'M8.5 7q0-1.8 1.8-2.1l7.2-1.5q2-.4 2 1.6v2.6l-11 2.3Z';
const leftPad = 'M3 12h2.5Q8 12 8 14.5v4Q8 21 5.5 21 3 21 3 18.5Z';
const rightPad = 'M21 12h-2.5Q16 12 16 14.5v4q0 2.5 2.5 2.5t2.5-2.5Z';
const receiver = r(3, 7, 18, 13.5, 3.5);
const filmHoles = [6, 11, 16].map(x=>r(x, 5, 2, 2, .5)+r(x, 17, 2, 2, .5)).join('');
const photos = r(3, 7, 14, 14, 3.5);
const palette = 'M12 3a9 9 0 0 0 0 18q2.6 0 2.6-2.1c0-1.4-1.8-2.6-.9-4.1.8-1.4 3-.6 4.6-1 2-.5 3-1.9 2.5-4C19.9 5.9 16.3 3 12 3Z';
const paints = size=>c(7, 9.8, size)+c(11, 6.9, size)+c(16, 8.2, size)+c(7.4, 15, size);
const knobs = c(8, 5, 2.3)+c(16, 12, 2.3)+c(8, 19, 2.3);
const wrapTop = 'M3 12v-1q0-5 5-5h11M16 3l3 3-3 3';
const wrapBottom = 'M21 12v1q0 5-5 5H5m3-3-3 3 3 3';

const media = [
  icon('image', 'media', 'photo picture mountain sun landscape foto gambar pemandangan',
    picture + hills,
    r(2.3,2.8,19.4,18.4,4.4) + 'M4.5 14V7.5Q4.5 5 7 5h10q2.5 0 2.5 2.5v6.4l-1.2-1.2q-1.3-1.3-2.6 0l-2.2 2.2-3.7-3.7q-1.3-1.3-2.6 0Z' + c(15.5,8.5,1.4),
    hills + 'v.5a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z', c(15.5,8.5,1.4)),

  icon('camera', 'media', 'photograph capture lens shutter kamera foto potret jepret lensa',
    camera + c(12,13,3.5),
    camera + c(12,13,4.4) + c(12,13,2.5),
    camera + c(12,13,3.5)),

  icon('video', 'media', 'record movie videocall call webcam recorder kamera rekam film panggilan',
    r(3,5.5,12,13,3.5) + lens,
    [r(2.25,4.75,13,14.5,3.8),'M17 9l3-2q1.8-1.2 1.8 1.2v7.6q0 2.4-1.8 1.2l-3-2Z'],
    r(3,5.5,12,13,3.5)),

  icon('play', 'media', 'start player movie audio resume mulai putar mainkan lanjutkan',
    triangle, triangle, triangle),
  icon('pause', 'media', 'player hold break audio jeda berhenti sejenak',
    r(5,4,4.5,16,2)+r(14.5,4,4.5,16,2),
    r(4.3,3.3,6,17.4,2.5)+r(13.7,3.3,6,17.4,2.5),
    r(5,4,4.5,16,2)+r(14.5,4,4.5,16,2)),
  icon('stop', 'media', 'player end square finish rekaman hentikan berhenti kotak',
    r(4,4,16,16,4), r(3.3,3.3,17.4,17.4,4.5), r(4,4,16,16,4)),
  icon('skip-back', 'media', 'previous track player song rewind kembali mundur lagu sebelumnya',
    'M3.5 5v14' + skipLeft, r(2,4,3,16,1.5) + skipLeft, skipLeft),
  icon('skip-forward', 'media', 'next track player song fast maju lewati lagu berikutnya',
    'M20.5 5v14' + skipRight, r(19,4,3,16,1.5) + skipRight, skipRight),

  icon('volume', 'media', 'speaker sound audio loud high on wave suara nyaring bunyi pengeras',
    speaker + 'M16.5 9a5 5 0 0 1 0 6M19 6a9 9 0 0 1 0 12',
    speaker + 'M15.6 9.6a1 1 0 0 1 1.6-1.2 6 6 0 0 1 0 7.2 1 1 0 0 1-1.6-1.2 4 4 0 0 0 0-4.8ZM18.3 6.6a1 1 0 0 1 1.5-1.3 10 10 0 0 1 0 13.4 1 1 0 0 1-1.5-1.3 8 8 0 0 0 0-10.8Z',
    speaker),
  icon('mute', 'media', 'volume speaker off sound silent audio senyap hening bisu matikan suara',
    speaker + 'M16.5 9.8l4.5 4.4m0-4.4-4.5 4.4',
    speaker + 'M15.9 10.5a1 1 0 0 1 1.4-1.4l1.5 1.5 1.5-1.5a1 1 0 0 1 1.4 1.4L20.2 12l1.5 1.5a1 1 0 0 1-1.4 1.4l-1.5-1.5-1.5 1.5a1 1 0 0 1-1.4-1.4l1.5-1.5Z',
    speaker),
  icon('music', 'media', 'song tune melody note sound audio musik nada lagu melodi',
    note + 'M8.5 9.9v8.35M19.5 7.6V16' + c(5.75,18.25,2.75) + c(16.75,16,2.75),
    ['M7.5 18.3V7q0-2.5 2.5-3L18 2.4q2.5-.5 2.5 2V16h-2V8.5l-9 1.8v8Z',c(5.9,18.2,3.6),c(16.9,16,3.6)],
    note + c(5.75,18.25,2.75) + c(16.75,16,2.75)),
  icon('headphones', 'media', 'headset listen music audio earphone dengar musik telinga',
    'M3 12a9 9 0 0 1 18 0' + leftPad + rightPad,
    ['M2 15v-3a10 10 0 0 1 20 0v3h-2.3v-3a7.7 7.7 0 0 0-15.4 0v3Z',r(2,11.5,6.7,10,2.9),r(15.3,11.5,6.7,10,2.9)],
    leftPad + rightPad),
  icon('microphone', 'media', 'mic record voice speech talk karaoke mikrofon suara bicara rekam',
    r(8.5,3,7,11,3.5)+'M5 11a7 7 0 0 0 14 0M12 18v3',
    [r(8,2.2,8,12.7,4),'M4 11a1 1 0 0 1 2 0 6 6 0 0 0 12 0 1 1 0 0 1 2 0 8 8 0 0 1-16 0Z',r(10.8,17.6,2.4,4.4,1.2)],
    r(8.5,3,7,11,3.5)),
  icon('radio', 'media', 'fm speaker broadcast wave antena siaran stasiun frekuensi',
    receiver+'M5.5 7l11-4M15 12h2.5M15 15.5h1'+c(8.5,13.7,3),
    [r(2.2,6.3,19.6,15,4)+c(8.5,13.7,3.5)+c(8.5,13.7,1.5)+r(14,10.8,5,1.8,.9)+r(14,14.7,3.5,1.8,.9),'M5.2 6.2l11-4a1 1 0 0 1 .7 1.9l-11 4Z'],
    c(8.5,13.7,3)),
  icon('film', 'media', 'reel frames strip movie cinema video layar bioskop sinema bingkai',
    r(3,3.5,18,17,3)+'M3 8h18M3 16h18M9 3.5V8M15 3.5V8M9 16v4.5M15 16v4.5',
    r(2.3,2.8,19.4,18.4,3.5)+filmHoles+r(4.5,9,15,6,1.3),
    r(3,3.5,18,17,3)+'M3 8h18v8H3Z'),
  icon('gallery', 'media', 'images pictures album collection photos stack galeri koleksi gambar foto',
    photos+'M7 3h10q4 0 4 4v10M3 17l3-3q1.2-1.2 2.4 0l2.3 2.3 1.5-1.5q1.2-1.2 2.4 0l2.4 2.4',
    r(2.3,6.3,15.4,15.4,4)+'M4.3 15.2v-4.9q0-2 2-2h7.4q2 0 2 2v4.8l-1.1-1.1q-1.2-1.2-2.4 0l-1.5 1.5-2.3-2.3q-1.2-1.2-2.4 0Z'+c(12.3,11,1.2)+'M7 4.2a1 1 0 0 1 0-2h10q4.8 0 4.8 4.8v10a1 1 0 0 1-2 0V7q0-2.8-2.8-2.8Z',
    photos, c(12.3,11,1.2)),
  icon('crop', 'media', 'resize transform trim frame edit pangkas potong ubah ukuran',
    'M6 3v12q0 3 3 3h12M3 6h12q3 0 3 3v12',
    ['M4.5 3.5a1.5 1.5 0 0 1 3 0V15q0 1.5 1.5 1.5h11.5a1.5 1.5 0 0 1 0 3H9q-4.5 0-4.5-4.5Z','M3.5 4.5H15q4.5 0 4.5 4.5v11.5a1.5 1.5 0 0 1-3 0V9q0-1.5-1.5-1.5H3.5a1.5 1.5 0 0 1 0-3Z'],
    'M6 6h9q3 0 3 3v9H9q-3 0-3-3Z'),
  icon('palette', 'media', 'paint artist art color theme design brush warna palet cat seni desain',
    palette, palette + paints(1.42), palette, paints(1.28)),
  icon('sliders', 'media', 'control adjust filter settings tune preferences mixer pengaturan kontrol setel penyesuaian',
    knobs+'M3 5h2.7m4.6 0H21M3 12h10.7m4.6 0H21M3 19h2.7m4.6 0H21',
    [r(2,4,20,2,1)+r(2,11,20,2,1)+r(2,18,20,2,1),c(8,5,3)+c(16,12,3)+c(8,19,3)],
    knobs),
  icon('repeat', 'media', 'loop again cycle replay arrows sync ulangi putar ulang siklus sinkron',
    wrapTop + wrapBottom,
    ['M1.9 12v-1q0-6.1 6.1-6.1h10v2.2H8q-3.9 0-3.9 3.9v1a1.1 1.1 0 0 1-2.2 0Z','M22.1 12v1q0 6.1-6.1 6.1H6v-2.2h10q3.9 0 3.9-3.9v-1a1.1 1.1 0 0 1 2.2 0Z','M15 3.1q0-2 1.6-.8l3.3 2.8q1.1.9 0 1.8l-3.3 2.8Q15 10.9 15 8.9ZM9 20.9q0 2-1.6.8l-3.3-2.8q-1.1-.9 0-1.8l3.3-2.8q1.6-1.2 1.6.8Z'],
    'M16 3l3 3-3 3ZM8 15l-3 3 3 3Z'),
];

// Files use the same folded corner, raised tab, and arch as their relatives.
const folder = 'M3 7.5Q3 4 6.5 4h2q1.2 0 2 1l1.7 2h5.3Q21 7 21 10.5v6q0 3.5-3.5 3.5h-11Q3 20 3 16.5Z';
const doc = 'M5 6.5Q5 3 8.5 3h5.8L19 7.7v9.8q0 3.5-3.5 3.5h-7Q5 21 5 17.5Z';
const crease = 'M13.5 3.1v3.4q0 2 2 2h3.4';
const corner = 'M14.5 3l4.8 4.8h-3.1q-1.7 0-1.7-1.7Z';
const page = 'M4.3 6.3q0-4 4-4h4.5v3.8q0 3.4 3.4 3.4h3.5v8.2q0 4-4 4H8.3q-4 0-4-4Z'+corner;
const cross = (x,y) => `M${x-1} ${y-2.5}a1 1 0 0 1 2 0v1.5h1.5a1 1 0 0 1 0 2H${x+1}v1.5a1 1 0 0 1-2 0V${y+1}h-1.5a1 1 0 0 1 0-2H${x-1}Z`;
const cloud = 'M7.5 19a4.8 4.8 0 0 1-.9-9.5 6.1 6.1 0 0 1 12 .6A4.6 4.6 0 0 1 17 19Z';
const cloudOpen = 'M6 18.8a4.8 4.8 0 0 1 .6-9.3 6.1 6.1 0 0 1 12 .6 4.6 4.6 0 0 1-.6 8.8';
const clip = r(8,3,8,4,1.8);
const cover = r(4.5,3,15,18,3.3);
const leftPage = 'M12 6.5Q8 3.7 3 4.8v14q5-1.1 9 1.7Z';
const rightPage = 'M12 6.5q4-2.8 9-1.7v14q-5-1.1-9 1.7Z';
const cylinder = 'M4 6.5C4 1.8 20 1.8 20 6.5v11c0 4.7-16 4.7-16 0Z';
const drive = 'M3 15l2-8q.7-3 4-3h6q3.3 0 4 3l2 8';

const files = [
  icon('folder', 'files', 'directory documents storage map direktori berkas dokumen penyimpanan',
    folder+'M3 10h18', folder+'M4.8 8.9h14.4c-.3-.5-.9-.7-1.8-.7H12q-.6 0-1.2-.7L9.3 5.9q-.4-.4-1-.4H6.6q-1.8 0-1.8 2Z',
    'M3 10h18v6.5q0 3.5-3.5 3.5h-11Q3 20 3 16.5Z'),
  icon('folder-open', 'files', 'directory browse open documents buka lihat map direktori berkas',
    'M3 16.5v-9Q3 4 6.5 4h2q1.2 0 2 1l1.7 2H16q3 0 3 3.5M3 17l1.2-4q.7-2.5 3-2.5h12.1q2.7 0 2 2.6L20 17.6q-.7 2.4-3.3 2.4H6.5Q3 20 3 17Z',
    'M2.3 12V7q0-3.6 3.6-3.6h2.4q1.6 0 2.6 1.1l1.6 1.9h4.1q2.7 0 3.1 2.3H7.2q-3.6 0-4.9 3.3ZM2.7 17.3l1.5-4.5q.7-2.3 3-2.3h12.7q2.8 0 2 2.8l-1.4 4.8q-.8 2.6-3.6 2.6H5.5q-3.9 0-2.8-3.4Z',
    'M3 17l1.2-4q.7-2.5 3-2.5h12.1q2.7 0 2 2.6L20 17.6q-.7 2.4-3.3 2.4H6.5Q3 20 3 17Z'),
  icon('folder-plus', 'files', 'add new create directory map folder baru tambah buat',
    folder+'M12 11v5m-2.5-2.5h5',folder+cross(12,13.5),folder),
  icon('file', 'files', 'document sheet page paper lembar halaman berkas dokumen kertas',
    doc + crease, page, doc),
  icon('file-text', 'files', 'document note article report berkas teks kertas dokumen artikel laporan',
    doc + crease+'M9 12.5h6M9 16h4',
    page+r(8,11.7,8,1.8,.9)+r(8,15.4,5.5,1.8,.9),
    doc),
  icon('file-plus', 'files', 'add create document new file baru berkas buat tambah dokumen',
    doc + crease+'M9.5 14h5M12 11.5v5',page+cross(12,14),doc),
  icon('files', 'files', 'documents papers multiple stack pages copy beberapa berkas dokumen halaman salin',
    r(7,3,13,14,3)+'M4 7v10q0 4 4 4h8',
    r(7.3,2.2,13.5,14.5,3.5)+'M3 7a1.1 1.1 0 0 1 2.2 0v10q0 2.7 2.8 2.7h8a1.1 1.1 0 0 1 0 2.2H8q-5 0-5-4.9Z',
    r(7,3,13,14,3)),
  icon('archive', 'files', 'box storage package organize kotak simpan arsip penyimpanan',
    r(3,4,18,5,1.8)+'M4.5 9v8q0 3 3 3h9q3 0 3-3V9M10 13h4',
    r(2.2,3.2,19.6,5.2,1.8)+'M3.8 10h16.4v7.2q0 3.5-3.5 3.5H7.3q-3.5 0-3.5-3.5Z'+r(9,12.5,6,2,1),
    r(3,4,18,5,1.8)),
  icon('cloud', 'files', 'storage network internet sky weather awan mendung cuaca penyimpanan',
    cloud,cloud,cloud),
  icon('cloud-upload', 'files', 'storage transfer arrow up backup unggah simpan naik awan cadangkan',
    cloudOpen+'M12 20v-9m-3 3 3-3 3 3',
    cloud+'M11 18v-4.6l-1.3 1.3a1 1 0 0 1-1.4-1.4l3-3a1 1 0 0 1 1.4 0l3 3a1 1 0 0 1-1.4 1.4L13 13.4V18Z',
    cloud),
  icon('cloud-download', 'files', 'storage transfer arrow down save unduh simpan turun awan',
    cloudOpen+'M12 11v9m-3-3 3 3 3-3',
    cloud+'M11 11a1 1 0 0 1 2 0v3.6l1.3-1.3a1 1 0 0 1 1.4 1.4l-3 3a1 1 0 0 1-1.4 0l-3-3a1 1 0 0 1 1.4-1.4l1.3 1.3Z',
    cloud),
  icon('clipboard', 'files', 'copy paste task list board papan klip salin tempel catatan tugas',
    clip+'M8 5h-.5q-3 0-3 3v10q0 3 3 3h9q3 0 3-3V8q0-3-3-3H16M9.5 16h5',
    r(8,2.2,8,4.1,1.8)+'M6.3 4.6v.5Q6.3 8 9.4 8h5.2q3.1 0 3.1-2.9v-.5q2.6.4 2.6 3.5v10q0 3.6-3.6 3.6H7.3q-3.6 0-3.6-3.6v-10q0-3.1 2.6-3.5Z'+r(9,15.5,6,1.9,.95),
    clip),
  icon('paperclip', 'files', 'attach attachment link document mail clip klip lampiran lampirkan tautan sematkan',
    'M9.5 8.5v7a2.5 2.5 0 0 0 5 0V7a4.5 4.5 0 0 0-9 0v8a6.5 6.5 0 0 0 13 0V6',
    'M8.4 8.5a1.1 1.1 0 0 1 2.2 0v7a1.4 1.4 0 0 0 2.8 0V7.6a3.4 3.4 0 0 0-6.8 0V15a5.4 5.4 0 0 0 10.8 0V6a1.1 1.1 0 0 1 2.2 0v9a7.6 7.6 0 0 1-15.2 0V7.6a5.6 5.6 0 0 1 11.2 0v7.9a3.6 3.6 0 0 1-7.2 0Z',
    'M9.5 8.5v7a2.5 2.5 0 0 0 5 0V7Z'),
  icon('save', 'files', 'floppy disk store backup record simpan disket berkas rekam',
    'M3 6q0-3 3-3h9l6 6v9q0 3-3 3H6q-3 0-3-3ZM8 3v4q0 1.5 1.5 1.5h4Q15 8.5 15 7V3M7 21v-6q0-2 2-2h6q2 0 2 2v6',
    'M2.5 6q0-3.5 3.5-3.5h9.3l6.2 6.2V18q0 3.5-3.5 3.5H6q-3.5 0-3.5-3.5Z'+r(8,4.5,6,4,1)+r(7,13,10,6.5,1.5),
    'M3 6q0-3 3-3h9l6 6v9q0 3-3 3h-1v-6q0-2-2-2H9q-2 0-2 2v6H6q-3 0-3-3Z'),
  icon('book', 'files', 'closed read library journal guide buku baca perpustakaan panduan',
    'M8 3h10q1 0 1 1v12H7.5a2.5 2.5 0 0 0 0 5H19M5 18.5V6q0-3 3-3M10 7h4M18 16v5',
    'M8 2.3h10q1.8 0 1.8 1.8v11.3q0 1.4-1.4 1.4H8a1.4 1.4 0 0 0 0 2.8h10.8a1 1 0 0 1 0 2H8q-3.8 0-3.8-3.8V6.1q0-3.8 3.8-3.8Z'+r(9,6.5,6,2,1),
    'M8 3h10q1 0 1 1v12H7.5A2.5 2.5 0 0 0 5 18.5V6q0-3 3-3Z'),
  icon('book-open', 'files', 'read library manual guide learning study buku buka baca panduan belajar',
    leftPage+rightPage,
    'M11 6Q7 3 2.3 4.2v15.3q4.7-1.2 8.7 1.8ZM13 6q4-3 8.7-1.8v15.3q-4.7-1.2-8.7 1.8Z',
    rightPage),
  icon('notebook', 'files', 'journal writing memo address diary notes binder buku catatan agenda tulis',
    cover+'M3 7h3M3 12h3M3 17h3M10 8h5M10 12h3',
    [r(5.5,2.4,14.7,19.2,3.5)+r(10,7,6,2,1)+r(10,11,4,2,1),r(2.4,6,5,2,1)+r(2.4,11,5,2,1)+r(2.4,16,5,2,1)],
    cover),
  icon('printer', 'files', 'print paper document cetak mesin pencetak kertas dokumen',
    'M7 8V3h10v5M7 17H6q-3 0-3-3v-3q0-3 3-3h12q3 0 3 3v3q0 3-3 3h-1M7 14h10v7H7Z',
    'M6.3 6V3.5q0-1.3 1.3-1.3h8.8q1.3 0 1.3 1.3V6ZM2.3 11.3q0-3.5 3.5-3.5h12.4q3.5 0 3.5 3.5v3.2q0 3.5-3 3.5v-3q0-2-2-2H7.3q-2 0-2 2v3q-3 0-3-3.5Z'+c(17.9,10.6,1)+r(7,14.8,10,6.7,1.2),
    'M7 17H6q-3 0-3-3v-3q0-3 3-3h12q3 0 3 3v3q0 3-3 3h-1v-3H7Z',c(17.9,10.8,.95)),
  icon('database', 'files', 'server stack storage data basis data penyimpanan pangkalan',
    cylinder+'M4 6.5c0 4.7 16 4.7 16 0M4 12c0 4.7 16 4.7 16 0',
    'M3.4 5.8c0-4.6 17.2-4.6 17.2 0s-17.2 4.6-17.2 0ZM3.4 9q8.6 4.3 17.2 0v3c0 4.6-17.2 4.6-17.2 0ZM3.4 15.2q8.6 4.3 17.2 0v3c0 4.6-17.2 4.6-17.2 0Z',
    'M4 6.5c0-4.7 16-4.7 16 0s-16 4.7-16 0ZM4 12c0 4.7 16 4.7 16 0v5.5c0 4.7-16 4.7-16 0Z'),
  icon('hard-drive', 'files', 'disk hdd ssd server backup storage drive data memori penyimpanan cakram perangkat',
    drive+r(3,12.5,18,7.5,3)+'M7 16.2h3',
    'M2.9 11.5l1.5-5.4Q5.2 3.2 9 3.2h6q3.8 0 4.6 2.9l1.5 5.4Q20 10.8 18 10.8H6q-2 0-3.1.7Z'+r(2.2,12.5,19.6,8.3,3.5)+r(5.8,15.7,5,1.9,.95)+c(17.5,16.6,1.1),
    r(3,12.5,18,7.5,3),c(17,16.2,1)),
];

export default [...media, ...files];
