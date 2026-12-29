import { speaker } from './media-shapes.mjs';
import { c, r, icon } from '../draw.mjs';
import {
  board, boardFill, boardTone, clip, puff, solidPuff, cylinder, seam, lid,
} from './shared-shapes.mjs';
import { camera, folder, folderFill, folderPocket } from './smile-forms.mjs';

// The negative space in the solid landscape is the sky, not a second outline.
const picture = r(3, 3.5, 18, 17, 5.25);
const hills = 'M3.048 15.952L6.53 12.47Q8.5 10.5 10.47 12.47L12.86 14.86Q13.5 15.5 14.09 14.91L15.17 13.83Q17 12 18.83 13.83L20.952 15.952';
const cameraBody = camera + c(12,12.75,3.75);
const lens = 'M15.9 9.9L19.5 7.5Q21 6.5 21 8.3V15.7Q21 17.5 19.5 16.5L15.9 14.1Q15 13.5 15 12.42V11.58Q15 10.5 15.9 9.9Z';
const triangle = 'M5 6.5Q5 2 9 4.25L19 9.75Q22.75 12 19 14.25L9 19.75Q5 22 5 17.5Z';
const skipRight = 'M3 7Q3 2.5 6.75 4.75L15.25 9.75Q19 12 15.25 14.25L6.75 19.25Q3 21.5 3 17Z';
const skipLeft = 'M21 7Q21 2.5 17.25 4.75L8.75 9.75Q5 12 8.75 14.25L17.25 19.25Q21 21.5 21 17Z';
const note = 'M8.5 7Q8.5 5.2 10.3 4.9L17.5 3.4Q19.5 3 19.5 5V6.66Q19.5 7.6 18.58 7.79L9.52 9.69Q8.5 9.9 8.5 8.86Z';
// Pads hug the ear, with a little more volume at the bottom.
const leftPad = 'M3 13.5Q3 11.5 5.6 11.5Q7.6 11.5 8 13.75L8.65 18Q9.1 21 6.35 21Q3 21 3 16.75Z';
const rightPad = 'M21 13.5Q21 11.5 18.4 11.5Q16.4 11.5 16 13.75L15.35 18Q14.9 21 17.65 21Q21 21 21 16.75Z';
const receiver = r(3, 7, 18, 13.5, 4.75);
const filmHoles = [6, 11, 16].map(x=>r(x, 5, 2, 2, .5)+r(x, 17, 2, 2, .5)).join('');
const photos = r(3, 7, 14, 14, 4.75);
const palette = 'M12 3A9 9 0 0 0 12 21Q14.6 21 14.6 18.9C14.6 17.39 12.73 16.42 13.7 14.8C14.56 13.29 16.57 14.23 18.3 13.8C20.46 13.26 21.34 12.07 20.8 9.8C19.83 5.59 16.64 3 12 3Z';
const paints = size=>c(7, 9.8, size)+c(11, 6.9, size)+c(16, 8.2, size)+c(7.4, 15, size);
const knobs = c(8, 5, 2.5)+c(16, 12, 2.5)+c(8, 19, 2.5);
const wrapTop = 'M3 12V11Q3 6 8 6H18.5M16 3L18.22 5.22Q19 6 18.22 6.78L16 9';
const wrapBottom = 'M21 12V13Q21 18 16 18H5.5M8 15L5.78 17.22Q5 18 5.78 18.78L8 21';

