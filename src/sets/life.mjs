import { c, icon, r } from '../draw.mjs';

// Solid details are closed silhouettes or cut-outs, never stroked paths.
const group = (category) => (id, ...args) => icon(id, category, ...args);
const health = group('health');
const finance = group('finance');
const property = group('property');
const sport = group('sports');
const shop = group('commerce');
const h = (x, y, length, w = 2) => r(x, y - w / 2, length, w, w / 2);
const v = (x, y, length, w = 2) => r(x - w / 2, y, w, length, w / 2);
const ring = (x,y,radius,w = 2) => c(x,y,radius) + c(x,y,radius-w);
const row = (xs, draw) => xs.map(draw).join('');
const circle = c(12,12,9.5);

function bar(x, y, u, v, width = 2) {
  const s = width / 2;
  const length = Math.hypot(u-x, v-y);
  const dx = (y-v)*s/length, dy = (u-x)*s/length;
  const p = (a,b) => +a.toFixed(2)+' '+ +b.toFixed(2);
  const cap = 'A'+s+' '+s+' 0 0 0 ';
  return 'M'+p(x+dx,y+dy)+'L'+p(u+dx,v+dy)+cap+p(u-dx,v-dy)+'L'+p(x-dx,y-dy)+cap+p(x+dx,y+dy)+'Z';
}
function plus(x,y) {
  return `M${x-1} ${y-1}v-1.5a1 1 0 0 1 2 0V${y-1}h1.5a1 1 0 0 1 0 2H${x+1}v1.5a1 1 0 0 1-2 0V${y+1}h-1.5a1 1 0 0 1 0-2Z`;
}
const cross = (x,y) => `M${x-2.5} ${y}h5M${x} ${y-2.5}v5`;
// Broad, flat arms distinguish the medical emblem from a rounded add button.
const medicalCross = y => `M11 ${y-3.5}h2q.5 0 .5 .5v1.5h1.5q.5 0 .5 .5v2q0 .5-.5 .5h-1.5v1.5q0 .5-.5 .5h-2q-.5 0-.5-.5v-1.5h-1.5q-.5 0-.5-.5v-2q0-.5 .5-.5h1.5v-1.5q0-.5 .5-.5Z`;
const crossLarge = 'M9 4Q9 3 10 3H14Q15 3 15 4V9H20Q21 9 21 10V14Q21 15 20 15H15V20Q15 21 14 21H10Q9 21 9 20V15H4Q3 15 3 14V10Q3 9 4 9H9Z';
const monitor = r(2.5,3.5,19,14,3);
const shield = 'M12 2.5Q16 5 20.5 5.5V11C20.5 16 17 19.5 12 21.5C7 19.5 3.5 16 3.5 11V5.5Q8 5 12 2.5Z';
const medicalPin = 'M12 21.5C8.5 18.5 4 14.5 4 10.5A8 8 0 0 1 20 10.5C20 14.5 15.5 18.5 12 21.5Z';
const folder = 'M2.5 7Q2.5 4 5.5 4H9L12 7H18.5Q21.5 7 21.5 10V17Q21.5 20 18.5 20H5.5Q2.5 20 2.5 17Z';
const rx = 'M8.5 14V6.5H12A2.5 2.5 0 0 1 12 11.5H8.5M11 11.5L16 17M16 12L11 17';
const blister = row([6.5,12,17.5], y=>c(9,y,1.5)+c(15,y,1.5));
const mortar = 'M3 10H21Q20 18 12 18Q4 18 3 10Z';
const blood = 'M12 2.5C10 5.6 4.5 10.3 4.5 14A7.5 7.5 0 0 0 19.5 14C19.5 10.3 14 5.6 12 2.5Z';
const lungsPlate = r(4,2.5,16,19,2.5);
const ribs = row([7,11,15],y=>`M8 ${y}q4 3 8 0`);
const spikes = [[12,3],[18.5,5.5],[21,12],[18.5,18.5],[12,21],[5.5,18.5],[3,12],[5.5,5.5]];
const cap = 'M5.5 15L2.5 6Q12 0 21.5 6L18.5 15V19.5H5.5Z';
const crutch = 'M5 3H19M6 3L8 11Q9 14 12 15Q15 14 16 11L18 3M7.5 9H16.5M12 15V21M10.5 21H13.5';
const powder = r(4,8,16,13,3);
const inhaler = 'M5.5 6H14V15H18V21H8.5Q5.5 21 5.5 18Z';
const tank = r(6,6.5,12,15,4);
const scale = r(3,3,18,18,4);
const light = 'M5 17V13A7 7 0 0 1 19 13V17Z';
const buds = 'M3.5 16.5L6 14A2.83 2.83 0 0 1 10 18L7.5 20.5A2.83 2.83 0 0 1 3.5 16.5ZM14 6L16.5 3.5A2.83 2.83 0 0 1 20.5 7.5L18 10A2.83 2.83 0 0 1 14 6Z';

