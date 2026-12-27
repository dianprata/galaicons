import { c, r, icon } from '../draw.mjs';

const nature = (id, ...parts) => icon(id, 'nature', ...parts);

const canopy = 'M8 17C1 17 1 8.75 5.8 7.75C6.6.7 17.4.7 18.2 7.75C23 8.75 23 17 16 17Z';
const pine =
  'M11.2 3Q12 1.8 12.8 3L18 9Q18.8 10 17.5 10H15.5L20.4 16.6Q21.4 18 19.5 18H4.5Q2.6 18 3.6 16.6L8.5 10H6.5Q5.2 10 6 9Z';
const petals =
  'M8.65 6.2C8.45 1.4 15.55 1.4 15.35 6.2C19.45 3.6 23.05 9.85 18.7 12C23.05 14.15 19.45 20.4 15.35 17.8C15.55 22.6 8.45 22.6 8.65 17.8C4.55 20.4.95 14.15 5.3 12C.95 9.85 4.55 3.6 8.65 6.2Z';
const leaf =
  'M6 18C1.7 13.6 4.3 6.6 11.4 5.4Q16.6 4.5 19.2 2.9Q20.7 2.1 20.8 3.9C21.8 15.7 14.6 24.1 6 18Z';
const seedLeft = 'M11.95 15C6.2 15.5 2.85 12.5 2.85 7.35C8.4 6.9 11.75 10 11.95 15Z';
const seedRight = 'M12 11.25C11.85 5.7 15.15 2.7 21.15 3C21.1 8.3 18.2 11.55 12 11.25Z';
const peak = 'M2.6 18.35 10.35 4.6Q12 1.6 13.65 4.6L21.4 18.35Q22.1 20 20.3 20H3.7Q1.9 20 2.6 18.35Z';
const snow = 'M6.6 11.25 10 12.5 12 10.7 14.1 12.5 17.4 11.25';
const cactus =
  'M9.6 21V16H8C4.6 16 2.75 14.1 2.75 11V9A1.75 1.75 0 0 1 6.25 9V11Q6.25 12.5 8 12.5H9.6V5A2.4 2.4 0 0 1 14.4 5V10H16Q17.75 10 17.75 8.5V7A1.75 1.75 0 0 1 21.25 7V8.5Q21.25 13.5 16 13.5H14.4V21Z';
const cap = 'M5 13Q2.5 13 2.5 10.8C2.5 6.7 7.5 3 12 3S21.5 6.7 21.5 10.8Q21.5 13 19 13Z';
const spots = c(7, 9.25, 1.125) + c(11.5, 6.75, 1.25) + c(16, 9.25, 1.125);
const stalk = 'M9.25 13 8 18.25Q7.5 21 10.25 21H13.75Q16.5 21 16 18.25L14.75 13Z';
const frond =
  'M12.5 9C7.5 8.2 6 11.75 4.9 14Q2.8 10 6.4 7.6L2.6 8.5Q4.9 2.5 11 5.75Q14.75.25 20.6 4.25L16.85 6Q21.75 7.1 21 12.5Q17.8 8.8 12.5 9Z';
const trunk = 'M12.5 9Q12.2 15.8 7.5 20.75H13.35Q16.45 14.7 14.4 9';
const bloom =
  'M5.75 8.75V4.1Q5.75 3.1 6.75 3.9L9.4 6.2L11.4 3Q12 2 12.6 3L14.6 6.2L17.25 3.9Q18.25 3.1 18.25 4.1V8.75A6.25 6.25 0 0 1 5.75 8.75Z';
const wings =
  'M12 11C8.4 4.2 2.5 2.2 2.5 6.5Q2.5 11.5 6 13C.85 18.75 7.75 23.75 12 15.1C16.25 23.75 23.15 18.75 18 13Q21.5 11.5 21.5 6.5C21.5 2.2 15.6 4.2 12 11Z';
