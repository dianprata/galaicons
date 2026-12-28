import { c, r, icon } from '../draw.mjs';

const property = (id, ...art) => icon(id, 'property', ...art);
const ground = 'M2.5 21h19';
const foundation = r(1.5, 20, 21, 2, 1);
const officeLights = [6, 10.5]
  .map((y) => r(8.25, y, 2.5, 2.5, 0.75) + r(13.25, y, 2.5, 2.5, 0.75))
  .join('');
const apartments = 'M3.75 19.75V8Q3.75 6.6 5 6.1L12.5 3.1Q14 2.5 14 4.25V19.75Q14 21 12.75 21H5Q3.75 21 3.75 19.75Z';
const wing = 'M14.95 10H17.05Q20.25 10 20.25 13.2V19.89Q20.25 21 19 21H15.25Q14 21 14 19.75V11.25Q14 10 14.95 10Z';
const sofaBack = 'M5 9.76V8.48Q5 4 9.48 4H14.52Q19 4 19 8.48V9.76';
const couch =
  'M2.5 12A2.25 2.25 0 0 1 7 12V13.28Q7 14 7.72 14H16.28Q17 14 17 13.28V12A2.25 2.25 0 0 1 21.5 12V14.66Q21.5 19 17.16 19H6.84Q2.5 19 2.5 14.66Z';
const duvet = r(2.5, 11, 19, 7.5, 3.125);
const shade =
  'M5 9.5L7 4.25Q7.75 2.5 9.5 2.5H14.5Q16.25 2.5 17 4.25L19 9.5Q19.75 11.25 17.75 11.75Q12 13.25 6.25 11.75Q4.25 11.25 5 9.5Z';
const tub = 'M4.5 11H19.5Q20.75 11 20.52 12.23L20 15Q19.41 19.21 15.5 19H8.5Q4.59 19.21 4 15L3.48 12.23Q3.25 11 4.5 11Z';
const shed =
  'M3 19.4V9Q3 7.75 4.25 7.1L10.75 3.5Q12 2.8 13.25 3.5L19.75 7.1Q21 7.75 21 9V19.4Q21 21 19.4 21H4.6Q3 21 3 19.4Z';
const placard = r(9, 9, 12, 9, 2.875);
const hinged = 'M6.23 3.78L13.5 2.5Q15 2.25 15 3.75V20.25Q15 21.75 13.5 21.5L6.23 20.22Q5 20 5 18.75V5.25Q5 4 6.23 3.78Z';
const glass = r(4.25, 3, 15.5, 17.5, 3.5);
const chair = 'M5.95 10.54L5.5 6.5Q4.78 2.82 8.75 3H15.25Q19.22 2.82 18.5 6.5L18.05 10.54';
const armrests = 'M3 13A2.5 2.5 0 0 1 8 13V14.28Q8 15 8.72 15H15.28Q16 15 16 14.28V13A2.5 2.5 0 0 1 21 13V14.52Q21 19 16.52 19H7.48Q3 19 3 14.52Z';
const cabinet = r(4, 2.75, 16, 16.75, 3.75);
const tabletop = r(2.5, 5, 19, 4, 2);
const washer = r(4, 2.5, 16, 19, 3.75);
const waterline = 'M7.25 14Q9.625 11.79 12 14Q14.375 16.21 16.75 14';
const laundry = waterline + 'A4.75 4.75 0 0 1 7.25 14Z';
const fridge = r(5, 2.5, 14, 17.5, 4);
// Each vane starts and ends on the hub. The tint follows the same arc back to the start.
const vanes = [
  ['9.85 10.28', 'C7.79 7.19 9.05 2.5 13.75 2.5C19 2.5 19.47 7.77 14.23 10.38'],
  ['14.56 10.98', 'C18.28 10.72 21.67 14.19 19.32 18.27C16.7 22.81 11.9 20.58 12.29 14.74'],
  ['11.59 14.72', 'C9.93 18.09 5.27 19.31 2.93 15.23C0.3 10.69 4.63 7.65 9.49 10.86'],
];
const balusters = [4.5, 12, 19.5].map((x) => 'M' + (x - 2) + ' 19V8Q' + (x - 2) + ' 7 ' + (x - 1) + ' 5l.25-.5q.75-1.5 1.5 0l.25.5q1 2 1 3v11q0 1-1 1h-2q-1 0-1-1Z');
const fortress = 'M3 19.4V5.2Q3 4 4.25 4H5.75Q7 4 7 5.25V6.42Q7 7.5 8.08 7.5H8.92Q10 7.5 10 6.42V5.25Q10 4 11.25 4H12.75Q14 4 14 5.25V6.42Q14 7.5 15.08 7.5H15.92Q17 7.5 17 6.42V5.25Q17 4 18.25 4H19.75Q21 4 21 5.2V19.4Q21 21 19.4 21H4.6Q3 21 3 19.4Z';
const plant = 'M3 18.05V12.1Q3 11 4.09 10.38L8.78 7.69Q10 7 10 8.4V9.6Q10 11 11.22 10.31L15.78 7.69Q17 7 17 8.4V9.75Q17 11 18.25 11H19.75Q21 11 21 12.1V18.05Q21 21 18.05 21H5.95Q3 21 3 18.05Z';
const steps = 'M3 19.75V17.75Q3 16.5 4.25 16.5H6.25Q7.5 16.5 7.5 15.25V13.25Q7.5 12 8.75 12H10.75Q12 12 12 10.75V8.75Q12 7.5 13.25 7.5H15.25Q16.5 7.5 16.5 6.25V4.25Q16.5 3 17.75 3H19.75Q21 3 21 4.18V18.05Q21 21 18.05 21H4.18Q3 21 3 19.75Z';

