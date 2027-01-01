import { c, r, layeredIcon } from '../draw.mjs';
import { h, v, diagonal, dots } from './studio-common.mjs';

const item = (id, words, ...art) => layeredIcon(id, 'property', 'home rumah ' + words, ...art);
const furnishing = (id, words, ...art) => item(id, 'furniture interior perabot furnitur ' + words, ...art);
const appliance = (id, words, ...art) => item(id, 'appliance electric peralatan listrik ' + words, ...art);
const tool = (id, words, ...art) => item(id, 'repair tool hardware tools perkakas alat perbaikan ' + words, ...art);

const tabletop = 'M2.5 10Q2.5 8 4.5 8H19.5Q21.5 8 21.5 10Q21.5 11.75 19.5 12Q12 13 4.5 12Q2.5 11.75 2.5 10Z';
const bowl = 'M8 4Q12 5 16 4Q16 8 12 8Q8 8 8 4Z';
const legs = 'M7 12.25L5.5 20.75M17 12.25L18.5 20.75';
const seat = 'M6 12L5 5Q4.75 2.75 6.75 2.5Q8.75 2.25 9 4.25L10 10.75H16.5Q19 10.75 19 12.75Q19 14.75 16.5 14.75H9.25Q6.5 14.75 6 12Z';
const struts = 'M9 14.75L7 20M15.25 14.75L17.5 19.75';
const rocker = 'M2.75 18.25Q12 24.25 21.25 18.25';
const rockerFill = 'M2.1 19.25C1 18.5 2.15 16.5 3.4 17.25Q12 23 20.6 17.25C21.85 16.5 23 18.5 21.9 19.25Q12 26 2.1 19.25Z';
const posts = 'M3.25 3V21M20.75 3V21';
const postsFill = [v(3.25, 2, 20, 2.25), v(20.75, 2, 20, 2.25)];
const bunk = y => 'M3.25 ' + y + 'h17.5m-17.5 0v-3h5q1.5 0 1.5 1.5v1.5';
const mattresses = [8, 17].flatMap(y => [h(2.25, y, 19.5, 2.75), r(3.5, y - 4, 6.75, 4, 1.375)]);
const crib = 'M3.25 6.5Q12 8.5 20.75 6.5V14.5Q20.75 17.5 17.75 17.5H6.25Q3.25 17.5 3.25 14.5Z';
const rails = [7.625, 12, 16.375].map(x => v(x, 8.25, 7.5, 1.75)).join('');
const sling = 'M3 6.5Q12 14 21 6.5Q18.5 18 12 18Q5.5 18 3 6.5Z';
const ropes = 'M3 3V20.75M21 3V20.75';
const pillow = 'M6 8.5Q8 4.25 11 10';
const tree = 'M12 2.75V21M6.5 21H17.5';
const arms = 'M5.5 3.75Q5.5 8.25 12 8.25Q18.5 8.25 18.5 3.75M6.5 10.5Q6.5 14 12 14Q17.5 14 17.5 10.5';
const armsFill = 'M4.25 3.75a1.25 1.25 0 0 1 2.5 0C6.75 8.25 17.25 8.25 17.25 3.75a1.25 1.25 0 0 1 2.5 0C19.75 11.5 4.25 11.5 4.25 3.75Z' +
  'M5.25 10.5a1.25 1.25 0 0 1 2.5 0C7.75 13.75 16.25 13.75 16.25 10.5a1.25 1.25 0 0 1 2.5 0C18.75 17 5.25 17 5.25 10.5Z';
const shoes = 'M7 4Q7 2.5 8.5 3Q11.5 4.5 15.5 5.25Q18 5.75 18 8H7Z' +
  'M6 13.5Q6 12 7.5 12.5Q10.5 14 14.5 14.75Q17 15.25 17 17.5H6Z';
