import { c, r, layeredIcon } from '../draw.mjs';
import { h, v, diagonal } from './studio-common.mjs';
import { bolt, favorite, plus, sign } from './controls-parts.mjs';
import { calendarFrame } from './smile-forms.mjs';
import { screen, screenFill } from './device-forms.mjs';
import { user } from './file-symbols.mjs';

const care = (id, words, ...art) => layeredIcon(id, 'health', 'medical health clinic medis kesehatan klinik ' + words, ...art);
const face = r(4.75, 5.75, 14.5, 12.5, 4.5);
const bands = 'M8 5.75L8.5 3.25Q8.75 2.25 10 2.25H14Q15.25 2.25 15.5 3.25L16 5.75Z' +
  'M8 18.25L8.5 20.75Q8.75 21.75 10 21.75H14Q15.25 21.75 15.5 20.75L16 18.25Z';
const pulse = 'M7.75 12.5H9.5L11 9L13 15L14.5 11.5H16.25';
const pulseFill = 'M7.75 11.375H8.75L10 8.625Q11 6.25 12 8.625L13.25 12L13.625 11Q13.875 10.5 14.5 10.5H16.25a1 1 0 0 1 0 2H15.25L14 15.375Q13 17.75 12 15.375L10.75 12L10.25 12.875Q10 13.375 9.25 13.375H7.75a1 1 0 0 1 0-2Z';
const pressure = r(2.75, 3.25, 12, 15.75, 3.5);
const lcd = r(5.875, 6.75, 5.75, 4.5, 1);
const tube = 'M8.75 19Q8.75 21.5 12.5 21.5H16Q20 21.5 20 17.5V14';
const bulb = r(18, 6.5, 4, 7.5, 2);
const meter = r(5.25, 2.75, 13.5, 15.5, 4.75);
const blood = 'M12 6C10.5 8.25 9 9.75 9 11.25a3 3 0 0 0 6 0C15 9.75 13.5 8.25 12 6Z';
const oxi = 'M3 9.5Q3 5 7.5 5H16Q21 5 21 10V14Q21 19 16 19H7Q3 19 3 15V14Q3 12.75 4.5 12.75H13Q14.25 12.75 14.25 11.5Q14.25 10.25 13 10.25H3Z';
const oxiMarker = v(17.25, 8.5, 5.75, 2);
const oximeterBase = 'M3 14Q3 12.75 4.5 12.75H13Q16 12.75 21 12V14Q21 19 16 19H7Q3 19 3 15Z';
const caseBody = r(2.75, 5.5, 18.5, 15.5, 4.25);
const heart = sign(favorite, 12, 13.25, 1.225)[0];
const shock = sign(bolt, 12, 13.275, .58)[1];

const devices = [
  care('heart-rate-watch', 'heart rate watch pulse monitor smartwatch jam pemantau detak jantung denyut nadi tangan',
    face + bands + pulse, [r(4, 5, 16, 14, 4.75) + pulseFill, h(7.625, 2.75, 8.75, 2), h(7.625, 21.25, 8.75, 2)],
    { light: face, dark: bands, darkStroke: pulse }),
  care('blood-pressure-monitor', 'blood pressure monitor cuff sphygmomanometer tensimeter tekanan darah tensi pengukur',
    pressure + lcd + tube + bulb + 'M7.5 15H10',
    [r(2, 2.5, 13.5, 16.75, 4) + lcd + h(6.25, 15, 5, 2),
      'M7.625 18H9.875Q9.875 20.5 12.5 20.5H16Q19 20.5 19 17.5V13H21V17.5Q21 22.5 16 22.5H12.5Q7.625 22.5 7.625 18Z', r(17, 5.5, 5.5, 9, 2.75)],
    { light: pressure, lightStroke: tube, dark: bulb + lcd + h(6.25, 15, 5, 2) }),
  care('glucose-meter', 'glucose meter blood sugar monitor diabetes test alat ukur gula darah tes glukosa',
    meter + blood + 'M10 18.25V21.25H14V18.25',
    [r(4.25, 1.75, 15.5, 17, 5.5) + blood, r(9.25, 20, 5.5, 2.5, .75)],
    { light: meter, dark: blood + r(9.75, 18, 4.5, 3.75, .75) }),
  care('pulse-oximeter', 'pulse oximeter oxygen saturation spo2 finger fingertip oksimeter saturasi oksigen jari nadi',
    oxi + 'M7.75 15.875H12M18 10V13',
    oxi + h(6.25, 16, 7, 1.875) + oxiMarker, { light: oxi + oxiMarker, dark: oximeterBase + h(6.25, 16, 7, 1.875) }),
  care('defibrillator', 'defibrillator aed heart emergency electric shock defibrilator jantung kejut listrik darurat',
    caseBody + 'M8.5 5.5V4.75Q8.5 2.5 10.75 2.5H13.25Q15.5 2.5 15.5 4.75V5.5' + heart,
    [r(1.875, 4.75, 20.25, 17, 5) + heart + shock, 'M7.5 5.5V4.75Q7.5 1.5 10.75 1.5H13.25Q16.5 1.5 16.5 4.75V5.5H14.5V4.75Q14.5 3.5 13.25 3.5H10.75Q9.5 3.5 9.5 4.75V5.5Z'],
    { light: caseBody, dark: heart + shock, darkStroke: 'M8.5 5.5V4.75Q8.5 2.5 10.75 2.5H13.25Q15.5 2.5 15.5 4.75V5.5' }, shock),
];