const care = [
  health('medical-cross','healthcare pharmacy emergency kesehatan medis apotek darurat',crossLarge,crossLarge,'M9 9H15V15H9Z'),
  health('pulse','activity heartbeat ecg vital signs detak denyut nadi jantung',
    'M2.5 12H7L10 4L14 20L17 12H21.5',
    'M2.5 11H6.3L9 3.7Q10 1.7 11 3.8L14.2 16.65L16.1 11.65Q16.35 11 17 11H21.5A1 1 0 0 1 21.5 13H17.7L15 20.35Q14 22.3 13 20.25L9.8 7.35L7.9 12.35Q7.65 13 7 13H2.5A1 1 0 0 1 2.5 11Z',
    'M7 12L10 4L14 20L17 12Z'),
  health('pulse-monitor','heart screen ecg cardiology monitor jantung detak layar',
    monitor+'M5.5 11H8.5L10 7L13 14L15 10H18.5M12 17.5V21M8 21H16',
    [r(1.75,2.75,20.5,15.5,3.5)+'M5.5 10H7.8L9.1 6.6Q10 5.1 10.9 6.6L13 11.6L14.1 9.6Q14.5 9 15 9H18.5A1 1 0 0 1 18.5 11H15.6L13.9 14.4Q13 16 12.1 14.4L10 9.6L9.4 11.35Q9.1 12 8.5 12H5.5A1 1 0 0 1 5.5 10Z',v(12,17,5),h(7,21,10)],monitor),
  health('medical-shield','health insurance protection asuransi perlindungan kesehatan',
    shield,shield+medicalCross(11.5),shield,medicalCross(11.5)),
  health('medical-pin','clinic hospital location apotek lokasi rumah sakit klinik',medicalPin+cross(12,10.5),medicalPin+plus(12,10.5),medicalPin),
  health('medical-folder','patient records health files rekam medis pasien arsip',
    folder,folder+medicalCross(13.5),'M3 10H21V17Q21 20 18 20H6Q3 20 3 17Z',medicalCross(13.5)),
  health('prescription','rx doctor medicine resep dokter obat',
    lungsPlate+rx,
    [r(3,1.75,18,20.5,3)+'M7.5 6.5Q7.5 5.5 8.5 5.5H12A3.5 3.5 0 0 1 13 12.35L13.5 12.9L15.3 11.2Q17.1 10.7 16.7 12.6L14.9 14.4L16.75 16.4Q17.2 18.4 15.3 17.7L13.5 15.8L11.7 17.7Q9.8 18.2 10.3 16.3L12.1 14.4L10.35 12.5H9.5V14A1 1 0 0 1 7.5 14Z','M9.5 7.5H12A1.5 1.5 0 0 1 12 10.5H9.5Z'],lungsPlate),
  health('tablet-pill','aspirin tablet medicine split obat pil bulat dosis',
    circle+'M5.3 18.7L18.7 5.3',
    'M4.25 18.3A10 10 0 0 1 18.3 4.25ZM5.7 19.75A10 10 0 0 0 19.75 5.7Z',
    'M5.3 18.7A9.5 9.5 0 0 1 18.7 5.3Z'),
  health('blister-pack','medicine tablets pills pack kemasan obat strip pil',lungsPlate+blister,r(3.5,2,17,20,3)+blister,lungsPlate+blister),
  health('pharmacy','mortar pestle pharmacy herbal medicine apotek obat alu lumpang',
    mortar+'M2 10H22M7.5 20.5H16.5M10 10L16 3.5A2.12 2.12 0 0 1 19 6.5L15.5 10',
    ['M2 10H22Q21 18.5 12 18.5Q3 18.5 2 10Z',h(1.5,10,21),h(6.5,21,11),bar(11,10,17.5,5,4)],mortar),
  health('blood-drop','blood donation donor test darah donor tes cairan',
    blood,blood+medicalCross(14),blood,medicalCross(14)),
  health('iv-drip','intravenous infusion drip hospital infus cairan rawat rumah sakit',
    r(5,5,14,11,2.5)+'M12 2V5M5 10H19M12 16V19Q12 21 14 21H17Q19 21 19 19',
    [r(4,4,16,13,3.5)+r(6.25,6,11.5,3.5,1.25),v(12,1,5),'M11 16H13V19Q13 20 14 20H17Q18 20 18 19A1 1 0 0 1 20 19Q20 22 17 22H14Q11 22 11 19Z'],r(5,10,14,6,2)),
  health('medical-thermometer','temperature fever digital thermometer termometer digital suhu demam',
    'M5 15L15.5 4.5A3 3 0 0 1 19.5 8.5L9 19H5ZM5 19L2.5 21.5M11.5 13.5L16 9',
    ['M4 14.5L15 3.5A3.89 3.89 0 0 1 20.5 9L9.5 20H4Z'+bar(11,13,16.5,7.5),bar(5,19,2.5,21.5)],
    'M5 15L15.5 4.5A3 3 0 0 1 19.5 8.5L9 19Z'),
  health('x-ray','scan ribs spine radiology xray rontgen tulang rusuk radiologi',
    lungsPlate+ribs+'M12 5V19',
    [r(3,2,18,20,3)+row([7,11,15],y=>`M7 ${y}q0-1.6 1.5-.85q3.5 2.45 7 0q1.5-.75 1.5.85q0 .5-.5.85q-4.5 3.05-9 0q-.5-.35-.5-.85Z`),v(12,4,16,1.5)],lungsPlate),
  health('virus','germs bacteria infection cell kuman infeksi sel bakteri',
    [c(12,12,6),...spikes.map(([x,y])=>`M${12+(x-12)*.65} ${12+(y-12)*.65}L${x} ${y}`)],
    [c(12,12,6.75)+c(10,11,1.3)+c(14,14,1.3),...spikes.map(([x,y])=>bar(12+(x-12)*.6,12+(y-12)*.6,x,y)),...spikes.map(([x,y])=>c(x,y,1.3))],
    c(12,12,6),[c(10,11,1)+c(14,14,1),...spikes.map(([x,y])=>c(x,y,1.3))]),
  health('nurse-cap','nursing uniform clinic perawat topi suster klinik',cap+'M5.5 15H18.5'+cross(12,9.5),
    ['M5 14L2 5.5Q12-.5 22 5.5L19 14Z'+plus(12,9),r(5,16,14,4.5,1)],'M5.5 15H18.5V19.5H5.5Z'),
  health('crutch','walking aid injury support rehabilitation kruk alat bantu jalan cedera',
    crutch,[h(4,3,16,3),h(7,9,10),v(12,14,8),h(9.5,21,5),bar(6,3,8,11),bar(18,3,16,11),bar(8,11,12,15),bar(16,11,12,15)],'M6 3H18L16.5 9H7.5Z'),
  health('dental-floss','teeth thread oral hygiene benang gigi kebersihan mulut',
    powder+c(12,14.5,3.5)+'M8 8V5Q8 3 10 3H15L17 5',
    [r(3.5,7.5,17,14,3.5)+c(12,14.5,4),c(12,14.5,2),'M7 8V5Q7 2 10 2H15.5L18 4.5L16.5 6L14.5 4H10Q9 4 9 5V8Z'],powder),
  health('toothbrush','tooth brush dental teeth sikat gigi mulut',
    'M6 3H18V8H6ZM6 8V19A2 2 0 0 0 10 19V8M10 3V5M14 3V5',
    ['M5 3Q5 2 6 2H9V5H11V2H13V5H15V2H18Q19 2 19 3V9H5Z',r(5,7,5,15,2.5)],r(6,8,4,13,2)),
  health('inhaler','asthma respiratory inhalation asma pernapasan semprotan',
    inhaler+'M7 6V3H12.5V6M18 16H21V20H18M6 11H14',
    ['M5 5.5H14.5V14.25H18V21.5H8Q5 21.5 5 18.5Z'+h(7,10,5.5),r(6.5,2,6.5,2),r(19.5,15,2.5,5,1)],inhaler),
  health('eye-chart','vision test eye exam optician tes mata penglihatan optik',
    lungsPlate+'M14.5 6H10V12H14.5M10 9H13',
    r(3.5,2,17,20,3)+'M9 5H15.5V7H11V8H14V10H11V11H15.5V13H9Z'+h(7,15.5,4,1.6)+h(13,15.5,4,1.6)+h(8,18.5,8,1.6),lungsPlate,
    h(7,15.5,4,1.6)+h(13,15.5,4,1.6)+h(8,18.5,8,1.6)),
  health('hearing-aid','ear device audio sound alat bantu dengar telinga suara',
    'M6 13V9A6 6 0 0 1 18 9V15Q18 21 13 21Q10 21 10 18V13A2 2 0 0 1 14 13V15M4 9H6',
    ['M5 14V9A7 7 0 0 1 19 9V15Q19 22 13 22Q9 22 9 18H11Q11 20 13 20Q17 20 17 15V9A5 5 0 0 0 7 9V14Z',r(8.75,10,6,8,3),r(3,8,3.5,4,1)],r(10,11,4,8,2)),
  health('oxygen-tank','breathing cylinder oxygen tabung oksigen gas napas',
    tank+'M12 3V6.5M8.5 3H15.5M6 11H18M6 17H18',
    [r(5.5,6,13,16,4.5)+r(7.5,11,9,5.5,1.5),v(12,2,5),h(7.5,2.75,9)],r(6,11,12,6)),
  health('pill-box','weekly medicine organizer case obat harian kotak pil',
    r(2.5,5,19,14,3)+'M9 5V19M15 5V19M2.5 12H21.5',
    [2,9,16].flatMap(x=>[r(x,4,6,7,1.5),r(x,13,6,7,1.5)]),r(2.5,5,19,7,1.5)),
  health('weighing-scale','weight bmi body mass scale berat badan timbangan',
    scale+'M6.5 8Q12 4.5 17.5 8L15 13H9ZM12 13L13 10',
    [r(2,2,20,20,4.5)+'M5.5 7.5Q12 3 18.5 7.5L15.5 14H8.5Z',bar(12,13,13,10)],'M6.5 8Q12 4.5 17.5 8L15 13H9Z'),
  health('hospital-sign','clinic hospital sign emergency tanda rumah sakit klinik',
    scale+'M8.5 7V17M15.5 7V17M8.5 12H15.5',
    r(2,2,20,20,4.5)+'M7.5 6H9.5V11H14.5V6H16.5V18H14.5V13H9.5V18H7.5Z',scale),
  health('emergency-siren','ambulance alarm warning sirine peringatan bahaya ambulans',
    light+'M3 17H21V21H3ZM12 2V3M3 5L4.5 6.5M21 5L19.5 6.5M9 13Q9 11 11 10',
    ['M4.5 16V13A7.5 7.5 0 0 1 19.5 13V16ZM8 13Q8 10 11 9Q12.75 9.5 11.75 10.75Q10 11.5 10 13Q9 15 8 13Z',r(2,18,20,4,1.5),v(12,1,3),bar(3,5,4.5,6.5),bar(21,5,19.5,6.5)],light),
  health('cotton-swab','cotton bud hygiene care kapas pembersih telinga',buds+'M10 14L14 10',[buds,bar(9,15,15,9)],buds),
  health('saline-spray','spray nasal medicine bottle semprot hidung obat',
    r(6,11,12,10,2)+'M9 11L10.5 3H13.5L15 11M6 8H18M10 16H14',
    [r(5.5,10,13,12,3)+h(9,16,6),'M8.5 11L10 2H14L15.5 11Z',h(5,7,14)],r(6,11,12,10,2)),
  health('blood-test','vial blood lab analysis sampel tes darah laboratorium',
    r(5,2.5,14,4,1.5)+'M7 6.5V16.5A5 5 0 0 0 17 16.5V6.5M7 12H17M7 16H10',
    [r(4.5,2,15,4,1.5),'M6.25 7.5H17.75V16.5A5.75 5.75 0 0 1 6.25 16.5Z'+r(8.25,9,7.5,3,1)+h(8.5,16,3.5)],
    'M7 12H17V16.5A5 5 0 0 1 7 16.5Z'),
];

// Currency glyphs are negative spaces in a filled coin.
const coin = (id, words, glyph, cut, inset='') =>
  finance(id, 'currency coin mata uang koin '+words, circle+glyph, [c(12,12,10)+cut, inset].filter(Boolean),circle);