export default [
  property(
    'building',
    'gedung kantor perkantoran bangunan tinggi properti office tower business highrise architecture',
    'M5.25 21V6.7Q5.25 2.75 9.2 2.75H14.8Q18.75 2.75 18.75 6.7V21M10 21V17.25Q10 16 11.25 16H12.75Q14 16 14 17.25V21' + ground,
    [
      'M4.5 19.83V6.45Q4.5 2 8.95 2H15.05Q19.5 2 19.5 6.45V19.83Q19.5 21 18.25 21H15.5Q14.25 21 14.25 19.89V17.23Q14.25 15.5 12.52 15.5H11.48Q9.75 15.5 9.75 17.23V19.89Q9.75 21 8.5 21H5.75Q4.5 21 4.5 19.83Z' +
        officeLights,
      foundation,
    ],
    'M5.25 19.83V6.7Q5.25 2.75 9.2 2.75H14.8Q18.75 2.75 18.75 6.7V19.83Q18.75 21 17.5 21H15.25Q14 21 14 19.75V17.25Q14 16 12.75 16H11.25Q10 16 10 17.25V19.75Q10 21 8.75 21H6.5Q5.25 21 5.25 19.83Z',
    officeLights,
  ),
  property(
    'apartment',
    'apartemen rusun rumah susun hunian sewa bangunan kota flat condo residential city housing',
    apartments + 'M14 10H17.05Q20.25 10 20.25 13.2V21M7.75 9.5H10M7.75 13.5H10M7.75 17.5H10' + ground,
    [
      'M3 19.75V8Q3 6 4.75 5.3L12.6 2.15Q14.5 1.4 14.5 3.5V19.75Q14.5 21 13.25 21H4.25Q3 21 3 19.75Z' +
        [8, 12, 16].map((y) => r(6.75, y, 4, 2, 1)).join(''),
      'M16.73 9H17.58Q21 9 21 12.42V19.81Q21 21 19.75 21H17.5Q16.25 21 16.25 19.75V9.63Q16.25 9 16.73 9Z',
      foundation,
    ],
    wing,
  ),
  property(
    'sofa',
    'sofa kursi panjang ruang tamu perabot furnitur duduk couch living room lounge furniture',
    sofaBack + 'M12 4V10.5' + couch + 'M5.5 18.88V21M18.5 18.88V21',
    [
      'M4.5 8.1V7.5Q4.5 3.25 8.75 3.25H10.19Q11 3.25 11 4.06V11.35Q11 12.25 10.1 12.25H9.4Q8.5 12.25 8.39 11.4Q7.8 8.45 4.5 8.1ZM19.5 8.1V7.5Q19.5 3.25 15.25 3.25H13.81Q13 3.25 13 4.06V11.35Q13 12.25 13.9 12.25H14.6Q15.5 12.25 15.61 11.4Q16.2 8.45 19.5 8.1Z',
      'M1.75 12A2.5 2.5 0 0 1 6.75 12V13.28Q6.75 14 7.47 14H16.53Q17.25 14 17.25 13.28V12A2.5 2.5 0 0 1 22.25 12V14.66Q22.25 19.5 17.41 19.5H6.59Q1.75 19.5 1.75 14.66Z',
      r(4, 18, 2.5, 4, 1.25) + r(17.5, 18, 2.5, 4, 1.25),
    ],
    couch,
  ),
  property(
    'bed',
    'kasur ranjang bantal tempat tidur penginapan kamar hotel bedroom sleep double pillow lodging',
    duvet +
      'M4 11.45V6.95Q4 3 7.95 3H16.05Q20 3 20 6.95V11.45M7 11V9.48Q7 7.5 8.98 7.5H15.02Q17 7.5 17 9.48V11M4 18.05V21M20 18.05V21M12 7.5V11',
    [
      'M3 8.42V6Q3 2.25 7 2.25H17Q21 2.25 21 6V8.42Q21 9.5 19.92 9.5H18V8.5Q18 6.25 15.75 6.25H8.25Q6 6.25 6 8.5V9.5H4.08Q3 9.5 3 8.42Z',
      r(7.5, 7.75, 3.75, 2, 1) + r(12.75, 7.75, 3.75, 2, 1),
      r(1.75, 11.25, 20.5, 8, 3.625),
      r(2.75, 18, 2.5, 4, 1.25) + r(18.75, 18, 2.5, 4, 1.25),
    ],
    duvet,
  ),
  property(
    'floor-lamp',
    'lampu berdiri lantai penerangan cahaya interior light lampshade reading lighting',
    shade + 'M12 12.5V21M8 21H16M17 11.94V15.25',
    [shade, r(10.75, 11, 2.5, 10, 1.25) + r(16, 11, 2, 5.5, 1), r(6.75, 19.75, 10.5, 2.25, 1.125)],
    shade,
  ),
  property(
    'bathtub',
    'bak mandi kamar mandi air keran rendam fasilitas bath bathroom tub water faucet spa',
    tub + 'M2.25 11H21.75M5 11V6A3 3 0 0 1 11 6M9.5 6H12.5M7.05 18.9L6 21M16.95 18.9L18 21',
    [
      'M4.5 10.25H19.5Q20.75 10.25 20.57 11.49L20 15.5Q19.41 19.71 15.5 19.5H8.5Q4.59 19.71 4 15.5L3.43 11.49Q3.25 10.25 4.5 10.25ZM6.5 13.85A1 1 0 0 1 8.5 13.6Q8.75 15 10 15A1 1 0 0 1 10 17Q6.87 17.17 6.5 13.85Z',
      r(1.5, 9.75, 21, 2.25, 1.125),
      'M4 9.28V6A4 4 0 0 1 12 6H10A2 2 0 0 0 6 6V9.28Q6 10 5.28 10H4.72Q4 10 4 9.28Z',
      r(8.5, 5.25, 5, 2, 1),
      'M7.4 18H8.1Q9 18 8.55 18.78L7 21.5A1.15 1.15 0 0 1 5 20.5L6.04 18.77Q6.5 18 7.4 18ZM16.6 18H15.9Q15 18 15.45 18.78L17 21.5A1.15 1.15 0 0 0 19 20.5L17.96 18.77Q17.5 18 16.6 18Z',
    ],
    tub,
  ),
  property(
    'garage',
    'garasi rumah pintu gulung parkir gudang mobil parking car storage shed warehouse',
    shed + 'M7 21V12.25Q7 11 8.25 11H15.75Q17 11 17 12.25V21M7 14.5H17M7 18H17',
    [
      'M2 19.02V9Q2 7 3.75 6L10.75 2.25Q12 1.6 13.25 2.25L20.25 6Q22 7 22 9V19.02Q22 21.5 19.52 21.5H18.55Q18 21.5 18 20.82V11.6Q18 10 16.4 10H7.6Q6 10 6 11.6V20.82Q6 21.5 5.45 21.5H4.48Q2 21.5 2 19.02Z',
      [11.75, 15.5, 19.25].map((y) => r(7.75, y, 8.5, 2.25, 0.75)).join(''),
    ],
    'M8.25 11H15.75Q17 11 17 12.25V19.75Q17 21 15.75 21H8.25Q7 21 7 19.75V12.25Q7 11 8.25 11Z',
  ),
  property(
    'for-sale',
    'jual beli rumah tanah sewa properti papan iklan agen listing real estate sign rent realtor',
    'M5 21.5V2.5M2.5 5H21M12 5V9M18 5V9' + placard + 'M13.25 13.5H16.75',
    [
      r(3.75, 1.75, 2.5, 20.5, 1.25),
      r(1.5, 3.75, 20.5, 2.5, 1.25),
      r(11, 5, 2, 5, 1) + r(17, 5, 2, 5, 1),
      r(8.5, 8.5, 13, 10, 3.375) + r(12, 12.5, 6, 2, 1),
    ],
    placard,
  ),
  property(
    'door',
    'pintu masuk keluar ruangan terbuka gagang door entrance open exit room doorway',
    hinged + 'M15 4H17.75Q19 4 19 5.25V18.75Q19 20 17.75 20H15',
    [
      'M4 4.5Q4 3.5 5 3.25L14 1.75Q15.75 1.5 15.75 3.5V20.5Q15.75 22.5 14 22.25L5 20.75Q4 20.5 4 19.5Z' +
        c(12, 12, 1.375),
      'M15.55 3H17.66Q20 3 20 5.34V18.66Q20 21 17.66 21H15.55Q15 21 15 20.28V19.72Q15 19 15.72 19H16.92Q18 19 18 17.92V6.08Q18 5 16.92 5H15.72Q15 5 15 4.28V3.72Q15 3 15.55 3Z',
    ],
    hinged,
    c(11.75, 12, 1.25),
  ),
  property(
    'window',
    'jendela kaca bingkai rumah kamar bukaan pane frame glass interior architecture',
    glass + 'M12 3V20.5M4.25 10H19.75M2.5 20.5H21.5',
    [
      r(3.25, 2, 17.5, 19.5, 4.25) +
        [5.5, 13].map((x) => r(x, 4.25, 5.5, 4.75, 0.75) + r(x, 11, 5.5, 8.25, 0.75)).join(''),
      r(1.5, 19.5, 21, 2.25, 1.125),
    ],
    'M5.5 10H18.5Q19.75 10 19.75 11.11V17.3Q19.75 20.5 16.55 20.5H7.45Q4.25 20.5 4.25 17.3V11.11Q4.25 10 5.5 10Z',
  ),
  property(
    'armchair',
    'kursi berlengan santai sofa duduk perabot furnitur living room seat lounge chair furniture',
    chair + armrests + 'M7 19 6.25 21M17 19 17.75 21',
    [
      'M4.91 8.08L4.75 6Q4.28 2.05 8.5 2.25H15.5Q19.72 2.05 19.25 6L19.09 8.08Q19 9.25 17.9 9.28Q15.61 9.6 14.78 12.11Q14.5 13.25 13.25 13.25H10.75Q9.5 13.25 9.22 12.11Q8.39 9.6 6.1 9.28Q5 9.25 4.91 8.08Z' +
        c(10, 7, 1.125) +
        c(14, 7, 1.125),
      'M2.5 13.5A2.75 2.75 0 0 1 8 13.5V14.46Q8 15 8.54 15H15.46Q16 15 16 14.46V13.5A2.75 2.75 0 0 1 21.5 13.5V14.64Q21.5 19.5 16.64 19.5H7.36Q2.5 19.5 2.5 14.64Z',
      'M7.22 18H8.01Q9 18 8.59 18.9L7.5 21.25A1.2 1.2 0 0 1 5.25 20.5L5.89 18.9Q6.25 18 7.22 18ZM16.78 18H15.99Q15 18 15.41 18.9L16.5 21.25A1.2 1.2 0 0 0 18.75 20.5L18.11 18.9Q17.75 18 16.78 18Z',
    ],
    chair + 'A2.5 2.5 0 0 0 16 13V14.28Q16 15 15.28 15H8.72Q8 15 8 14.28V13A2.5 2.5 0 0 0 5.95 10.54Z',
    c(10, 7, 1.125) + c(14, 7, 1.125),
  ),
  property(
    'wardrobe',
    'lemari pakaian baju laci penyimpanan furnitur kamar cupboard closet cabinet drawers clothing storage',
    cabinet + 'M12 2.75V15M4 15H20M8.75 9V11M15.25 9V11M6 19.06V21.5M18 19.06V21.5',
    [
      'M3.25 12.89V6.2Q3.25 2 7.45 2H10.01Q11 2 11 3.25V12.75Q11 14 9.75 14H4.5Q3.25 14 3.25 12.89Z' + r(7, 7.75, 2, 4.25, 1),
      'M20.75 12.89V6.2Q20.75 2 16.55 2H13.99Q13 2 13 3.25V12.75Q13 14 14.25 14H19.5Q20.75 14 20.75 12.89Z' + r(15, 7.75, 2, 4.25, 1),
      'M3.97 15.75H20.03Q20.75 15.75 20.75 16.3V17.27Q20.75 20.25 17.77 20.25H6.23Q3.25 20.25 3.25 17.27V16.3Q3.25 15.75 3.97 15.75Z',
      r(4.5, 19, 2.5, 3.25, 1.25) + r(17, 19, 2.5, 3.25, 1.25),
    ],
    'M4 15H20V15.75A3.75 3.75 0 0 1 16.25 19.5H7.75A3.75 3.75 0 0 1 4 15.75Z',
  ),
  property(
    'desk',
    'meja kerja belajar kantor laci furnitur perabot office workstation desk table drawer furniture',
    tabletop + 'M4 9V19.5M20 9V19.5M12 9V14.75Q12 16 13.25 16H20M15.25 12.5H16.75',
    [
      r(1.5, 4, 21, 4.5, 2.25),
      r(2.75, 8, 2.5, 12.5, 1.25),
      'M12.5 10.25H20Q21.25 10.25 21.25 11.5V19.25A1.25 1.25 0 0 1 18.75 19.25V17.81Q18.75 17 18.06 17H13.65Q11.25 17 11.25 14.6V11.29Q11.25 10.25 12.5 10.25Z' +
        r(14.25, 12.5, 4, 2, 1),
    ],
    'M13.25 9H18.75Q20 9 20 10.25V14.75Q20 16 18.75 16H13.25Q12 16 12 14.75V10.25Q12 9 13.25 9Z',
  ),
  property(
    'washing-machine',
    'mesin cuci pakaian penatu cucian pengering peralatan laundry washer clothes appliance',
    washer + 'M4 7.25H20M14 5H16.5' + c(12, 14, 4.75) + waterline,
    [
      r(3.25, 1.75, 17.5, 20.5, 4.75) + c(7, 5.25, 1.25) + r(13, 4.25, 4.25, 2, 1) + c(12, 14.25, 5.5),
      'M8.5 14.5Q10.25 12.84 12 14.5Q13.75 16.16 15.5 14.5A3.5 3.5 0 0 1 8.5 14.5Z',
    ],
    laundry,
    c(7, 5, 1.125),
  ),
  property(
    'refrigerator',
    'kulkas lemari es pendingin dapur makanan peralatan fridge freezer kitchen appliance cold',
    fridge + 'M5 10H19M9 6V7.25M9 13.25V15.5M7.5 19.71V21.5M16.5 19.71V21.5',
    [
      'M4.25 8.05V6.34Q4.25 1.75 8.84 1.75H15.16Q19.75 1.75 19.75 6.34V8.05Q19.75 9 18.5 9H5.5Q4.25 9 4.25 8.05Z' + r(8, 4, 2, 3.5, 1),
      'M5.5 10.75H18.5Q19.75 10.75 19.75 11.81V16.05Q19.75 20.75 15.05 20.75H8.95Q4.25 20.75 4.25 16.05V11.81Q4.25 10.75 5.5 10.75Z' + r(8, 12.75, 2, 4.25, 1),
      r(6.25, 19.25, 2.5, 3, 1.25) + r(15.25, 19.25, 2.5, 3, 1.25),
    ],
    'M6.25 10H17.75Q19 10 19 11.09V16.3Q19 20 15.3 20H8.7Q5 20 5 16.3V11.09Q5 10 6.25 10Z',
  ),
  property(
    'fan',
    'kipas angin baling pendingin udara ventilasi peralatan electric air cooler ventilation breeze blades',
    vanes.map(([start, curves]) => 'M' + start + curves).join('') + c(12, 12, 2.75),
    [
      'M9.56 8.83C8.55 5.1 10.02 1.75 14 1.75C19.25 1.75 19.9 6.9 15.17 9.56A4 4 0 0 0 9.56 8.83Z',
      'M15.97 11.47C19.7 12.46 21.87 15.41 19.88 18.86C17.25 23.4 12.47 21.4 12.53 15.97A4 4 0 0 0 15.97 11.47Z',
      'M10.47 15.7C7.74 18.44 4.11 18.84 2.12 15.39C-0.5 10.85 3.63 7.71 8.3 10.47A4 4 0 0 0 10.47 15.7Z',
      c(12, 12, 2.375),
    ],
    vanes.map(([start, curves]) => 'M' + start + curves + 'A2.75 2.75 0 0 0 ' + start + 'Z'),
  ),
  property(
    'fence',
    'pagar halaman kebun pekarangan kayu rumah pembatas garden yard gate wooden picket barrier',
    balusters.join('') + 'M6.5 10H10M14 10H17.5M6.5 16H10M14 16H17.5',
    [...balusters, r(3, 9, 18, 2, 1) + r(3, 15, 18, 2, 1)],
    balusters,
  ),
  property(
    'castle',
    'kastel benteng istana menara bangunan bersejarah kerajaan fortress palace tower kingdom medieval',
    fortress + 'M9 21V17a3 3 0 0 1 6 0v4M7 11v1M17 11v1',
    'M2.25 18.3V4.97Q2.25 3 4.22 3H5.84Q7.75 3 7.75 4.91V6.45Q7.75 7 8.47 7H9.03Q9.75 7 9.75 6.41V4.73Q9.75 3 11.48 3H12.52Q14.25 3 14.25 4.73V6.41Q14.25 7 14.97 7H15.53Q16.25 7 16.25 6.45V4.91Q16.25 3 18.16 3H19.78Q21.75 3 21.75 4.97V18.3Q21.75 21.75 18.3 21.75H15.97Q15 21.75 15 20.5V17.5A3 3 0 0 0 9 17.5V20.5Q9 21.75 8.03 21.75H5.7Q2.25 21.75 2.25 18.3Z' +
      r(6, 10, 2, 3.25, 1) +
      r(16, 10, 2, 3.25, 1),
    fortress + 'M9 19.75V17A3 3 0 0 1 15 17V19.75Q15 21 13.75 21H10.25Q9 21 9 19.75Z',
  ),
  property(
    'factory',
    'pabrik industri manufaktur produksi gudang cerobong bangunan manufacturing industry production plant chimney',
    plant + 'M17 8.4V4.08Q17 3 18.08 3H18.92Q20 3 20.13 4.07L21 12.1M7 15V17M12 15V17M17 15V17',
    [
      'M2 17.8V11Q2 10.25 2.75 9.75L9.5 6Q10.75 5.4 10.75 6.75V8.51Q10.75 9.5 11.6 8.99L16.5 6Q17.75 5.4 17.75 6.75V8.83Q17.75 10 18.92 10H20.75Q22 10 22 11.11V17.8Q22 21.75 18.05 21.75H5.95Q2 21.75 2 17.8Z' +
        [6, 11, 16].map((x) => r(x, 13.75, 2, 4, 1)).join(''),
      'M17.5 9.25V2.75Q17.5 2 18.25 2H20Q21 2 21 3L21.83 9.26Q22 10.5 20.75 10.5H18.75Q17.5 10.5 17.5 9.25Z',
    ],
    plant,
  ),
  property(
    'stairs',
    'tangga anak tangga naik lantai tingkat akses staircase steps upstairs level climb',
    steps + 'M3 9L8.69 3.31M3.5 3H7.75Q9 3 9 4.25V8.5',
    [
      'M2 19.66V17.75Q2 15.75 4 15.75H5.6Q6.5 15.75 6.5 14.77V12.6Q6.5 11 8.1 11H9.96Q11 11 11 9.96V8.1Q11 6.5 12.6 6.5H14.77Q15.75 6.5 15.75 5.6V4Q15.75 2 17.75 2H19.66Q22 2 22 4.34V18.05Q22 22 18.05 22H4.34Q2 22 2 19.66Z',
      'M3.25 2H8.4Q10 2 10 3.6V8.75A1 1 0 0 1 8 8.75V6.67Q8 5.5 7.17 6.33L3.75 9.75A1.06 1.06 0 0 1 2.25 8.25L5.67 4.83Q6.5 4 5.33 4H3.25A1 1 0 0 1 3.25 2Z',
    ],
    steps,
  ),
];