const shelves = 'M3 8H21M3 17.5H21M3 5V20.75M21 5V20.75';
const drapes = 'M4 3.75H10.25Q10.25 10.75 6.75 13Q9 15.5 9 20.75Q6.5 21.5 4 20.75Z' +
  'M20 3.75H13.75Q13.75 10.75 17.25 13Q15 15.5 15 20.75Q17.5 21.5 20 20.75Z';
const rail = 'M2.5 3.75H21.5';
const hearth = 'M4 7.25H20V20.5H4ZM2.5 20.5H21.5';
const mantel = r(2.75, 3.25, 18.5, 4, 1.375);
const flame = 'M11.75 10C12.25 12.5 8 13.25 8 16.75C8 21.75 16 21.75 16 16.75Q16 13.5 11.75 10Z';

const furniture = [
  furnishing('dining-table', 'dining table dinner kitchen bowl meja makan dapur mangkuk',
    tabletop + legs + bowl, [tabletop, diagonal(7, 11.5, 5.5, 20.75, 1.375), diagonal(17, 11.5, 18.5, 20.75, 1.375),
      'M7 3.25Q12 4.25 17 3.25Q16.25 6.75 12 6.75Q7.75 6.75 7 3.25Z'],
    { lightStroke: legs, dark: [tabletop, bowl] }),
  furnishing('rocking-chair', 'rocking chair rocker seat nursery kursi goyang duduk santai',
    seat + struts + rocker,
    [seat, diagonal(9, 14, 7, 20), diagonal(15.25, 14, 17.5, 20), rockerFill],
    { lightStroke: struts, dark: seat, darkStroke: rocker }),
  furnishing('bunk-bed', 'bunk bed double bedroom shared dormitory ranjang tingkat tempat tidur susun kamar asrama',
    posts + bunk(8) + bunk(17), [...postsFill, ...mattresses],
    { lightStroke: posts, dark: mattresses }),
  furnishing('crib', 'baby crib cot nursery infant ranjang bayi tempat tidur boks anak',
    posts + crib + 'M7.625 7.25V17.5M12 7.5V17.5M16.375 7.25V17.5',
    [...postsFill, 'M3.25 5.25Q12 7.25 20.75 5.25V18.5H3.25Z' + rails],
    { light: crib, darkStroke: posts, dark: rails }),
  furnishing('hammock', 'hammock rest garden swing hanging bed tempat tidur gantung santai ayunan taman',
    ropes + sling + pillow,
    [v(3, 2, 20, 2.25), v(21, 2, 20, 2.25), sling, 'M5.75 7.5Q8.25 3.75 11.5 9Z'],
    { lightStroke: ropes, light: pillow + 'Z', dark: sling }),
  furnishing('coat-rack', 'standing coat rack hanger clothes hat gantungan mantel berdiri baju jaket topi',
    tree + arms, [v(12, 1.625, 20.5), h(5.25, 20.75, 13.5), armsFill],
    { lightStroke: tree, dark: armsFill }),
  furnishing('shoe-rack', 'shoe rack shoes storage shelves rak sepatu alas kaki penyimpanan',
    shelves + shoes,
    [shoes, h(2, 8, 20, 2.25), h(2, 17.5, 20, 2.25), v(3, 4, 18, 2.25), v(21, 4, 18, 2.25)],
    { lightStroke: shelves, dark: shoes }),
  furnishing('curtains', 'curtains drapes fabric window tirai gorden jendela kain',
    rail + drapes + 'M4 13H6.75M17.25 13H20',
    [drapes, h(1.5, 3.5, 21, 2.5)], { light: drapes, darkStroke: rail + 'M4 13H7M17 13H20' }),
  furnishing('fireplace', 'fireplace chimney fire warm hearth perapian cerobong api pemanas hangat',
    mantel + hearth + flame,
    [r(2, 2.5, 20, 4.25, 1.625), 'M3 8H21V21.5H18V13C18 7.75 6 7.75 6 13V21.5H3Z', h(1.75, 20.75, 20.5), flame],
    { light: 'M4 7.25H20V20.5H4Z', dark: [mantel, flame], darkStroke: 'M2.5 20.5H21.5' }),
];