const beat = sign(['M-5 -.5L-3 -.5L-1 -3.75L1 3.75L3 .5L5 .5',
  'M-5 -1.5L-3.5 -1.5L-1.875 -4.25Q-.5 -6 .125 -4L1.5 1L2 -.25Q2.25 -.5 3 -.5L5 -.5C6.5 -.5 6.5 1.5 5 1.5L3.5 1.5L1.875 4.25Q.5 6 -.125 4L-1.5 -1L-2 .25Q-2.25 .5 -3 .5L-5 .5C-6.5 .5 -6.5 -1.5 -5 -1.5Z'], 12, 16.125, .675);
const [calendar, calendarSolid, header] = calendarFrame(beat[0], beat[1]);
const avatar = sign([user], 9, 10.125, .95)[0];
const screenCross = sign(plus, 16.5, 9.625, .575);
const head = c(12, 6.25, 3.75);
const coat = 'M3.25 19Q3.75 12.25 12 12.25Q20.25 12.25 20.75 19Q21 20.75 19 21Q12 21.75 5 21Q3 20.75 3.25 19Z';
const stethoscope = 'M7.75 13V15.5C7.75 18.5 12 18.5 12 15.5V12.25M16.25 13V16';
const scrubs = 'M8.25 2.75L12 5L15.75 2.75L19 4.5Q20 5 20.25 7L21.25 18Q21.5 20 19.5 20.5Q12 22 4.5 20.5Q2.5 20 2.75 18L3.75 7Q4 5 5 4.5Z';
const lapel = 'M8.25 2.75L12 11L15.75 2.75M12 11V21M15.5 13H17.5';
const badge = r(2.75, 4.25, 18.5, 15.5, 3.75);
const person = sign([user], 8.75, 12, .875)[0];
const cardCross = sign(plus, 16.5, 12, .64);
const bracelet = 'M2.5 9C2.5 1.75 21.5 1.75 21.5 9V15C21.5 22.25 2.5 22.25 2.5 15Z';
const band = 'M2.5 9Q12 13 21.5 9V15C21.5 22.25 2.5 22.25 2.5 15Z';
const wrist = sign(plus, 12, 15.25, .53);
const lampArm = 'M5 2.75H12V6';
const lamp = 'M4.25 12Q5 6 12 6Q19 6 19.75 12Q12 15 4.25 12Z';
const light = 'M6.25 16.5L4.75 19.25M12 17.5V21M17.75 16.5L19.25 19.25';