const media = [
  icon('image', 'media', 'photo picture mountain sun landscape foto gambar pemandangan',
    picture + hills,
    r(2.3,2.8,19.4,18.4,5.65) + 'M4.5 12.95V8.45Q4.5 5 7.95 5H16.05Q19.5 5 19.5 8.45V13.38Q19.5 13.9 19.17 13.57L18.59 12.99Q17 11.4 15.41 12.99L14.18 14.22Q13.5 14.9 12.72 14.12L9.8 11.2Q8.5 9.9 7.2 11.2L5.36 13.11Q4.5 14 4.5 12.95Z' + c(15.5,8.5,1.5),
    hills + 'A5.25 5.25 0 0 1 15.75 20.5H8.25A5.25 5.25 0 0 1 3.048 15.952Z', c(15.5,8.5,1.5)),

  icon('camera', 'media', 'photograph capture lens shutter kamera foto potret jepret lensa',
    cameraBody,
    camera + c(12,12.75,4.6) + c(12,12.75,2.5),
    cameraBody),

  icon('video', 'media', 'record movie videocall call webcam recorder kamera rekam film panggilan',
    r(3,5.5,12,13,4.75) + lens,
    [r(2.25,4.75,13,14.5,5.05),'M17.92 8.39L20 7Q21.8 5.8 21.8 8.2V15.8Q21.8 18.2 20 17L17.92 15.61Q17 15 17 13.9V10.1Q17 9 17.92 8.39Z'],
    r(3,5.5,12,13,4.75)),

  icon('play', 'media', 'start player movie audio resume mulai putar mainkan lanjutkan',
    triangle, triangle, triangle),
  icon('pause', 'media', 'player hold break audio jeda berhenti sejenak',
    r(5,4,4.75,16,2.375)+r(14.25,4,4.75,16,2.375),
    r(4.3,3.3,6,17.4,3)+r(13.7,3.3,6,17.4,3),
    r(5,4,4.75,16,2.375)+r(14.25,4,4.75,16,2.375)),
  icon('stop', 'media', 'player end square finish rekaman hentikan berhenti kotak',
    r(4,4,16,16,5.25), r(3.3,3.3,17.4,17.4,5.75), r(4,4,16,16,5.25)),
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
    speaker + 'M15.9 10.5A1 1 0 0 1 17.3 9.1L18.26 10.06Q18.8 10.6 19.34 10.06L20.3 9.1A1 1 0 0 1 21.7 10.5L20.74 11.46Q20.2 12 20.74 12.54L21.7 13.5A1 1 0 0 1 20.3 14.9L19.34 13.94Q18.8 13.4 18.26 13.94L17.3 14.9A1 1 0 0 1 15.9 13.5L16.86 12.54Q17.4 12 16.86 11.46Z',
    speaker),
  icon('music', 'media', 'song tune melody note sound audio musik nada lagu melodi',
    note + 'M8.5 8.86V18.25M19.5 6.66V16' + c(5.5,18.25,3) + c(16.5,16,3),
    ['M7.5 17.58V7Q7.4 4.42 10 4L18 2.4Q20.6 1.78 20.5 4.4V15.28Q20.5 16 19.78 16H19.22Q18.5 16 18.5 15.28V9.6Q18.5 8.5 17.42 8.72L10.58 10.08Q9.5 10.3 9.5 11.4V17.58Q9.5 18.3 8.78 18.3H8.22Q7.5 18.3 7.5 17.58Z',c(5.9,18.2,3.875),c(16.9,16,3.875)],
    note + c(5.5,18.25,3) + c(16.5,16,3)),
  icon('headphones', 'media', 'headset listen music audio earphone dengar musik telinga',
    'M3 13.5V12a9 9 0 0 1 18 0v1.5' + leftPad + rightPad,
    ['M2 15v-3a10 10 0 0 1 20 0v3h-2.3v-3a7.7 7.7 0 0 0-15.4 0v3Z',
      'M2 14Q2 10.5 5.6 10.5Q8.45 10.5 8.95 13.55L9.65 17.95Q10.25 21.95 6.35 21.95Q2 21.95 2 16.75Z',
      'M22 14Q22 10.5 18.4 10.5Q15.55 10.5 15.05 13.55L14.35 17.95Q13.75 21.95 17.65 21.95Q22 21.95 22 16.75Z'],
    leftPad + rightPad),
  icon('microphone', 'media', 'mic record voice speech talk karaoke mikrofon suara bicara rekam',
    r(8,2.5,8,11.5,4)+'M5 11a7 7 0 0 0 14 0M12 18v3',
    [r(7.5,1.75,9,12.5,4.5),'M4 11a1 1 0 0 1 2 0 6 6 0 0 0 12 0 1 1 0 0 1 2 0 8 8 0 0 1-16 0Z',r(10.8,17.6,2.4,4.4,1.2)],
    r(8,2.5,8,11.5,4)),
  icon('radio', 'media', 'fm speaker broadcast wave antena siaran stasiun frekuensi',
    receiver+'M5.75 7.43L16.5 3M15 12h2.5M15 15.5h1'+c(8.5,13.7,3.25),
    [r(2.2,6.3,19.6,15,5.25)+c(8.5,13.7,3.75)+c(8.5,13.7,1.625)+r(14,10.8,5,1.8,.9)+r(14,14.7,3.5,1.8,.9),'M5.89 5.95L16.2 2.2A1 1 0 0 1 16.9 4.1L6.59 7.85Q5.9 8.1 5.65 7.42L5.45 6.88Q5.2 6.2 5.89 5.95Z'],
    c(8.5,13.7,3.25)),
  icon('film', 'media', 'reel frames strip movie cinema video layar bioskop sinema bingkai',
    r(3,3.5,18,17,4.25)+'M3 8h18M3 16h18M9 3.5V8M15 3.5V8M9 16v4.5M15 16v4.5',
    r(2.3,2.8,19.4,18.4,4.75)+filmHoles+r(4.5,9,15,6,1.925),
    r(3,3.5,18,17,4.25)+'M4.1 8H19.9Q21 8 21 9.1V14.9Q21 16 19.9 16H4.1Q3 16 3 14.9V9.1Q3 8 4.1 8Z'),
  icon('gallery', 'media', 'images pictures album collection photos stack galeri koleksi gambar foto',
    photos+'M7 3H16.05Q21 3 21 7.95V17M3.06 16.94L5.45 14.55Q7.2 12.8 8.95 14.55L10.29 15.89Q10.7 16.3 11.11 15.89L11.84 15.16Q13.4 13.6 14.96 15.16L16.92 17.12',
    r(2.3,6.3,15.4,15.4,5.25)+'M4.3 14.44V11.25Q4.3 8.3 7.25 8.3H12.75Q15.7 8.3 15.7 11.25V14.65Q15.7 15.1 15.4 14.8L14.86 14.26Q13.4 12.8 11.94 14.26L11.14 15.06Q10.7 15.5 10.16 14.96L8.4 13.2Q7.2 12 6 13.2L4.91 14.48Q4.3 15.2 4.3 14.44Z'+c(12.3,11,1.375)+'M7 4.2A1 1 0 0 1 7 2.2H16.05Q21.8 2.2 21.8 7.95V17A1 1 0 0 1 19.8 17V7.95Q19.8 4.2 16.05 4.2Z',
    photos, c(12.3,11,1.375)),
  icon('crop', 'media', 'resize transform trim frame edit pangkas potong ubah ukuran',
    'M6 3V14.05Q6 18 9.95 18H21M3 6H14.05Q18 6 18 9.95V21',
    ['M4.5 3.5A1.5 1.5 0 0 1 7.5 3.5V14.1Q7.5 16.5 9.9 16.5H20.5A1.5 1.5 0 0 1 20.5 19.5H9.95Q4.5 19.5 4.5 14.05Z','M3.5 4.5H14.05Q19.5 4.5 19.5 9.95V20.5A1.5 1.5 0 0 1 16.5 20.5V9.9Q16.5 7.5 14.1 7.5H3.5A1.5 1.5 0 0 1 3.5 4.5Z'],
    'M6.98 6H14.05Q18 6 18 9.95V17.02Q18 18 17.02 18H9.95Q6 18 6 14.05V6.98Q6 6 6.98 6Z'),
  icon('palette', 'media', 'paint artist art color theme design brush warna palet cat seni desain',
    palette, palette + paints(1.42), palette, paints(1.28)),
  icon('sliders', 'media', 'control adjust filter settings tune preferences mixer pengaturan kontrol setel penyesuaian',
    knobs+'M3 5H5.5M10.5 5H21M3 12H13.5M18.5 12H21M3 19H5.5M10.5 19H21',
    [r(2,4,20,2,1)+r(2,11,20,2,1)+r(2,18,20,2,1),c(8,5,3.25)+c(16,12,3.25)+c(8,19,3.25)],
    knobs),
  icon('repeat', 'media', 'loop again cycle replay arrows sync ulangi putar ulang siklus sinkron',
    wrapTop + wrapBottom,
    ['M1.9 12V11Q1.9 4.9 8 4.9H17.21Q18 4.9 18 5.69V6.31Q18 7.1 17.21 7.1H8Q4.1 7.1 4.1 11V12A1.1 1.1 0 0 1 1.9 12Z','M22.1 12V13Q22.1 19.1 16 19.1H6.79Q6 19.1 6 18.31V17.69Q6 16.9 6.79 16.9H16Q19.9 16.9 19.9 13V12A1.1 1.1 0 0 1 22.1 12Z','M14.75 3.75Q14.75 1 17 2.5L20.25 5Q21.5 6 20.25 7L17 9.5Q14.75 11 14.75 8.25ZM9.25 20.25Q9.25 23 7 21.5L3.75 19Q2.5 18 3.75 17L7 14.5Q9.25 13 9.25 15.75Z'],
    r(3,6,18,12,6)),
];