const plate = r(3, 3, 18, 18, 4.75);
const plateFill = r(2, 2, 20, 20, 5.5);
const socket = c(12, 12, 5.875);
const pins = c(9.5, 12, 1.375) + c(14.5, 12, 1.375);
const rockerKey = r(8, 6.5, 8, 11, 2);
const toast = base => 'M6 ' + base + 'V7C2.75 3 9 1.25 12 3.5C15 1.25 21.25 3 18 7V' + base + 'Z';
const oven = 'M2.75 14.25Q2.75 9.5 7.5 9.5H16.5Q21.25 9.5 21.25 14.25V17Q21.25 20 18 20.5Q12 21.25 6 20.5Q2.75 20 2.75 17Z';
const toastSlot = h(6, 14.75, 6, 2.25);
const dial = c(16.5, 15, 1.625);
const jar = 'M3.5 3.75H16L15 12Q14.75 14 12.75 14H8.25Q6 14 5.75 11.75L5 5.5Z';
const handle = 'M16 5.25H18.5Q20.75 5.25 20.75 7.5V8.75Q20.75 11.5 17.75 11.5H15.125';
const blenderBase = 'M6.5 14H14.5L16 19.25Q16.5 21.25 14.5 21.25H6.5Q4.5 21.25 5 19.25Z';
const cooker = 'M3.75 10H20.25V15Q20.25 20.75 14.5 20.75H9.5Q3.75 20.75 3.75 15Z';
const lid = 'M3.75 10Q3.75 6.25 7.5 6.25H16.5Q20.25 6.25 20.25 10Q12 11.5 3.75 10Z';
const grip = 'M9 6.25V5Q9 3 11 3H13Q15 3 15 5V6.25';
const vessel = 'M7.25 10V9Q5.5 8.25 5.5 6.5V5.75Q5.5 2.5 8.75 2.5H15.25Q18.5 2.5 18.5 5.75V6.5Q18.5 8.25 16.75 9V10Z';
const dispenser = r(4, 10, 16, 11.25, 2.5);
const nozzle = 'M9 13.5H15M12 13.5V15';
const drop = c(12, 18.125, 1.125);
const dishwasher = r(4, 2.75, 16, 18.5, 3.5);
const plates = 'M9 10.5L11.25 17.5M13.25 10.5L15.5 17.5M7.5 17.5H16.5';
const iron = 'M3 17.75Q5.75 10.5 13 10.5H18.75L21 17.75Q21.5 19.75 19.5 19.75H4.5Q2.25 19.75 3 17.75Z';
const ironHandle = 'M18.75 10.5L17.75 7Q17 4.5 14.5 4.5H8.25Q6 4.5 6 6.75';
const steam = dots([[10, 15.25], [14.5, 15.25]], 1.25);
const fan = 'M3 6.75Q3 5 4.75 5Q9 5.5 13.25 3.75C24.5-.75 24.5 18.5 13.25 14Q9 12.25 4.75 12.75Q3 12.75 3 11Z';
const fanGrip = 'M10 13L11.25 19.75Q11.5 21.25 13 21.25H14.75Q16.5 21.25 16.25 19.5L15.25 14.5';
const fanHub = c(15.5, 8.875, 2);

