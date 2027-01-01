import { c, icon, r } from '../draw.mjs';
import { panel } from './shared-shapes.mjs';
import { bagArt, cartArt, walletArt, cardArt, coinArt, receiptArt, ticketArt, tagShape, fullTag } from './commerce-parts.mjs';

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
const crossLarge = 'M9 4.6Q9 3 10.6 3H13.4Q15 3 15 4.6V7.9Q15 9 16.1 9H19.4Q21 9 21 10.6V13.4Q21 15 19.4 15H16.1Q15 15 15 16.1V19.4Q15 21 13.4 21H10.6Q9 21 9 19.4V16.1Q9 15 7.9 15H4.6Q3 15 3 13.4V10.6Q3 9 4.6 9H7.9Q9 9 9 7.9Z';
const monitor = r(2.5,3.5,19,14,4.25);
const shield = 'M13.07 3.13Q16.03 4.76 19.27 5.32Q20.5 5.5 20.5 6.75V11C20.5 16.52 17.49 19.31 12 21.5C6.51 19.31 3.5 16.52 3.5 11V6.75Q3.5 5.5 4.73 5.32Q7.97 4.76 10.93 3.13Q12 2.5 13.07 3.13Z';
const medicalPin = 'M11.03 20.66C7.72 17.78 4 14.14 4 10.5A8 8 0 0 1 20 10.5C20 14.14 16.28 17.78 12.97 20.66Q12 21.5 11.03 20.66Z';
const folder = 'M2.5 7.84Q2.5 4 6.34 4H9L12 7H17.55Q21.5 7 21.5 10.95V16.05Q21.5 20 17.55 20H6.45Q2.5 20 2.5 16.05Z';
const rx = 'M8.5 14V7.75Q8.5 6.5 9.75 6.5H12A2.5 2.5 0 0 1 12 11.5H8.5M11 11.5L16 17M16 12L11 17';
// Keep a clear counter in every tablet as the frame gets heavier.
const tabletRims = row([6.625,12,17.375], y=>row([8.5,15.5], x=>c(x,y,2.25)+c(x,y,1.0625)));
const blister = row([6.5,12,17.5], y=>c(9,y,1.625)+c(15,y,1.625));
const mortar = 'M4.25 10H19.75Q21 10 20.8 11.19Q19.38 18 12 18Q4.62 18 3.2 11.19Q3 10 4.25 10Z';
const blood = 'M11.14 3.68C8.76 6.71 4.5 10.74 4.5 14A7.5 7.5 0 0 0 19.5 14C19.5 10.74 15.24 6.71 12.86 3.68Q12 2.5 11.14 3.68Z';
const lungsPlate = r(4,2.5,16,19,3.75);
const ribs = row([7,11,15],y=>`M8 ${y}q4 3 8 0`);
const spikes = [[12,3],[18.5,5.5],[21,12],[18.5,18.5],[12,21],[5.5,18.5],[3,12],[5.5,5.5]];
const cap = 'M5.5 15L2.9 7.19Q2.5 6 3.56 5.37Q12 0.63 20.44 5.37Q21.5 6 21.1 7.19L18.5 15V18.25Q18.5 19.5 17.25 19.5H6.75Q5.5 19.5 5.5 18.25Z';
const crutch = 'M5 2.75Q12 4.75 19 2.75M6 3L8 11Q9 14 12 15Q15 14 16 11L18 3M7.5 9H16.5M12 15V21M10.5 21H13.5';
const powder = r(4,8,16,13,4.25);
const earHook = 'M5.9 13V9A6.1 6.1 0 0 1 18.1 9V15Q18.1 21.1 13 21.1';
const inhaler = 'M6.75 6H12.75Q14 6 14 7.25V13.75Q14 15 15.25 15H16.75Q18 15 18 16.25V19.75Q18 20.6 16.88 20.6H9.45Q5.9 20.6 5.9 17.05V7.15Q5.9 6 6.75 6Z';
const tank = r(6,6.5,12,15,5.25);
const scale = r(3,3,18,18,5.25);
const light = 'M5 15.75V13A7 7 0 0 1 19 13V15.75Q19 17 17.75 17H6.25Q5 17 5 15.75Z';
const buds = 'M3.5 16.5L6 14A3.15 3.15 0 0 1 10 18L7.5 20.5A3.15 3.15 0 0 1 3.5 16.5ZM14 6L16.5 3.5A3.15 3.15 0 0 1 20.5 7.5L18 10A3.15 3.15 0 0 1 14 6Z';