const checks = {
  add: [cross(12,14), plus(12,14)],
  remove: ['M9.5 14H14.5',h(8.5,14,7)],
  check: ['M9 14L11 16L15 12','M8.25 14.7Q8 12.6 9.7 13.3L11 14.6L14.3 11.3Q16.2 10.75 15.7 12.7L11.7 16.7Q11 17.4 10.3 16.7Z'],
  decline: ['M10 12L14 16M10 16L14 12','M9.25 12.75A1 1 0 0 1 10.75 11.25L12 12.5L13.25 11.25A1 1 0 0 1 14.75 12.75L13.5 14L14.75 15.25A1 1 0 0 1 13.25 16.75L12 15.5L10.75 16.75A1 1 0 0 1 9.25 15.25L10.5 14Z'],
  lock: [r(9,13,6,4,1)+'M10 13V12A2 2 0 0 1 14 12V13',
    'M9 12A3 3 0 0 1 15 12Q16 12 16 13V17Q16 18 15 18H9Q8 18 8 17V13Q8 12 9 12ZM11 12A1 1 0 0 1 13 12Z'],
  send: ['M9.5 16.5L14.5 11.5H10M14.5 11.5V16','M8.8 15.8L12.1 12.5H10A1 1 0 0 1 10 10.5H14.5Q15.5 10.5 15.5 11.5V16A1 1 0 0 1 13.5 16V13.9L10.2 17.2A1 1 0 0 1 8.8 15.8Z'],
  receive: ['M14.5 11.5L9.5 16.5H14M9.5 16.5V12','M15.2 12.2L11.9 15.5H14A1 1 0 0 1 14 17.5H9.5Q8.5 17.5 8.5 16.5V12A1 1 0 0 1 10.5 12V14.1L13.8 10.8A1 1 0 0 1 15.2 12.2Z'],
};
const cardTop = 'M2 7Q2 3.5 5.5 3.5H18.5Q22 3.5 22 7V7.5H2Z';
const cardBase = 'M2 9H22V17Q22 20.5 18.5 20.5H5.5Q2 20.5 2 17Z';
// A fixed inset keeps the shackle open even with the thickest card stroke.
const cardLock = 'M9.5 13.5V13A2.5 2.5 0 0 1 14.5 13V13.5H14.75Q15.75 13.5 15.75 14.5V16Q15.75 17 14.75 17H9.25Q8.25 17 8.25 16V14.5Q8.25 13.5 9.25 13.5ZM11 13.5V13A1 1 0 0 1 13 13V13.5Z';
function card(action, words, [glyph,cut,ink='']=checks[action]) {
  return finance('card-'+action,'credit debit payment kartu kredit pembayaran '+words,
    r(2.5,4,19,16,3)+'M2.5 8H21.5'+glyph,[cardTop,cardBase+cut],cardTop,ink);
}
const flap = 'M3 8V6Q3 4.5 5 4L16 2.5Q18 2.25 18 4V7';
function wallet(action, words) {
  const [glyph,cut] = checks[action];
  return finance('wallet-'+action,'digital wallet balance dompet digital saldo '+words,
    flap+r(3,7,18,14,2.5)+glyph,['M3 6Q3 4 5 3.5L16.5 2Q19 1.7 19 4V5.25Z',r(2,7,20,15,3)+cut],r(3,7,18,14,2.5));
}
const note = r(3,4,18,12,2.75);
const bank = 'M8 7.5V11M12 7.5V11M16 7.5V11M6 11H18';
const axis = 'M3 3V20Q3 21 4 21H21';
const axes = [v(3,2,20),h(2,21,20)];
const cutArrow = 'M8.5 9L12 5.5L15.5 9Q16 10.8 14 10.3L13 9.25V13A1 1 0 0 1 11 13V9.25L10 10.3Q8 10.8 8.5 9Z';
const certificate = r(2.5,3,19,14,2.5);
const stamp = c(15.5,14,3.5);
const money = [
  coin('pound','sterling british england gbp poundsterling inggris',
    'M16 8Q15 6.5 13 6.5Q10 6.5 10 9.5V14Q10 16.5 8 17.5H16M8 12H14',
    'M16.8 7.4Q17 9.6 15.2 8.6Q14.5 7.5 13 7.5Q11 7.5 11 9.5V11H14A1 1 0 0 1 14 13H11V14Q11 15.5 10.3 16.5H16A1 1 0 0 1 16 18.5H8Q6.2 18 7.5 16.6Q9 15.8 9 14V13H8A1 1 0 0 1 8 11H9V9.5Q9 5.5 13 5.5Q15.6 5.5 16.8 7.4Z'),
  coin('rupee','indian inr india rupee',
    'M8 7H16M8 10H16M10.5 7Q14 7 14 10T10.5 13H8.5L14 18',
    'M8 6H16A1 1 0 0 1 16 8H14.4L14.85 9H16A1 1 0 0 1 16 11H14.85Q14.5 13.75 11 14L14.7 17.25A1 1 0 0 1 13.3 18.75L7.9 13.8Q6.8 12 8.5 12H10.5Q12.4 12 12.8 11H8A1 1 0 0 1 8 9H12.8Q12.4 8 10.5 8H8A1 1 0 0 1 8 6Z'),
  coin('ruble','rubel russia russian rub rusia',
    'M10 17.5V6.5H13A3 3 0 0 1 13 12.5H8M8 15H14',
    'M9 17.5V16H8A.9 .9 0 0 1 8 14.2H9V13.4H8A.9 .9 0 0 1 8 11.6H9V6.5Q9 5.5 10 5.5H13A3.95 3.95 0 0 1 13 13.4H11V14.2H14A.9 .9 0 0 1 14 16H11V17.5A1 1 0 0 1 9 17.5Z',
    'M11 7.5H13A2 2 0 0 1 13 11.5H11Z'),
  coin('won','korea krw south korea selatan',
    'M6 7L9 17L12 8L15 17L18 7M5.5 11H18.5',
    'M5.1 7.25Q5 5.45 6.95 6.75L7.9 10H10.25L11.05 7.7Q12 6.2 12.95 7.7L13.75 10H16.1L17.05 6.75Q19 5.45 18.9 7.25L18 10H18.5A1 1 0 0 1 18.5 12H17.5L16 17.25Q15 19 14 17.25L12.4 12H11.6L10 17.25Q9 19 8 17.25L6.5 12H5.5A1 1 0 0 1 5.5 10H6Z',
    'M8.3 12H9.8L9 14.2ZM14.2 12H15.7L15 14.2Z'),
  coin('bitcoin','cryptocurrency btc crypto kripto aset digital',
    'M8 7.5H13.5A2.25 2.25 0 0 1 13.5 12H10M10 7.5V16.5M8 16.5H14A2.25 2.25 0 0 0 14 12H13.5M11 5.5V7.5M14 5.5V7.5M11 16.5V18.5M14 16.5V18.5',
    'M8 6.5H10V5.5A1 1 0 0 1 12 5.5V6.5H13V5.5A1 1 0 0 1 15 5.5V6.75Q18 8.5 15.9 11.8Q19.2 15.5 15 17.35V18.5A1 1 0 0 1 13 18.5V17.5H12V18.5A1 1 0 0 1 10 18.5V17.5H8A1 1 0 0 1 8 15.5H9V8.5H8A1 1 0 0 1 8 6.5Z',
    'M11 8.5H13.5A1.25 1.25 0 0 1 13.5 11H11ZM11 13H14A1.25 1.25 0 0 1 14 15.5H11Z'),
  coin('ethereum','cryptocurrency eth ether crypto kripto aset digital',
    'M12 5.5L16.5 12L12 14L7.5 12ZM7.5 15.5L12 18.5L16.5 15.5',
    'M12 4.5L17.25 12L12 14.5L6.75 12ZM6.75 14L12 16.5L17.25 14L12 19.5Z'),
  coin('lira','turkish turkiye turkey turki try',
    'M10 6V18Q17 17.5 17 11.5M7.5 10L14 7.5M7.5 13L14 10.5',
    'M9 6A1 1 0 0 1 11 6V7.6L13.7 6.6A1 1 0 0 1 14.3 8.4L11 9.7V10.7L13.7 9.6A1 1 0 0 1 14.3 11.4L11 12.7V16.8Q16 16 16 11.5A1 1 0 0 1 18 11.5Q18 18.5 10 19Q9 19 9 18V13.5L7.8 14A1 1 0 0 1 7.2 12.1L9 11.4V10.4L7.8 11A1 1 0 0 1 7.2 9.1L9 8.4Z'),
  coin('franc','franken chf franc swiss eropa',
    'M10 18V6.5H16M10 11H15M7.5 14.5H13',
    'M9 18V15.5H7.5A1 1 0 0 1 7.5 13.5H9V6.5Q9 5.5 10 5.5H16A1 1 0 0 1 16 7.5H11V10H15A1 1 0 0 1 15 12H11V13.5H13A1 1 0 0 1 13 15.5H11V18A1 1 0 0 1 9 18Z'),
  card('add','new link tambah baru hubungkan'),
  card('remove','delete unlink hapus lepaskan'),
  card('check','verified accepted sukses berhasil disetujui verifikasi'),
  card('decline','reject failed ditolak gagal batal'),
  card('lock','secure frozen blocked aman terkunci blokir',[
    '',
    'M9 13.5A3 3 0 0 1 15 13.5Q16 13.5 16 14.5V18Q16 19 15 19H9Q8 19 8 18V14.5Q8 13.5 9 13.5ZM10.75 13.5A1.25 1.25 0 0 1 13.25 13.5Z',
    cardLock+r(9.75,14.625,4.5,1.25,0.25),
  ]),
  wallet('add','deposit top up isi ulang tambah'),
  wallet('remove','deduct minus kurangi tarik'),
  wallet('send','transfer pay kirim bayar'),
  wallet('receive','income payment terima pemasukan'),
  finance('deposit','cash money in transfer bank setor tunai uang masuk',
    note+'M12 6V13M9 10L12 13L15 10M3 20H21',
    [r(2,3,20,14,3.5)+'M11 6A1 1 0 0 1 13 6V10.6L14.3 9.3A1 1 0 0 1 15.7 10.7L12.7 13.7Q12 14.4 11.3 13.7L8.3 10.7A1 1 0 0 1 9.7 9.3L11 10.6Z',h(2,20,20)],note),
  finance('withdraw','cash out transfer bank tarik tunai uang keluar',note+'M12 13V5.5M8.5 9L12 5.5L15.5 9M3 20H21',
    [r(2,3,20,14,3.5)+cutArrow,h(2,20,20)],note),
  finance('bank-transfer','wire transaction money kirim uang transaksi antar bank',
    bank+'M3 7.5L12 2L21 7.5ZM7 16H21L18.5 13.5M17 21H3L5.5 18.5',
    ['M2 7L12 1.5L22 7Z',v(8,6,6),v(12,6,6),v(16,6,6),h(5,11,14),h(6,16,16),bar(21,16,18.5,13.5),h(2,21,16),bar(3,21,5.5,18.5)],'M3 7.5L12 2L21 7.5Z'),
  finance('chart-line','profit revenue statistics graph growth grafik laba statistik pertumbuhan garis',
    axis+'M6 14L10 9L14 13L21 5',
    [...axes,bar(6,14,10,9,2.5),bar(10,9,14,13,2.5),bar(14,13,21,5,2.5)],'M6 14L10 9L14 13L21 5V21H6Z'),
  finance('chart-area','report statistics graph area trend grafik luas laporan statistik',
    axis+'M6.5 11L11 5L16 10L21 7V17.5H6.5Z',
    [...axes,'M6 11L11 4L16 9L21 6Q22 5.5 22 7V18H6Z'],'M6.5 11L11 5L16 10L21 7V17.5H6.5Z'),
  finance('chart-donut','distribution portion ring diagram donat grafik distribusi porsi',
    circle+c(12,12,4)+'M12 2.5V8M16 12H21.5',
    'M11 2A10 10 0 1 0 22 13H16A4 4 0 1 1 11 8ZM13 2Q21 3 22 11H16Q15.5 8.5 13 8Z',
    'M12 2.5A9.5 9.5 0 0 1 21.5 12H16A4 4 0 0 0 12 8Z'),
  finance('split-payment','split cost shared expense bagi tagihan patungan biaya',
    'M12 20V12L4 4M4 9V4H9M12 12L20 4M15 4H20V9',
    [v(12,11,10,2.5),bar(12,12,4,4,2.5),bar(12,12,20,4,2.5),'M3 10V3H10ZM14 3H21V10Z'],
    'M4 9V4H9ZM15 4H20V9ZM6.5 6.5L12 12L17.5 6.5V10Q17.5 11 16.5 12L12 16.5L7.5 12Q6.5 11 6.5 10Z'),
  finance('bond','certificate savings investment surat berharga obligasi investasi',
    certificate+'M6 7H18M6 11H9'+stamp+'M13.5 17V21.5L15.5 20L17.5 21.5V17',
    ['M2 6Q2 2.5 5 2.5H19Q22 2.5 22 6V15Q22 17 20 17A5.5 5.5 0 1 0 10.9 17.5H5Q2 17.5 2 14Z'+h(5,6.5,14)+h(5,11,4),c(15.5,14,3.75),'M13 16H18V22L15.5 20.5L13 22Z'],stamp),
  finance('recurring-payment','automatic bill coins payment subscription langganan tagihan rutin berulang',
    c(12,12,4)+'M3 10A9.2 9.2 0 0 1 19 6L20 7V3M20 7H16M21 14A9.2 9.2 0 0 1 5 18L4 17V21M4 17H8',
    [c(12,12,4.75)+v(12,9.5,5),'M2 10A10.2 10.2 0 0 1 19 4.6V3A1 1 0 0 1 21 3V8H16A1 1 0 0 1 16 6H17.5A8.2 8.2 0 0 0 4 10ZM22 14A10.2 10.2 0 0 1 5 19.4V21A1 1 0 0 1 3 21V16H8A1 1 0 0 1 8 18H6.5A8.2 8.2 0 0 0 20 14Z'],c(12,12,4)),
  finance('money-roll','cash bundle banknotes roll gulungan uang kertas tunai',
    r(2.5,5,19,14,3)+'M9 5V19M15 5V19M6 10V14M18 10V14',
    ['M8 4V20H5Q2 20 2 17V7Q2 4 5 4Z'+v(5,9,6),r(10,4,4,16,1),'M16 4H19Q22 4 22 7V17Q22 20 19 20H16Z'+v(19,9,6)],r(9,5,6,14)),
  finance('currency-convert','currency swap remittance transfer kirim uang tukar kurs valas',
    'M3 7H20L16 3M21 17H4L8 21'+c(12,12,3),
    [h(2,7,20),bar(21,7,17,3,2.5),h(2,17,20),bar(3,17,7,21,2.5),c(12,12,3)],c(12,12,3)),
  finance('interest-rate','coin percent tax discount bunga pinjaman pajak persen suku',
    circle+'M8.5 16L15.5 8',c(12,12,10)+bar(8.5,16,15.5,8)+c(8.5,9,1.6)+c(15.5,15,1.6),
    circle,c(8.5,9,1.4)+c(15.5,15,1.4)),
  finance('checkbook','cheque signature bank payment buku cek tanda tangan bank',
    r(2.5,5,19,14,2.5)+'M6 9H11M6 15Q9 9 9.5 13T13 13.5M15.5 14H18M16 9H18',
    r(2,4,20,16,3.5)+h(5,9,7)+h(15,9,4)+h(15,14,4)+'M5 14.5Q9 8 10.5 13Q11 14.5 12.25 13A1 1 0 0 1 13.75 14.25Q10.75 17.5 8.75 13.8Q8.25 12.8 6.75 15.5Q5 16.5 5 14.5Z',
    'M2.5 11H21.5V16.5Q21.5 19 19 19H5Q2.5 19 2.5 16.5Z'),
];