const pocketCurve = 'H5.75Q7 10.25 8 11.2Q12 15 16 11.2Q17 10.25 18.25 10.25';
const openPocket =
  'M3 16.5L5 12Q5.95 9.75 8 10.25C12 11.3 14 11.3 18.5 10.25Q22.5 9.25 21.25 13L19.75 17.1Q18.5 20.5 15 20.5H6.5Q3 20.5 3 16.5Z';
const openTab = 'V7.5Q2.1 3.1 6.5 3.1H8Q10 3.1 11.2 4.55L12.3 5.85H16.5';
const fileStack = 'M7.5 7Q7.5 3 11.5 3H16.5Q20.5 3 20.5 7V12.25Q20.5 15.75 17.25 16.25Q14 17 10.75 16.25Q7.5 15.75 7.5 12.25Z';
const archiveLid = 'M3 6.5Q3 4 5.5 4H18.5Q21 4 21 6.5Q21 8.75 19 9Q12 10.8 5 9Q3 8.75 3 6.5Z';
const archiveBase = 'V16Q20.5 21.5 15 21.5H9Q3.5 21.5 3.5 16Z';
const floppy = 'M3 7Q3 3 7 3H14Q15.25 3 16.25 4L20 7.75Q21 8.75 21 10V17Q21 21 17 21H7Q3 21 3 17Z';
const flap = 'M8 3V6.5C8 9.5 15 9.5 15 6.5V3.25';
const cover = 'M4.5 7Q4.5 3 8.5 3H15Q19.5 3 19.5 7.5V16Q19.5 20 15.5 20.75Q12 21.5 8.5 20.75Q4.5 20 4.5 16Z';
const leftPage = 'M12 6.5Q9 3.75 5.25 4Q2.75 4.25 2.75 6.75V16.25Q2.75 18.5 5.25 18.5Q9 18.25 12 20.5Z';
const rightPage = 'M12 6.5Q15 3.75 18.75 4Q21.25 4.25 21.25 6.75V16.25Q21.25 18.5 18.75 18.5Q15 18.25 12 20.5Z';
const drive = 'M2.75 15.25L5 7Q5.75 3.75 9.25 3.75H14.75Q18.25 3.75 19 7L21.25 15.25';
const driveTop = 'L4 7Q5 2.75 9 2.75H15Q19 2.75 20 7';
const bay = 'M2.75 16Q2.75 12 6.75 12H17.25Q21.25 12 21.25 16Q21.25 19.5 18 20Q12 21 6 20Q2.75 19.5 2.75 16Z';