const appliances = [
  appliance('wall-outlet', 'power outlet socket wall plug stopkontak steker colokan dinding',
    plate + socket, plateFill + c(12, 12, 6.75) + pins, { light: plate, dark: socket + pins }, pins),
  appliance('light-switch', 'wall light switch power button sakelar lampu saklar tombol dinding',
    plate + rockerKey + 'M12 9.25V10.75', plateFill + rockerKey + v(12, 8.25, 3.5, 2),
    { light: plate, dark: rockerKey + v(12, 8.25, 3.5, 2) }),
  appliance('toaster', 'kitchen toast bread breakfast pemanggang roti dapur sarapan',
    toast(9.5) + oven + 'M7 14.75H11', [toast(8), oven + toastSlot + dial],
    { light: oven, dark: toast(9.5) + toastSlot + dial }, dial),
  appliance('blender', 'kitchen mixer juice smoothie blender jus penghalus dapur',
    jar + handle + blenderBase + 'M6 8H9M6 11H8',
    [jar + h(6.5, 7.5, 5, 1.75) + h(7.5, 10.75, 3.25, 1.5), r(13, 4.25, 8.75, 8.25, 3.5) + r(15.5, 6.25, 4.25, 4.25, 1.5),
      'M6.25 15.25H14.75L16 20Q16.5 22 14.5 22H6.5Q4.5 22 5 20Z' + c(10.5, 18.5, 1.375)],
    { light: jar, lightStroke: handle, dark: blenderBase + c(10.5, 17.75, 1.25), darkStroke: 'M6 8H9M6 11H8' }, c(10.5, 17.75, 1.25)),
  appliance('rice-cooker', 'kitchen rice cooker pot steam penanak nasi periuk pengukus panci dapur',
    lid + grip + 'M3.75 10V15Q3.75 20.75 9.5 20.75H14.5Q20.25 20.75 20.25 15V10M2 12H3.75M20.25 12H22' + r(9.25, 14, 5.5, 3.25, 1.25),
    [lid, r(8, 2, 8, 5, 2.25) + r(10, 4, 4, 2, .75),
      'M2 11.5Q12 13 22 11.5V14H21V15Q21 21.75 14.5 21.75H9.5Q3 21.75 3 15V14H2Z' + r(9, 14.5, 6, 3.75, 1.375)],
    { light: cooker, dark: [lid, r(9, 14, 6, 3.5, 1.5)], darkStroke: grip + 'M2 12H3.75M20.25 12H22' }),
  appliance('water-dispenser', 'water dispenser cooler bottle refill dispenser air minum galon isi ulang',
    vessel + dispenser + nozzle, [vessel + h(8, 6, 8, 2), r(3, 10.5, 18, 11.75, 3.25) +
      'M9 12.5H15a1 1 0 0 1 0 2H13V15a1 1 0 0 1-2 0V14.5H9a1 1 0 0 1 0-2Z' + drop],
    { light: vessel, dark: dispenser + r(8.25, 12.75, 7.5, 2.5, 1) + drop }, drop),
  appliance('dishwasher', 'kitchen dish washer clean plate mesin pencuci piring dapur cuci bersih',
    dishwasher + 'M4 7.75H20' + plates,
    r(3, 1.75, 18, 20.5, 4.5) + h(5, 7.5, 14, 1.75) + c(16.25, 4.625, 1) +
      'M7.5 16.5H9.75L8 11a1 1 0 0 1 2-.5L12 16.5H14L12.25 11a1 1 0 0 1 2-.5L16.25 16.5H16.5a1 1 0 0 1 0 2H7.5a1 1 0 0 1 0-2Z',
    { light: dishwasher, dark: 'M4 7.75V6.25Q4 2.75 7.5 2.75H16.5Q20 2.75 20 6.25V7.75Z' + c(16.25, 5.25, 1),
      darkStroke: plates }, c(16.25, 5.25, 1)),
  appliance('clothes-iron', 'iron laundry steam clothing setrika pakaian uap baju',
    iron + ironHandle, [iron + steam, 'M4.75 6.75Q4.75 3.25 8.25 3.25H14.5Q18 3.25 19 6.5L19.5 10.75H17.25L16.5 7.25Q16 5.75 14.5 5.75H8.25Q7.25 5.75 7.25 6.75a1.25 1.25 0 0 1-2.5 0Z'],
    { light: iron, dark: steam, darkStroke: ironHandle }, steam),
  appliance('hair-dryer', 'hair dryer blowdryer salon air pengering rambut udara salon kecantikan',
    fan + fanGrip + fanHub, [fan + c(15.5, 8.875, 2.5), 'M9.25 14.25L10.5 20Q10.75 22 13 22H15Q17.5 22 17 19.5L16.5 16Z'],
    { light: fan, dark: [fanGrip + 'Z', fanHub] }),
];