const clinic = [
  care('medical-calendar', 'medical calendar doctor appointment schedule date jadwal berobat janji dokter kalender tanggal',
    calendar, calendarSolid,
    { light: r(3, 5, 18, 16, 4), dark: header, darkStroke: 'M7.5 2.8V7M16.5 2.8V7' + beat[0] }),
  care('telemedicine', 'telehealth online consultation video call doctor konsultasi dokter daring panggilan video',
    screen + 'M12 17V21M7.5 21H16.5' + screenCross[0], [screenFill + avatar + screenCross[1], v(12, 16.5, 5), h(6.5, 21, 11)],
    { light: screen, dark: avatar + screenCross[1], darkStroke: 'M12 17V21M7.5 21H16.5' }, avatar),
  care('doctor', 'doctor physician practitioner stethoscope dokter dengan stetoskop tenaga medis',
    head + coat + stethoscope,
    [c(12, 6.25, 4.5), coat + 'M6.75 14.75V15.5C6.75 20 13 20 13 15.5V14.5a1 1 0 0 0-2 0V15.5C11 17.5 8.75 17.5 8.75 15.5V14.75a1 1 0 0 0-2 0Z' + c(16.25, 16.75, 1.5)],
    { light: coat, dark: head + c(16.25, 16.75, 1.5), darkStroke: stethoscope }, c(16.25, 16.75, 1.5)),
  care('medical-coat', 'doctor coat scrubs uniform laboratory jas dokter seragam medis laboratorium',
    scrubs + lapel, scrubs + 'M9.75 5.25L12 6.5L14.25 5.25L12 10.25Z' + v(12, 11.75, 7.75, 2) + h(14.5, 13, 4, 2),
    { light: scrubs, dark: 'M8.25 2.75L12 5L15.75 2.75L12 11Z', darkStroke: 'M12 11V20.75M15.5 13H17.5' }),
  care('medical-id', 'patient identification card hospital insurance kartu pasien identitas rumah sakit asuransi',
    badge + cardCross[0], r(1.875, 3.375, 20.25, 17.25, 4.625) + person + cardCross[1],
    { light: badge, dark: person + cardCross[1] }, person),
  care('medical-bracelet', 'patient wristband hospital identification bracelet gelang pasien identitas rumah sakit',
    bracelet + 'M2.5 9Q12 13 21.5 9' + wrist[0],
    bracelet + 'M5 8.5C5 4.25 19 4.25 19 8.5Q12 11.5 5 8.5Z' + wrist[1],
    { light: bracelet, dark: band + wrist[1] }),
  care('surgical-lamp', 'surgical lamp light surgery operating room lampu operasi bedah penerangan ruang',
    lampArm + lamp + light, [lamp, h(3.75, 2.75, 9.5, 2.25), v(12, 2.5, 4.5), diagonal(6.25, 16.5, 4.75, 19.25), v(12, 16.5, 5.75), diagonal(17.75, 16.5, 19.25, 19.25)],
    { lightStroke: lampArm + light, dark: lamp }),
];

const bed = 'M2.5 4L7 8.5H19.5Q21.5 8.5 21.5 10.5V11.75H7Q6 11.75 5.25 11L2.5 8.25Z';
const wheels = c(6.25, 19.5, 1.875) + c(17.75, 19.5, 1.875);
const legs = 'M7.25 11.75L16.75 18M16.75 11.75L7.25 18';
const chair = 'M5 3.75H7.25Q8.25 3.75 8.5 5L10 12H16.5Q18 12 18.5 13.5L20 17.25H21.5';
const tire = c(7.5, 16.5, 4.75);
const power = sign(bolt, 16.75, 6.25, .875)[0];
const walker = 'M3.5 21L5 6Q5.25 3 8 3M20.5 21L19 6Q18.75 3 16 3';
const braces = 'M5 8.5Q12 10 19 8.5M4.25 15H19.75';
const joint = c(10.25, 10.75, 2.5);
const socket = 'M8 8.75L6 4Q5.5 2.5 7 2.5H13.5Q15 2.5 14.5 4L12.5 8.75';
const foot = 'M8.25 17.5H12Q13 17.5 14.25 18L18 19.25Q20 20 18 21.5H8.5Q7.5 21.5 7.75 20.25Z';

const mobility = [
  care('stretcher', 'stretcher emergency hospital bed ambulance patient tandu pasien darurat ambulans rumah sakit',
    bed + legs + wheels,
    [bed, diagonal(7.25, 11.75, 16.75, 18, 1.125), diagonal(16.75, 11.75, 7.25, 18, 1.125),
      c(6.25, 19.5, 2.5) + c(17.75, 19.5, 2.5)],
    { lightStroke: legs, dark: bed + wheels }),
  care('wheelchair-electric', 'electric power wheelchair mobility accessible disability kursi roda listrik mobilitas aksesibilitas disabilitas',
    chair + tire + 'M11.5 16.5H17M17 16.5V20', [power, c(7.5, 16.5, 5.5) + c(7.5, 16.5, 2.5),
      'M5 2.5H7.25Q9 2.5 9.5 4.5L11 10.75H16.5Q19 10.75 19.75 13L21 16H21.5a1.25 1.25 0 0 1 0 2.5H20Q19 18.5 18.75 17.75L17 13.25H9L7.25 5H5a1.25 1.25 0 0 1 0-2.5Z',
      h(10, 16.5, 7.75, 2), c(17, 20, 2.125)],
    { light: tire, dark: power + c(17, 20, 1.75), darkStroke: chair + 'M12 16.5H17V20' }, power + c(17, 20, 1.75)),
  care('walking-frame', 'walker walking frame aid mobility rehabilitation alat bantu jalan berbingkai penyangga rehabilitasi',
    walker + braces + 'M2.5 21H4.5M19.5 21H21.5',
    [diagonal(3.5, 21, 5.25, 3.75), diagonal(20.5, 21, 18.75, 3.75), h(4, 3.25, 5), h(15, 3.25, 5),
      h(4.25, 8.75, 15.5), h(3.75, 15, 16.5), h(1.5, 21, 4), h(18.5, 21, 4)],
    { lightStroke: braces, darkStroke: walker, dark: h(1.5, 21, 4) + h(18.5, 21, 4) }),
  care('prosthetic-leg', 'leg prosthesis artificial limb mobility rehabilitation kaki prostetik palsu rehabilitasi',
    socket + joint + 'M10.25 13.25V17.5' + foot,
    [socket + 'Z', c(10.25, 10.75, 3.375) + c(10.25, 10.75, 1.125), v(10.25, 13.25, 5), foot],
    { light: socket + 'Z', lightStroke: 'M10.25 13.25V18', dark: joint + foot }),
];

