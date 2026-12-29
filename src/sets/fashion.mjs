import { c, layeredIcon, r } from '../draw.mjs';
import { v } from './studio-common.mjs';

const fashion = (id, words, ...art) => layeredIcon(id, 'shopping',
  'fashion clothing wear outfit store pakaian busana mode toko ' + words, ...art);

const shirt = 'M8.5 3.5Q12 5 15.5 3.5L20.75 6.25Q21.75 6.75 21.25 8L20 11Q19.5 12 18.5 11.5L17.5 11V18.75Q17.5 20 16.25 20.25Q12 21 7.75 20.25Q6.5 20 6.5 18.75V11L5.5 11.5Q4.5 12 4 11L2.75 8Q2.25 6.75 3.25 6.25Z';
const collar = 'M8.5 3.5C9 8.75 15 8.75 15.5 3.5';
const tee = 'M7.25 2.75C8 10 16 10 16.75 2.75L21.5 5.5Q23 6.5 22.25 8.25L20.75 11.75Q20 13.25 18.5 12.5V19Q18.5 21 16.5 21.25Q12 22 7.5 21.25Q5.5 21 5.5 19V12.5Q4 13.25 3.25 11.75L1.75 8.25Q1 6.5 2.5 5.5Z';
const hood = 'M7.5 6C7.75 1.25 16.25 1.25 16.5 6L12 9Z';
const jacket = 'M7.5 6Q3 7 3 12V18Q3 19 4 19H7V21H17V19H20Q21 19 21 18V12Q21 7 16.5 6L12 9Z';
const cuffs = 'M7 19V13M17 19V13M10 9V12M14 9V12';
const coat = 'M7 7.5Q2 8 2 13V18Q2 19.75 3.5 19.75H5V12.5a1 1 0 0 1 2 0V20.5Q7 22 8.5 22H15.5Q17 22 17 20.5V12.5a1 1 0 0 1 2 0V19.75H20.5Q22 19.75 22 18V13Q22 8 17 7.5L12 10.75Z';
const skirt = 'M8.75 10.5L4.5 18.75Q4 19.75 5.25 20Q12 22.5 18.75 20Q20 19.75 19.5 18.75L15.25 10.5Z';
const bodice = 'M8.75 10.5Q6.75 8 6.75 5V3H9.25C9.25 6.5 14.75 6.5 14.75 3H17.25V5Q17.25 8 15.25 10.5Z';
const denim = 'M6 3H18L20 19.75Q20 21 18.75 21H15Q14 21 13.75 20L12 11L10.25 20Q10 21 9 21H5.25Q4 21 4 19.75Z';
const belt = 'M5.5 7Q12 8.5 18.5 7';
const cuff = 'M5 3H14V7H5Z';
const sock = 'M5 7V13Q5 15.5 7.25 17L13.25 21Q16.5 23 18.75 20C20.5 17.5 18.75 15.5 16.75 14.25L14 12.5V7Z';
const heel = 'M5 12Q10.5 12 10.5 19';
const cap = 'M3 14.25V12C3 1.75 18.25 1.75 18.25 12V13Q10 16.5 3 14.25Z';
const bill = 'M3 14.25Q8.25 19 17.5 19Q23 19 20.75 16L18.25 13';
const crown = 'M10.5 4.5Q6.75 6.25 7.5 14.875';
const hook = 'M9.25 5.5A2.75 2.75 0 1 1 14 7.375L12 9.25V11';
const rack = 'M11 11.5Q12 10.75 13 11.5L20.5 16.25Q22.5 18 20 19Q12 21 4 19Q1.5 18 3.5 16.25Z';
const bag = 'M4 10Q4.25 8 6.5 8H17.5Q19.75 8 20 10L21.25 18Q21.5 21 18.75 21H5.25Q2.5 21 2.75 18Z';
const handles = 'M8 10V6.75C8 1 16 1 16 6.75V10';
const clasp = 'M3.75 12.5Q12 16.5 20.25 12.5M12 14.5V16.75';
const watch = c(12, 12, 6.75);
const straps = 'M7.75 6.75L8.25 3.5Q8.5 2.5 9.5 2.5H14.5Q15.5 2.5 15.75 3.5L16.25 6.75M7.75 17.25L8.25 20.5Q8.5 21.5 9.5 21.5H14.5Q15.5 21.5 15.75 20.5L16.25 17.25';
const time = 'M12 8.75V12L14.5 13.75';
const bottle = 'M4.25 14Q4.25 8.75 9.5 8.75H14.5Q19.75 8.75 19.75 14V17Q19.75 21 15.75 21H8.25Q4.25 21 4.25 17Z';
const stopper = 'M9.5 8.75L8 4.25Q7.5 2.75 9 2.75H15Q16.5 2.75 16 4.25L14.5 8.75Z';