// Rooms, fixtures and buildings
const ground = 'M2 21H22';
const base = h(1.5,21,21);
const feet = 'M6 18V21M18 18V21';
const legs = v(6,17,5)+v(18,17,5);
const pane = (x,y) => r(x-1,y-1,2,2,.5);
const tower = 'M7 21V6H17V21ZM10 6V3H14V6M3 21V12H7M17 12H21V21';
const windows = row([9,13,17],y=>pane(10.5,y)+pane(13.5,y));
const shed = 'M3 21V8L12 3L21 8V21Z';
const barn = 'M2.5 21V11L6 5L12 2.5L18 5L21.5 11V21Z';
const beacon = 'M7 21L9 10H15L17 21ZM7 10H17M8.5 10V6H15.5V10M7 6L12 2L17 6Z';
const dome = 'M6 12Q4 7 12 2.5Q20 7 18 12Z';
const arch = 'M10 21V17A2 2 0 0 1 14 17V21';
const entry = 'M9.5 22V17A2.5 2.5 0 0 1 14.5 17V22Z';
const buildingPlate = r(3.5,3,17,18,2);
const bellBox = r(6,2.5,12,19,4);
const mailbox = 'M2.5 15V9A4 4 0 0 1 6.5 5H17.5A4 4 0 0 1 21.5 9V15ZM6.5 5A4 4 0 0 1 10.5 9V15M12 15V21';
const lampShade = 'M4 12L7 3H17L20 12Z';
const blade = 'M9 12L2.5 9V13L9 14ZM15 12L21.5 9V13L15 14Z';
const heater = row([4.5,9.5,14.5,19.5],x=>r(x-1.75,5,3.5,14,1.75));
const oven = r(3.5,3,17,18,3);
const head = 'M10 9A5.5 5.5 0 0 1 21 9Z';
const basin = 'M2.5 11H21.5Q20 17 15 17H9Q4 17 2.5 11Z';
const mirror = r(5,2.5,14,19,7);
const drawer = r(3,4,18,14,2.5);
const house = [
  property('skyscraper','office skyline city tower gedung pencakar langit kota kantor',
    tower+ground,[base,r(6.5,5,11,16,1)+windows,r(9.5,2,5,4,1),r(2,11,3,10,.5),r(19,11,3,10,.5)],r(7,6,10,15),windows),
  property('townhouse','row houses homes neighborhood rumah deret perumahan komplek',
    'M2.5 21V8L7 4L11.5 8V21ZM11.5 8L16.5 4L21.5 8V21H11.5M7 21V16M16.5 21V16',
    ['M2 21.5V8L7 3L11 7V21.5H8V16H6V21.5Z'+pane(7,11),'M13 21.5V7L17 3L22 8V21.5H18V16H16V21.5Z'+pane(17,11)],
    'M11.5 8L16.5 4L21.5 8V21H11.5Z',pane(7,11)+pane(16.5,11)),
  property('cottage','cabin holiday home garden pondok kabin vila desa',
    'M2 13L12 3L22 13M5 10V21H19V10M15 6V3H18V9'+arch+c(12,10,1.5),
    ['M4 10L12 2L20 10V21.5H14.5V17A2.5 2.5 0 0 0 9.5 17V21.5H4Z'+c(12,10,2),bar(2.5,12.5,12,3),bar(12,3,21.5,12.5),r(15,2,4,6,.75)],
    'M5 10L12 3L19 10V21H5Z'),
  property('warehouse','storage depot logistics gudang penyimpanan logistik',
    shed+'M7 21V10H17V21M7 14H17M7 17.5H17',
    ['M2 21.5V7.5L12 2L22 7.5V21.5H18V9H6V21.5Z',r(7.5,10.5,9,2.5,.5),r(7.5,14.5,9,2.5,.5),r(7.5,18.5,9,3,.5)],r(7,10,10,11)),
  property('barn','farm country storage lumbung peternakan pertanian desa',
    barn+'M7 21V12H17V21M7 12L17 21M7 21L17 12M10 8H14',
    ['M2 21.5V11L5.5 4.5L12 2L18.5 4.5L22 11V21.5H18.5V11H5.5V21.5Z'+h(9,7.5,6),bar(7.5,13,16.5,21),bar(7.5,21,16.5,13)],r(7,12,10,9)),
  property('lighthouse','beacon coast navigation coastal tower mercusuar menara pantai',
    beacon+ground+'M8 15H16M2.5 7H4.5M19.5 7H21.5',
    [base,'M6 21L8.5 9H15.5L18 21Z'+r(9,13,6,2,.5),'M7.5 10V5H16.5V10Z'+r(10,6,4,2,.5),'M5.5 5.5L12 1.5L18.5 5.5Z',h(1.5,7,4),h(18.5,7,4),h(6,10,12)],
    'M7 21L8 15H16L17 21ZM7 6L12 2L17 6Z'),
  property('church','cross christian building chapel gereja kapel ibadah kristen',
    'M6 21V11L12 7L18 11V21ZM12 7V2M10 4H14M6 13L2.5 15V21H21.5V15L18 13'+arch,
    ['M5 22V10.5L12 6L19 10.5V22Z'+entry,v(12,1,7),h(9,4,6),'M1.75 15L5 13V22H1.75ZM19 13L22.25 15V22H19Z'],
    'M6 21V11L12 7L18 11V21Z'),
  property('mosque','islam worship dome minaret masjid kubah ibadah islam menara',
    dome+'M6 21V12H18V21M3 7V21H21V7M2 10H4M20 10H22'+arch,
    ['M5.5 11Q3 6.5 12 1.75Q21 6.5 18.5 11Z','M5 12.5H19V22H5Z'+entry,v(3,6,16,2.5),v(21,6,16,2.5),h(1,10,4),h(19,10,4)],dome),
  property('hotel','lodging resort stay room penginapan kamar menginap',
    buildingPlate+'M9 6V12M15 6V12M9 9H15M9 21V16H15V21'+ground,
    [r(3,2,18,20,2.5)+'M8 5H10V8H14V5H16V13H14V10H10V13H8ZM9 15H15V22H9Z',base],r(9,16,6,5)),
  property('construction-crane','construction site lifting building derek pembangunan konstruksi proyek',
    'M5 21V8H9V21M2 21H12M2 8V5H21V8ZM5 5L9 2L16 5M18 8V13M18 13A2.5 2.5 0 1 1 15.5 15.5M5 10L9 14L5 18',
    [r(1.5,4.5,21,4,1),v(7,7,15,4),h(1.5,21,11),bar(4,5,9,2),bar(9,2,16,5),v(18,7,7),'M18 12A3.5 3.5 0 1 1 14.5 15.5H16.5A1.5 1.5 0 1 0 18 14Z'],
    r(2,5,19,3)+r(5,8,4,13)+'M9 8H18L9 17Z'),
  property('floor-plan','blueprint room layout denah ruangan arsitektur bangunan',
    scale+'M11 3V12H3M11 12H14M18 12H21M15 21V16',
    [r(2,2,20,20,3)+r(4.5,4.5,5.5,6.5,1)+r(12,4.5,7.5,6.5,1)+r(4.5,13,15,6.5,1),v(15,15,6),r(14,10,3.5,4)],r(3,3,8,9,1)),
  property('gate','entrance courtyard wrought iron gerbang halaman pagar pintu masuk',
    'M3 21V5M21 5V21M3 9Q12 2 21 9M3 18H21M12 6V18M7.5 7V18M16.5 7V18',
    [v(3,4,18,3),v(21,4,18,3),'M3 9Q12 1 21 9V19H3Z'+row([7,12,17],x=>v(x,9,8,2))], 'M3 9Q12 2 21 9V18H3Z'),
  property('elevator','lift up down building floor naik turun gedung lantai',
    scale+'M8.5 16V8L6 10.5M8.5 8L11 10.5M15.5 8V16L13 13.5M15.5 16L18 13.5',
    r(2,2,20,20,3)+'M7.5 17V11L6.5 12L5 10.5L8.5 7L12 10.5L10.5 12L9.5 11V17ZM14.5 7H16.5V13L17.5 12L19 13.5L15.5 17L12 13.5L13.5 12L14.5 13Z',scale),
  property('door-closed','front entrance closed room pintu tertutup kamar masuk',
    'M5 21V5Q5 3 7 3H17Q19 3 19 5V21ZM8.5 12H10.5'+ground,
    [r(4,2,16,20,2)+h(7,12,5),base],r(5,3,14,18,2)),
  property('doorbell','intercom button entrance ring bel rumah pintu tombol',
    bellBox+c(12,14,3)+'M10.5 6.5H13.5',
    [r(5,2,14,20,4)+c(12,14,4)+h(9.5,6.5,5),c(12,14,2)],c(12,14,3)),
  property('mailbox','post letter mail kotak surat pos halaman',mailbox+'M16 10V3H20M5 9H8',
    ['M2 16V9A4.5 4.5 0 0 1 11 9V16Z'+h(4,9,5),'M10 4.5H14V10H18V4.5A4.5 4.5 0 0 1 22 9V16H12.5V9Q12.5 6 10 4.5Z',v(12,15,7,3),v(16,2,7),h(15,3,6)],'M6.5 5H17.5A4 4 0 0 1 21.5 9V15H10.5V9A4 4 0 0 0 6.5 5Z'),
  property('table-lamp','bedside lamp light office study lampu meja belajar tidur',
    lampShade+'M9.5 12V16Q6 21 12 21Q18 21 14.5 16V12M18 12V16',
    ['M3 12L6.5 2.5H17.5L21 12Z','M9 13.5H15V16Q19 22 12 22Q5 22 9 16Z',v(18,11,6)],lampShade),
  property('pendant-light','hanging ceiling lamp interior lampu gantung plafon',
    'M12 2V8M3 15A9 7 0 0 1 21 15ZM9 15A3 3 0 0 0 15 15M12 21V21.5M5 19L4 20M19 19L20 20',
    [v(12,1,8),'M2 15A10 8 0 0 1 22 15Z','M9 16.5A3 2.5 0 0 0 15 16.5Z',bar(4,20,5,19),bar(19,19,20,20)],'M3 15A9 7 0 0 1 21 15Z'),
  property('ceiling-fan','ventilation ceiling fan lamp kipas angin gantung plafon',
    blade+'M12 4V10M9 4H15M9 12A3 3 0 0 1 15 12V14A3 3 0 0 1 9 14ZM12 17V21',
    [blade,v(12,3,9,2.5),h(8,4,8),c(12,13,3.25),v(12,16,6)],blade),
  property('air-conditioner','cooling ventilation ac pendingin udara suhu ruangan',
    r(2.5,4,19,10,2)+'M6 14V10H18V14M6 7H9M8 17Q8 20 5 20M12 17V21M16 17Q16 20 19 20',
    [r(2,3.5,20,11,2.5)+h(5,7,5)+r(5,10,14,2.5,1),'M7 16.5H9Q9 21 5 21A1 1 0 0 1 5 19Q7 19 7 16.5ZM15 16.5H17Q17 19 19 19A1 1 0 0 1 19 21Q15 21 15 16.5Z',v(12,16,6)],r(6,10,12,4)),
  property('radiator','heater heating warm room pemanas ruangan hangat',
    heater+'M4.5 19V21M19.5 19V21M3 8H2M21 8H22',
    [heater,v(4.5,18,4),v(19.5,18,4),h(1,8,4),h(19,8,4)],heater),
  property('cooktop','stove gas burner kitchen kompor gas dapur tungku',
    scale+c(8.25,8.25,2.5)+c(15.75,15.75,2.5)+c(8.25,15.75,1.5)+c(15.75,8.25,1.5),
    r(2,2,20,20,3)+c(8,8,3.2)+c(16,16,3.2)+c(8,16,1.8)+c(16,8,1.8),c(8.25,8.25,2.5)+c(15.75,15.75,2.5)),
  property('oven','kitchen baking stove appliance oven pemanggang kue dapur',
    oven+'M3.5 9H20.5M8 12H16'+r(7,15,10,3,1),
    r(3,2,18,20,3.5)+c(7,6,1.25)+c(12,6,1.25)+c(17,6,1.25)+h(6,11,12)+r(6,14,12,5,1.5),
    'M3.5 9V6A3 3 0 0 1 6.5 3H17.5A3 3 0 0 1 20.5 6V9Z'+r(7,15,10,3,1),row([7,12,17],x=>c(x,6,1))),
  property('microwave','kitchen appliance reheating oven gelombang mikro pemanas makanan dapur',
    r(2.5,5,19,14,2.5)+r(5.5,8.5,9,7,1.5)+'M5 19V21M19 19V21',
    [r(1.5,4,21,16,3)+r(5,8,10,8,1.5)+c(18.5,10,1.2)+c(18.5,14,1.2),v(5,18,4),v(19,18,4)],
    r(5.5,8.5,9,7,1.5),c(18,10,1)+c(18,14,1)),
  property('shower','showerhead bathroom bath mandi pancuran air kamar mandi',
    head+'M3 21V6Q3 2.5 6.5 2.5H11Q13 2.5 13.5 4M11 13V15M15.5 13V15M20 13V15M13 18V20M18 18V20',
    ['M2 22V6Q2 1.5 6.5 1.5H11Q14 1.5 15 5H13Q12.5 3.5 11 3.5H6.5Q4 3.5 4 6V22Z','M9 10A6.5 6.5 0 0 1 22 10Z',row([11,15.5,20],x=>v(x,12,4)),row([13,18],x=>v(x,17.5,4))],head),
  property('toilet','bathroom wc restroom lavatory jamban kloset kamar kecil',
    'M4 12V3H10V12M3 12H21Q20 17 15 18L16 21H7L8 17Q4 16 4 12ZM6.5 6H7.5',
    [r(3,2,8,9,1.5)+h(5,5.5,4),'M2 12H22Q21 17 16 18L17 22H6L7 18Q3 17 2 12Z'],'M3 12H21Q20 18 12 18Q4 18 3 12Z'),
  property('sink','bathroom wash faucet water tap wastafel keran air cuci tangan',
    basin+'M9 17V21H15V17M12 11V5Q12 2.5 14.5 2.5Q17 2.5 17 5V6M7 8H12',
    ['M2 10H22Q21 18 15 18H9Q3 18 2 10Z',r(8,17,8,5,.5),'M11 10V5A3.5 3.5 0 0 1 18 5V6H16V5A1.5 1.5 0 0 0 13 5V10Z',h(6,7.5,7)],basin),
  property('mirror','oval glass reflection vanity cermin kaca rias pantulan',
    mirror+'M9 12L13.5 7.5M11.5 16L15 12.5',
    r(4.5,2,15,20,7.5)+bar(8.5,12,13.5,7)+bar(11.5,16.5,15.5,12.5),mirror),
  property('dresser','drawers cabinet furniture laci lemari perabot penyimpanan',
    drawer+feet+'M3 11H21M10 7.5H14M10 14.5H14',
    [r(2,3,20,7.25,2)+h(9,6.5,6),r(2,11.75,20,7.25,2)+h(9,15.5,6),legs],r(3,11,18,7,1.5)),
  property('stool','seat chair furniture wooden kursi bangku kayu perabot',
    r(3,4,18,5,2)+'M7 9L4 21M17 9L20 21M5.5 15H18.5',
    [r(2,3,20,6.5,2.5),bar(7,8,4,21,2.75),bar(17,8,20,21,2.75),h(5,15,14)],r(3,4,18,5,2)),
];