const care = [
  health('medical-cross','healthcare pharmacy emergency kesehatan medis apotek darurat',crossLarge,crossLarge,'M10.25 9H13.75Q15 9 15 10.25V13.75Q15 15 13.75 15H10.25Q9 15 9 13.75V10.25Q9 9 10.25 9Z'),
  health('pulse','activity heartbeat ecg vital signs detak denyut nadi jantung',
    'M2.5 12H5.75Q7 12 7.44 10.83L9.51 5.31Q10 4 10.34 5.36L13.66 18.64Q14 20 14.49 18.69L16.56 13.17Q17 12 18.25 12H21.5',
    'M2.6 11H5.05Q6.3 11 6.73 9.83L9 4.75Q10 2.75 11 4.85L13.86 15.29Q14.2 16.65 14.7 15.34L16.1 11.65Q16.35 11 17 11H21.4A1 1 0 0 1 21.4 13H18.95Q17.7 13 17.27 14.17L15 19.25Q14 21.25 13 19.15L10.14 8.71Q9.8 7.35 9.3 8.66L7.9 12.35Q7.65 13 7 13H2.6A1 1 0 0 1 2.6 11Z',
    'M7.49 10.69L9.51 5.31Q10 4 10.34 5.36L13.66 18.64Q14 20 14.49 18.69L16.51 13.31Q17 12 15.6 12H8.4Q7 12 7.49 10.69Z'),
  health('pulse-monitor','heart screen ecg cardiology monitor jantung detak layar',
    monitor+'M5.5 11H7.42Q8.5 11 8.88 9.99L9.51 8.31Q10 7 10.55 8.29L12.45 12.71Q13 14 13.63 12.75L14.44 11.12Q15 10 16.25 10H18.5M12 17.5V21M8 21H16',
    [r(1.75,2.75,20.5,15.5,4.75)+'M5.5 10H6.97Q7.8 10 8.1 9.23L9.1 6.6Q10 5.1 10.9 6.6L12.68 10.84Q13 11.6 13.4 10.88L14.1 9.6Q14.5 9 15 9H18.5A1 1 0 0 1 18.5 11H16.64Q15.6 11 15.13 11.93L13.9 14.4Q13 16 12.1 14.4L10.27 10.21Q10 9.6 9.78 10.23L9.4 11.35Q9.1 12 8.5 12H5.5A1 1 0 0 1 5.5 10Z',v(12,17,5),h(7,21,10)],monitor),
  health('medical-shield','health insurance protection asuransi perlindungan kesehatan',
    shield,shield+medicalCross(11.5),shield,medicalCross(11.5)),
  health('medical-pin','clinic hospital location apotek lokasi rumah sakit klinik',medicalPin+cross(12,10.5),medicalPin+plus(12,10.5),medicalPin),
  health('medical-folder','patient records health files rekam medis pasien arsip',
    folder,folder+medicalCross(13.5),'M4.25 10H19.75Q21 10 21 11.08V16.05Q21 20 17.05 20H6.95Q3 20 3 16.05V11.08Q3 10 4.25 10Z',medicalCross(13.5)),
  health('prescription','rx doctor medicine resep dokter obat',
    lungsPlate+rx,
    [r(3,1.75,18,20.5,4.25)+'M7.5 7.1Q7.5 5.5 9.1 5.5H12A3.5 3.5 0 0 1 13 12.35L13.5 12.9L15.3 11.2Q17.1 10.7 16.7 12.6L15.55 13.75Q14.9 14.4 15.52 15.07L16.75 16.4Q17.2 18.4 15.3 17.7L14.15 16.48Q13.5 15.8 12.85 16.48L11.7 17.7Q9.8 18.2 10.3 16.3L11.46 15.08Q12.1 14.4 11.47 13.72L10.35 12.5H9.5V14A1 1 0 0 1 7.5 14Z','M10.4 7.5H12A1.5 1.5 0 0 1 12 10.5H10.4Q9.5 10.5 9.5 9.6V8.4Q9.5 7.5 10.4 7.5Z'],lungsPlate),
  health('tablet-pill','aspirin tablet medicine split obat pil bulat dosis',
    c(12,12,9.1)+'M5.565 18.435L18.435 5.565',
    'M4.2 18.26A10 10 0 0 1 18.26 4.2ZM5.74 19.8A10 10 0 0 0 19.8 5.74Z',
    'M4.929 19.071A10 10 0 0 1 19.071 4.929Z'),
  health('blister-pack','medicine tablets pills pack kemasan obat strip pil',lungsPlate,r(3.5,2,17,20,4.25)+blister,lungsPlate+blister,tabletRims),
  health('pharmacy','mortar pestle pharmacy herbal medicine apotek obat alu lumpang',
    mortar+'M2 10H22M7.5 20.5H16.5M10 10L16 3.5A2.12 2.12 0 0 1 19 6.5L15.5 10',
    ['M3.25 10H20.75Q22 10 21.81 11.2Q20.34 18.5 12 18.5Q3.66 18.5 2.19 11.2Q2 10 3.25 10Z',h(1.5,10,21),h(6.5,21,11),bar(11,10,17.5,5,4)],mortar),
  health('blood-drop','blood donation donor test darah donor tes cairan',
    blood,blood+medicalCross(14),blood,medicalCross(14)),
  health('iv-drip','intravenous infusion drip hospital infus cairan rawat rumah sakit',
    r(5,5,14,11,3.75)+'M12 2V5M5 10H19M12 16V18.28Q12 21 14.72 21H17Q19 21 19 19',
    [r(4,4,16,13,4.75)+r(6.25,6,11.5,3.5,1.75),v(12,1,5),'M11.72 16H12.28Q13 16 13 16.58V18.4Q13 20 14.6 20H17Q18 20 18 19A1 1 0 0 1 20 19Q20 22 17 22H14.72Q11 22 11 18.28V16.55Q11 16 11.72 16Z'],'M5 10H19V12.25A3.75 3.75 0 0 1 15.25 16H8.75A3.75 3.75 0 0 1 5 12.25Z'),
  health('medical-thermometer','temperature fever digital thermometer termometer digital suhu demam',
    'M5 15L15.5 4.5A3 3 0 0 1 19.5 8.5L9 19H6.25Q5 19 5 17.75ZM5.31 18.69L2.5 21.5M11 13L15.5 8.5',
    ['M4 14.5L15 3.5A3.89 3.89 0 0 1 20.5 9L9.5 20H5.25Q4 20 4 18.75Z'+bar(11,13,16.5,7.5),bar(5,19,2.5,21.5)],
    'M5.88 14.12L15.5 4.5A3 3 0 0 1 19.5 8.5L9.88 18.12Q9 19 8.12 18.12L5.88 15.88Q5 15 5.88 14.12Z'),
  health('x-ray','scan ribs spine radiology xray rontgen tulang rusuk radiologi',
    lungsPlate+ribs+'M12 5V19',
    [r(3,2,18,20,4.25)+row([7,11,15],y=>`M7 ${y}q0-1.6 1.5-.85q3.5 2.45 7 0q1.5-.75 1.5.85q0 .5-.5.85q-4.5 3.05-9 0q-.5-.35-.5-.85Z`),v(12,4,16,1.5)],lungsPlate),
  health('virus','germs bacteria infection cell kuman infeksi sel bakteri',
    [c(12,12,6.25),...spikes.map(([x,y])=>{
      const t = 6.25 / Math.hypot(x - 12, y - 12);
      return `M${+(12+(x-12)*t).toFixed(2)} ${+(12+(y-12)*t).toFixed(2)}L${x} ${y}`;
    })],
    [c(12,12,7)+c(10,11,1.375)+c(14,14,1.375),...spikes.map(([x,y])=>bar(12+(x-12)*.6,12+(y-12)*.6,x,y)),...spikes.map(([x,y])=>c(x,y,1.375))],
    c(12,12,6.25),[c(10,11,1.125)+c(14,14,1.125),...spikes.map(([x,y])=>c(x,y,1.375))]),
  health('nurse-cap','nursing uniform clinic perawat topi suster klinik',cap+'M5.5 15H18.5'+cross(12,9.5),
    ['M4.58 12.82L2.42 6.68Q2 5.5 3.07 4.89Q12 0.11 20.93 4.89Q22 5.5 21.58 6.68L19.42 12.82Q19 14 17.75 14H6.25Q5 14 4.58 12.82Z'+plus(12,9),r(5,16,14,4.5,1.625)],'M6.75 15H17.25Q18.5 15 18.5 16.25V18.25Q18.5 19.5 17.25 19.5H6.75Q5.5 19.5 5.5 18.25V16.25Q5.5 15 6.75 15Z'),
  health('crutch','walking aid injury support rehabilitation kruk alat bantu jalan cedera',
    crutch,['M5 1.5Q12 3.5 19 1.5a1.25 1.25 0 0 1 .5 2.5Q12 6 4.5 4A1.25 1.25 0 0 1 5 1.5Z',h(7,9,10),v(12,14,8),h(9.5,21,5),bar(6,3,8,11),bar(18,3,16,11),bar(8,11,12,15),bar(16,11,12,15)],'M6 3.02Q12 4.48 18 3.02L16.5 9H7.5Z'),
  health('dental-floss','teeth thread oral hygiene benang gigi kebersihan mulut',
    powder+c(12,14.5,3.75)+'M8 8V5.72Q8 3 10.72 3H15L17 5',
    [r(3.5,7.5,17,14,4.75)+c(12,14.5,4.25),c(12,14.5,2.25),'M7 7.45V5.72Q7 2 10.72 2H15.5L17.46 3.96Q18 4.5 17.46 5.04L17.04 5.46Q16.5 6 15.96 5.46L14.5 4H10.6Q9 4 9 5.6V7.42Q9 8 8.28 8H7.72Q7 8 7 7.45Z'],powder),
  health('toothbrush','tooth brush dental teeth sikat gigi mulut',
    'M7.25 3H16.75Q18 3 18 4.25V6.75Q18 8 16.75 8H7.25Q6 8 6 6.75V4.25Q6 3 7.25 3ZM6 6.75V19A2 2 0 0 0 10 19V8M10 3V5M14 3V5',
    ['M5 3.6Q5 2 6.6 2H8.14Q9 2 9 3.08V4.28Q9 5 9.72 5H10.28Q11 5 11 4.28V2.72Q11 2 11.72 2H12.28Q13 2 13 2.72V4.28Q13 5 13.72 5H14.28Q15 5 15 4.28V3.08Q15 2 15.86 2H17.4Q19 2 19 3.6V7.88Q19 9 17.75 9H6.25Q5 9 5 7.88Z',r(5,7,5,15,2.5)],r(6,8,4,13,2)),
  health('inhaler','asthma respiratory inhalation asma pernapasan semprotan',
    inhaler+'M7 6V4.08Q7 3 8.08 3H11.42Q12.5 3 12.5 4.08V6M18 16H19.92Q21 16 21 17.08V18.92Q21 20 19.92 20H18M5.9 11H14',
    ['M6.25 5.5H13.25Q14.5 5.5 14.5 6.75V13Q14.5 14.25 15.75 14.25H16.75Q18 14.25 18 15.5V20.25Q18 21.5 16.87 21.5H9.6Q5 21.5 5 16.9V6.66Q5 5.5 6.25 5.5Z'+h(7,10,5.5),'M6.1 4V3.9A1.8 1.8 0 0 1 7.9 2.1H11.6A1.8 1.8 0 0 1 13.4 3.9V4Z',panel(19.5,15.1,2.4,5.8,.5,1.8,1.8,.5)],inhaler),
  health('eye-chart','vision test eye exam optician tes mata penglihatan optik',
    lungsPlate+'M14.5 6H11.25Q10 6 10 7.25V10.75Q10 12 11.25 12H14.5M10 9H13',
    r(3.5,2,17,20,4.25)+'M10.25 5H14.78Q15.5 5 15.5 5.72V6.28Q15.5 7 14.78 7H11V8H13.28Q14 8 14 8.72V9.28Q14 10 13.28 10H11V11H14.78Q15.5 11 15.5 11.72V12.28Q15.5 13 14.78 13H10.25Q9 13 9 11.75V6.25Q9 5 10.25 5Z'+h(7,15.5,4,1.6)+h(13,15.5,4,1.6)+h(8,18.5,8,1.6),lungsPlate,
    h(7,15.5,4,1.6)+h(13,15.5,4,1.6)+h(8,18.5,8,1.6)),
  health('hearing-aid','ear device audio sound alat bantu dengar telinga suara',
    earHook+'Q9.9 21.1 9.9 18V13A2.1 2.1 0 0 1 14.1 13V15M3.9 9H5.9',
    ['M5 13.28V9A7 7 0 0 1 19 9V15Q19 22 12.738 22H12.546A3.546 3.546 0 0 1 9 18.454V15H11V18Q11 20 13 20Q17 20 17 15V9A5 5 0 0 0 7 9V13.28Q7 14 6.28 14H5.72Q5 14 5 13.28Z',r(9,10,6,8,3),r(3,8,3.5,4,1.625)],
    earHook+'Q9.9 21.1 9.9 18L11.25 16'),
  health('oxygen-tank','breathing cylinder oxygen tabung oksigen gas napas',
    tank+'M12 3V6.5M8.5 3H15.5M6.06 11H17.94M6.06 17H17.94',
    [r(5.5,6,13,16,5.75)+r(7.5,11,9,5.5,2.125),v(12,2,5),h(7.5,2.75,9)],r(6,11,12,6)),
  health('pill-box','weekly medicine organizer case obat harian kotak pil',
    panel(2.9,4.9,18.2,14.2,4.25)+'M8.875 4.9V19.1M15.125 4.9V19.1M2.9 12H21.1',
    [panel(2,4,6.25,7.25,5.15,1.1,1.875,1.875), panel(2,12.75,6.25,7.25,1.875,1.875,1.1,5.15),
      r(9.5,4,5,7.25,1.875), r(9.5,12.75,5,7.25,1.875),
      panel(15.75,4,6.25,7.25,1.1,5.15,1.875,1.875), panel(15.75,12.75,6.25,7.25,1.875,1.875,5.15,1.1)],
    panel(2,4,20,16,5.15)),
  health('weighing-scale','weight bmi body mass scale berat badan timbangan',
    scale+'M7.55 7.39Q12 5.11 16.45 7.39Q17.5 8 16.94 9.12L15.56 11.88Q15 13 13.75 13H10.25Q9 13 8.44 11.88L7.06 9.12Q6.5 8 7.55 7.39ZM12 13L13 10',
    [r(2,2,20,20,5.75)+'M6.53 6.84Q12 3.66 17.47 6.84Q18.5 7.5 17.98 8.63L16.02 12.87Q15.5 14 14.25 14H9.75Q8.5 14 7.98 12.87L6.02 8.63Q5.5 7.5 6.53 6.84Z',bar(12,13,13,10)],'M7.55 7.39Q12 5.11 16.45 7.39Q17.5 8 16.94 9.12L15.56 11.88Q15 13 13.75 13H10.25Q9 13 8.44 11.88L7.06 9.12Q6.5 8 7.55 7.39Z'),
  health('hospital-sign','clinic hospital sign emergency tanda rumah sakit klinik',
    scale+'M8.5 7V17M15.5 7V17M8.5 12H15.5',
    r(2,2,20,20,5.75)+'M8.22 6H8.78Q9.5 6 9.5 6.72V9.75Q9.5 11 10.75 11H13.25Q14.5 11 14.5 9.75V6.72Q14.5 6 15.22 6H15.78Q16.5 6 16.5 6.72V17.28Q16.5 18 15.78 18H15.22Q14.5 18 14.5 17.28V14.25Q14.5 13 13.25 13H10.75Q9.5 13 9.5 14.25V17.28Q9.5 18 8.78 18H8.22Q7.5 18 7.5 17.28V6.72Q7.5 6 8.22 6Z',scale),
  health('emergency-siren','ambulance alarm warning sirine peringatan bahaya ambulans',
    light+'M4.25 17H19.75Q21 17 21 18.25V19.75Q21 21 19.75 21H4.25Q3 21 3 19.75V18.25Q3 17 4.25 17ZM12 2V3M3 5L4.5 6.5M21 5L19.5 6.5M9 13Q9 11 11 10',
    ['M4.5 14.92V13A7.5 7.5 0 0 1 19.5 13V14.92Q19.5 16 18.42 16H5.58Q4.5 16 4.5 14.92ZM8 13Q7.84 9.89 11 9Q12.75 9.5 11.75 10.75Q10 11.5 10 13Q9 15 8 13Z',r(2,18,20,4,2),v(12,1,3),bar(3,5,4.5,6.5),bar(21,5,19.5,6.5)],light),
  health('cotton-swab','cotton bud hygiene care kapas pembersih telinga',buds+'M9.25 14.75L14.75 9.25',[buds,bar(9,15,15,9)],buds),
  health('saline-spray','spray nasal medicine bottle semprot hidung obat',
    r(6,11,12,10,2.875)+'M9 11L10.3 4.06Q10.5 3 11.58 3H12.42Q13.5 3 13.7 4.06L15 11M6 8H18M10 16H14',
    [r(5.5,10,13,12,4.25)+h(9,16,6),'M8.71 9.77L9.79 3.23Q10 2 11.25 2H12.75Q14 2 14.21 3.23L15.29 9.77Q15.5 11 14.25 11H9.75Q8.5 11 8.71 9.77Z',h(5,7,14)],r(6,11,12,10,2.875)),
  health('blood-test','vial blood lab analysis sampel tes darah laboratorium',
    r(5,2.5,14,4,2)+'M7 6.5V16.5A5 5 0 0 0 17 16.5V6.5M7 12H17M7 16H10',
    [r(4.5,2,15,4,2),'M7.5 7.5H16.5Q17.75 7.5 17.75 8.75V16.5A5.75 5.75 0 0 1 6.25 16.5V8.75Q6.25 7.5 7.5 7.5Z'+r(8.25,9,7.5,3,1)+h(8.5,16,3.5)],
    'M8.25 12H15.75Q17 12 17 13.25V16.5A5 5 0 0 1 7 16.5V13.25Q7 12 8.25 12Z'),
];

// Currency glyphs are negative spaces in a filled coin.
const coin = (id, words, glyph, cut, inset='') =>
  finance(id, 'currency coin mata uang koin '+words, ...coinArt(glyph, cut, inset));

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