const broom = 'M13.75 9.25Q10.5 7 8 10L3 16.25Q2 17.5 3.5 18.5Q8 21.5 14 21Q15.5 21 15.75 19.5L16.5 14.25Q17 11.5 13.75 9.25Z';
const bristles = 'M6.5 20L8.5 16.5M11 20.75L12 17.5';
const broomstick = 'M14 9L19.25 2.75';
const dustpan = 'M6 12.25Q6.5 10.75 8 10.75H16Q17.5 10.75 18 12.25L21.5 19.25Q22.25 21 20.25 21H3.75Q1.75 21 2.5 19.25Z';
const sweep = 'M7.75 13.75Q12 15.75 16.25 13.75';
const pole = r(10.125, 2.5, 3.75, 8.25, 1.875);
const mop = 'M6.25 13H17.75L20.75 19.5Q21.25 20.75 20 20.75Q12 21.75 4 20.75Q2.75 20.75 3.25 19.5Z';
const suds = c(6.25, 6, 2.25) + c(13.75, 4.25, 1.5);
const soap = 'M2.5 15.25Q2.5 10.75 7 10.75L15.5 8.75Q21.5 7.25 21.5 13.25V15Q21.5 19.25 16 20.25L8.25 21.25Q2.5 22 2.5 15.25Z';
const soapTop = 'M2.75 14Q3 11.5 7 10.75L15.5 8.75Q20.5 7.5 21.25 11.75Q21.75 15 16 16L8 17.25Q2.5 18 2.75 14Z';
const tissue = 'M7 3.25H16.25C22.25 3.25 22.25 14 16.25 14H11.5';
const paper = 'M2.75 8.5C2.75 1.5 11.5 1.5 11.5 8.5V18Q10 19 8.5 18.25C6.5 17.25 5.25 18.5 5.25 20.75Q2.75 20.75 2.75 18Z';
const basket = 'M3 10Q12 11.5 21 10L19.75 17.5Q19.25 20.75 16 20.75H8Q4.75 20.75 4.25 17.5Z';
const fabric = 'M5 10Q3 3.25 9 4.75C11.5 .25 16 2.5 16.25 5.25Q21.5 4.75 19.25 10';
const slots = [8, 12, 16].map(x => v(x, 13, 5.25, 2)).join('');
const peg = 'M3.25 17.25L10 10L15 3Q15.75 2 16.75 2.75L21.25 7.25Q22 8.25 21 9L14 14L6.75 20.75Q6 21.5 5 20.5L3.5 19Q2.5 18 3.25 17.25Z';
const pivot = c(12, 12, 1.875);

