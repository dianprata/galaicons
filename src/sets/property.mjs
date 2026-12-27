import { c, r, icon } from '../draw.mjs';

const property = (id, ...art) => icon(id, 'property', ...art);
const ground = 'M2.5 21h19';
const foundation = r(1.5, 20, 21, 2, 1);
const officeLights = [6, 10.5]
  .map((y) => r(8.25, y, 2.5, 2.5, 0.75) + r(13.25, y, 2.5, 2.5, 0.75))
  .join('');
const apartments = 'M3.75 21V8Q3.75 6.6 5 6.1L12.5 3.1Q14 2.5 14 4.25V21Z';
const wing = 'M14 10H18Q20.25 10 20.25 12.25V21H14Z';
const sofaBack = 'M5 10V8Q5 4 9 4H15Q19 4 19 8V10';
const couch =
  'M2.5 12a2.25 2.25 0 0 1 4.5 0v2h10v-2a2.25 2.25 0 0 1 4.5 0v3.5Q21.5 19 18 19H6q-3.5 0-3.5-3.5Z';
const duvet = r(2.5, 11, 19, 7.5, 2.25);
const shade =
  'M4.75 10.5 7.4 3.75Q7.9 2.5 9.4 2.5h5.2q1.5 0 2 1.25l2.65 6.75Q19.8 12 18.25 12H5.75Q4.2 12 4.75 10.5Z';
const tub = 'M3.25 11H20.75L20 15Q19.25 19 15.5 19H8.5Q4.75 19 4 15Z';
const shed =
  'M3 20V9Q3 7.75 4.25 7.1L10.75 3.5Q12 2.8 13.25 3.5L19.75 7.1Q21 7.75 21 9V20Q21 21 20 21H4Q3 21 3 20Z';
const placard = r(9, 9, 12, 9, 2);
const hinged = 'M5 4 13.5 2.5Q15 2.25 15 3.75V20.25Q15 21.75 13.5 21.5L5 20Z';
const glass = r(4.25, 3, 15.5, 17.5, 2.25);
const chair = 'M6 11 5.5 6.5Q5 3 8.75 3h6.5Q19 3 18.5 6.5L18 11';
const armrests = 'M3 13a2.5 2.5 0 0 1 5 0v2h8v-2a2.5 2.5 0 0 1 5 0v2q0 4-4 4H7q-4 0-4-4Z';
const cabinet = r(4, 2.75, 16, 16.75, 2.5);
const tabletop = r(2.5, 5, 19, 4, 1.5);
const washer = r(4, 2.5, 16, 19, 2.5);
const laundry = 'M7.5 14Q9.75 12 12 14T16.5 14A4.5 4.5 0 0 1 7.5 14Z';
const fridge = r(5, 2.5, 14, 17.5, 2.75);
// Three broad vanes meet the central hub at tangents.
const vanes = [
  'M10 10.5C8 7.5 9.5 2.5 13.75 2.5C18.5 2.5 19 8 14 10.5',
  'M14.3 11C17.9 10.75 21.45 14.58 19.32 18.27C16.95 22.38 11.93 20.06 12.3 14.5',
  'M11.7 14.5C10.1 17.75 5.05 18.92 2.93 15.23C.55 11.12 5.07 7.94 9.7 11',
];
const balusters = [4.5, 12, 19.5].map((x) => 'M' + (x - 2) + ' 20V7L' + x + ' 4l2 3v13Z');
const fortress = 'M3 20V4H7V7.5H10V4H14V7.5H17V4H21V20Q21 21 20 21H4Q3 21 3 20Z';
const plant = 'M3 19V11L10 7V11L17 7V11H21V19Q21 21 19 21H5Q3 21 3 19Z';
const steps = 'M3 21v-4.5h4.5V12H12V7.5h4.5V3H21v16q0 2-2 2Z';