const tooth = 'M12 4.4C8.35 2.8 6.03 1.72 4.15 5.65C2.33 9.47 5.11 10.86 5.85 16.6C6.74 23.29 9.53 23.4 10.15 17.35C10.66 12.79 13.34 12.79 13.85 17.35C14.47 23.4 17.26 23.29 18.15 16.6C18.89 10.86 21.67 9.47 19.85 5.65C18.2 2.23 16.39 2.01 12 4.4Z';
const brackets = r(7.25, 8, 3, 3.5, .75) + r(13.75, 8, 3, 3.5, .75);
const cable = 'M3.75 9.5Q12 10.25 20.25 9.5';
const glass = c(9, 9, 6.25);
const reflection = 'M6.25 9Q6.5 6.5 9 6.25';
const kidneys = 'M5.5 16.25C1.5 15.75 1.5 6.5 5.5 4.5C9.25 2.5 12 7.25 8.25 10.25C6.75 11.5 10.5 16.75 5.5 16.25Z' +
  'M18.5 16.25C22.5 15.75 22.5 6.5 18.5 4.5C14.75 2.5 12 7.25 15.75 10.25C17.25 11.5 13.5 16.75 18.5 16.25Z';
const ducts = 'M8 11Q10.5 11.5 10.5 15V20.5M16 11Q13.5 11.5 13.5 15V20.5';
const stomach = 'M8 2.75V5C8 11 12 12.5 8.25 14Q3.25 14.75 3.25 19.25V21H7V19.75Q7 17.25 10 18.25C19 21.25 23.5 10.5 19.5 6.25C16.5 3.25 13.5 7.25 12.25 5Q11.75 4 11.75 2.75';
const fold = 'M12 14.75Q16.5 15.5 17 11.25';
const foldFill = 'M12 13.625Q15.5 14.25 15.875 11.125a1.125 1.125 0 0 1 2.25 .25Q17.5 16.75 11.75 15.875a1.125 1.125 0 0 1 .25-2.25Z';

export default [
  ...devices, ...clinic, ...mobility,
  care('dental-braces', 'dental braces orthodontics tooth teeth wire kawat gigi behel dokter gigi',
    tooth + cable, tooth + brackets + h(10.625, 9.75, 2.75, 1.625), { light: tooth, dark: brackets, darkStroke: cable }, brackets),
  care('dental-mirror', 'dental mirror dentist inspection teeth cermin gigi pemeriksaan dokter gigi',
    glass + reflection + 'M13.5 13.5L16 16', [c(9, 9, 7.125) +
      'M5 9Q5.25 5 9 5a1.125 1.125 0 0 1 0 2.25Q7.25 7.25 7.25 9A1.125 1.125 0 0 1 5 9Z',
      diagonal(13.5, 13.5, 17, 17, 1.125), diagonal(16, 16, 20.5, 20.5, 2.125)],
    { light: glass, darkStroke: reflection + 'M13 13L17 17', dark: diagonal(16, 16, 20.5, 20.5, 1.875) },
    diagonal(16, 16, 20.5, 20.5, 1.75)),
  care('kidney', 'kidneys renal organ urinary anatomy ginjal organ anatomi saluran kemih',
    kidneys + ducts,
    [kidneys, 'M7 10Q11.5 10 11.5 15V20.5a1 1 0 0 1-2 0V15Q9.5 12 7 12ZM17 10Q12.5 10 12.5 15V20.5a1 1 0 0 0 2 0V15Q14.5 12 17 12Z'],
    { lightStroke: ducts, dark: kidneys }),
  care('stomach', 'stomach digestion digestive organ gastric anatomy lambung perut pencernaan organ anatomi',
    stomach + fold, stomach + 'Z' + foldFill, { light: stomach + 'Z', darkStroke: fold }),
];