const cleaning = [
  item('broom', 'broom sweep floor clean sapu menyapu lantai kebersihan',
    broom + bristles + broomstick,
    [broom + diagonal(7.25, 18.5, 8.75, 15.75, 1) + diagonal(11.5, 19, 12.5, 16.75, 1), diagonal(13, 10, 19.25, 2.75, 1.375)],
    { light: broom, darkStroke: broomstick + bristles }),
  item('dustpan', 'dustpan sweep clean dust debris debu pengki serokan sampah kebersihan',
    dustpan + pole + sweep,
    [dustpan + 'M8 13Q12 14.75 16 13A1 1 0 0 1 16.75 14.875Q12 17 7.25 14.875A1 1 0 0 1 8 13Z', r(9.5, 1.75, 5, 10.25, 2.5)],
    { light: dustpan, dark: pole, darkStroke: sweep }),
  item('mop', 'mop wash clean floor wet alat pel mengepel lantai basah kebersihan',
    mop + 'M12 2.5V9.5M8.25 13V10.75Q8.25 9.5 9.5 9.5H14.5Q15.75 9.5 15.75 10.75V13M9 16.5L8 21M15 16.5L16 21',
    [v(12, 1.5, 10), r(7.5, 8.75, 9, 3.5, 1.25),
      'M5.5 13.75H18.5L21.5 20Q22.25 21.5 20 21.5Q12 22.5 4 21.5Q1.75 21.5 2.5 20Z' +
      diagonal(9, 16, 8, 20, 1) + diagonal(15, 16, 16, 20, 1)],
    { light: mop, dark: r(8, 9.25, 8, 4, 1.25), darkStroke: 'M12 2.5V9.5M9 16.5L8 21M15 16.5L16 21' }),
  item('soap-bar', 'soap bar bubbles hygiene bath clean sabun batang busa mandi kebersihan',
    soap + suds + 'M3 15Q4 18 8 17.25L16 16Q20.5 15.25 21.5 12.75',
    [soap + diagonal(8, 14.25, 15, 12.75, 1.125), c(6.25, 5.75, 2.75) + c(13.75, 4.25, 2)],
    { light: soap, dark: [soapTop, suds] }),
  item('toilet-paper', 'toilet paper tissue roll bathroom tisu toilet gulungan kamar mandi',
    tissue + paper + 'M3.5 13H5M8.75 13H10.75',
    [paper + h(4.25, 12.75, 5.75, 2), 'M11.5 2.5H16C23.5 2.5 23.5 15 16 15H13V8Q13 4.5 11.5 2.5Z'],
    { light: tissue + 'V8Q11.5 4 7 3.25Z', dark: paper + h(4.25, 12.75, 5.75, 2) }),
  item('laundry-basket', 'laundry basket clothes washing hamper keranjang cucian pakaian baju kotor',
    basket + fabric + 'M8 14V17M12 14V17M16 14V17',
    [fabric + 'Q12 10.75 5 10Z', 'M2.25 11Q12 12.5 21.75 11L20.5 17.5Q20 21.75 16 21.75H8Q4 21.75 3.5 17.5Z' + slots],
    { light: fabric + 'Z', dark: basket + slots }),
  item('clothespin', 'laundry clothespin clothes peg clip jepitan pakaian jemuran penjepit baju',
    peg + pivot + 'M13.5 10.5L18.75 5.25M4.75 19.25L7.5 16.5',
    peg + c(12, 12, 2.25) + diagonal(14.5, 9.5, 17.5, 6.5, .875) + diagonal(5.75, 18.25, 8.5, 15.5, .875),
    { light: peg, dark: pivot, darkStroke: 'M13.5 10.5L18.75 5.25M4.75 19.25L7.5 16.5' }),
];

const ladder = 'M3 21L7 4Q7.25 3 8.25 3H13.25Q14.25 3 14.5 4L21 21M14.25 3.75L10.5 21';
const rungs = 'M6 8.25H13M5 12.75H12M4 17.25H11.25';
const head = 'M5 7L9 3Q10 2 11 3L19.75 11.75Q20.75 12.75 19.75 13.75L17.5 16Q16.5 17 15.5 16L10 10Q8.5 8.5 5.75 9.25Q3 10.25 5 7Z';
const shaft = 'M10.875 10.95L3.5 18.25Q2.5 19.25 3.5 20.25L4.25 21Q5.25 22 6.25 21L13.5 13.875';
const wrench = 'M10.5 9.5C9.75 5 13 2 17.25 2.75L14.25 5.75L15 9L18.25 9.75L21.25 6.75C22 11 19 14.25 14.5 13.5L7.75 20.25C5 23 .95 19 3.75 16.25Z';
const screwGrip = 'M8.25 10.75Q9.5 9.5 10.75 10.75L13.25 13.25Q14.5 14.5 13.25 15.75L8.75 20.25C5 24 0 19 3.75 15.25Z';
const shank = 'M12.25 11.75L18.25 5.75';
const bit = 'M17.5 5L20 2.5L21.5 4L19 6.5Z';
const jaws = 'M7 3Q6.25 7.5 10.25 10.25M17 3Q17.75 7.5 13.75 10.25';
const handles = 'M10.25 13.75Q6 16.5 5.25 21M13.75 13.75Q18 16.5 18.75 21';
const jawFill = 'M5.5 3Q5.5 1.75 7 1.75Q8.5 1.75 8.5 3Q8 7.25 12.5 9.5L10 12Q5 8 5.5 3Z' +
  'M18.5 3Q18.5 1.75 17 1.75Q15.5 1.75 15.5 3Q16 7.25 11.5 9.5L14 12Q19 8 18.5 3Z';