// Board games, training and sports equipment.
const chessFoot = r(4.5,17.5,15,3.5,1.5);
const chessNeck = 'M8.5 11H15.5L17 17.5H7Z';
const pedestal = r(3.5,18.5,17,3.5,1.5);
const chess = (piece,words,top,body,tone,ink='') =>
  sport('chess-'+piece,'chess board game piece bidak catur permainan '+words,top+chessFoot,[...body,pedestal],tone,ink);
const king = 'M8.5 11L6 7H18L15.5 11Z';
const queen = 'M8 11L5 5L9.5 7.5L12 2.5L14.5 7.5L19 5L16 11Z';
const bishop = 'M8.5 11Q6 8 12 2.5Q18 8 15.5 11Z';
const knight = 'M6 17.5L11 11L6 13L3.5 10L10 5L9 2.5Q20 3 18 17.5Z';
const rook = 'M7 11L5.5 8V3H8V6H10.75V3H13.25V6H16V3H18.5V8L17 11Z';
const die = row([7.5,16.5],x=>c(x,7.5,1.65)+c(x,16.5,1.65))+c(12,12,1.65);
const net = 'M20 4C17 1 12 2 9 5C5 9 6 13 8 15C11 18 16 16 19 13Q24 8 20 4Z';
const bat = 'M8.5 17.5L6.5 15.5L15 4Q18 0.5 20.5 3.5Q23.5 6 20 9Z';
const shoe = 'M3 8Q6 11 10 5L15 10Q17 12 20 12.5Q21.5 13 21.5 16V19H2.5V12Z';
const bellWeight = 'M6 21C1 15 5 8 12 8S23 15 18 21Z';
const rope = 'M7 12V8A5 5 0 0 1 17 8V12M7 12Q3 13 4 17M17 12Q21 13 20 17';
const mat = 'M13 10V18H3V6H17'+c(17,10,4);
const board = 'M4 20C4 9 11 2.5 21.5 2.5C21.5 13 15 20 4 20Z';
const goggles = 'M2.5 9H8Q10.5 9 10.5 12V13A4 4 0 0 1 2.5 13ZM21.5 9H16Q13.5 9 13.5 12V13A4 4 0 0 0 21.5 13Z';
const skiPair = 'M4 19L8 5Q9 2 12 2.5L6.5 21L3.5 20ZM12 19L16 5Q17 2 20 2.5L14.5 21L11.5 20Z';
const stick = 'M21 3L15 18Q14 21 11 21H4Q2.5 21 2.5 18.5T4 16H11L16.5 3Z';
const rugby = 'M3.5 20.5C0 10 10 0 20.5 3.5C24 14 14 24 3.5 20.5Z';
const goal = 'M3 19V6H18V19ZM18 6L21.5 10V19H18';
const score = r(2.5,5,19,14,2);
const arena = 'M2.5 9Q12 3 21.5 9L19 18Q12 22 5 18Z';
const finish = 'M4 3H21V15H4Z';
const podium = 'M3 21V13H9V9H15V16H21V21Z';
const race = r(2.5,5,19,14,7);
const games = [
  chess('king','king raja',king+chessNeck+'M12 2V7M10 4H14',
    [king,v(12,1,7),h(9,4,6),'M8 12.5H16L17.5 17H6.5Z'],king),
  chess('queen','queen ratu menteri',queen+chessNeck,
    [queen,'M8 12.5H16L17.5 17H6.5Z'],queen),
  chess('bishop','bishop gajah peluncur',bishop+chessNeck+'M14.5 5.5L12 8',
    ['M8 11Q5 8 12 2L14 4L11 7Q10.5 9 12.5 8.5L15 5.75Q17.75 9 16 11Z','M8 12.5H16L17.5 17H6.5Z'],bishop),
  chess('knight','horse kuda',knight,[knight+c(11,7,1.4)],knight,c(11,7,1)),
  chess('rook','castle benteng',rook+'M8 11L7 17M16 11L17 17',
    [rook,'M7.5 12.5H16.5L17.5 17H6.5Z'],rook),
  chess('pawn','pawn pion prajurit',c(12,6.5,4)+'M10 10L7 17.5M14 10L17 17.5',
    [c(12,6.5,4.5),'M9.25 10H14.75L17.5 17H6.5Z'],c(12,6.5,4)),
  sport('dice','game chance random roll board dadu permainan acak angka lima',
    scale,r(2,2,20,20,4)+die,scale,die),
  sport('chessboard','chess checkers board game papan catur permainan petak',
    r(3,3,18,18,1.5)+'M9 3V21M15 3V21M3 9H21M3 15H21',
    r(2,2,20,20,2)+r(9,4,6,5)+r(4,9,5,6)+r(15,9,5,6)+r(9,15,6,5),
    r(3,3,6,6)+r(15,3,6,6)+r(9,9,6,6)+r(3,15,6,6)+r(15,15,6,6)),
  sport('billiards','pool ball eight snooker biliar bola delapan',
    circle+c(12,9.5,2.5)+c(12,14.5,2.5),
    [c(12,12,10)+'M12 5.5C15.5 5.5 17 9 14.6 12C17 15 15.5 18.5 12 18.5S7 15 9.4 12Q6 6 12 5.5Z',c(12,9.5,1.5),c(12,14.5,1.5)],circle),
  sport('baseball-bat','baseball softball bat stick pemukul kasti bisbol tongkat',
    bat+'M7.5 16.5L4 20M2.5 18.5L5.5 21.5M12.5 8L16 11.5',
    [bat,bar(7.5,16.5,4,20,2.25),bar(2,18,6,22)],bat),
  sport('tennis-racket','tennis court strings net sport raket tenis lapangan',
    net+'M8 15L3 20M2.5 19.5L4.5 21.5M9 9H18M13.5 5.5V13',
    ['M20.5 3.5C17 0 11.5 1.5 8 5C4 9 5 13 7.5 15.5C11 19 16 17.5 19.5 14Q25 8 20.5 3.5Z'+'M18.5 5.5C16 3 12 5 10 7S7.5 12 9.5 13.5S15 15 17.5 12Q21 8 18.5 5.5Z',bar(8,15,3,20,3.25),h(7,9,13,1.5),v(13.5,4,11,1.5)],net),
  sport('running-shoe','sneaker run jogging trainer shoe sepatu lari olahraga kets',
    shoe+'M3 16H21M10 10L12 7M13.5 12L15 10',
    shoe+h(4.5,16,15)+bar(9,10.5,10.5,8.5)+bar(12.25,13,13.5,11.25),shoe),
  sport('kettlebell','strength fitness workout kettlebell gym beban latihan angkat besi',
    bellWeight+'M7 9V7A5 5 0 0 1 17 7V9M10 14H14',
    [bellWeight+h(9,14,6),'M6 9V7A6 6 0 0 1 18 7V9H15V7A3 3 0 0 0 9 7V9Z'],bellWeight),
  sport('barbell','weights strength gym training angkat besi barbel beban latihan',
    r(5,4,3.5,16,1.5)+r(15.5,4,3.5,16,1.5)+'M8.5 12H15.5M2.5 8V16M21.5 8V16',
    [v(6.5,3,18,4),v(17.5,3,18,4),h(5,12,14,2.5),v(2,7,10),v(22,7,10)],
    r(5,4,3.5,16,1.5)+r(15.5,4,3.5,16,1.5)),
  sport('gym-bench','bench press strength weights bangku beban latihan angkat besi',
    'M3 7H21M5 4V10M19 4V10M8 7V21M16 7V21M5 21H19'+r(5,13,14,4,1.5),
    [h(2,7,20),v(4.5,3,8,3),v(19.5,3,8,3),v(8,7,15),v(16,7,15),h(4,21,16),r(4,13,16,4,1.5)],r(5,13,14,4,1.5)),
  sport('jump-rope','skipping cardio fitness exercise lompat tali olahraga latihan',
    rope+'M4 17L8 21L10 19L6 15ZM20 17L16 21L14 19L18 15Z',
    ['M3 17Q2 13 6 11V8A6 6 0 0 1 18 8V11Q22 13 21 17L19 16Q19 14 16 13V8A4 4 0 0 0 8 8V13Q5 14 5 16Z',bar(5,16,9,20,4),bar(19,16,15,20,4)],
    'M7 12V8A5 5 0 0 1 17 8V12ZM4 17L8 21L10 19L6 15ZM20 17L16 21L14 19L18 15Z'),
  sport('yoga-mat','fitness exercise roll stretch matras yoga gulung latihan peregangan',
    mat+'M7 6V18',
    ['M2 5H13Q11 7 11 10V19H2Z'+v(6,7,10),ring(17,10,5,3)],r(3,6,4,12),c(17,10,1.25)),
  sport('weight-plate','gym barbell plate fitness strength piringan beban angkat besi',
    circle+c(12,12,2.5)+'M7 8Q12 3 17 8M7 16Q12 21 17 16',
    c(12,12,10)+c(12,12,2.5)+'M6 8Q12 1.5 18 8L16.5 9.5Q12 5 7.5 9.5ZM6 16Q12 22.5 18 16L16.5 14.5Q12 19 7.5 14.5Z',ring(12,12,9.5,7)),
  sport('surfboard','surf wave sea beach water papan selancar ombak pantai',
    board+'M4 20L21.5 2.5M5 14L10 19M14 4L20 10',
    ['M3 19Q3 4 19.5 1.5ZM5 21Q20 21 22.5 4Z'],
    'M4 20C4 9 11 2.5 21.5 2.5Z'),
  sport('swim-goggles','swimming gear pool goggles kacamata renang kolam',
    goggles+'M10.5 12H13.5M2.5 9L5 5.5H19L21.5 9M6 12H7M17 12H18',
    [goggles+h(4.5,12.5,4)+h(15.5,12.5,4),h(10,12,4),h(4,5,16),bar(2.75,9,5,5),bar(21.25,9,19,5)],goggles),
  sport('skis','winter snow downhill skis papan ski salju musim dingin',
    skiPair+'M6 12L9 13M14 12L17 13',
    ['M5.8 10.5L7 5Q8 1 13 2L10.25 12ZM5.2 12.5L9.75 14L7 22L2.75 20.5ZM13.8 10.5L15 5Q16 1 21 2L18.25 12ZM13.2 12.5L17.75 14L15 22L10.75 20.5Z'],skiPair),
  sport('hockey-stick','ice hockey puck stick tongkat hoki es keping',
    stick+'M7 16V21M15 7H19'+r(3,9,6,3,1.5),
    [stick,r(2,8,8,4,2)],stick),
  sport('american-football','football rugby ball sport bola rugbi amerika',
    rugby+'M9 15L15 9M9 12L12 15M12 9L15 12M3 15L9 21M15 3L21 9',
    [rugby+bar(9,15,15,9,2.4)+bar(4.5,15,9,19.5)+bar(15,4.5,19.5,9)],rugby),
  sport('goal','net goal football soccer field jaring gawang sepak bola lapangan',
    goal+'M3 10H18M3 14.5H18M8 6V19M13 6V19',
    [r(2,5,17,15,1.5)+row([4,9,14],x=>r(x,7,3,4,.5)+r(x,13,3,5,.5)),'M18 5L22 10V20H18Z'],r(3,6,15,13)),
  sport('scoreboard','game score match result papan skor nilai pertandingan',
    score+'M12 5V19M7 3V6M17 3V6M6 10L8 9V15'+r(15,9,3.5,6,1.5),
    [r(2,5,9,15,2)+'M4 10L7 8H8V16H6V11L5 12Z',r(13,5,9,15,2)+r(15,8.5,5,8,2),v(17.5,10,5,1.5),v(6.5,2,5),v(17.5,2,5)],r(2.5,5,9.5,14,2)),
  sport('stadium','sports arena field match stadion arena lapangan pertandingan',
    arena+'M2.5 9Q12 15 21.5 9M5 7.5V3H8M19 7.5V3H16M9 12L10 19M15 12L14 19',
    [arena+'M5 9Q12 6 19 9Q12 12 5 9Z'+bar(9,13.5,9.5,17.5,1.5)+bar(15,13.5,14.5,17.5,1.5),v(5,2,6),v(19,2,6),h(4,3,5),h(15,3,5)],
    'M2.5 9Q12 15 21.5 9L19 18Q12 22 5 18Z'),
  sport('finish-flag','race checkered finish line bendera balap finis kotak',
    finish+'M4 15V21M4 9H21M9.5 3V15M15.5 3V15',
    [v(3.5,2,20,2.5),r(4,2,18,14,1)+r(10,4,5,5)+r(5,9,5,5)+r(15,9,5,5)],
    r(4,3,5.5,6)+r(15.5,3,5.5,6)+r(9.5,9,6,6)),
  sport('podium','rank competition winner first place juara pemenang peringkat lomba',
    podium+'M9 13V21M15 16V21M10.5 4L12 2.5V6',
    [r(2,12,5,10,1),r(9,9,6,13,1),r(17,15,5,7,1),bar(10,4.5,12,2.5),v(12,1.5,5.5)],r(9,9,6,12)),
  sport('boxing-ring','boxing arena fight ropes arena tinju tali pertandingan',
    'M3 6L12 3L21 6L12 10ZM3 11L12 15L21 11M3 16L12 21L21 16M3 5V16M12 10V21M21 5V16',
    ['M2 6L12 2L22 6V17L12 22L2 17ZM6 6.5L12 4L18 6.5L12 9ZM4 8L11 11V14L4 11ZM20 8L13 11V14L20 11ZM4 13L11 16V19L4 16ZM20 13L13 16V19L20 16Z'],
    'M3 16L12 12L21 16L12 21Z'),
  sport('racetrack','track running athletics race circuit lintasan lari atletik balapan',
    race+r(6.5,9,11,6,3)+'M12 5V9M15 5V9',
    [r(1.5,4,21,16,8)+r(6,9,12,6,3)+r(10,5,2,3,.5)+r(14,5,2,3,.5)],race+r(6.5,9,11,6,3)),
];