export default [
  property(
    'building',
    'gedung kantor perkantoran bangunan tinggi properti office tower business highrise architecture',
    'M5.25 21V5.75Q5.25 2.75 8.25 2.75H15.75Q18.75 2.75 18.75 5.75V21M10 21v-5h4v5' + ground,
    [
      'M4.5 21V5.5Q4.5 2 8 2H16Q19.5 2 19.5 5.5V21H14.25V16.75Q14.25 15.5 13 15.5H11Q9.75 15.5 9.75 16.75V21Z' +
        officeLights,
      foundation,
    ],
    'M5.25 21V5.75Q5.25 2.75 8.25 2.75H15.75Q18.75 2.75 18.75 5.75V21H14v-5h-4v5Z',
    officeLights,
  ),
  property(
    'apartment',
    'apartemen rusun rumah susun hunian sewa bangunan kota flat condo residential city housing',
    apartments + 'M14 10H18Q20.25 10 20.25 12.25V21M7.75 9.5H10M7.75 13.5H10M7.75 17.5H10' + ground,
    [
      'M3 21V8Q3 6 4.75 5.3L12.6 2.15Q14.5 1.4 14.5 3.5V21Z' +
        [8, 12, 16].map((y) => r(6.75, y, 4, 2, 1)).join(''),
      'M16.25 9H18Q21 9 21 12V21H16.25Z',
      foundation,
    ],
    wing,
  ),
  property(
    'sofa',
    'sofa kursi panjang ruang tamu perabot furnitur duduk couch living room lounge furniture',
    sofaBack + 'M12 4.25v6.25' + couch + 'M5.5 19v2M18.5 19v2',
    [
      'M4.5 8.1V7.5Q4.5 3.25 8.75 3.25H11V12.25H8.5Q8.25 8.5 4.5 8.1ZM19.5 8.1V7.5Q19.5 3.25 15.25 3.25H13V12.25H15.5Q15.75 8.5 19.5 8.1Z',
      'M1.75 12a2.5 2.5 0 0 1 5 0v2h10.5v-2a2.5 2.5 0 0 1 5 0v3.5Q22.25 19.5 18.25 19.5H5.75Q1.75 19.5 1.75 15.5Z',
      r(4, 18, 2.5, 4, 1.25) + r(17.5, 18, 2.5, 4, 1.25),
    ],
    couch,
  ),
  property(
    'bed',
    'kasur ranjang bantal tempat tidur penginapan kamar hotel bedroom sleep double pillow lodging',
    duvet +
      'M4 11V6Q4 3 7 3H17Q20 3 20 6V11M7 11V9Q7 7.5 8.5 7.5H15.5Q17 7.5 17 9V11M4 18.5V21M20 18.5V21M12 7.5V11',
    [
      'M3 9.5V6Q3 2.25 7 2.25H17Q21 2.25 21 6V9.5H18V8.5Q18 6.25 15.75 6.25H8.25Q6 6.25 6 8.5V9.5Z',
      r(7.5, 7.75, 3.75, 2, 1) + r(12.75, 7.75, 3.75, 2, 1),
      r(1.75, 11.25, 20.5, 8, 2.75),
      r(2.75, 18, 2.5, 4, 1.25) + r(18.75, 18, 2.5, 4, 1.25),
    ],
    duvet,
  ),
  property(
    'floor-lamp',
    'lampu berdiri lantai penerangan cahaya interior light lampshade reading lighting',
    shade + 'M12 12V21M8 21H16M17 12V15.25',
    [shade, r(10.75, 11, 2.5, 10, 1.25) + r(16, 11, 2, 5.5, 1), r(6.75, 19.75, 10.5, 2.25, 1.125)],
    shade,
  ),
  property(
    'bathtub',
    'bak mandi kamar mandi air keran rendam fasilitas bath bathroom tub water faucet spa',
    tub + 'M2.25 11H21.75M5 11V6A3 3 0 0 1 11 6M9.5 6H12.5M7 19L6 21M17 19L18 21',
    [
      'M3.25 10.25H20.75L20 15.5Q19.25 19.5 15.5 19.5H8.5Q4.75 19.5 4 15.5ZM6.5 13.85a1 1 0 0 1 2-.25Q8.75 15 10 15a1 1 0 0 1 0 2Q7 17 6.5 13.85Z',
      r(1.5, 9.75, 21, 2.25, 1.125),
      'M4 10V6A4 4 0 0 1 12 6H10A2 2 0 0 0 6 6V10Z',
      r(8.5, 5.25, 5, 2, 1),
      'M6.5 18H9L7 21.5a1.15 1.15 0 0 1-2-1ZM17.5 18H15L17 21.5a1.15 1.15 0 0 0 2-1Z',
    ],
    tub,
  ),
  property(
    'garage',
    'garasi rumah pintu gulung parkir gudang mobil parking car storage shed warehouse',
    shed + 'M7 21V11H17V21M7 14.5H17M7 18H17',
    [
      'M2 19.5V9Q2 7 3.75 6L10.75 2.25Q12 1.6 13.25 2.25L20.25 6Q22 7 22 9V19.5Q22 21.5 20 21.5H18V11Q18 10 17 10H7Q6 10 6 11V21.5H4Q2 21.5 2 19.5Z',
      [11.75, 15.5, 19.25].map((y) => r(7.75, y, 8.5, 2.25, 0.75)).join(''),
    ],
    'M7 11H17V21H7Z',
  ),
  property(
    'for-sale',
    'jual beli rumah tanah sewa properti papan iklan agen listing real estate sign rent realtor',
    'M5 21.5V2.5M2.5 5H21M12 5V9M18 5V9' + placard + 'M13.25 13.5H16.75',
    [
      r(3.75, 1.75, 2.5, 20.5, 1.25),
      r(1.5, 3.75, 20.5, 2.5, 1.25),
      r(11, 5, 2, 5, 1) + r(17, 5, 2, 5, 1),
      r(8.5, 8.5, 13, 10, 2.5) + r(12, 12.5, 6, 2, 1),
    ],
    placard,
  ),
  property(
    'door',
    'pintu masuk keluar ruangan terbuka gagang door entrance open exit room doorway',
    hinged + 'M5 4H19V20H15',
    [
      'M4 4.5Q4 3.5 5 3.25L14 1.75Q15.75 1.5 15.75 3.5V20.5Q15.75 22.5 14 22.25L5 20.75Q4 20.5 4 19.5Z' +
        c(12, 12, 1.25),
      'M15 3H18.5Q20 3 20 4.5V19.5Q20 21 18.5 21H15V19H18V5H15Z',
    ],
    hinged,
    c(11.75, 12, 1.125),
  ),
  property(
    'window',
    'jendela kaca bingkai rumah kamar bukaan pane frame glass interior architecture',
    glass + 'M12 3V20.5M4.25 10H19.75M2.5 20.5H21.5',
    [
      r(3.25, 2, 17.5, 19.5, 3) +
        [5.5, 13].map((x) => r(x, 4.25, 5.5, 4.75, 0.75) + r(x, 11, 5.5, 8.25, 0.75)).join(''),
      r(1.5, 19.5, 21, 2.25, 1.125),
    ],
    'M4.25 10H19.75V18.25Q19.75 20.5 17.5 20.5H6.5Q4.25 20.5 4.25 18.25Z',
  ),
  property(
    'armchair',
    'kursi berlengan santai sofa duduk perabot furnitur living room seat lounge chair furniture',
    chair + armrests + 'M7 19 6.25 21M17 19 17.75 21',
    [
      'M5 9.25 4.75 6Q4.5 2.25 8.5 2.25H15.5Q19.5 2.25 19.25 6L19 9.25Q15.25 9 14.5 13.25H9.5Q8.75 9 5 9.25Z' +
        c(10, 7, 1) +
        c(14, 7, 1),
      'M2.5 13.5a2.75 2.75 0 0 1 5.5 0V15H16V13.5a2.75 2.75 0 0 1 5.5 0V15Q21.5 19.5 17 19.5H7Q2.5 19.5 2.5 15Z',
      'M6.25 18H9L7.5 21.25a1.2 1.2 0 0 1-2.25-.75ZM17.75 18H15L16.5 21.25a1.2 1.2 0 0 0 2.25-.75Z',
    ],
    chair + 'Q16 11.25 16 13V15H8V13Q8 11.25 6 11Z',
    c(10, 7, 1) + c(14, 7, 1),
  ),
  property(
    'wardrobe',
    'lemari pakaian baju laci penyimpanan furnitur kamar cupboard closet cabinet drawers clothing storage',
    cabinet + 'M12 2.75V15M4 15H20M8.75 9V11M15.25 9V11M6 19.5V21.5M18 19.5V21.5',
    [
      'M3.25 14V5.25Q3.25 2 6.5 2H11V14Z' + r(7, 7.75, 2, 4.25, 1),
      'M20.75 14V5.25Q20.75 2 17.5 2H13V14Z' + r(15, 7.75, 2, 4.25, 1),
      'M3.25 15.75H20.75V17.75Q20.75 20.25 18.25 20.25H5.75Q3.25 20.25 3.25 17.75Z',
      r(4.5, 19, 2.5, 3.25, 1.25) + r(17, 19, 2.5, 3.25, 1.25),
    ],
    'M4 15H20V17Q20 19.5 17.5 19.5H6.5Q4 19.5 4 17Z',
  ),
  property(
    'desk',
    'meja kerja belajar kantor laci furnitur perabot office workstation desk table drawer furniture',
    tabletop + 'M4 9V19.5M20 9V19.5M12 9V16H20M15.25 12.5H16.75',
    [
      r(1.5, 4, 21, 4.5, 1.75),
      r(2.75, 8, 2.5, 12.5, 1.25),
      'M11.25 10.25H21.25V19.25a1.25 1.25 0 0 1-2.5 0V17H12.75Q11.25 17 11.25 15.5Z' +
        r(14.25, 12.5, 4, 2, 1),
    ],
    'M12 9H20V16H12Z',
  ),
  property(
    'washing-machine',
    'mesin cuci pakaian penatu cucian pengering peralatan laundry washer clothes appliance',
    washer + 'M4 7.25H20M14 5H16.5' + c(12, 14, 4.5) + 'M7.5 14Q9.75 12 12 14T16.5 14',
    [
      r(3.25, 1.75, 17.5, 20.5, 3.5) + c(7, 5.25, 1.125) + r(13, 4.25, 4.25, 2, 1) + c(12, 14.25, 5.25),
      'M8.5 14.5Q10.25 13 12 14.5T15.5 14.5A3.5 3.5 0 0 1 8.5 14.5Z',
    ],
    laundry,
    c(7, 5, 1),
  ),
  property(
    'refrigerator',
    'kulkas lemari es pendingin dapur makanan peralatan fridge freezer kitchen appliance cold',
    fridge + 'M5 10H19M9 6V7.25M9 13.25V15.5M7.5 20V21.5M16.5 20V21.5',
    [
      'M4.25 9V5.5Q4.25 1.75 8 1.75H16Q19.75 1.75 19.75 5.5V9Z' + r(8, 4, 2, 3.5, 1),
      'M4.25 10.75H19.75V17Q19.75 20.75 16 20.75H8Q4.25 20.75 4.25 17Z' + r(8, 12.75, 2, 4.25, 1),
      r(6.25, 19.25, 2.5, 3, 1.25) + r(15.25, 19.25, 2.5, 3, 1.25),
    ],
    'M5 10H19V17.25Q19 20 16.25 20H7.75Q5 20 5 17.25Z',
  ),
  property(
    'fan',
    'kipas angin baling pendingin udara ventilasi peralatan electric air cooler ventilation breeze blades',
    vanes.join('') + c(12, 12, 2.5),
    [
      'M9.56 8.83C8.65 5.45 10.4 1.75 14 1.75C18.75 1.75 19.45 7.15 15.17 9.56A4 4 0 0 0 9.56 8.83Z',
      'M15.97 11.47C19.35 12.37 21.68 15.74 19.88 18.86C17.5 22.97 12.48 20.88 12.53 15.97A4 4 0 0 0 15.97 11.47Z',
      'M10.47 15.7C8 18.18 3.92 18.51 2.12 15.39C-0.25 11.28 4.07 7.97 8.3 10.47A4 4 0 0 0 10.47 15.7Z',
      c(12, 12, 2.125),
    ],
    vanes.map((v) => v + 'Z'),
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
    'M2.25 19.25V4.25Q2.25 3 3.5 3H6.5Q7.75 3 7.75 4.25V7H9.75V4.25Q9.75 3 11 3H13Q14.25 3 14.25 4.25V7H16.25V4.25Q16.25 3 17.5 3H20.5Q21.75 3 21.75 4.25V19.25Q21.75 21.75 19.25 21.75H15V17.5a3 3 0 0 0-6 0v4.25H4.75Q2.25 21.75 2.25 19.25Z' +
      r(6, 10, 2, 3.25, 1) +
      r(16, 10, 2, 3.25, 1),
    fortress + 'M9 21V17a3 3 0 0 1 6 0v4Z',
  ),
  property(
    'factory',
    'pabrik industri manufaktur produksi gudang cerobong bangunan manufacturing industry production plant chimney',
    plant + 'M17 7V3H20L21 11M7 15V17M12 15V17M17 15V17',
    [
      'M2 18.75V11Q2 10.25 2.75 9.75L9.5 6Q10.75 5.4 10.75 6.75V9.5L16.5 6Q17.75 5.4 17.75 6.75V10H22V18.75Q22 21.75 19 21.75H5Q2 21.75 2 18.75Z' +
        [6, 11, 16].map((x) => r(x, 13.75, 2, 4, 1)).join(''),
      'M17.5 10.5V2.75Q17.5 2 18.25 2H20Q21 2 21 3L22 10.5Z',
    ],
    plant,
  ),
  property(
    'stairs',
    'tangga anak tangga naik lantai tingkat akses staircase steps upstairs level climb',
    steps + 'M3 9L9 3M3.5 3H9V8.5',
    [
      'M2 20.5V17Q2 15.75 3.25 15.75H6.5V12Q6.5 11 7.5 11H11V7.5Q11 6.5 12 6.5H15.75V3.25Q15.75 2 17 2H20.5Q22 2 22 3.5V19Q22 22 19 22H3.5Q2 22 2 20.5Z',
      'M3.25 2H9Q10 2 10 3V8.75a1 1 0 0 1-2 0V5.5L3.75 9.75a1.06 1.06 0 0 1-1.5-1.5L6.5 4H3.25a1 1 0 0 1 0-2Z',
    ],
    steps,
  ),
];