// A fixed inset keeps the shackle open even with the thickest card stroke.
const cardLock = 'M9.5 14V13.5A2.5 2.5 0 0 1 14.5 13.5V14H14.75Q15.75 14 15.75 15V16.5Q15.75 17.5 14.75 17.5H9.25Q8.25 17.5 8.25 16.5V15Q8.25 14 9.25 14ZM11 14V13.5A1 1 0 0 1 13 13.5V14Z';
function card(action, words, [glyph,cut,ink='']=checks[action]) {
  return finance('card-'+action,'credit debit payment kartu kredit pembayaran '+words,
    ...cardArt(glyph, cut, ink));
}
function wallet(action, words) {
  const [glyph,cut] = checks[action];
  return finance('wallet-'+action,'digital wallet balance dompet digital saldo '+words,
    ...walletArt(glyph, cut));
}
const note = r(3,3,18,13,4.5);
const ledge = 'M3 19.25Q12 22.25 21 19.25';
const ledgeFill = 'M3.25 18.25Q12 21.25 20.75 18.25C22.1 17.8 22.75 19.7 21.25 20.25Q12 23.25 2.75 20.25C1.25 19.7 1.9 17.8 3.25 18.25Z';
const bank = 'M7 7.69V11M12 8V11M17 7.69V11M5.5 11H18.5';
const bankTop = 'M4 7.2Q2 7 3.75 6.1L10 3Q12 2 14 3L20.25 6.1Q22 7 20 7.2Q12 8.8 4 7.2Z';
const axis = 'M3 3V18Q3 21 6 21H21';
const axes = 'M2 3a1 1 0 0 1 2 0V18Q4 20 6 20H21a1 1 0 0 1 0 2H6Q2 22 2 18Z';
const chartLine = 'M6.5 14L9 10.5Q10 9 11.25 10.25L12.5 11.5Q14 13 15.25 11.5L21 5';
const chartArea = 'M6.5 12Q6.5 11 7.25 10L10 6Q11 4.5 12.5 6L15.25 8.75Q16 9.5 17.25 8.75L19.5 7.35Q21 6.5 21 8V16Q21 17.5 19.5 17.5H8Q6.5 17.5 6.5 16Z';
const cutArrow = 'M8.5 9L12 5.5L15.5 9Q16 10.8 14 10.3L13 9.25V13A1 1 0 0 1 11 13V9.25L10 10.3Q8 10.8 8.5 9Z';
const certificate = 'M12.75 16.6H6.9A4 4 0 0 1 2.9 12.6V7.15A4 4 0 0 1 6.9 3.15H17.1A4 4 0 0 1 21.1 7.15V12.6A4 4 0 0 1 18.394 16.385';
const stamp = c(15.5,14,3.75);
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
    'M6.65 7.5L9 17L12 8L15 17L17.35 7.5M5.5 11H18.5',
    'M5.1 7.25Q5 5.45 6.95 6.75L7.9 10H10.25L11.05 7.7Q12 6.2 12.95 7.7L13.75 10H16.1L17.05 6.75Q19 5.45 18.9 7.25L18 10H18.5A1 1 0 0 1 18.5 12H17.5L16 17.25Q15 19 14 17.25L12.4 12H11.6L10 17.25Q9 19 8 17.25L6.5 12H5.5A1 1 0 0 1 5.5 10H6Z',
    'M8.3 12H9.8L9 14.2ZM14.2 12H15.7L15 14.2Z'),
  coin('bitcoin','cryptocurrency btc crypto kripto aset digital',
    'M8 7.5H13.5A2.25 2.25 0 0 1 13.5 12H10M10 7.5V16.5M8 16.5H14A2.25 2.25 0 0 0 14 12H13.5M11 5.5V7.5M14 5.5V7.5M11 16.5V18.5M14 16.5V18.5',
    'M8 6.5H10V5.5A1 1 0 0 1 12 5.5V6.5H13V5.5A1 1 0 0 1 15 5.5V6.75Q18 8.5 15.9 11.8Q19.2 15.5 15 17.35V18.5A1 1 0 0 1 13 18.5V17.5H12V18.5A1 1 0 0 1 10 18.5V17.5H8A1 1 0 0 1 8 15.5H9V8.5H8A1 1 0 0 1 8 6.5Z',
    'M11 8.5H13.5A1.25 1.25 0 0 1 13.5 11H11ZM11 13H14A1.25 1.25 0 0 1 14 15.5H11Z'),
  coin('ethereum','cryptocurrency eth ether crypto kripto aset digital',
    'M12 5.5L16.5 12L12 14L7.5 12ZM7.5 15.5L12 18.5L16.5 15.5',
    'M12 4.5L17.25 12L12 14.5L6.75 12ZM7.58 14.4L12 16.5L16.42 14.4Q17.25 14 16.61 14.67L12 19.5L7.39 14.67Q6.75 14 7.58 14.4Z'),
  coin('lira','turkish turkiye turkey turki try',
    'M10 6V18Q17 17.5 17 11.5M7.5 10L14 7.5M7.5 13L14 10.5',
    'M9 6A1 1 0 0 1 11 6V7.6L13.7 6.6A1 1 0 0 1 14.3 8.4L11 9.7V10.7L13.7 9.6A1 1 0 0 1 14.3 11.4L11 12.7V16.8Q16 16 16 11.5A1 1 0 0 1 18 11.5Q18 18.5 10 19Q9 19 9 18V13.5L7.8 14A1 1 0 0 1 7.2 12.1L9 11.4V10.4L7.8 11A1 1 0 0 1 7.2 9.1L9 8.4Z'),
  coin('franc','franken chf franc swiss eropa',
    'M10 18V6.5H16M10 11H15M7.5 14.5H13',
    'M9 18V15.5H7.5A1 1 0 0 1 7.5 13.5H9V6.5Q9 5.5 10 5.5H16A1 1 0 0 1 16 7.5H11V10H15A1 1 0 0 1 15 12H11V13.5H13A1 1 0 0 1 13 15.5H11V18A1 1 0 0 1 9 18Z'),
  card('add','new link tambah baru hubungkan',['M9.5 14.25h5M12 12v4.5',plus(12,14.25)]),
  card('remove','delete unlink hapus lepaskan'),
  card('check','verified accepted sukses berhasil disetujui verifikasi'),
  card('decline','reject failed ditolak gagal batal'),
  card('lock','secure frozen blocked aman terkunci blokir',[
    '',
    'M9 14A3 3 0 0 1 15 14Q16 14 16 15V18Q16 19 15 19H9Q8 19 8 18V15Q8 14 9 14ZM10.75 14A1.25 1.25 0 0 1 13.25 14Z',
    cardLock+r(9.75,15.125,4.5,1.25,0.25),
  ]),
  wallet('add','deposit top up isi ulang tambah'),
  wallet('remove','deduct minus kurangi tarik'),
  wallet('send','transfer pay kirim bayar'),
  wallet('receive','income payment terima pemasukan'),
  finance('deposit','cash money in transfer bank setor tunai uang masuk',
    note+'M12 6V13M9 10L12 13L15 10'+ledge,
    [r(2,2,20,15,5.5)+'M11 6A1 1 0 0 1 13 6V10.6L14.3 9.3A1 1 0 0 1 15.7 10.7L12.7 13.7Q12 14.4 11.3 13.7L8.3 10.7A1 1 0 0 1 9.7 9.3L11 10.6Z',ledgeFill],note),
  finance('withdraw','cash out transfer bank tarik tunai uang keluar',note+'M12 13V5.5M8.5 9L12 5.5L15.5 9'+ledge,
    [r(2,2,20,15,5.5)+cutArrow,ledgeFill],note),
  finance('bank-transfer','wire transaction money kirim uang transaksi antar bank',
    bank + bankTop + 'M7 16H21L18.5 13.5M17 21H3L5.5 18.5',
    ['M3 8Q1 7 3 6L10 2Q12 1 14 2L21 6Q23 7 21 8Q12 9.25 3 8Z',v(7,6,6),v(12,6,6),v(17,6,6),h(4.5,11,15),h(6,16,16),bar(21,16,18.5,13.5),h(2,21,16),bar(3,21,5.5,18.5)],bankTop),
  finance('chart-line','profit revenue statistics graph growth grafik laba statistik pertumbuhan garis',
    axis + chartLine,
    [axes, 'M5.5 13.25L8.25 9.65Q10 7.25 12.15 9.35L13.4 10.6Q14 11.2 14.5 10.55L20 4.25C21 3 23 4.5 22 5.8L16.1 12.3Q14.1 14.8 11.6 12.4L10.2 11L7.5 14.75C6.5 16 4.5 14.55 5.5 13.25Z'],
    chartLine + 'V21H6.5Z'),
  finance('chart-area','report statistics graph area trend grafik luas laporan statistik',
    axis + chartArea, [axes, 'M6 11Q6 10 7 9L10 5Q11.25 3 13 4.75L16 7.75Q16.5 8.25 17.25 7.75L19.5 6.25Q22 4.5 22 7V16Q22 18 20 18H8Q6 18 6 16Z'], chartArea),
  finance('chart-donut','distribution portion ring diagram donat grafik distribusi porsi',
    c(12,12,9.25) + c(12,12,4.5) + 'M12 2.75V7.5M16.5 12H21.25',
    'M11 3.25Q11 1.75 9.5 2.15A10.125 10.125 0 1 0 21.85 14.5Q22.25 13 20.75 13H16.4A4.5 4.5 0 1 1 11 7.6ZM13 3.25Q13 1.75 14.5 2.15A10.125 10.125 0 0 1 21.85 9.5Q22.25 11 20.75 11H16.4A4.5 4.5 0 0 0 13 7.6Z',
    'M12 2.75A9.25 9.25 0 0 1 21.25 12H16.5A4.5 4.5 0 0 0 12 7.5Z'),
  finance('split-payment','split cost shared expense bagi tagihan patungan biaya',
    'M12 21V15Q12 12 9.5 9.5L4.38 4.38M4 9V5.5Q4 4 5.5 4H9M12 15Q12 12 14.5 9.5L19.62 4.38M15 4H18.5Q20 4 20 5.5V9',
    ['M10.75 21V15Q10.75 12.5 8.5 10.25L3.75 5.5L5.5 3.75L10.5 8.75Q11.5 9.75 12 10.75Q12.5 9.75 13.5 8.75L18.5 3.75L20.25 5.5L15.5 10.25Q13.25 12.5 13.25 15V21A1.25 1.25 0 0 1 10.75 21Z',
      'M3 9V5Q3 3 5 3H9A1 1 0 0 1 9 5H5V9A1 1 0 0 1 3 9ZM21 9V5Q21 3 19 3H15A1 1 0 0 0 15 5H19V9A1 1 0 0 0 21 9Z'],
    'M4 9V5.5Q4 4 5.5 4H9ZM15 4H18.5Q20 4 20 5.5V9ZM6 6L9.5 9.5Q12 12 14.5 9.5L18 6Q18 14 12 17Q6 14 6 6Z'),
  finance('bond','certificate savings investment surat berharga obligasi investasi',
    certificate+'M6 6.5Q12 8.25 18 6.5M6 11H9'+stamp+'M13.25 17V21.1L15.5 19.85L17.75 21.1V17',
    ['M2 7.15A4.9 4.9 0 0 1 6.9 2.25H17.1A4.9 4.9 0 0 1 22 7.15V12.6A4.9 4.9 0 0 1 21.36 15.02Q20.95 15.74 20.99 14.35A5.5 5.5 0 1 0 11.257 17.5H6.9A4.9 4.9 0 0 1 2 12.6Z'+'M6 5.5Q12 6.8 18 5.5C19.5 5.3 19.5 7.3 18 7.5Q12 9 6 7.5C4.5 7.3 4.5 5.3 6 5.5Z'+h(5,11,4),c(15.5,14,3.75),'M13 16H18V22L15.5 20.5L13 22Z'],stamp),
  finance('recurring-payment','automatic bill coins payment subscription langganan tagihan rutin berulang',
    c(12,12,4.5)+'M3 10A9.2 9.2 0 0 1 19 6L20 7V3M20 7H16M21 14A9.2 9.2 0 0 1 5 18L4 17V21M4 17H8',
    [c(12,12,5.25)+v(12,9.25,5.5,2.25),'M2 10A10.2 10.2 0 0 1 19 4.6V3A1 1 0 0 1 21 3V8H16A1 1 0 0 1 16 6H17.5A8.2 8.2 0 0 0 4 10ZM22 14A10.2 10.2 0 0 1 5 19.4V21A1 1 0 0 1 3 21V16H8A1 1 0 0 1 8 18H6.5A8.2 8.2 0 0 0 20 14Z'],c(12,12,4.5)),
  finance('money-roll','cash bundle banknotes roll gulungan uang kertas tunai',
    r(2.5,5,19,14,4)+'M9 5Q7.5 12 9 19M15 5Q16.5 12 15 19',
    ['M8 4.1Q6.5 12 8 19.9H6.5A4.9 4.9 0 0 1 1.6 15V9A4.9 4.9 0 0 1 6.5 4.1Z'+v(5.375,9,6),
      'M10 4.1H14Q15.5 12 14 19.9H10Q8.5 12 10 4.1ZM16 4.1H17.5A4.9 4.9 0 0 1 22.4 9V15A4.9 4.9 0 0 1 17.5 19.9H16Q17.5 12 16 4.1Z'+v(18.625,9,6)],
    'M9 5H15Q16.5 12 15 19H9Q7.5 12 9 5Z', v(5.375,9,6,1.75)+v(18.625,9,6,1.75)),
  finance('currency-convert','currency swap remittance transfer kirim uang tukar kurs valas',
    'M3 6.5H18.5Q20.75 6.5 19.25 5L16.75 2.5M21 17.5H5.5Q3.25 17.5 4.75 19L7.25 21.5' + c(12,12,2.35),
    [h(2,6.5,19,2.25),bar(20,6.5,16.75,2.75,2.25),h(3,17.5,19,2.25),bar(4,17.5,7.25,21.25,2.25),c(12,12,3.25)],c(12,12,3.25)),
  finance('interest-rate','coin percent tax discount bunga pinjaman pajak persen suku',
    ...coinArt('M8.5 16L15.5 8',bar(8.5,16,15.5,8) + c(8.5,9,1.625) + c(15.5,15,1.625)),
    c(8.5,9,1.375) + c(15.5,15,1.375)),
  finance('checkbook','cheque signature bank payment buku cek tanda tangan bank',
    r(2.5,5,19,14,4)+'M6 9H11M6 15Q9 9 9.5 13T13 13.5M15.5 14H18M16 9H18',
    r(2,4,20,16,4.75)+h(5,9,7)+h(15,9,4)+h(15,14,4)+'M5 14.5Q9 8 10.5 13Q11 14.5 12.25 13A1 1 0 0 1 13.75 14.25Q10.75 17.5 8.75 13.8Q8.25 12.8 6.75 15.5Q5 16.5 5 14.5Z',
    'M2.5 10.5Q12 12.5 21.5 10.5V15a4 4 0 0 1-4 4h-11a4 4 0 0 1-4-4Z'),
];
// Rooms, fixtures and buildings
const ground = 'M2 21H22';
const base = h(1.5,21,21);
const feet = 'M7.75 18V21M16.25 18V21';
const legs = v(7.75,17,5)+v(16.25,17,5);
const pane = (x,y) => r(x-1,y-1,2,2,.5);
const tower = panel(7.4,5.9,9.2,15.2,1.35)+
  'M10.4 5.9V3.9A1 1 0 0 1 11.4 2.9H12.6A1 1 0 0 1 13.6 3.9V5.9'+
  'M2.9 21.1V13A1.1 1.1 0 0 1 4 11.9H7.4M16.6 11.9H20A1.1 1.1 0 0 1 21.1 13V21.1';