const plierFill = 'M10.5 12Q5 15 3.75 20.75Q3.5 22.25 5 22.5Q6.5 22.75 6.75 21Q7.75 17 12 14.5Z' +
  'M13.5 12Q19 15 20.25 20.75Q20.5 22.25 19 22.5Q17.5 22.75 17.25 21Q16.25 17 12 14.5Z';
const sawHandle = 'M14 5.5Q14 4 15.5 4H19.75Q21.25 4 21.25 5.5V14Q21.25 15.5 19.75 15.5H15.5Q14 15.5 14 14Z';
const blade = 'M14 6.25L3.75 10Q2.5 10.5 2.5 11.75V17.5Q2.5 19 4 18.25L5.25 17L6.75 18.25L8.25 16.5L10 17.5L11.5 15.75L13 16.5L14 14.5';
const drill = 'M3 6.25Q3 3.5 5.75 3.5H13Q15.75 3.5 15.75 6.25V9.5Q15.75 12.25 13 12.25H5.75Q3 12.25 3 9.5Z';
const drillGrip = 'M6.5 12.25L5.5 19.5Q5.25 21 6.75 21H11.25Q12.75 21 12.5 19.5L11.25 12.25';
const drillBit = 'M15.75 5.75H18.75V10H15.75M18.75 7.875H22';
const measure = 'M3 11.75C3 .25 19 .25 19 11.75V17Q19 20.5 15.5 20.5H6.5Q3 20.5 3 17Z';
const roller = r(3, 3, 14, 6.5, 2);
const wire = 'M17 6.25H19.25Q21 6.25 21 8V10.5Q21 12.25 19 12.5L12 13.5Q10 13.75 10 15.25';
const stem = r(7.875, 15.25, 4.25, 6.25, 1.75);
const box = r(2.75, 6.75, 18.5, 14, 3.5);
const buckles = v(7.5, 10.5, 5, 2.25) + v(16.5, 10.5, 5, 2.25);
const boxHandle = 'M8.25 6.75V5.25Q8.25 3 10.5 3H13.5Q15.75 3 15.75 5.25V6.75';