const files = [
  icon('folder', 'files', 'directory documents storage map direktori berkas dokumen penyimpanan',
    folder + 'M3 10.25' + pocketCurve + 'H21',
    folderFill +
      'M5.25 9.2H6Q7.55 9.2 8.7 10.3Q12 13.6 15.3 10.3Q16.45 9.2 18 9.2H18.75a1 1 0 0 1 0 2H18Q17.3 11.2 16.6 11.9Q12 16.5 7.4 11.9Q6.7 11.2 6 11.2H5.25a1 1 0 0 1 0-2Z',
    folderPocket(pocketCurve)),
  icon('folder-open', 'files', 'directory browse open documents buka lihat map direktori berkas',
    'M3 16.5V7.5Q3 4 6.5 4H8Q9.5 4 10.5 5.25L11.8 6.75H16.5Q19.5 6.75 19.5 10.05' + openPocket,
    'M2.1 13' + openTab + 'Q20 5.85 20.3 8.25Q13.5 10.25 8 8.6Q4.5 7.75 3 11Z' +
      'M2.25 16.3L4 12.75Q5.25 9.65 8 10.4C12 11.5 14 11.5 18.75 10.4Q23.5 9.25 22 13.25L20.5 17.5Q19 21.4 15 21.4H6.25Q.8 21.4 2.25 16.3Z',
    'M2.1 17' + openTab + 'Q20.4 5.85 20.4 10.05V15Z'),
  icon('files', 'files', 'documents papers multiple stack pages copy beberapa berkas dokumen halaman salin',
    fileStack + 'M3.5 7.25V16Q3.5 19.75 7.25 20.5Q11.5 21.5 16 20.75',
    'M7 7Q7 2 11.5 2H16.5Q21.5 2 21.5 7V12.25Q21.5 16.5 17.5 17.25Q14 18 10.5 17.25Q7 16.5 7 12.25ZM2.5 7.25a1.125 1.125 0 0 1 2.25 0V16Q4.75 18.75 7.5 19.5Q11.5 20.25 16 19.75a1.125 1.125 0 0 1 .25 2.25Q11 22.75 7 21.75Q2.5 20.75 2.5 16Z',
    'M3.4 7.25V16Q3.4 20.1 7.25 20.85Q11.5 21.85 16 21.1'),
  icon('archive', 'files', 'box storage package organize kotak simpan arsip penyimpanan',
    archiveLid + 'M4.5 9V16Q4.5 20.5 9 20.5H15Q19.5 20.5 19.5 16V9M10 14H14',
    archiveLid + 'M3.5 10.75Q12 13.25 20.5 10.75' + archiveBase + r(9,14,6,2.25,1.125),
    'M3.5 8H20.5' + archiveBase),
  icon('cloud', 'files', 'storage network internet sky weather awan mendung cuaca penyimpanan',
    puff, solidPuff, puff),
  icon('cloud-upload', 'files', 'storage transfer arrow up backup unggah simpan naik awan cadangkan',
    puff + 'M12 16V9M9 12L12 9L15 12',
    solidPuff + 'M11 16V11.65L9.7 12.95A1 1 0 0 1 8.3 11.55L11.3 8.55A1 1 0 0 1 12.7 8.55L15.7 11.55A1 1 0 0 1 14.3 12.95L13 11.65V16A1 1 0 0 1 11 16Z',
    puff),
  icon('cloud-download', 'files', 'storage transfer arrow down save unduh simpan turun awan',
    puff + 'M12 9V16M9 13L12 16L15 13',
    solidPuff + 'M11 9A1 1 0 0 1 13 9V13.6L14.3 12.3A1 1 0 0 1 15.7 13.7L12.7 16.7A1 1 0 0 1 11.3 16.7L8.3 13.7A1 1 0 0 1 9.7 12.3L11 13.6Z',
    puff),
  icon('clipboard', 'files', 'copy paste task list board papan klip salin tempel catatan tugas',
    clip + board + 'M9.5 16H14.5',
    [boardFill + r(9,15,6,2,1), clip],
    boardTone),
  icon('paperclip', 'files', 'attach attachment link document mail clip klip lampiran lampirkan tautan sematkan',
    'M9.5 9V15.25C9.5 18.5 14.5 18.5 14.5 15.25V7.75C14.5 1.5 5.25 1.5 5.25 7.75V14.5C5.25 23.25 18.75 23.25 18.75 14.5V6.5',
    'M8.4 9A1.1 1.1 0 0 1 10.6 9V15.25C10.6 17.1 13.4 17.1 13.4 15.25V7.75C13.4 3 6.35 3 6.35 7.75V14.5C6.35 21.75 17.65 21.75 17.65 14.5V6.5A1.1 1.1 0 0 1 19.85 6.5V14.5C19.85 24.75 4.15 24.75 4.15 14.5V7.75C4.15 0 15.6 0 15.6 7.75V15.25C15.6 20 8.4 20 8.4 15.25Z',
    'M9.5 9V15.25C9.5 18.5 14.5 18.5 14.5 15.25V7.75Z'),
  icon('save', 'files', 'floppy disk store backup record simpan disket berkas rekam',
    floppy + flap + 'M7 21V16Q7 13 10 13H14Q17 13 17 16V21',
    'M2 7Q2 2 7 2H14Q15.75 2 17 3.25L20.75 7Q22 8.25 22 10V17Q22 22 17 22H7Q2 22 2 17ZM8 4H15V6.5C15 9.5 8 9.5 8 6.5Z' + r(7,13,10,7,2.5),
    floppy + 'M7 21V16Q7 13 10 13H14Q17 13 17 16V21Z'),
  icon('book', 'files', 'closed read library journal guide buku baca perpustakaan panduan',
    'M4.75 18V7.25Q4.75 3 9 3H16Q19.25 3 19.25 6.25V14Q19.25 15.5 17.75 15.5H7.5A2.75 2.75 0 0 0 7.5 21H19.25M18 15.5V21M9.5 7.5Q12 8.75 14.5 7.5',
    'M3.75 16.75V7.25Q3.75 2 9 2H16Q20.25 2 20.25 6.25V14Q20.25 16.5 17.75 16.5H7.5A1.75 1.75 0 0 0 7.5 20H19.25A1 1 0 0 1 19.25 22H9Q3.75 22 3.75 16.75ZM9 8.5A1.1 1.1 0 0 1 10 6.5Q12 7.5 14 6.5A1.1 1.1 0 0 1 15 8.5Q12 10 9 8.5Z',
    'M4.75 18.25V7.25Q4.75 3 9 3H16Q19.25 3 19.25 6.25V14Q19.25 15.5 17.75 15.5H7.5A2.75 2.75 0 0 0 4.75 18.25Z'),
  icon('book-open', 'files', 'read library manual guide learning study buku buka baca panduan belajar',
    leftPage+rightPage,
    'M11 6Q8 3 4.5 3.25Q1.75 3.5 1.75 6.75V16.5Q1.75 19.5 5.25 19.5Q7.75 19.25 9.75 20.75Q11 21.75 11 20ZM13 6Q16 3 19.5 3.25Q22.25 3.5 22.25 6.75V16.5Q22.25 19.5 18.75 19.5Q16.25 19.25 14.25 20.75Q13 21.75 13 20Z',
    rightPage),
  icon('notebook', 'files', 'journal writing memo address diary notes binder buku catatan agenda tulis',
    cover+'M3 7h3M3 12h3M3 17h3M10 8Q12.75 9.25 15.5 8M10 12Q11.5 12.75 13 12.5',
    ['M5.5 7Q5.5 2 10 2H15Q20.5 2 20.5 7.5V16Q20.5 21 15.5 21.75Q12.5 22.25 10 21.75Q5.5 21 5.5 16ZM9.5 9A1.1 1.1 0 0 1 10.5 7Q12.75 8 15 7A1.1 1.1 0 0 1 16 9Q12.75 10.5 9.5 9Z'+r(9,11.75,5,2,1),r(2,6,5,2,1),r(2,11,5,2,1),r(2,16,5,2,1)],
    cover),
  icon('printer', 'files', 'print paper document cetak mesin pencetak kertas dokumen',
    'M7 8V4.1Q7 3 8.1 3H15.9Q17 3 17 4.1V8M7 17H6Q3 17 3 14V11.72Q3 8 6.72 8H17.28Q21 8 21 11.72V14Q21 17 18 17H17M8.1 14H15.9Q17 14 17 15.1V19.9Q17 21 15.9 21H8.1Q7 21 7 19.9V15.1Q7 14 8.1 14Z',
    'M6.3 5.32V4.1Q6.3 2.2 8.2 2.2H15.8Q17.7 2.2 17.7 4.1V5.32Q17.7 6 16.8 6H7.2Q6.3 6 6.3 5.32ZM2.3 12.07Q2.3 7.8 6.57 7.8H17.43Q21.7 7.8 21.7 12.07V14.5Q21.7 17.37 19.68 17.89Q18.7 18 18.7 17.18V15.72Q18.7 13 15.98 13H8.02Q5.3 13 5.3 15.72V17.18Q5.3 18 4.32 17.89Q2.3 17.37 2.3 14.5Z'+c(17.9,10.6,1.125)+r(7,14.8,10,6.7,1.825),
    'M7 17H6Q3 17 3 14V11.72Q3 8 6.72 8H17.28Q21 8 21 11.72V14Q21 17 18 17H17V15.08Q17 14 15.92 14H8.08Q7 14 7 15.08Z',c(17.9,10.8,1.125)),
  icon('database', 'files', 'server stack storage data basis data penyimpanan pangkalan',
    cylinder + seam + 'M3.75 11.75C3.75 16.75 20.25 16.75 20.25 11.75',
    lid + 'M2.75 9Q12 14.65 21.25 9V11.25C21.25 16.25 2.75 16.25 2.75 11.25ZM2.75 14.75Q12 20 21.25 14.75V16.5C21.25 23.9 2.75 23.9 2.75 16.5Z',
    cylinder),
  icon('hard-drive', 'files', 'disk hdd ssd server backup storage drive data memori penyimpanan cakram perangkat',
    drive + bay + 'M7 16H10',
    'M3 11' + driveTop + 'L21 11Q19.5 10.25 17 10.25H7Q4.5 10.25 3 11ZM1.75 16Q1.75 12.25 6.75 12.25H17.25Q22.25 12.25 22.25 16Q22.25 20.25 18 21Q12 22 6 21Q1.75 20.25 1.75 16Z' + r(6,15.5,5,2,1) + c(17,16.5,1.25),
    'M2 14.75' + driveTop + 'L22 14.75Z', c(17,16,1)),
];

export default [...media, ...files];