export default [
  fashion('t-shirt', 'tee short sleeve casual shirt baju kaos kaus lengan pendek',
    shirt + collar, tee, { light: shirt, dark: collar + 'Q12 5 8.5 3.5Z' }),
  fashion('hoodie', 'sweatshirt jacket pullover warm jaket tudung sweter',
    hood + jacket + cuffs, [coat + v(10, 11, 3, 1.5) + v(14, 11, 3, 1.5), hood],
    { light: jacket, dark: hood, darkStroke: cuffs }),
  fashion('dress', 'gown skirt party formal gaun rok pesta terusan',
    bodice + skirt, [bodice, 'M8.5 12H15.5L20 19Q21 20.5 19 21Q12 23.5 5 21Q3 20.5 4 19Z'],
    { light: skirt, dark: bodice }),
  fashion('trousers', 'pants jeans denim long celana panjang jins',
    denim + belt, denim + 'M7.5 6Q12 7 16.5 6a.875 .875 0 0 1 .375 1.75Q12 8.75 7.125 7.75a.9 .9 0 0 1 .375-1.75Z',
    { light: denim, dark: belt + 'L18 3H6Z' }),
  fashion('sock', 'socks pair stocking foot footwear kaus kaki kaos kaki',
    cuff + sock + heel, [r(4, 2, 11, 4, 1.5), 'M4 7.75H15V12L18 13.75C24 17.5 19 25 13 21.75L6.5 17.5Q4 16 4 13Z'],
    { light: sock, dark: [cuff, heel + 'L7.25 17Q5 15.5 5 13Z'] }),
  fashion('cap', 'hat baseball visor sun topi bisbol',
    cap + bill + crown, [cap, 'M6 16.75Q12 18 19 14.5L21.25 16Q24.5 20 17.5 20Q10 20 6 16.75Z'],
    { light: cap, dark: bill + 'Q10 16.5 3 14.25Z', darkStroke: crown }),
  fashion('hanger', 'clothes rack wardrobe laundry gantungan baju lemari penatu',
    rack + hook, [rack, 'M8 5.5a4 4 0 1 1 7 2.625L13.25 10V12H10.75V9.5Q10.75 9 11.25 8.5L13 6.5A1.5 1.5 0 1 0 10.5 5.5a1.25 1.25 0 0 1-2.5 0Z'],
    { light: rack, darkStroke: hook }),
  fashion('handbag', 'purse leather accessory bag tas tangan jinjing kulit aksesori',
    bag + handles + clasp, [bag + 'M6.75 12Q12 14.5 17.25 12a1 1 0 0 1 .75 1.875L13 15.25V16.75a1 1 0 0 1-2 0V15.25L6 13.875A1 1 0 0 1 6.75 12Z',
      'M7 9V6.75C7 0 17 0 17 6.75V9H15V6.75C15 2.75 9 2.75 9 6.75V9Z'],
    { light: bag, darkStroke: handles + clasp }),
  fashion('wristwatch', 'watch analog time accessory clock jam tangan waktu aksesori',
    watch + straps + time,
    [r(7, 1.5, 10, 6, 2.5), r(7, 16.5, 10, 6, 2.5), c(12, 12, 7.5) + 'M11 8.75a1 1 0 0 1 2 0V11.5L15 13a1 1 0 0 1-1.25 1.625L11 12.5Z'],
    { light: watch, darkStroke: straps + time }),
  fashion('perfume', 'fragrance scent aroma beauty cosmetics bottle parfum wangi kecantikan botol minyak wangi',
    bottle + stopper + c(12, 15, 2.5), [bottle + c(12, 15, 3.25), r(7.5, 1.75, 9, 5.5, 1.75)],
    { light: bottle, dark: [stopper, c(12, 15, 2.625)] }),
];