const bee = 'M5 12.5C5 6 19 6 19 12.5Q19 17.25 12 21Q5 17.25 5 12.5Z';
const leftWing = 'M10.5 8C10.35 1.3 2.35 2.35 2.55 7.55Q2.6 10.9 5.5 11';
const rightWing = 'M13.5 8C13.65 1.3 21.65 2.35 21.45 7.55Q21.4 10.9 18.5 11';
const bird =
  'M2.75 12.4Q8.8 13.35 11.6 7.4C13.55 2.85 19.1 3.35 19.7 8L21.5 9.6L19.25 10.4C17.5 17.8 10.7 21.8 2.75 18.75L6.55 16.25Z';
const pad =
  'M12 11.5C9.2 11.5 5.3 16.4 5.5 18.7C5.8 22.15 9.85 20.15 12 20.15C14.15 20.15 18.2 22.15 18.5 18.7C18.7 16.4 14.8 11.5 12 11.5Z';
const toes = (a, b) => c(4.25, 10.5, a) + c(9, 5.75, b) + c(15, 5.75, b) + c(19.75, 10.5, a);
const quill =
  'M6.1 17.9C3.55 13.75 5.5 9.5 9.15 5.85C16.55-1.55 25.55 6.7 19 14L14.5 14.5L15.75 16.4Q10.8 20.5 6.1 17.9Z';
const fan =
  'M9 20.5 3.25 12C1.25 8.75 3.75 5.5 6.5 6Q7.8 2.6 12 3Q16.2 2.6 17.5 6C20.25 5.5 22.75 8.75 20.75 12L15 20.5Z';
const flame = 'M9.4 9Q12 7.8 11 2.75C19.9 6.25 19.4 16.5 12 16.5Q3.85 16.5 7.35 6.7Z';
const falls = 'M8 19.6V7Q8 3.5 4.5 3.5H15Q19 3.5 19 7.5V20';
const foam = 'M2.5 19Q4.9 16.5 7.25 19T12 19T16.75 19T21.5 19';
const nut = 'M5.75 11Q5.8 18 10 19.6L12 21 14 19.6Q18.2 18 18.25 11Z';
const hat = 'M6.75 11Q4.5 11 4.5 9Q4.5 5.6 8.75 5.6H15.25Q19.5 5.6 19.5 9Q19.5 11 17.25 11Z';
const bamboo = r(5, 3, 5.5, 9, 1.5) + r(5, 12, 5.5, 9, 1.5);
const shoot = 'M13.5 11C13.45 6.9 17.35 4.35 21 4Q20 10.1 13.5 11Z';
const shootLow = 'M13.5 16Q19.5 14.8 21 20Q15.5 21 13.5 16Z';