const tools = [
  tool('ladder', 'ladder folding step climb tangga lipat pijakan naik',
    ladder + rungs,
    [diagonal(3, 21, 7, 3), h(6, 3, 9), diagonal(14.25, 3, 10.5, 21), diagonal(14.25, 3, 21, 21),
      h(5.25, 8.25, 8.5, 2.125), h(4.25, 12.75, 8.5, 2.125), h(3.25, 17.25, 8.5, 2.125)],
    { lightStroke: ladder, darkStroke: rungs }),
  tool('hammer', 'hammer nail construction carpenter palu martil paku bangunan tukang',
    head + shaft, [head, diagonal(5, 19.5, 12, 12.5, 2.5)], { light: shaft + 'Z', dark: head }),
  tool('wrench', 'wrench spanner bolt nut workshop kunci pas inggris baut mur bengkel',
    wrench, wrench + c(6, 18.25, 1.375),
    { light: wrench + c(6, 18.25, 1.375), dark: 'M10.5 9.5C9.75 5 13 2 17.25 2.75L14.25 5.75L15 9L18.25 9.75L21.25 6.75C22 11 19 14.25 14.5 13.5Z' }),
  tool('screwdriver', 'screwdriver fastener workshop obeng sekrup bengkel putar',
    screwGrip + shank + bit + 'M6.5 17.5L9.25 14.75',
    [screwGrip + diagonal(6, 18, 9.25, 14.75, 1), diagonal(12, 12, 19, 5, 1.125), diagonal(18.25, 5.75, 20.5, 3.5, 1.75)],
    { lightStroke: shank, dark: screwGrip + diagonal(6.5, 17.5, 9.25, 14.75, .875) + bit }),
  tool('pliers', 'pliers grip pinch cutters tang jepit penjepit pemotong',
    jaws + handles + c(12, 12, 2.625),
    [jawFill, plierFill, c(12, 12, 3.5) + c(12, 12, 1.125)],
    { lightStroke: jaws, dark: [plierFill, c(12, 12, 2.625) + c(12, 12, 1.125)] }),
  tool('hand-saw', 'handsaw hand saw wood cut blade carpenter gergaji tangan kayu potong tukang',
    sawHandle + blade + 'M17.75 7.5V12',
    [sawHandle + v(17.625, 6.5, 6.5, 2.5), 'M12.5 6.25L3.75 9.5Q1.75 10 1.75 11.75V18.25Q1.75 20.5 3.5 19.5L5.25 18L6.75 19.25L8.25 17.5L10 18.5L12.5 16Z'],
    { light: blade + 'Z', dark: sawHandle + v(17.625, 6.5, 6.5, 2.5) }),
  tool('drill', 'power drill cordless electric bit bor listrik lubang mesin',
    drill + drillGrip + drillBit + 'M6.5 7.75H9.5',
    [drill + h(5.5, 7.75, 5.5, 2.25), drillGrip + 'Z', r(17, 5, 2.75, 5.75, 1), h(18.5, 7.875, 4.25, 2)],
    { light: drillGrip + 'Z', dark: drill + h(5.5, 7.75, 5.5, 2.25), darkStroke: drillBit }),
  tool('tape-measure', 'measuring tape measure length ruler meteran gulung ukur panjang penggaris',
    measure + c(11, 11.5, 3.375) + 'M14 20.5H21.75V17.75',
    [measure + c(11, 11.5, 4.25), h(11.75, 20.5, 11, 2.25), v(21.625, 16.75, 4.875, 2.25)],
    { light: measure, dark: c(11, 11.5, 3.75), darkStroke: 'M14 20.5H21.75V17.75' }),
  tool('paint-roller', 'paint roller wall decorate decorating rol cat dinding mengecat kuas',
    roller + wire + stem,
    [r(2, 2, 16, 8.5, 2.875), r(7.125, 15, 5.75, 7.25, 2.375),
      'M16 5H19.25Q22.125 5 22.125 8V10.5Q22.125 13 19.25 13.5L12 14.5Q11 14.75 11 16H9Q9 12.875 12 12.5L19 11.5Q20 11.375 20 10.25V8Q20 7.25 19 7.25H16Z'],
    { lightStroke: wire, dark: roller + stem }),
  tool('toolbox', 'toolbox toolkit equipment case carry kotak perkakas peralatan tukang',
    box + boxHandle + 'M2.75 12.5Q12 14 21.25 12.5', [r(2, 6, 20, 15.5, 4.25) + buckles + h(10, 13, 4, 1.75),
      'M7.25 7V5.25Q7.25 2 10.5 2H13.5Q16.75 2 16.75 5.25V7H14.5V5.25Q14.5 4 13.25 4H10.75Q9.5 4 9.5 5.25V7Z'],
    { light: box, dark: buckles, darkStroke: boxHandle + 'M2.75 12.5Q12 14 21.25 12.5' }, buckles),
];

export default [...furniture, ...appliances, ...cleaning, ...tools];