const windows = row([9,13,17],y=>pane(10.5,y)+pane(13.5,y));
const shed = 'M3 19.75V9.25Q3 8 4.09 7.39L10.91 3.61Q12 3 13.09 3.61L19.91 7.39Q21 8 21 9.25V19.75Q21 21 19.75 21H4.25Q3 21 3 19.75Z';
const barn = 'M2.5 19.75V11L6 5L12 2.5L18 5L21.5 11V19.75Q21.5 21 20.25 21H3.75Q2.5 21 2.5 19.75Z';
const beacon = 'M7.22 19.77L8.78 11.23Q9 10 10.25 10H13.75Q15 10 15.22 11.23L16.78 19.77Q17 21 15.75 21H8.25Q7 21 7.22 19.77ZM7 10H17M8.5 10V7.25Q8.5 6 9.75 6H14.25Q15.5 6 15.5 7.25V10M8.09 5.13L11.02 2.78Q12 2 12.98 2.78L15.91 5.13Q17 6 15.6 6H8.4Q7 6 8.09 5.13Z';
const dome = 'M5.67 10.85Q4.99 6.81 10.96 3.12Q12 2.5 13.04 3.12Q19.01 6.81 18.33 10.85Q18 12 16.75 12H7.25Q6 12 5.67 10.85Z';
const arch = 'M10 21V17A2 2 0 0 1 14 17V21';
const entry = 'M9.5 20.75V17A2.5 2.5 0 0 1 14.5 17V20.75Q14.5 22 13.25 22H10.75Q9.5 22 9.5 20.75Z';
const buildingPlate = r(3.5,3,17,18,3.25);
const bellBox = r(6,2.5,12,19,5.25);
const mailbox = 'M2.75 13V9.5A4.25 4.25 0 0 1 7 5.25H17A4.25 4.25 0 0 1 21.25 9.5V13Q21.25 15 19 15.25Q12 16.75 5 15.25Q2.75 15 2.75 13ZM7 5.25A4.25 4.25 0 0 1 11.25 9.5V16M12 16V21';
const lampShade = 'M4.44 10.67L6.6 4.19Q7 3 8.25 3H15.75Q17 3 17.4 4.19L19.56 10.67Q20 12 18.6 12Q12 14.43 5.4 12Q4 12 4.44 10.67Z';
const blade = 'M8.35 11.7L3.77 9.59Q2.5 9 2.5 10.4V11.75Q2.5 13 3.74 13.19L8.29 13.89Q9 14 9 13.28V12.72Q9 12 8.35 11.7ZM15.65 11.7L20.23 9.59Q21.5 9 21.5 10.4V11.75Q21.5 13 20.26 13.19L15.71 13.89Q15 14 15 13.28V12.72Q15 12 15.65 11.7Z';
const heater = row([4.5,9.5,14.5,19.5],x=>r(x-1.75,4.5,3.5,15,1.75));
const oven = r(3.5,3,17,18,4.25);
const head = 'M10 9A5.5 5.5 0 0 1 21 9Z';
const basin = 'M3.75 11Q12 14.35 20.25 11Q21.5 11 21.16 12.15Q19.49 17 15 17H9Q4.51 17 2.84 12.15Q2.5 11 3.75 11Z';
const mirror = r(4.75,2.5,14.5,19,7.25);
const drawer = panel(2.9,3.9,18.2,14.2,3.75);
// The original 5.25 corner plus half the default Outline stroke.
const roomFrame = panel(2.9,2.9,18.2,18.2,5.25);
const roomFill = panel(2,2,20,20,6.15);
const house = [
  property('skyscraper','office skyline city tower gedung pencakar langit kota kantor',
    tower+'M2.4 21.1H21.6',[base,r(6.5,5,11,16,2.25)+windows,panel(9.5,2,5,4,1.9),
      panel(2,11,3,10,2,.5,.5,.5),panel(19,11,3,10,.5,2,.5,.5)],r(7,6,10,15),windows),
  property('townhouse','row houses homes neighborhood rumah deret perumahan komplek',
    'M2.5 19.75V8L6.07 4.83Q7 4 7.93 4.83L11.5 8V19.75Q11.5 21 10.25 21H3.75Q2.5 21 2.5 19.75ZM11.5 8L15.52 4.78Q16.5 4 17.48 4.78L21.5 8V19.75Q21.5 21 20.25 21H10.25M7 21V16M16.5 21V16',
    ['M2 20.25V8L6.12 3.88Q7 3 7.88 3.88L11 7V20.42Q11 21.5 9.92 21.5H9.08Q8 21.5 8 20.42V16.72Q8 16 7.28 16H6.72Q6 16 6 16.72V20.25Q6 21.5 4.75 21.5H3.25Q2 21.5 2 20.25Z'+pane(7,11),'M13 20.42V7L16.12 3.88Q17 3 17.88 3.88L22 8V20.25Q22 21.5 20.75 21.5H19.25Q18 21.5 18 20.25V16.72Q18 16 17.28 16H16.72Q16 16 16 16.72V20.42Q16 21.5 14.92 21.5H14.08Q13 21.5 13 20.42Z'+pane(17,11)],
    'M11.5 8L15.52 4.78Q16.5 4 17.48 4.78L21.5 8V19.75Q21.5 21 20.25 21H12.75Q11.5 21 11.5 19.75Z',pane(7,11)+pane(16.5,11)),
  property('cottage','cabin holiday home garden pondok kabin vila desa',
    'M2 13L11.12 3.88Q12 3 12.88 3.88L22 13M5 10V19.75Q5 21 6.25 21H17.75Q19 21 19 19.75V10M15 6V4.08Q15 3 16.08 3H16.92Q18 3 18 4.08V9'+arch+c(12,10,1.625),
    ['M4 10L11.12 2.88Q12 2 12.88 2.88L20 10V20.25Q20 21.5 18.75 21.5H15.75Q14.5 21.5 14.5 20.25V17A2.5 2.5 0 0 0 9.5 17V20.25Q9.5 21.5 8.25 21.5H5.25Q4 21.5 4 20.25Z'+c(12,10,2.25),bar(2.5,12.5,12,3),bar(12,3,21.5,12.5),r(15,2,4,6,1.375)],
    'M5 10L11.12 3.88Q12 3 12.88 3.88L19 10V19.75Q19 21 17.75 21H6.25Q5 21 5 19.75Z'),
  property('warehouse','storage depot logistics gudang penyimpanan logistik',
    shed+'M7 21V16Q7 15 8 15H16Q17 15 17 16V21M12 15V21M9.5 15V11Q9.5 10 10.5 10H13.5Q14.5 10 14.5 11V15',
    ['M2 20.25V8.75Q2 7.5 3.1 6.9L10.9 2.6Q12 2 13.1 2.6L20.9 6.9Q22 7.5 22 8.75V20.25Q22 21.5 20.75 21.5H19.25Q18 21.5 18 20.25V10.25Q18 9 16.75 9H7.25Q6 9 6 10.25V20.25Q6 21.5 4.75 21.5H3.25Q2 21.5 2 20.25Z',r(7.5,16.25,3.75,5.25,1),r(12.75,16.25,3.75,5.25,1),r(9.75,10.5,4.5,4.25,1)],r(7,15,10,6,1)+r(9.5,10,5,5,1)),
  property('barn','farm country storage lumbung peternakan pertanian desa',
    barn+'M7 21V13.25Q7 12 8.25 12H15.75Q17 12 17 13.25V21M7.33 12.3L17 21M7 21L16.67 12.3M10 8H14',
    ['M2 20.25V11L5.5 4.5L12 2L18.5 4.5L22 11V20.25Q22 21.5 20.75 21.5H19.75Q18.5 21.5 18.5 20.25V12.25Q18.5 11 17.25 11H6.75Q5.5 11 5.5 12.25V20.25Q5.5 21.5 4.25 21.5H3.25Q2 21.5 2 20.25Z'+h(9,7.5,6),bar(7.5,13,16.5,21),bar(7.5,21,16.5,13)],'M7 21V13.25Q7 12 8.25 12H15.75Q17 12 17 13.25V21Z'),
  property('lighthouse','beacon coast navigation coastal tower mercusuar menara pantai',
    beacon+ground+'M8.1 15H15.9M2.5 7H4.5M19.5 7H21.5',
    [base,'M6.25 19.78L8.25 10.22Q8.5 9 9.75 9H14.25Q15.5 9 15.75 10.22L17.75 19.78Q18 21 16.75 21H7.25Q6 21 6.25 19.78Z'+r(9,13,6,2,.5),'M7.5 8.75V6.25Q7.5 5 8.75 5H15.25Q16.5 5 16.5 6.25V8.75Q16.5 10 15.25 10H8.75Q7.5 10 7.5 8.75Z'+r(10,6,4,2,.5),'M6.69 4.77L10.94 2.16Q12 1.5 13.06 2.16L17.31 4.77Q18.5 5.5 17.1 5.5H6.9Q5.5 5.5 6.69 4.77Z',h(1.5,7,4),h(18.5,7,4),h(6,10,12)],
    'M7.21 19.77L7.79 16.23Q8 15 9.25 15H14.75Q16 15 16.21 16.23L16.79 19.77Q17 21 15.75 21H8.25Q7 21 7.21 19.77ZM8.09 5.13L11.02 2.78Q12 2 12.98 2.78L15.91 5.13Q17 6 15.6 6H8.4Q7 6 8.09 5.13Z'),
  property('church','cross christian building chapel gereja kapel ibadah kristen',
    'M6 19.75V12.25Q6 11 7.04 10.31L10.96 7.69Q12 7 13.04 7.69L16.96 10.31Q18 11 18 12.25V19.75Q18 21 16.75 21H7.25Q6 21 6 19.75ZM12 7.34V2M10 4H14M6 13L3.59 14.38Q2.5 15 2.5 16.25V19.75Q2.5 21 3.75 21H20.25Q21.5 21 21.5 19.75V16.25Q21.5 15 20.41 14.38L18 13'+arch,
    ['M5 20.75V11.75Q5 10.5 6.05 9.82L10.95 6.68Q12 6 13.05 6.68L17.95 9.82Q19 10.5 19 11.75V20.75Q19 22 17.75 22H6.25Q5 22 5 20.75Z'+entry,v(12,1,7),h(9,4,6),'M2.81 14.34L3.83 13.72Q5 13 5 14.37V20.83Q5 22 3.83 22H2.92Q1.75 22 1.75 20.83V16.25Q1.75 15 2.81 14.34ZM20.17 13.72L21.19 14.34Q22.25 15 22.25 16.25V20.83Q22.25 22 21.08 22H20.17Q19 22 19 20.83V14.37Q19 13 20.17 13.72Z'],
    'M6 19.75V12.25Q6 11 7.04 10.31L10.96 7.69Q12 7 13.04 7.69L16.96 10.31Q18 11 18 12.25V19.75Q18 21 16.75 21H7.25Q6 21 6 19.75Z'),
  property('mosque','islam worship dome minaret masjid kubah ibadah islam menara',
    dome+'M6 21V13.25Q6 12 7.25 12H16.75Q18 12 18 13.25V21M3 7V19.75Q3 21 4.25 21H19.75Q21 21 21 19.75V7M2 10H4M20 10H22'+arch,
    ['M5.06 9.9Q4.16 6.2 10.94 2.33Q12 1.75 13.06 2.33Q19.84 6.2 18.94 9.9Q18.5 11 17.25 11H6.75Q5.5 11 5.06 9.9Z','M6.25 12.5H17.75Q19 12.5 19 13.75V20.75Q19 22 17.75 22H6.25Q5 22 5 20.75V13.75Q5 12.5 6.25 12.5Z'+entry,v(3,6,16,2.5),v(21,6,16,2.5),h(1,10,4),h(19,10,4)],dome),
  property('hotel','lodging resort stay room penginapan kamar menginap',
    buildingPlate+'M9 6V12M15 6V12M9 9H15M9 21V17.25Q9 16 10.25 16H13.75Q15 16 15 17.25V21'+ground,
    [r(3,2,18,20,3.75)+'M8.72 5H9.28Q10 5 10 5.72V6.92Q10 8 11.08 8H12.92Q14 8 14 6.92V5.72Q14 5 14.72 5H15.28Q16 5 16 5.72V12.28Q16 13 15.28 13H14.72Q14 13 14 12.28V11.08Q14 10 12.92 10H11.08Q10 10 10 11.08V12.28Q10 13 9.28 13H8.72Q8 13 8 12.28V5.72Q8 5 8.72 5ZM10.25 15H13.75Q15 15 15 16.25V20.75Q15 22 13.75 22H10.25Q9 22 9 20.75V16.25Q9 15 10.25 15Z',base],r(9,16,6,5)),
  property('construction-crane','construction site lifting building derek pembangunan konstruksi proyek',
    'M5 21V9.25Q5 8 6.25 8H7.75Q9 8 9 9.25V21M2 21H12M2 6.92V6.08Q2 5 3.08 5H19.92Q21 5 21 6.08V6.92Q21 8 19.92 8H3.08Q2 8 2 6.92ZM5 5L8 2.75Q9 2 10.15 2.49L16 5M18 8V13M18 13A2.5 2.5 0 1 1 15.5 15.5M5 10L8.12 13.12Q9 14 8.12 14.88L5 18',
    [r(1.5,4.5,21,4,1.625),v(7,7,15,4),h(1.5,21,11),bar(4,5,9,2),bar(9,2,16,5),v(18,7,7),'M18 12A3.5 3.5 0 1 1 14.5 15.5H16.5A1.5 1.5 0 1 0 18 14Z'],
    r(2,5,19,3)+r(5,8,4,13)+'M10.25 8H16.6Q18 8 17.01 8.99L9.99 16.01Q9 17 9 15.6V9.25Q9 8 10.25 8Z'),
  property('floor-plan','blueprint room layout denah ruangan arsitektur bangunan',
    roomFrame+'M11 2.9V12M2.9 12H14M18 12H21.1M15 21.1V16',
    roomFill+panel(4.5,4.5,5.5,6.5,3.65,1.625,1.625,1.625)+
      'M12 6.125Q12 4.5 13.625 4.5H15.85A3.65 3.65 0 0 1 19.5 8.15V10Q19.5 11 18.5 11H18A1 1 0 0 0 18 13H18.5Q19.5 13 19.5 14V15.85A3.65 3.65 0 0 1 16.8 19.374Q16 19.59 16 18.75V16A1 1 0 0 0 14 16V18.5Q14 19.5 13 19.5H8.15A3.65 3.65 0 0 1 4.5 15.85V14.625Q4.5 13 6.125 13H14A1 1 0 0 0 14 11H13Q12 11 12 10Z',
    roomFill),
  property('gate','entrance courtyard wrought iron gerbang halaman pagar pintu masuk',
    'M3 21V5M21 5V21M3 9Q12 1.27 21 9M3 18H21M12 5.14V18M7.5 6.1V18M16.5 6.1V18',
    [v(3,4,18,3),v(21,4,18,3),'M3 9Q12 0.16 21 9V17.75Q21 19 19.75 19H4.25Q3 19 3 17.75Z'+row([7,12,17],x=>v(x,9,8,2))], 'M3 9Q12 1.27 21 9V16.75Q21 18 19.75 18H4.25Q3 18 3 16.75Z'),
  property('elevator','lift up down building floor naik turun gedung lantai',
    roomFrame+'M8.5 16V8.39M6 10.5L7.72 8.78Q8.5 8 9.28 8.78L11 10.5M15.5 8V15.61M13 13.5L14.72 15.22Q15.5 16 16.28 15.22L18 13.5',
    roomFill+'M7.5 16.28V11.51Q7.5 11 7.14 11.36L6.86 11.64Q6.5 12 6.14 11.64L5.54 11.04Q5 10.5 5.54 9.96L7.62 7.88Q8.5 7 9.38 7.88L11.46 9.96Q12 10.5 11.46 11.04L10.86 11.64Q10.5 12 10.14 11.64L9.86 11.36Q9.5 11 9.5 11.51V16.28Q9.5 17 8.78 17H8.22Q7.5 17 7.5 16.28ZM15.22 7H15.78Q16.5 7 16.5 7.72V12.49Q16.5 13 16.86 12.64L17.14 12.36Q17.5 12 17.86 12.36L18.46 12.96Q19 13.5 18.46 14.04L16.38 16.12Q15.5 17 14.62 16.12L12.54 14.04Q12 13.5 12.54 12.96L13.14 12.36Q13.5 12 13.86 12.36L14.14 12.64Q14.5 13 14.5 12.49V7.72Q14.5 7 15.22 7Z',scale),
  property('door-closed','front entrance closed room pintu tertutup kamar masuk',
    'M5 19.82V5.95Q5 3 7.95 3H16.05Q19 3 19 5.95V19.82Q19 21 17.75 21H6.25Q5 21 5 19.82ZM8.5 12H10.5'+ground,
    [r(4,2,16,20,3.25)+h(7,12,5),base],r(5,3,14,18,3.25)),
  property('doorbell','intercom button entrance ring bel rumah pintu tombol',
    bellBox+c(12,14,3.25)+'M10.5 6.5H13.5',
    [r(5,2,14,20,5.25)+c(12,14,4.25)+h(9.5,6.5,5),c(12,14,2.25)],c(12,14,3.25)),
  property('mailbox','post letter mail kotak surat pos halaman',mailbox+'M16 10V3H20M5.75 9.75H8.25',
    ['M1.75 13V9.5A5.25 5.25 0 0 1 12.25 9.5V17Q1.75 17 1.75 13Z'+h(4.5,9.75,5),
      'M14 10A2.25 2.25 0 0 0 18.5 10V4.4Q22.25 5.25 22.25 9.5V13Q22.25 16.5 14 17Z',
      v(12,16,6,3),v(16,2,9),h(15,3,6)],
    'M7 5.25H17A4.25 4.25 0 0 1 21.25 9.5V13Q21.25 15 19 15.25Q16 16 11.25 16V9.5A4.25 4.25 0 0 0 7 5.25Z'),
  property('table-lamp','bedside lamp light office study lampu meja belajar tidur',
    lampShade+'M9.5 13.04V16Q5.5 21.26 12 21Q18.5 21.26 14.5 16V13.04M18 12.21V16',
    ['M3.48 10.69L6.07 3.67Q6.5 2.5 7.75 2.5H16.25Q17.5 2.5 17.93 3.67L20.52 10.69Q21 12 19.6 12H4.4Q3 12 3.48 10.69Z','M9.9 13.5H14.1Q15 13.5 15 14.4V16Q19.58 22.32 12 22Q4.42 22.32 9 16V14.4Q9 13.5 9.9 13.5Z',v(18,11,6)],lampShade),
  property('pendant-light','hanging ceiling lamp interior lampu gantung plafon',
    'M12 2V6.5M3 13.25A9 6.75 0 0 1 21 13.25Q12 15.75 3 13.25ZM9 14.36V15A3 3 0 0 0 15 15V14.36M12 21V21.5M5 19L4 20M19 19L20 20',
    [v(12,1,8),'M2 13.5A10 8 0 0 1 22 13.5Q12 16 2 13.5Z','M9 16.5A3 2.5 0 0 0 15 16.5Z',bar(4,20,5,19),bar(19,19,20,20)],'M3 13.25A9 6.75 0 0 1 21 13.25Q12 15.75 3 13.25Z'),
  property('ceiling-fan','ventilation ceiling fan lamp kipas angin gantung plafon',
    blade+'M12 4V9M9 4H15M9 12A3 3 0 0 1 15 12V14A3 3 0 0 1 9 14ZM12 17V21',
    [blade,v(12,3,9,2.5),h(8,4,8),c(12,13,3.5),v(12,16,6)],blade+r(9,9,6,8,3)),
  property('air-conditioner','cooling ventilation ac pendingin udara suhu ruangan',
    r(2.5,4,19,10,2.875)+'M6 14V11.25Q6 10 7.25 10H16.75Q18 10 18 11.25V14M6 7H9M8 17Q8 20 5 20M12 17V21M16 17Q16 20 19 20',
    [r(2,3.5,20,11,3.75)+h(5,7,5)+r(5,10,14,2.5,1),'M7.72 16.5H8.28Q9 16.5 8.97 17.19Q8.68 21 5 21A1 1 0 0 1 5 19Q6.71 19 6.96 17.17Q7 16.5 7.72 16.5ZM15.72 16.5H16.28Q17 16.5 17.04 17.17Q17.29 19 19 19A1 1 0 0 1 19 21Q15.32 21 15.03 17.19Q15 16.5 15.72 16.5Z',v(12,16,6)],r(6,10,12,4)),
  property('radiator','heater heating warm room pemanas ruangan hangat',
    heater+'M4.5 19.5V21M19.5 19.5V21M2.75 8H2M21.25 8H22',
    [heater,v(4.5,18,4),v(19.5,18,4),h(1,8,4),h(19,8,4)],heater),
  property('cooktop','stove gas burner kitchen kompor gas dapur tungku',
    roomFrame+c(8.625,8.625,2.35)+c(15.375,15.375,2.35)+c(8.125,15.875,1.8)+c(15.875,8.125,1.8),
    roomFill+c(8.625,8.625,3.25)+c(15.375,15.375,3.25)+c(8.125,15.875,2.25)+c(15.875,8.125,2.25),roomFill),
  property('oven','kitchen baking stove appliance oven pemanggang kue dapur',
    oven+'M3.5 9H20.5M8 12H16'+r(7,15,10,3,1),
    r(3,2,18,20,4.75)+c(7,6,1.375)+c(12,6,1.375)+c(17,6,1.375)+h(6,11,12)+r(6,14,12,5,2.125),
    'M3.5 9V7.25A4.25 4.25 0 0 1 7.75 3H16.25A4.25 4.25 0 0 1 20.5 7.25V9Z'+r(7,15,10,3,1),row([7,12,17],x=>c(x,6,1.125))),
  property('microwave','kitchen appliance reheating oven gelombang mikro pemanas makanan dapur',
    r(2.5,5,19,14,3.75)+r(5.5,8.5,9,7,2.375)+'M5 18.79V21M19 18.79V21',
    [r(1.5,4,21,16,4.25)+r(5,8,10,8,2.375)+c(18.5,10,1.375)+c(18.5,14,1.375),v(5,18,4),v(19,18,4)],
    r(5.5,8.5,9,7,2.375),c(18,10,1.125)+c(18,14,1.125)),
  property('shower','showerhead bathroom bath mandi pancuran air kamar mandi',
    head+'M3 21V6.95Q3 2.5 7.45 2.5H11Q13 2.5 13.46 3.89M11 13V15M15.5 13V15M20 13V15M13 18V20M18 18V20',
    ['M2 21.32V6.95Q2 1.5 7.45 1.5H11Q13.7 1.5 14.78 4.34Q15 5 14.28 5H13.57Q13 5 12.79 4.51Q12.23 3.5 11 3.5H7.45Q4 3.5 4 6.95V21.32Q4 22 3.28 22H2.72Q2 22 2 21.32Z','M9 10A6.5 6.5 0 0 1 22 10Z',row([11,15.5,20],x=>v(x,12,4)),row([13,18],x=>v(x,17.5,4))],head),
  property('toilet','bathroom wc restroom lavatory jamban kloset kamar kecil',
    'M4 12V4.25Q4 3 5.25 3H8.75Q10 3 10 4.25V12M3 12H19.75Q21 12 20.69 13.17Q19.55 16.62 16.07 17.73Q15 18 15.36 19.08L15.64 19.92Q16 21 14.86 21H8.25Q7 21 7.3 19.79L7.7 18.21Q8 17 6.88 16.63Q4 15.39 4 12ZM6.5 6H7.5',
    [r(3,2,8,9,2.375)+h(5,5.5,4),'M3.25 12H20.75Q22 12 21.69 13.17Q20.57 16.57 17.17 17.69Q16 18 16.3 19.21L16.7 20.79Q17 22 15.75 22H7.25Q6 22 6.3 20.79L6.7 19.21Q7 18 5.86 17.6Q3.28 16.44 2.29 13.17Q2 12 3.25 12Z'],'M4 12H19.75Q21 12 20.69 13.17Q19.55 16.62 16.07 17.73Q12 18.9 6.88 16.63Q4 15.39 4 12Z'),
  property('sink','bathroom wash faucet water tap wastafel keran air cuci tangan',
    basin+'M9 17V19.75Q9 21 10.25 21H13.75Q15 21 15 19.75V17M12 12.67V5Q12 2.5 14.5 2.5Q17 2.5 17 5V6M7 8H12',
    ['M3.25 10H20.75Q22 10 21.81 11.19Q20.53 18 15 18H9Q3.47 18 2.19 11.19Q2 10 3.25 10Z',r(8,17,8,5,1.125),'M11 9.28V5A3.5 3.5 0 0 1 18 5V6H16V5A1.5 1.5 0 0 0 13 5V9.28Q13 10 12.28 10H11.72Q11 10 11 9.28Z',h(6,7.5,7)],basin),
  property('mirror','oval glass reflection vanity cermin kaca rias pantulan',
    mirror+'M9 12L13.5 7.5M11.5 16L15 12.5',
    r(4,2,16,20,8)+bar(8.5,12,13.5,7)+bar(11.5,16.5,15.5,12.5),mirror),
  property('dresser','drawers cabinet furniture laci lemari perabot penyimpanan',
    drawer+feet+'M2.9 11H21.1M10 7.5H14M10 14.5H14',
    [panel(2,3,20,7.25,4.65,4.65,2.5,2.5)+h(9,6.5,6),panel(2,11.75,20,7.25,2.5,2.5,4.65,4.65)+h(9,15.5,6),legs],
    panel(2,3,20,16,4.65)),
  property('stool','seat chair furniture wooden kursi bangku kayu perabot',
    r(3,4,18,5,2.5)+'M7 9L4 21M17 9L20 21M5.5 15H18.5',
    [r(2,3,20,6.5,3.125),bar(7,8,4,21,2.75),bar(17,8,20,21,2.75),h(5,15,14)],r(3,4,18,5,2.5)),
];