export default [
  nature(
    'tree',
    'pohon rindang hutan hijau tanaman alam oak forest woods nature park',
    canopy + 'M12 21V10M12 14 8.75 11.25M12 12.5 15 10',
    [
      canopy + 'M7.85 11.65Q7.15 10.1 9 10L12 12.7 15.3 9.6Q17.25 9.25 16.6 11L13 14.65V17H11V14.65Z',
      r(10.75, 15.75, 2.5, 6, 1),
    ],
    canopy,
  ),
  nature(
    'pine-tree',
    'pohon cemara pinus natal pepohonan evergreen forest fir spruce christmas',
    pine + 'M12 18V21.5',
    [pine, r(10.625, 16.75, 2.75, 5.5, 1)],
    'M8.5 10H15.5L20.4 16.6Q21.4 18 19.5 18H4.5Q2.6 18 3.6 16.6Z',
  ),
  nature(
    'flower',
    'bunga kembang daisy kelopak mekar taman botanical bloom garden blossom nature',
    petals + c(12, 12, 3),
    petals + c(12, 12, 3.25),
    petals + c(12, 12, 3),
  ),
  nature(
    'leaf',
    'daun hijau organik lingkungan alam pohon herbal green ecology environment organic plant eco',
    leaf + 'M3 21 14 10',
    [
      leaf + 'M5.8 17.9 14 9.7Q15.95 9.35 15.45 11.2L7.25 19.45Z',
      'M2 20.55 6.5 16 8 17.5 3.5 22Q1.3 22.75 2 20.55Z',
    ],
    leaf,
  ),
  nature(
    'sprout',
    'tunas bibit tumbuh kecambah tanaman berkebun pertanian seed seedling growth gardening plant',
    seedLeft + seedRight + 'M12 11.25V20.75M7.75 20.75H16.25',
    [seedLeft, seedRight, r(10.875, 10.5, 2.25, 11, 1), r(6.75, 19.75, 10.5, 2.25, 1.125)],
    [seedLeft, seedRight],
  ),
  nature(
    'mountain',
    'gunung puncak mendaki pegunungan salju pendakian bukit alam hiking summit peak alpine snow hill',
    peak + snow,
    peak + 'M8.25 11 12 4.5 15.75 11 14.3 11.45 12 9.4 9.7 11.45Z',
    snow + 'L21.4 18.35Q22.1 20 20.3 20H3.7Q1.9 20 2.6 18.35Z',
  ),
  nature(
    'cactus',
    'kaktus gurun tanaman sukulen berduri desert succulent arizona plant dry',
    cactus + 'M7 21H17',
    [cactus, r(5.75, 20, 12.5, 2, 1)],
    'M9.6 21V5A2.4 2.4 0 0 1 14.4 5V21Z',
  ),
  nature(
    'mushroom',
    'jamur cendawan hutan tumbuhan fungi fungus forest wild',
    cap + stalk,
    [
      cap + spots,
      'M9 12 7.25 18.25Q6.75 21.5 10.25 21.5H13.75Q17.25 21.5 16.75 18.25L15 12Z' +
        r(9.5, 13.5, 5, 1.75, 0.875),
    ],
    cap,
    spots,
  ),
  nature(
    'palm-tree',
    'pohon kelapa palem pantai pulau tropis liburan coconut beach island summer tropical',
    frond + trunk + 'M3 20.75H18',
    [frond, trunk + 'Z', r(2, 19.75, 17, 2, 1)],
    frond,
  ),
  nature(
    'tulip',
    'tulip bunga kuntum tangkai kebun musim semi flower bouquet blossom garden spring',
    bloom + 'M12 15V21M12 21Q8 21 5 17M12 21Q16 21 19 17',
    [
      bloom,
      r(10.875, 13, 2.25, 8.25, 1),
      'M3.5 16Q9.65 15.75 12 20Q14.35 15.75 20.5 16Q18.7 22 12 22Q5.3 22 3.5 16Z',
    ],
    bloom,
  ),
  nature(
    'butterfly',
    'kupu kupu serangga sayap terbang insect wings moth flying bug',
    wings + 'M12 15.1V10Q12 5.5 9.75 3.5M12 10Q12 5.5 14.25 3.5',
    [
      wings + c(6.5, 9, 1.5) + c(17.5, 9, 1.5),
      'M11 11Q11 6.5 9 4.1Q8.6 2.3 10.5 2.9L12 6 13.5 2.9Q15.4 2.3 15 4.1Q13 6.5 13 11Z',
    ],
    wings,
  ),
  nature(
    'bee',
    'lebah madu tawon serangga sayap honey insect bumblebee wasp',
    bee + leftWing + rightWing + 'M5 12H19M6.3 16H17.7',
    [
      bee + r(6.25, 11.25, 11.5, 2, 1) + r(7.75, 15.25, 8.5, 1.875, 0.875),
      leftWing + 'Z',
      rightWing + 'Z',
    ],
    bee,
  ),
  nature(
    'bird',
    'burung terbang merpati satwa hewan bird dove flying animal wildlife',
    bird + 'M9 15Q12.25 14.85 13.25 12',
    bird +
      c(16.25, 8.125, 1.125) +
      'M8.75 14Q11.25 13.85 12.4 11.5Q14.05 10.6 14.1 12.6Q13 15.75 9 16Q7.25 15 8.75 14Z',
    bird,
    c(16.25, 8.125, 1),
  ),
  nature(
    'paw-print',
    'jejak kaki hewan kucing anjing telapak peliharaan binatang cat dog pets animal tracks',
    pad + toes(1.75, 1.875),
    [pad, toes(2.25, 2.375)],
    pad,
  ),
  nature(
    'feather',
    'bulu burung pena ringan menulis sayap plume quill write light bird wing',
    quill + 'M3 21 14.75 9.25',
    [
      quill + 'M5.6 17.3 14.1 8.8Q16.4 8.1 15.55 10.25L7.25 18.55Z',
      'M2.25 20.25 6 16.5 7.5 18 3.75 21.75Q1.5 22.5 2.25 20.25Z',
    ],
    'M6.1 17.9C3.55 13.75 5.5 9.5 9.15 5.85Q13.75 1.25 18.25 5.75Z',
  ),
  nature(
    'shell',
    'kerang cangkang pantai laut mutiara seashell sea ocean beach pearl',
    fan + 'M6.5 6 10 16M17.5 6 14 16M12 3V15',
    fan +
      'M6.75 7.75Q7.4 6.2 8.5 7.2L10.75 15.8Q10.1 17.2 9 16.35ZM17.25 7.75Q16.6 6.2 15.5 7.2L13.25 15.8Q13.9 17.2 15 16.35Z' +
      r(11, 5, 2, 9.5, 1),
    'M6.5 6Q7.8 2.6 12 3Q16.2 2.6 17.5 6L14 16H10Z',
  ),
  nature(
    'campfire',
    'api unggun kemah bakar nyala kayu hangat bonfire wood fire camping outdoors heat',
    flame + 'M4 21.25 20 17.25M4 17.25 20 21.25',
    [
      flame + 'M11.9 10Q15.5 13.2 12 15.75Q8.75 14.45 11.9 10Z',
      'M3.5 20.25 19.75 16.25Q21.95 16.8 20.25 18.4L4.25 22.25Q2 22 3.5 20.25Z',
      'M20.5 20.25 4.25 16.25Q2.05 16.8 3.75 18.4L19.75 22.25Q22 22 20.5 20.25Z',
    ],
    flame,
  ),
  nature(
    'waterfall',
    'air terjun sungai aliran alam wisata tebing river water cascade cliff stream',
    falls + 'M4.5 3.5Q2.5 3.5 2.5 6V11H8M12 8V13M15.5 11V15' + foam,
    [
      'M2 10V6Q2 2.75 5.5 2.75H15Q20 2.75 20 7.75V15.75Q16.75 14.5 13 16Q10.5 17.5 8 16V7Q8 5 6.25 5V10Z' +
        r(11, 6.75, 2, 7.25, 1) +
        r(15, 9.5, 2, 5.5, 1),
      'M2 18.5Q4.5 16 7 18.5T12 18.5T17 18.5T22 18.5Q22.8 21 22 21Q19.5 23.5 17 21T12 21T7 21T2 21Q1 21 2 18.5Z',
    ],
    falls + 'L14.5 17.75 12 19 9.5 20Z',
  ),
  nature(
    'acorn',
    'biji ek buah pohon musim gugur hutan oak nut seed autumn forest',
    nut + hat + 'M12 5.6Q12 3 14.25 2.5M9.5 14Q9.65 15.6 11 16.25',
    [
      nut + 'M8.25 13Q9.25 11.5 10.25 13Q10.35 14.6 11.75 15.5Q12.5 17.5 10.5 17.25Q7.9 15.75 8.25 13Z',
      'M6.75 9.75Q3.6 9.75 3.6 8Q3.6 4.6 8.75 4.6H15.25Q20.4 4.6 20.4 8Q20.4 9.75 17.25 9.75Z',
      'M11 5Q11 1.5 14.75 1.5Q16.4 3.25 14.5 3.6Q13 3.75 13 5Z',
    ],
    nut,
  ),
  nature(
    'bamboo',
    'bambu batang rumpun daun hutan tropis cane stalk grove forest leaves zen',
    bamboo + shoot + shootLow + 'M10.5 12 13.5 11M10.5 14.5 13.5 16',
    [
      r(4.5, 2.25, 6.75, 8.75, 1.75),
      r(4.5, 13, 6.75, 8.75, 1.75),
      'M10 11Q13 10 15 6Q17.5 3 21.75 3Q20.75 11 13.5 11.5L10 13Z',
      'M10 14Q19 13 21.75 20.5Q16.5 22 13 17L10 16Z',
    ],
    bamboo,
  ),
];