// Shopping, orders and fulfilment.
const bag = 'M5 7H19L21 18Q21.5 21 18 21H6Q2.5 21 3 18Z';
const handle = 'M8 8V6A4 4 0 0 1 16 6V8';
const handleFill = 'M7 8V6A5 5 0 0 1 17 6V8H15V6A3 3 0 0 0 9 6V8Z';
const wishlist = 'M12 17.5C10 16 8.5 15 8.5 13A2 2 0 0 1 12 11.5A2 2 0 0 1 15.5 13Q15.5 15 12 17.5Z';
function shoppingBag(action,words,[glyph,cut]=checks[action]) {
  return shop('shopping-bag-'+action,'shopping bag order belanja tas pesanan '+words,
    bag+handle+glyph,[handleFill,bag+cut],bag);
}
const wheels = c(8,20,1.5)+c(18,20,1.5);
const trolley = 'M5 5H21.5L19 14Q18.5 16 16.5 16H9Q7 16 6.5 14Z';
function cart(action, words,glyph,cut) {
  return shop('cart-'+action,'shopping cart basket belanja keranjang pesanan '+words,
    'M2 2.5H4.5L5 5'+trolley+glyph,[h(1,2.5,4.5),bar(4.5,2.5,5.5,7),trolley+cut,c(8,20,2)+c(18,20,2)],trolley,wheels);
}
const carton = r(3,3,18,18,2.5);
const tape = 'M9 3V8L12 6.5L15 8V3';
function parcel(action,words,[glyph,cut]=checks[action]) {
  return shop('package-'+action,'parcel shipment box order paket kotak kiriman pesanan '+words,
    carton+tape+glyph,[r(2,2,20,20,3)+'M8 2H16V9L12 7.25L8 9Z'+cut,r(10,2,4,3,.5)],tape+'Z');
}
const receipt = 'M5 21V3L8.5 5L12 3L15.5 5L19 3V21L15.5 19L12 21L8.5 19Z';
function bill(action,words,[glyph,cut]=checks[action]) {
  return shop('receipt-'+action,'bill invoice order struk nota tagihan pesanan '+words,
    receipt+'M9 8.5H15'+glyph,receipt+h(8,8.5,8)+cut,receipt);
}
const basket = 'M3 9H21L19 19Q18.5 21 16 21H8Q5.5 21 5 19Z';
const register = 'M3 15L6 9H18L21 15V21H3Z';
const barcode = row([3,7,10,14,18,21], x=>'M'+x+' 5V17');
const bars = row([2,9,13,20],x=>r(x,4,2,14))+r(5.5,4,1,14)+r(16.5,4,1.5,14);
const qr = r(3,3,6.5,6.5,1)+r(14.5,3,6.5,6.5,1)+r(3,14.5,6.5,6.5,1);
const scanCorners = 'M3 8V4H7M17 4H21V8M3 16V20H7M17 20H21V16';
const coupon = 'M3 5H21V9A3 3 0 0 0 21 15V19H3V15A3 3 0 0 0 3 9Z';
const price = 'M3 3H12L21 12Q22 13 21 14L14 21Q13 22 12 21L3 12Z';
const openBox = 'M4 13V18L12 21.5L20 18V13M4 9L12 6L20 9L12 12Z';
const boxFlaps = 'M4 9L2 12L9.5 15L12 12L14.5 15L22 12L20 9';
const fastTruck = 'M7 5H16V17H4M16 9H19L22 13V17H16';
const tire = c(8,18.5,2)+c(18.5,18.5,2);
const dolly = 'M3 3H6L9 17L21 14';
const freight = 'M8 7L17.5 4.5L20 14L10.5 16.5Z';
const crate = r(3,5,8,11,1.5)+r(13,5,8,11,1.5);
const present = 'M9 10Q2 6 6 4Q9 2 10 9Q12 2 15 4Q19 7 11 10Z';
const shopPin = 'M12 21.5C8 18 5 15 5 10A7 7 0 0 1 19 10C19 15 16 18 12 21.5Z';
const glass = 'M6 3H18L17 10Q16.5 14 12 14Q7.5 14 7 10Z';
const label = 'M3 5H15L21.5 12L15 19H3Z';
const business = [
  shoppingBag('add','new item plus tambah barang baru'),
  shoppingBag('remove','minus take out kurangi hapus barang'),
  shoppingBag('check','success complete confirmed berhasil selesai konfirmasi'),
  shoppingBag('favorite','wishlist saved love daftar keinginan favorit simpan',[wishlist,wishlist]),
  shoppingBag('lock','secure checkout safe aman kunci pembayaran'),
  cart('add','plus item tambah barang',cross(13,10.5),plus(13,10.5)),
  cart('remove','minus item kurangi barang','M10.5 10.5H15.5',h(9,10.5,8)),
  cart('check','success order complete berhasil selesai konfirmasi',
    'M10 10L12 12L16 8','M9.3 10.7Q8.75 8.75 10.7 9.3L12 10.6L15.3 7.3Q17.25 6.75 16.7 8.7L12.7 12.7Q12 13.4 11.3 12.7Z'),
  cart('clear','cancel empty delete kosongkan batal hapus',
    'M11 8.5L15 12.5M11 12.5L15 8.5','M10 9L11.5 7.5L13 9L14.5 7.5L16 9L14.5 10.5L16 12L14.5 13.5L13 12L11.5 13.5L10 12L11.5 10.5Z'),
  parcel('add','new inventory tambah barang stok'),
  parcel('check','delivered verified received diterima terkirim sukses'),
  parcel('return','refund send back retur pengembalian kembali',
    ['M10.5 11L8 13.5L10.5 16M8 13.5H14Q16 13.5 16 16V17',
      'M7 13.5L10.5 10L12 11.5L11 12.5H14Q17 12.5 17 16.5V17.5H15V16.5Q15 14.5 14 14.5H11L12 15.5L10.5 17Z']),
  parcel('cancel','failed delivery rejected batal gagal ditolak',checks.decline),
  bill('check','paid approved lunas berhasil dibayar'),
  bill('cancel','refund rejected void batal pengembalian ditolak',checks.decline),
  shop('shopping-basket','groceries market basket keranjang belanja pasar toko',
    basket+'M2 9H22M6 9L10 3M18 9L14 3M9 13V17M15 13V17',
    [basket+v(9,12,6)+v(15,12,6),h(1,9,22),bar(6,9,10,3),bar(18,9,14,3)],basket),
  shop('cash-register','checkout sales cashier machine pos mesin kasir pembayaran penjualan',
    register+r(7,3,10,4,1)+'M12 7V9M3 15H21M10 18H14',
    [r(6,2,12,5,1.5),v(12,6,4),'M2 15L5 9H19L22 15Z'+row([8,12,16],x=>c(x,12,1.2)),r(2,16.5,20,5,1)+h(9,19,6)],
    r(3,15,18,6),row([8,12,16],x=>c(x,12,1))),
  shop('barcode','price code inventory scan kode batang harga barang pindai stok',
    barcode+'M3 20H7M11 20H13M17 20H21',
    [bars,h(2,20.5,6),h(10,20.5,4),h(16,20.5,6)],r(3,5,4,12)+r(10,5,4,12)+r(18,5,3,12)),
  shop('qr-code','quick response scan payment kode qr pindai pembayaran qris',
    qr+'M14.5 14.5H17.5V17.5H21M14.5 19V21H17.5M21 21H21.1M21 14.5V14.6',
    [r(2,2,8,8,1.5)+r(4.5,4.5,3,3,.5)+r(14,2,8,8,1.5)+r(16.5,4.5,3,3,.5)+r(2,14,8,8,1.5)+r(4.5,16.5,3,3,.5),
    'M13 13H18V16H22V19H16V15.5H13ZM13 18H15V20H18V22H13Z',r(20,13,2,2)+r(20,20,2,2)],qr,
    c(6.25,6.25,1.1)+c(17.75,6.25,1.1)+c(6.25,17.75,1.1)),
  shop('barcode-scan','barcode reader retail scanner price pindai kode batang pemindai harga',
    scanCorners+'M2 12H22M7 8V12M11 8V16M14.5 8V16M18 12V16',
    ['M2 9V3H8V5H4V9ZM16 3H22V9H20V5H16ZM2 15H4V19H8V21H2ZM20 15H22V21H16V19H20Z',
    h(1,12,22),v(7,7,6),v(10.5,7,10),v(14.5,7,10),v(18,11,6)],r(7,8,7.5,8)),
  shop('coupon','voucher ticket promo discount code kupon potongan harga diskon promosi',
    coupon+'M9 5V8M9 11V13M9 16V19M12 12H15',
    coupon+r(8,5,2,3)+v(9,10,4)+r(8,16,2,3)+h(11.5,12,5),
    'M3 5H9V19H3V15A3 3 0 0 0 3 9Z'),
  shop('tag-percent','sale discount promotion offer label persen tanda diskon potongan harga promo',
    price+'M9.5 15.5L15.5 9.5',
    price+c(6.5,6.5,1.5)+c(10,10,1.25)+c(15,15,1.25)+bar(9.5,15.5,15.5,9.5),
    price,c(6.5,6.5,1.25)+c(10,10,1)+c(15,15,1)),
  shop('package-open','box unboxing shipment packing kotak paket terbuka kemasan barang',
    openBox+boxFlaps+'M4 9L2 6L10 3L12 6L14 3L22 6L20 9M12 12V21',
    ['M2 5.5L10 2L11.5 5L4 8ZM12.5 5L14 2L22 5.5L20 8ZM1 12L3.5 9L11 12L9 15ZM13 12L20.5 9L23 12L15 15Z',
    'M3.5 14.5L10 17L11 15.5V22L3.5 18.5ZM13 15.5L14 17L20.5 14.5V18.5L13 22ZM6 8.5L12 6L18 8.5L12 11Z'],
    boxFlaps+'L12 6Z'),
  shop('truck-fast','express delivery vehicle logistics transport truk pengiriman cepat ekspres kurir',
    fastTruck+tire+'M3 9H10M2 13H7',
    [r(6,4,10,13,1.5)+r(6,8,5,2)+r(6,12,3,2),'M17.5 8H20L22.5 13V17H17.5Z',h(2,9,7),h(1,13,5),
      c(8,19.5,2.5)+c(18.5,19.5,2.5)],'M7 5H16V17H7Z'),
  shop('hand-truck','dolly transport delivery trolley parcel troli angkut pengiriman barang',
    dolly+freight+c(9,19,2.5)+'M12 6L13 9',
    [h(2,3,5),bar(6,3,9,17),bar(9,17,21,14),c(9,19,3),freight+bar(13.25,7.75,13.875,10.125)],
    freight),
  shop('pallet','warehouse shipping inventory boxes storage palet gudang pengiriman stok kotak barang',
    crate+'M7 5V9M17 5V9M2 16H22M4 16V20M12 16V20M20 16V20',
    [r(2.5,4,8.5,10,1)+r(5.5,4,2.5,4),r(13,4,8.5,10,1)+r(16,4,2.5,4),h(1,16.5,22,2.5),v(4,16,5,3),v(12,16,5,3),v(20,16,5,3)],crate),
  shop('gift-card','voucher present credit reward kartu hadiah kado kupon saldo',
    r(2.5,8,19,13,2)+present+'M10 8V21M2.5 13H21.5M14 17H17.5',
    [present,r(2,8,7,4,1)+r(11,8,11,4,1)+r(2,14,7,8,1)+r(11,14,11,8,1)+h(13.5,18,6)],
    r(2.5,13,7.5,8)+r(10,8,11.5,5)),
  shop('store-pin','market shop map pickup location toko pasar peta lokasi ambil gerai',
    shopPin+'M9 13V9H15V13ZM8 9L9 6.5H15L16 9Z',
    shopPin+'M7 9L8.5 6H15.5L17 9H16V14H8V9ZM10 10H14V12H10Z',shopPin),
  shop('fragile','shipment care package broken glass pecah belah gelas mudah rusak pengiriman',
    glass+'M12 14V21M8 21H16M13 3L10 7L13 8L10.5 11',
    [glass+'M12 3L8.5 7.5L11.5 8.5L9.5 11L11 12L15 7.5L12 6.5L15 3Z',v(12,13,9),h(7,21,10)],glass),
  shop('price-label','price tag product shelf retail label harga barang produk rak',
    label+'M6 10H12M6 14H10',
    label+h(5,10,8)+h(5,14,6)+c(16.5,12,1.5),label,c(16.5,12,1.25)),
];

export default [...care, ...money, ...house, ...games, ...business];