// Board games, training and sports equipment.
const chessFoot = r(4.5,17.5,15,3.5,1.5);
const chessNeck = 'M9.75 11H14.25Q15.5 11 15.78 12.22L16.72 16.28Q17 17.5 15.75 17.5H8.25Q7 17.5 7.28 16.28L8.22 12.22Q8.5 11 9.75 11Z';
const pedestal = r(3.5,18.5,17,3.5,1.5);
const chess = (piece,words,top,body,tone,ink='') =>
  sport('chess-'+piece,'chess board game piece bidak catur permainan '+words,top+chessFoot,[...body,pedestal],tone,ink);
const king = 'M7.84 9.94L6.74 8.19Q6 7 7.4 7H16.6Q18 7 17.26 8.19L16.16 9.94Q15.5 11 14.25 11H9.75Q8.5 11 7.84 9.94Z';
const queen = 'M7.44 9.88L5.71 6.65Q4.75 4.75 6.61 5.84L8.41 6.89Q9.5 7.5 10.06 6.38L11.37 3.75Q12 2.5 12.63 3.75L13.94 6.38Q14.5 7.5 15.59 6.89L17.39 5.84Q19.25 4.75 18.29 6.65L16.56 9.88Q16 11 14.75 11H9.25Q8 11 7.44 9.88Z';
const bishop = 'M8.5 11Q6.19 8.23 11.13 3.33Q12 2.5 12.87 3.33Q17.81 8.23 15.5 11Z';
const knight = 'M6.85 16.39L10.15 12.11Q11 11 9.7 11.52L7.16 12.54Q6 13 5.2 12.04L4.3 10.96Q3.5 10 4.49 9.24L9.23 5.59Q10 5 9.64 4.1L9.36 3.4Q9 2.5 9.94 2.57Q19.47 3.59 18.15 16.29Q18 17.5 16.75 17.5H7.4Q6 17.5 6.85 16.39Z';
const rook = 'M6.46 9.92L5.5 8V3.9Q5.5 3 6.4 3H7.1Q8 3 8 3.9V5.01Q8 6 8.99 6H9.76Q10.75 6 10.75 5.01V3.9Q10.75 3 11.65 3H12.35Q13.25 3 13.25 3.9V5.01Q13.25 6 14.24 6H15.01Q16 6 16 5.01V3.9Q16 3 16.9 3H17.6Q18.5 3 18.5 3.9V8L17.54 9.92Q17 11 15.79 11H8.21Q7 11 6.46 9.92Z';
const die = row([7.5,16.5],x=>c(x,7.5,1.75)+c(x,16.5,1.75))+c(12,12,1.75);
const net = 'M20 4C16.68 0.69 12.31 1.69 9 5C4.63 9.37 5.79 12.79 8 15C11.31 18.32 15.69 16.32 19 13Q24.47 7.95 20 4Z';
const bat = 'M7.78 16.78L7.22 16.22Q6.5 15.5 7.11 14.68L15 4Q18.03 0.16 20.5 3.5Q23.84 5.97 20 9L9.32 16.89Q8.5 17.5 7.78 16.78Z';
const shoe = 'M4.02 8.74Q6.39 9.88 9.31 5.97Q10 5 10.88 5.88L15 10Q17 12 20 12.5Q21.5 13 21.5 16V17.92Q21.5 19 20.42 19H3.75Q2.5 19 2.5 17.75V12L2.83 9.39Q3 8 4.02 8.74Z';
const bellWeight = 'M6 21C0.66 14.6 4.48 8 12 8C19.52 8 23.34 14.6 18 21Q12 22.27 6 21Z';
const rope = 'M7 12V8A5 5 0 0 1 17 8V12M7 12Q2.74 12.84 4.36 17M17 12Q21.26 12.84 19.64 17';
const mat = 'M12.75 10V16.75Q12.75 18 11.5 18H4.25Q3 18 3 16.75V7.25Q3 6 4.25 6H15.56'+c(17,10,4.25);
const board = 'M4.03 18.77C4.51 8.94 10.84 3 20.27 2.53Q21.5 2.5 21.47 3.73C21 13.16 15.06 19.49 5.23 19.97Q4 20 4.03 18.77Z';
const goggles = 'M3.75 9H8Q10.5 9 10.5 12V13A4 4 0 0 1 2.5 13V10.25Q2.5 9 3.75 9ZM20.25 9H16Q13.5 9 13.5 12V13A4 4 0 0 0 21.5 13V10.25Q21.5 9 20.25 9Z';
const skiPair = 'M3.25 18.5L7.5 5Q8.5 2.25 11 2.5Q12.75 2.5 12 4.5L7.5 20Q7 21.75 5.5 21.25L4 20.75Q2.75 20.25 3.25 18.5ZM11.5 18.5L15.75 5Q16.75 2.25 19.25 2.5Q21 2.5 20.25 4.5L15.75 20Q15.25 21.75 13.75 21.25L12.25 20.75Q11 20.25 11.5 18.5Z';
const stick = 'M20.48 4.3L15 18Q14.11 21.16 11 21H4Q2.5 21 2.5 18.5Q2.5 16 4 16H9.75Q11 16 11.49 14.85L16.01 4.15Q16.5 3 17.75 3H19.6Q21 3 20.48 4.3Z';
const laces = 'M8.15 14.65L9.3 13.5L8.4 12.6A.85 .85 0 0 1 9.6 11.4L10.5 12.3L12.3 10.5L11.4 9.6A.85 .85 0 0 1 12.6 8.4L13.5 9.3L14.65 8.15A.85 .85 0 0 1 15.85 9.35L14.7 10.5L15.6 11.4A.85 .85 0 0 1 14.4 12.6L13.5 11.7L11.7 13.5L12.6 14.4A.85 .85 0 0 1 11.4 15.6L10.5 14.7L9.35 15.85A.85 .85 0 0 1 8.15 14.65Z';
const rugby = 'M3.5 20.5C-0.17 9.5 9.5 -0.17 20.5 3.5C24.17 14.5 14.5 24.17 3.5 20.5Z';
const goal = 'M3 17.75V7.25Q3 6 4.25 6H16.75Q18 6 18 7.25V17.75Q18 19 16.75 19H4.25Q3 19 3 17.75ZM17.69 6.31L21.5 10V17.75Q21.5 19 20.25 19H16.75';
const score = r(2.5,5,19,14,3.25);
// Fixed digits keep the zero open at the widest stroke.
const scoreOne = 'M5.4 9.55L7 8.45Q8.5 7.5 8.5 9.25V15Q8.5 16 7.6 16Q6.7 16 6.7 15V10.8L6.3 11.1Q5.45 11.6 5 10.8Q4.6 10.05 5.4 9.55Z';
const scoreZero = r(14.5,8,5,8,2.5) + v(17,9.75,4.5,1.5);
const arena = 'M3.56 8.37Q12 3.63 20.44 8.37Q21.5 9 21.17 10.2L19 18Q12 22.42 5 18L2.83 10.2Q2.5 9 3.56 8.37Z';
const finish = 'M5.25 3H19.75Q21 3 21 4.25V13.75Q21 15 19.75 15H5.25Q4 15 4 13.75V4.25Q4 3 5.25 3Z';
const podium = 'M3 19.75V14.25Q3 13 4.25 13H7.75Q9 13 9 11.75V10.25Q9 9 10.25 9H13.75Q15 9 15 10.25V14.75Q15 16 16.25 16H19.75Q21 16 21 17.25V19.75Q21 21 19.75 21H4.25Q3 21 3 19.75Z';
const race = r(2.5,4.5,19,15,7.5);
const games = [
  chess('king','king raja',king+chessNeck+'M12 2V7M10 4H14',
    [king,v(12,1,7),h(9,4,6),'M9.25 12.5H14.75Q16 12.5 16.4 13.69L17.06 15.67Q17.5 17 16.1 17H7.9Q6.5 17 6.94 15.67L7.6 13.69Q8 12.5 9.25 12.5Z'],king),
  chess('queen','queen ratu menteri',queen+chessNeck,
    [queen,'M9.25 12.5H14.75Q16 12.5 16.4 13.69L17.06 15.67Q17.5 17 16.1 17H7.9Q6.5 17 6.94 15.67L7.6 13.69Q8 12.5 9.25 12.5Z'],queen),
  chess('bishop','bishop gajah peluncur',bishop+chessNeck+'M14.66 5.34L12 8',
    ['M8 11Q5.17 8.17 11.26 2.65Q12 2 12.72 2.72L13.28 3.28Q14 4 13.28 4.72L11 7Q10.5 9 12.5 8.5L14.16 6.67Q15 5.75 15.71 6.68Q17.49 9.29 16 11Z','M9.25 12.5H14.75Q16 12.5 16.4 13.69L17.06 15.67Q17.5 17 16.1 17H7.9Q6.5 17 6.94 15.67L7.6 13.69Q8 12.5 9.25 12.5Z'],bishop),
  chess('knight','horse kuda',knight,[knight+c(11,7,1.5)],knight,c(11,7,1.125)),
  chess('rook','castle benteng',rook+'M8 11L7 17.5M16 11L17 17.5',
    [rook,'M8.75 12.5H15.25Q16.5 12.5 16.77 13.72L17.23 15.78Q17.5 17 16.25 17H7.75Q6.5 17 6.77 15.78L7.23 13.72Q7.5 12.5 8.75 12.5Z'],rook),
  chess('pawn','pawn pion prajurit',c(12,6.5,4.25)+'M9.91 10.2L7 17.5M14.09 10.2L17 17.5',
    [c(12,6.5,4.75),'M10.5 10H13.5Q14.75 10 15.21 11.16L16.99 15.7Q17.5 17 16.1 17H7.9Q6.5 17 7.01 15.7L8.79 11.16Q9.25 10 10.5 10Z'],c(12,6.5,4.25)),
  sport('dice','game chance random roll board dadu permainan acak angka lima',
    scale,r(2,2,20,20,5.25)+die,scale,die),
  sport('chessboard','chess checkers board game papan catur permainan petak',
    r(3,3,18,18,2.75)+'M9 3V21M15 3V21M3 9H21M3 15H21',
    r(2,2,20,20,3.25)+r(9,4,6,5)+r(4,9,5,6)+r(15,9,5,6)+r(9,15,6,5),
    'M3 9V5.75A2.75 2.75 0 0 1 5.75 3H9V9ZM15 3H18.25A2.75 2.75 0 0 1 21 5.75V9H15Z'+r(9,9,6,6)+
      'M3 15H9V21H5.75A2.75 2.75 0 0 1 3 18.25ZM15 15H21V18.25A2.75 2.75 0 0 1 18.25 21H15Z'),
  sport('billiards','pool ball eight snooker biliar bola delapan',
    circle+c(12,9.5,2.75)+c(12,14.5,2.75),
    [c(12,12,10.5)+'M12 5.5C15.12 5.5 16.65 8.28 15.25 11.01Q14.6 12 15.25 12.99C16.65 15.72 15.12 18.5 12 18.5C8.88 18.5 7.35 15.72 8.75 12.99Q9.4 12 8.86 10.96Q6.54 5.95 12 5.5Z',c(12,9.5,1.625),c(12,14.5,1.625)],circle),
  sport('baseball-bat','baseball softball bat stick pemukul kasti bisbol tongkat',
    bat+'M7.5 16.5L4 20M2.5 18.5L5.5 21.5M12.24 7.74L16.26 11.76',
    [bat,bar(7.5,16.5,4,20,2.25),bar(2,18,6,22)],bat),
  sport('tennis-racket','tennis court strings net sport raket tenis lapangan',
    net+'M8 15L3 20M2 19L4 21M9 9H18M13.5 5.5V13',
    ['M20.5 3.5C16.63 -0.37 11.87 1.13 8 5C3.63 9.37 4.74 12.74 7.5 15.5C11.37 19.37 15.63 17.87 19.5 14Q25.52 7.92 20.5 3.5Z'+'M18.5 5.5C15.74 2.74 12.21 4.79 10 7C7.79 9.21 7.29 11.84 9.5 13.5C11.71 15.16 14.74 15.31 17.5 12Q21.32 7.92 18.5 5.5Z',bar(8,15,3,20,3.25),h(7,9,13,1.5),v(13.5,4,11,1.5)],net),
  sport('running-shoe','sneaker run jogging trainer shoe sepatu lari olahraga kets',
    shoe+'M2.5 16H21.5M10 10L12 7M13.5 12L15 10',
    shoe+h(4.5,16,15)+bar(9,10.5,10.5,8.5)+bar(12.25,13,13.5,11.25),shoe),
  sport('kettlebell','strength fitness workout kettlebell gym beban latihan angkat besi',
    bellWeight+'M7 9.21V7A5 5 0 0 1 17 7V9.21M10 14H14',
    [bellWeight+h(9,14,6),'M6 8.28V7A6 6 0 0 1 18 7V8.28Q18 9 17.28 9H15.72Q15 9 15 8.28V7A3 3 0 0 0 9 7V8.28Q9 9 8.28 9H6.72Q6 9 6 8.28Z'],bellWeight),
  sport('barbell','weights strength gym training angkat besi barbel beban latihan',
    r(5,4,3.5,16,1.75)+r(15.5,4,3.5,16,1.75)+'M8.5 12H15.5M2.5 8V16M21.5 8V16',
    [v(6.75,3,18,4.5),v(17.25,3,18,4.5),h(5,12,14,2.5),v(2,7,10),v(22,7,10)],
    r(5,4,3.5,16,1.5)+r(15.5,4,3.5,16,1.5)),
  sport('gym-bench','bench press strength weights bangku beban latihan angkat besi',
    'M3 7H21M5 4V10M19 4V10M8 7V21M16 7V21M5 21H19'+r(5,13,14,4,2),
    [h(2,7,20),v(4.5,3,8,3),v(19.5,3,8,3),v(8,7,15),v(16,7,15),h(4,21,16),r(4,13,16,4,2)],r(5,13,14,4,2)),
  sport('jump-rope','skipping cardio fitness exercise lompat tali olahraga latihan',
    rope+'M4.72 17.72L7.28 20.28Q8 21 8.72 20.28L9.28 19.72Q10 19 9.28 18.28L6.72 15.72Q6 15 5.28 15.72L4.72 16.28Q4 17 4.72 17.72ZM19.28 17.72L16.72 20.28Q16 21 15.28 20.28L14.72 19.72Q14 19 14.72 18.28L17.28 15.72Q18 15 18.72 15.72L19.28 16.28Q20 17 19.28 17.72Z',
    ['M2.85 16.24Q2.45 13.26 5.11 11.51Q6 11 6 9.92V8A6 6 0 0 1 18 8V9.92Q18 11 18.89 11.51Q21.55 13.26 21.15 16.24Q21 17 20.28 16.64L19.64 16.32Q19 16 18.9 15.31Q18.56 14.15 16.98 13.39Q16 13 16 11.86V8A4 4 0 0 0 8 8V11.86Q8 13 7.02 13.39Q5.44 14.15 5.1 15.31Q5 16 4.36 16.32L3.72 16.64Q3 17 2.85 16.24Z',bar(5,16,9,20,4),bar(19,16,15,20,4)],
    'M7 10.75V8A5 5 0 0 1 17 8V10.75Q17 12 15.75 12H8.25Q7 12 7 10.75ZM4.72 17.72L7.28 20.28Q8 21 8.72 20.28L9.28 19.72Q10 19 9.28 18.28L6.72 15.72Q6 15 5.28 15.72L4.72 16.28Q4 17 4.72 17.72ZM19.28 17.72L16.72 20.28Q16 21 15.28 20.28L14.72 19.72Q14 19 14.72 18.28L17.28 15.72Q18 15 18.72 15.72L19.28 16.28Q20 17 19.28 17.72Z'),
  sport('yoga-mat','fitness exercise roll stretch matras yoga gulung latihan peregangan',
    mat+'M7 6V18',
    ['M3.25 5H11.98Q13 5 12.34 5.75Q11 7.54 11 10V17.75Q11 19 9.75 19H3.25Q2 19 2 17.75V6.25Q2 5 3.25 5Z'+v(6,7,10),ring(17,10,5,3)],r(3,6,4,12),c(17,10,1.375)),
  sport('weight-plate','gym barbell plate fitness strength piringan beban angkat besi',
    circle+c(12,12,2.75)+'M7 8Q12 2.47 17 8M7 16Q12 21.52 17 16',
    c(12,12,10.5)+c(12,12,2.75)+'M6.52 7.46Q12 2.04 17.48 7.46Q18 8 17.46 8.54L17.04 8.96Q16.5 9.5 15.96 8.99Q12 5.51 8.04 8.99Q7.5 9.5 6.96 8.96L6.54 8.54Q6 8 6.52 7.46ZM6.52 16.54Q12 21.96 17.48 16.54Q18 16 17.46 15.46L17.04 15.04Q16.5 14.5 15.96 15.01Q12 18.49 8.04 15.01Q7.5 14.5 6.96 15.04L6.54 15.46Q6 16 6.52 16.54Z',ring(12,12,9.5,7)),
  sport('surfboard','surf wave sea beach water papan selancar ombak pantai',
    board+'M4.32 19.68L21.18 2.82M4.81 13.94L10.06 19.19M13.94 3.84L20.16 10.06',
    ['M3.04 17.63Q3.74 4.49 18.14 1.73Q19.5 1.5 18.54 2.52L3.96 17.98Q3 19 3.04 17.63ZM6.37 20.96Q19.53 20.24 22.28 5.36Q22.5 4 21.5 4.98L6 20.02Q5 21 6.37 20.96Z'],
    'M4.04 18.62C4.57 8.93 10.82 3.06 20.12 2.54Q21.5 2.5 20.51 3.49L4.99 19.01Q4 20 4.04 18.62Z'),
  sport('swim-goggles','swimming gear pool goggles kacamata renang kolam',
    goggles+'M10.5 12H13.5M2.81 9.31L5 5.5H19L21.19 9.31M6 12H7M17 12H18',
    [goggles+h(4.5,12.5,4)+h(15.5,12.5,4),h(10,12,4),h(4,5,16),bar(2.75,9,5,5),bar(21.25,9,19,5)],goggles),
  sport('skis','winter snow downhill skis papan ski salju musim dingin',
    skiPair+'M5.36 11.8L9.48 13.15M13.61 11.8L17.73 13.15',
    ['M6.07 9.28L7 5Q7.88 1.49 11.83 1.83Q13 2 12.67 3.21L10.58 10.79Q10.25 12 9.07 11.6L6.98 10.9Q5.8 10.5 6.07 9.28ZM6.39 12.89L8.56 13.61Q9.75 14 9.34 15.18L7.41 20.82Q7 22 5.82 21.58L3.93 20.92Q2.75 20.5 3.12 19.3L4.83 13.7Q5.2 12.5 6.39 12.89ZM14.07 9.28L15 5Q15.88 1.49 19.83 1.83Q21 2 20.67 3.21L18.58 10.79Q18.25 12 17.07 11.6L14.98 10.9Q13.8 10.5 14.07 9.28ZM14.39 12.89L16.56 13.61Q17.75 14 17.34 15.18L15.41 20.82Q15 22 13.82 21.58L11.93 20.92Q10.75 20.5 11.12 19.3L12.83 13.7Q13.2 12.5 14.39 12.89Z'],skiPair),
  sport('hockey-stick','ice hockey puck stick tongkat hoki es keping',
    stick+'M7 16V21M14.81 7H19.4'+r(3,9,6,3,1.5),
    [stick,r(2,8,8,4,2)],stick),
  sport('american-football','football rugby ball sport bola rugbi amerika',
    rugby+'M9 15L15 9M9 12L12 15M12 9L15 12M2.74 14.74L9.26 21.26M14.74 2.74L21.26 9.26',
    [rugby+laces+bar(4.5,15,9,19.5)+bar(15,4.5,19.5,9)],rugby),
  sport('goal','net goal football soccer field jaring gawang sepak bola lapangan',
    goal+'M3 10H18M3 14.5H18M8 6V19M13 6V19',
    [r(2,5,17,15,2.75)+row([4,9,14],x=>r(x,7,3,4,.5)+r(x,13,3,5,.5)),'M18.87 6.09L22 10V18.75Q22 20 20.75 20H19.25Q18 20 18 18.75V6.4Q18 5 18.87 6.09Z'],r(3,6,15,13)),
  sport('scoreboard','game score match result papan skor nilai pertandingan',
    score+'M12 5V19M7 3V5M17 3V5',
    [panel(1.6,4.1,9.4,15.8,4.15,2.875,2.875,4.15)+scoreOne,
      panel(13,4.1,9.4,15.8,2.875,4.15,4.15,2.875)+scoreZero,v(7,2.1,4),v(17,2.1,4)],
    panel(1.6,4.1,20.8,15.8,4.15),scoreOne+scoreZero),
  sport('stadium','sports arena field match stadion arena lapangan pertandingan',
    arena+'M2.84 9.2Q12 15.43 21.16 9.2M5 7.64V4.08Q5 3 6.08 3H8M19 7.64V4.08Q19 3 17.92 3H16M9 11.98L10 20.03M15 11.98L14 20.03',
    [arena+'M6.29 8.5Q12 6.5 17.71 8.5Q19 9 17.71 9.5Q12 11.5 6.29 9.5Q5 9 6.29 8.5Z'+bar(9,13.5,9.5,17.5,1.5)+bar(15,13.5,14.5,17.5,1.5),v(5,2,6),v(19,2,6),h(4,3,5),h(15,3,5)],
    'M3.68 9.7Q12 14.3 20.32 9.7Q21.5 9 21.13 10.35L19 18Q12 22.42 5 18L2.87 10.35Q2.5 9 3.68 9.7Z'),
  sport('finish-flag','race checkered finish line bendera balap finis kotak',
    finish+'M4 13.75V21M4 9H21M9.5 3V15M15.5 3V15',
    [v(3.5,2,20,2.5),r(4,2,18,14,2.25)+r(10,4,5,5)+r(5,9,5,5)+r(15,9,5,5)],
    r(4,3,5.5,6)+r(15.5,3,5.5,6)+r(9.5,9,6,6)),
  sport('podium','rank competition winner first place juara pemenang peringkat lomba',
    podium+'M9 11.75V21M15 14.75V21M10.5 4L11.46 3.04Q12 2.5 12 3.26V6',
    [r(2,12,5,10,1.625),r(9,9,6,13,1.625),r(17,15,5,7,1.625),bar(10,4.5,12,2.5),v(12,1.5,5.5)],r(9,9,6,12)),
  sport('boxing-ring','boxing arena fight ropes arena tinju tali pertandingan',
    'M3 6L12 3L21 6L12 10ZM3 11L12 15L21 11M3 16L10.91 20.39Q12 21 13.09 20.39L21 16M3 5V16M12 10V20.69M21 5V16',
    ['M3.16 5.54L12 2L20.84 5.54Q22 6 22 7.25V15.75Q22 17 20.88 17.56L12 22L3.12 17.56Q2 17 2 15.75V7.25Q2 6 3.16 5.54ZM7.29 5.96L12 4L16.71 5.96Q18 6.5 16.71 7.04L12 9L7.29 7.04Q6 6.5 7.29 5.96ZM4.99 8.43L10.01 10.57Q11 11 11 12.08V12.92Q11 14 10.01 13.57L4.99 11.43Q4 11 4 9.92V9.08Q4 8 4.99 8.43ZM19.01 8.43L13.99 10.57Q13 11 13 12.08V12.92Q13 14 13.99 13.57L19.01 11.43Q20 11 20 9.92V9.08Q20 8 19.01 8.43ZM4.99 13.43L10.01 15.57Q11 16 11 17.08V17.92Q11 19 10.01 18.57L4.99 16.43Q4 16 4 14.92V14.08Q4 13 4.99 13.43ZM19.01 13.43L13.99 15.57Q13 16 13 17.08V17.92Q13 19 13.99 18.57L19.01 16.43Q20 16 20 14.92V14.08Q20 13 19.01 13.43Z'],
    'M3 16L12 12L21 16L13.09 20.39Q12 21 10.91 20.39Z'),
  sport('racetrack','track running athletics race circuit lintasan lari atletik balapan',
    race+r(6.5,9,11,6,3)+'M12 4.5V9M15 4.57V9.04',
    [r(1.5,3.5,21,17,8.5)+r(6,9,12,6,3)+r(10,5,2,3,.5)+r(14,5,2,3,.5)],race+r(6.5,9,11,6,3)),
];

// Shopping, orders and fulfilment.
const wishlist = 'M11 16.9C6 12.8 9.75 9 12 11.6C14.25 9 18 12.8 13 16.9Q12 17.75 11 16.9Z';
function shoppingBag(action,words,[glyph,cut]=checks[action]) {
  return shop('shopping-bag-'+action,'shopping bag order belanja tas pesanan '+words,
    ...bagArt(glyph, cut));
}
function cart(action, words,glyph,cut) {
  return shop('cart-'+action,'shopping cart basket belanja keranjang pesanan '+words,
    ...cartArt(glyph, cut));
}
const carton = r(3,3,18,18,4.5);
const tape = 'M9 3V7.5Q12 9.5 15 7.5V3';
function parcel(action,words,[glyph,cut]=checks[action]) {
  return shop('package-'+action,'parcel shipment box order paket kotak kiriman pesanan '+words,
    carton + tape + glyph, r(2,2,20,20,5.5) + 'M9 3.75V7.5Q12 9.5 15 7.5V3.75Z' + cut, tape + 'Z');
}
function bill(action,words,[glyph,cut]=checks[action]) {
  return shop('receipt-'+action,'bill invoice order struk nota tagihan pesanan '+words,
    ...receiptArt(glyph, cut));
}
const basket = 'M3 8.5Q12 11 21 8.5L19.5 17Q19 20 16 20.5Q12 21.3 8 20.5Q5 20 4.5 17Z';
const register = 'M3 15L5.25 10.5Q6 9 8 9H16Q18 9 18.75 10.5L21 15V18Q21 21 18 21H6Q3 21 3 18Z';
const cashDrawer = 'M3 15Q12 16.5 21 15V18Q21 21 18 21H6Q3 21 3 18Z';
const barcode = row([3,7,10,14,17,21], x=>'M'+x+' 4.5V16.5');
const bars = row([2,9,13,20],x=>r(x,3.5,2,14,1))+r(5.5,3.5,1,14,.5)+r(16.5,3.5,1.5,14,.75);
const qr = r(3,3,6.5,6.5,1.625)+r(14.5,3,6.5,6.5,1.625)+r(3,14.5,6.5,6.5,1.625);
const scanCorners = 'M3 8V5.25Q3 4 4.25 4H7M17 4H19.75Q21 4 21 5.25V8M3 16V18.75Q3 20 4.25 20H7M17 20H19.75Q21 20 21 18.75V16';
const openBox = 'M4 12.8V16.5Q4 18 5.5 18.5L10.5 21Q12 21.75 13.5 21L18.5 18.5Q20 18 20 16.5V12.8M4 9L12 6L20 9L12 12Z';
const boxFlaps = 'M4 9L2.75 11Q2 12 3.25 12.5L8.5 14.6Q9.5 15 10.25 14.1L12 12L13.75 14.1Q14.5 15 15.5 14.6L20.75 12.5Q22 12 21.25 11L20 9';
const fastTruck = 'M7 5H12Q16 5 16 9V17H9.75M6.25 17H4M16 9Q19 9 20 11L21.5 13.5V15.5Q21.5 17 20.25 17M16 17H16.75';
const tire = c(8,18.5,2.25)+c(18.5,18.5,2.25);
const dolly = 'M2.75 3H4Q5.5 3 6 5L8.25 15Q8.75 17.25 11 16.5L21 14';
const freight = 'M8.5 9.5Q8 7 10.5 6.5L15 5.25Q17.5 4.5 18.25 7L20 14.25L10 16.75Z';
const crate = r(3,5,8,11,2.5)+r(13,5,8,11,2.5);
const present = 'M10 8C9 1 3 .95 4.5 5.8Q5.5 8 10 8C11 1 17 .95 15.5 5.8Q14.5 8 10 8Z';
const storefront = 'M7 8.75L8 6.6Q8.25 6 9 6H15Q15.75 6 16 6.6L17 8.75Q17.5 9.75 16 9.75V12.25Q16 14 14.25 14H9.75Q8 14 8 12.25V9.75Q6.5 9.75 7 8.75Z';
const shopWindow = 'M10 10Q12 10.75 14 10V12H10Z';
const shopPinFill = 'M9.9 21.2C6.55 18.4 3.6 14.2 3.6 10A8.4 8.4 0 0 1 20.4 10C20.4 14.2 17.45 18.4 14.1 21.2Q12 22.9 9.9 21.2Z';
const shopPin = 'M10.5 20.5C7.5 18 4.5 14 4.5 10A7.5 7.5 0 0 1 19.5 10C19.5 14 16.5 18 13.5 20.5Q12 21.8 10.5 20.5Z';
const glass = 'M6.25 3Q12 4 17.75 3L17.5 8Q17.25 14 12 14Q6.75 14 6.5 8Z';
const label = 'M3 8Q3 5 6 5H13Q15 5 16.25 6.25L20.25 10.5Q21.75 12 20.25 13.5L16.25 17.75Q15 19 13 19H6Q3 19 3 16Z';
const business = [
  shoppingBag('add','new item plus tambah barang baru'),
  shoppingBag('remove','minus take out kurangi hapus barang'),
  shoppingBag('check','success complete confirmed berhasil selesai konfirmasi'),
  shoppingBag('favorite','wishlist saved love daftar keinginan favorit simpan',[wishlist,wishlist]),
  shoppingBag('lock','secure checkout safe aman kunci pembayaran'),
  cart('add','plus item tambah barang','M10.875 11H15.125M13 8.875V13.125',plus(13,11)),
  cart('remove','minus item kurangi barang','M10.5 11H15.5',h(9,11,8)),
  cart('check','success order complete berhasil selesai konfirmasi',
    'M10 11L12 13L16 9','M9.3 11.7Q8.75 9.75 10.7 10.3L12 11.6L15.3 8.3Q17.25 7.75 16.7 9.7L12.7 13.7Q12 14.4 11.3 13.7Z'),
  cart('clear','cancel empty delete kosongkan batal hapus',
    'M11 9L15 13M11 13L15 9','M10.25 9.75A1 1 0 0 1 11.75 8.25L13 9.5L14.25 8.25A1 1 0 0 1 15.75 9.75L14.5 11L15.75 12.25A1 1 0 0 1 14.25 13.75L13 12.5L11.75 13.75A1 1 0 0 1 10.25 12.25L11.5 11Z'),
  parcel('add','new inventory tambah barang stok'),
  parcel('check','delivered verified received diterima terkirim sukses'),
  parcel('return','refund send back retur pengembalian kembali',
    ['M10.5 11L8 13.5L10.5 16M8 13.5H14Q16 13.5 16 16V17',
      'M7.25 13L9.75 10.5A1 1 0 0 1 11.25 12L10.5 12.75H13.5Q17 12.75 17 16.25V17.25A1 1 0 0 1 15 17.25V16.25Q15 14.75 13.5 14.75H10.5L11.25 15.5A1 1 0 0 1 9.75 17L7.25 14.5Q6.5 13.75 7.25 13Z']),
  parcel('cancel','failed delivery rejected batal gagal ditolak',checks.decline),
  bill('check','paid approved lunas berhasil dibayar'),
  bill('cancel','refund rejected void batal pengembalian ditolak',checks.decline),
  shop('shopping-basket','groceries market basket keranjang belanja pasar toko',
    basket + 'M6.5 9.25L10 3M17.5 9.25L14 3M9 13.5V17M15 13.5V17',
    [basket+v(9,12,6.75)+v(15,12,6.75),'M3 7.5Q12 10 21 7.5C22.5 7 23 9 21.5 9.5Q12 12 2.5 9.5C1 9 1.5 7 3 7.5Z',bar(6.5,9.5,10,3),bar(17.5,9.5,14,3)],basket),
  shop('cash-register','checkout sales cashier machine pos mesin kasir pembayaran penjualan',
    register + r(7,3,10,4,1.75) + 'M12 7V9M3 15Q12 16.5 21 15M10 18.5H14',
    [r(6,2,12,5,2),v(12,6,4),'M2 14L4.5 10Q5.5 8.5 7 8.5H17Q18.5 8.5 19.5 10L22 14Q12 15.5 2 14Z'+row([8,12,16],x=>c(x,11.8,1.2)),
      'M2 16Q12 17.5 22 16V18Q22 22 18 22H6Q2 22 2 18Z'+h(9,19.25,6)],
    cashDrawer,row([8,12,16],x=>c(x,12.25,1))),
  shop('barcode','price code inventory scan kode batang harga barang pindai stok',
    barcode+'M3 20H7M11 20H13M17 20H21',
    [bars,h(2,20,6),h(10,20,4),h(16,20,6)],r(3,4.5,4,12,1)+r(10,4.5,4,12,1)+r(17,4.5,4,12,1)),
  shop('qr-code','quick response scan payment kode qr pindai pembayaran qris',
    qr+'M14.5 14.5H16.42Q17.5 14.5 17.5 15.58V16.42Q17.5 17.5 18.58 17.5H21M14.5 19V20.28Q14.5 21 15.22 21H17.5M21 21H21.1M21 14.5V14.6',
    [r(2,2,8,8,2.375)+r(4.5,4.5,3,3,.5)+r(14,2,8,8,2.375)+r(16.5,4.5,3,3,.5)+r(2,14,8,8,2.375)+r(4.5,16.5,3,3,.5),
    'M13.9 13H16.92Q18 13 18 14.08V14.92Q18 16 19.08 16H20.92Q22 16 22 17.08V17.92Q22 19 20.92 19H17.25Q16 19 16 17.75V16.58Q16 15.5 14.92 15.5H13.9Q13 15.5 13 14.6V13.9Q13 13 13.9 13ZM13.72 18H14.28Q15 18 15 18.72V19.28Q15 20 15.72 20H17.28Q18 20 18 20.72V21.28Q18 22 17.28 22H14.25Q13 22 13 20.75V18.72Q13 18 13.72 18Z',r(20,13,2,2)+r(20,20,2,2)],qr,
    c(6.25,6.25,1.25)+c(17.75,6.25,1.25)+c(6.25,17.75,1.25)),
  shop('barcode-scan','barcode reader retail scanner price pindai kode batang pemindai harga',
    scanCorners+'M2 12H22M7 8V12M11 8V16M14.5 8V16M18 12V16',
    ['M2 8.28V4.25Q2 3 3.25 3H7.28Q8 3 8 3.72V4.28Q8 5 7.28 5H5.25Q4 5 4 6.25V8.28Q4 9 3.28 9H2.72Q2 9 2 8.28ZM16.72 3H20.75Q22 3 22 4.25V8.28Q22 9 21.28 9H20.72Q20 9 20 8.28V6.25Q20 5 18.75 5H16.72Q16 5 16 4.28V3.72Q16 3 16.72 3ZM2.72 15H3.28Q4 15 4 15.72V17.75Q4 19 5.25 19H7.28Q8 19 8 19.72V20.28Q8 21 7.28 21H3.25Q2 21 2 19.75V15.72Q2 15 2.72 15ZM20.72 15H21.28Q22 15 22 15.72V19.75Q22 21 20.75 21H16.72Q16 21 16 20.28V19.72Q16 19 16.72 19H18.75Q20 19 20 17.75V15.72Q20 15 20.72 15Z',
    h(1,12,22),v(7,7,6),v(10.5,7,10),v(14.5,7,10),v(18,11,6)],r(7,8,7.5,8)),
  shop('coupon','voucher ticket promo discount code kupon potongan harga diskon promosi',
    ...ticketArt(9,'M12 12H15',h(11.5,12,5))),
  shop('tag-percent','sale discount promotion offer label persen tanda diskon potongan harga promo',
    tagShape+'M9.5 15.5L15.5 9.5',
    fullTag+c(6.5,6.5,1.5)+c(10,10,1.25)+c(15,15,1.25)+bar(9.5,15.5,15.5,9.5),
    tagShape,c(6.5,6.5,1.25)+c(10,10,1)+c(15,15,1)),
  shop('package-open','box unboxing shipment packing kotak paket terbuka kemasan barang',
    openBox+boxFlaps+'M4 9L2 6L10 3L12 6L14 3L22 6L20 9M12 12V21.37',
    ['M2.4 6.25Q1.75 5.5 2.75 5L8.75 2.5Q9.75 2 10.25 3L11.25 4.75L4 7.75ZM12.75 4.75L13.75 3Q14.25 2 15.25 2.5L21.25 5Q22.25 5.5 21.6 6.25L20 7.75ZM1.75 11Q1 12 2 12.5L8 14.9Q9 15.3 9.5 14.5L11 12L3.5 9ZM13 12L14.5 14.5Q15 15.3 16 14.9L22 12.5Q23 12 22.25 11L20.5 9Z',
    'M3.5 14.5L10 17L11 15.5V22L5.5 19.5Q3.5 18.5 3.5 16.5ZM13 15.5L14 17L20.5 14.5V16.5Q20.5 18.5 18.5 19.5L13 22ZM6 8.5L12 6L18 8.5L12 11Z'],
    boxFlaps+'L12 6Z'),
  shop('truck-fast','express delivery vehicle logistics transport truk pengiriman cepat ekspres kurir',
    fastTruck+tire+'M3 9H10M2 13H7',
    ['M6.25 6.9Q6.5 4 10 4H12Q16 4 16 8V16Q16 17.5 14.5 17.5H11.5Q10.25 15.1 7 15.5V14.875H9C11.5 14.875 11.5 11.125 9 11.125H11C14 11.125 14 6.9 11 6.9Z','M17.5 8Q20.25 8 21.5 11L22.5 13V15Q22.5 16.5 21.5 16.5Q20 14.9 17.5 15.5Z',h(2,9,8),h(1,13,7),
      c(8,19.25,2.25)+c(18.5,19.25,2.25)],'M7 5H12Q16 5 16 9V17H9.75Q8.5 15.75 7 16.5Z'),
  shop('hand-truck','dolly transport delivery trolley parcel troli angkut pengiriman barang',
    dolly+freight+c(9,19,2.5)+'M12 6.09L13 9',
    ['M2.75 2H4Q6.5 2 7 5L9.5 16L20.75 13.25A1 1 0 0 1 21.25 15.25L9.25 18Q8 18.25 7.75 17L5 5Q4.75 4 4 4H2.75A1 1 0 0 1 2.75 2Z',c(9,19.25,3),
      'M9.25 9Q8.75 7 10.75 6.5L16.25 5.1Q18.25 4.6 18.75 6.6L20 12L10.5 14.3Z'+bar(13.75,7.875,14.375,10.25)],
    freight),
  shop('pallet','warehouse shipping inventory boxes storage palet gudang pengiriman stok kotak barang',
    crate+'M7 5V9M17 5V9M2 16H22M4 16V20M12 16V20M20 16V20',
    [r(2.5,4,8.5,10,2.5)+r(5.5,5.25,2.5,4,1.25),r(13,4,8.5,10,2.5)+r(16,5.25,2.5,4,1.25),h(1,16.5,22,2.5),v(4,16,5,3),v(12,16,5,3),v(20,16,5,3)],crate),
  shop('gift-card','voucher present credit reward kartu hadiah kado kupon saldo',
    r(2.5,8,19,13,3.5) + present + 'M10 8V21M2.5 12.5Q12 15 21.5 12.5M14 17H17.5',
    [present, 'M2 11.5Q2 7 6 7H9V12.75Q5.5 12.5 2 11.5ZM11 7H18Q22 7 22 11.5Q16 13 11 12.75ZM2 13.5Q5.5 14.5 9 14.75V22H6Q2 22 2 18ZM11 14.75Q16 15 22 13.5V18Q22 22 18 22H11Z'+h(13.5,18,6)],
    'M2.5 12.5Q12 15 21.5 12.5V17.5a3.5 3.5 0 0 1-3.5 3.5H6a3.5 3.5 0 0 1-3.5-3.5Z'),
  shop('store-pin','market shop map pickup location toko pasar peta lokasi ambil gerai',
    shopPin, shopPinFill + storefront + shopWindow, shopPinFill,
    storefront + shopWindow + 'M9 8.75L9.5 7.5H14.5L15 8.75Z'),
  shop('fragile','shipment care package broken glass pecah belah gelas mudah rusak pengiriman',
    glass+'M12 14V21M8 21H16M13 3.5L10 7L13 8L10.5 11',
    [glass+'M12 3.5L8.5 7.5L11.5 8.5L9.5 11L11 12L15 7.5L12 6.5L14.5 3.41Q13.25 3.5 12 3.5Z',v(12,13,9),h(7,21,10)],glass),
  shop('price-label','price tag product shelf retail label harga barang produk rak',
    label+'M6 10H12M6 14H10',
    label+h(5,10,8)+h(5,14,6)+c(16.5,12,1.5),label,c(16.5,12,1.25)),
];
export default [...care, ...money, ...house, ...games, ...business];
