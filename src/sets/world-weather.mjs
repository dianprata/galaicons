import { c, part, dot, line, plate, group } from './world-parts.mjs';

const sky = group('weather');
const orb = c(12, 12, 9);
const half = 'M12 3A9 9 0 0 1 12 21Z';
const eclipse = 'M19 12A7 7 0 1 1 5 12Q12 19 19 12Z';
const star = 'M15 3L17 7L21.5 7.5L18 11L19 15.5L15 13L11 15.5L12 11L8.5 7.5L13 7Z';
const meteor = 'M16 3L12 8L21 4L16 11L21 10L13 19A6 6 0 1 1 5 10Z';
const lights = 'M3 9Q8 11 11 7Q16 1 21 4V14Q16 11 11 17Q8 21 3 19Z';
const high = 'M6 13A3.5 3.5 0 0 1 6 6Q7 2 12 2.5Q16 2.5 17 6A3.5 3.5 0 0 1 17 13Z';
const low = 'M8 17A3 3 0 0 1 8 11A5 5 0 0 1 18 11A3 3 0 0 1 18 17Z';
const highCloud = part(high);
const lowCloud = part(low);
const shower = [line(9, 20, 8, 21.5), line(14, 20, 13, 21.5), line(19, 20, 18, 21.5)];
const drops = 'M7 8Q2.5 13 2.5 16.5A4.5 4.5 0 0 0 11.5 16.5Q11.5 13 7 8Z';
const gauge = 'M6 10L8 21H16L18 10Z';
const stem = 'M6 13V5A3 3 0 0 1 12 5V13A5 5 0 1 1 6 13Z';
const hot = 'M9 15V6M7.5 16.5A1.5 1.5 0 1 0 10.5 16.5A1.5 1.5 0 1 0 7.5 16.5Z';
const cold = 'M7.5 16.5A1.5 1.5 0 1 0 10.5 16.5A1.5 1.5 0 1 0 7.5 16.5Z';
const day = 'M6 12A6 6 0 0 1 18 12Z';
const rays = [
  line(12, 2, 12, 3),
  line(4.5, 5, 6, 6.5),
  line(19.5, 5, 18, 6.5),
  line(2, 12, 3, 12),
  line(21, 12, 22, 12),
];
const hurricane = 'M20 3Q14 5 14 7C24 10 17 22 4 21Q9 19 10 17C0 13 7 2 20 3Z';
const ice = 'M3 4H21V8L19 14L16 8L13 21L10 8L6 17L3 8Z';
const heat = (x) => part('M' + x + ' 21q-3-4 0-9t0-9', 'M' + (x - 1) + ' 22q-3.5-5 0-10t0-9l2-1q3.5 5 0 10t0 9Z');
const swell = (y) => {
  const wave = 'M2.5 ' + y + 'q2.4 0 4.75-2q4.75 4 9.5 0q2.35 2 4.75 2';
  return part(wave, wave + 'v2q-2.5 0-4.75-1.65q-4.75 3.3-9.5 0q-2 1.65-4.75 1.65Z');
};
const tide = 'M3 19C3 10 9 3 16 4Q21 4 21 11Q16 7 13 11C8 16 16 20 21 19Z';
const sand = 'M2 19Q7 9 15 15L22 19Z';
const house = 'M6 16V9L12 4L18 9V16L16.75 15Q12 19 7.25 15Z';

export default [
  sky(
    'full-moon',
    'bulan purnama malam terang kawah lunar crater night',
    orb,
    plate(orb, part(c(9, 9, 2)), dot(15.5, 12, 1.25), dot(11, 16, 1.3)),
  ),
  sky(
    'half-moon',
    'bulan separuh setengah fase perbani malam lunar phase quarter',
    half,
    part(orb + 'M12 3V21', orb + 'M11 5A7 7 0 0 0 11 19Z'),
  ),
  sky(
    'solar-eclipse',
    'gerhana matahari bulan langit cahaya sun moon sky',
    eclipse,
    plate(c(12, 12, 7), part('M5 12Q12 19 19 12', 'M6.5 12Q12 18 17.5 12Q12 22 6.5 12Z')),
    line(12, 2, 12, 3),
    line(3, 12, 2, 12),
    line(22, 12, 21, 12),
    line(12, 21, 12, 22),
    line(5, 5, 5.5, 5.5),
    line(19, 5, 18.5, 5.5),
    line(19, 19, 18.5, 18.5),
    line(5, 19, 5.5, 18.5),
  ),
  sky(
    'shooting-star',
    'bintang jatuh meteor malam angkasa langit wishing trail night',
    star,
    part(star),
    line(3, 15, 7, 11),
    line(4, 20, 8, 16),
    line(10, 21, 12, 19),
  ),
  sky(
    'constellation',
    'rasi bintang malam gugus langit zodiak stars pattern sky night zodiac',
    'M5 14L17 6L14 16Z',
    line(4, 5, 5, 14),
    line(5, 14, 17, 6),
    line(17, 6, 14, 16),
    line(14, 16, 20, 20),
    ...[
      [4, 5],
      [5, 14],
      [17, 6],
      [14, 16],
      [20, 20],
    ].map(([x, y]) => part(c(x, y, 1.8), c(x, y, 2.1))),
  ),
  sky(
    'aurora',
    'aurora cahaya utara kutub langit malam northern lights polar night',
    lights,
    plate(lights, line(7, 12, 7, 17), line(12, 9, 12, 14), line(17, 6, 17, 11)),
    dot(5, 4),
    dot(19, 19.5),
  ),
  sky(
    'comet',
    'komet bintang berekor angkasa langit meteor space tail fireball',
    meteor,
    plate(meteor, part(c(9, 15, 3))),
  ),
  sky(
    'cloud-drizzle',
    'gerimis rintik hujan ringan awan light rain shower',
    high,
    highCloud,
    dot(5, 17, 1.1),
    dot(12, 17, 1.1),
    dot(19, 17, 1.1),
    dot(8.5, 21, 1.1),
    dot(15.5, 21, 1.1),
  ),
  sky(
    'cloud-hail',
    'hujan es batu awan butiran beku ice pellets hailstorm',
    high,
    highCloud,
    ...[5, 12, 19].map((x) => part(c(x, 19, 2), c(x, 19, 2.35))),
  ),
  sky(
    'cloud-wind',
    'awan berangin embusan angin kencang cloudy breeze gusts windy',
    high,
    highCloud,
    part('M3 17H18A2 2 0 1 0 16 15', 'M3 16H18A1 1 0 1 0 17 15H15A3 3 0 1 1 18 18H3Z'),
    line(7, 21, 13, 21),
  ),
  sky(
    'cloud-fog',
    'awan mendung kabut tebal berkabut cloudy mist overcast',
    high,
    highCloud,
    line(3, 17, 10, 17),
    line(14, 17, 21, 17),
    line(6, 21, 18, 21),
  ),
  sky(
    'sun-rain',
    'hujan panas cerah matahari siang sunshower daytime shower',
    low,
    part('M5 13A4.5 4.5 0 1 1 11 7', 'M4.5 12A4 4 0 1 1 10 6.5Q8 7 7 10Q5 10 4.5 12Z'),
    line(2.5, 4, 3, 4.5),
    line(8, 2, 8, 2.5),
    lowCloud,
    ...shower,
  ),
  sky(
    'moon-rain',
    'hujan malam bulan sabit awan gerimis night shower crescent',
    low,
    part('M5 13Q.5 6 8 2.5Q7 7 12 7', 'M4 12Q0 6 8 2Q8 6 10 6.5Q8 7 7 10Q5 10 4 12Z'),
    dot(17, 3, 1.2),
    lowCloud,
    ...shower,
  ),
  sky(
    'heavy-rain',
    'hujan deras lebat badai awan downpour monsoon wet storm',
    high,
    highCloud,
    line(6, 16, 3, 21),
    line(11, 16, 8, 21),
    line(16, 16, 13, 21),
    line(21, 16, 18, 21),
  ),
  sky(
    'thunderstorm',
    'badai petir hujan guntur kilat storm lightning rain thunder',
    high,
    part('M8 13H6A3.5 3.5 0 0 1 6 6Q7 2 12 2.5Q16 2.5 17 6A3.5 3.5 0 0 1 17 13H16', high),
    part('M13 11L10 16H14L11 21', 'M13 10L8 17H11L10 22L16 14.5H13Z'),
    line(5, 16, 3, 20),
    line(20, 16, 18, 20),
  ),
  sky(
    'raindrops',
    'tetes air hujan rintik basah rain water drops wet',
    drops,
    plate(drops, line(5.5, 16, 6, 18, 1.5)),
    part('M16.5 3Q12.5 7 12.5 10A4 4 0 0 0 20.5 10Q20.5 7 16.5 3Z'),
    dot(17, 19, 1.5),
  ),
  sky(
    'rain-gauge',
    'pengukur curah hujan ombrometer air meteorologi rainfall measure precipitation',
    'M7 15H17L16 21H8Z',
    plate(gauge, part('M7 15H17', 'M8 11.5H16L15.5 14H8.5Z')),
    line(4, 10, 20, 10),
    line(6, 3, 4, 6),
    line(13, 3, 11, 6),
    line(20, 3, 18, 6),
  ),
  sky(
    'barometer',
    'barometer pengukur tekanan udara atmosfer air pressure forecast meter',
    c(12, 13, 8.5),
    plate(c(12, 13, 8.5), dot(7, 12), dot(12, 8), dot(17, 12), line(12, 16, 9.5, 11.5, 1.8)),
    line(10, 2, 14, 2),
  ),
  sky(
    'weather-vane',
    'arah penunjuk mata angin atap wind direction weathervane',
    'M15 4L22 8L15 12Z',
    part('M15 4L22 8L15 12Z'),
    line(3, 8, 15, 8),
    line(3, 5, 6, 8),
    line(3, 11, 6, 8),
    line(11, 3, 11, 21),
    line(6, 17, 16, 17),
    line(8, 21, 14, 21),
  ),
  sky(
    'temperature-high',
    'suhu naik panas termometer tinggi hangat thermometer hot rising heat',
    stem,
    part(stem + hot, stem + 'M8 15V6A1 1 0 0 1 10 6V15A2 2 0 1 1 8 15Z'),
    line(19, 6, 19, 16),
    line(16, 9, 19, 6),
    line(22, 9, 19, 6),
  ),
  sky(
    'temperature-low',
    'suhu turun dingin termometer rendah sejuk thermometer cold falling frost',
    stem,
    plate(stem, part(cold)),
    line(19, 6, 19, 16),
    line(16, 13, 19, 16),
    line(22, 13, 19, 16),
  ),
  sky(
    'uv-index',
    'indeks uv ultraviolet sinar matahari radiasi radiation sun',
    day,
    part(day),
    ...rays,
    part('M5 16V19A2.5 2.5 0 1 0 10 19V16', 'M4 15H6V19A1.5 1.5 0 1 0 9 19V15H11V19A3.5 3.5 0 1 1 4 19Z'),
    line(14, 16, 17, 21),
    line(20, 16, 17, 21),
  ),
  sky(
    'sun-haze',
    'matahari kabut asap siang mendung hazy mist smog sunlight',
    day,
    part(day),
    ...rays,
    line(3, 16, 21, 16),
    line(6, 20, 12, 20),
    line(16, 20, 19, 20),
  ),
  sky(
    'hurricane',
    'badai tropis topan pusaran angin siklon typhoon storm cyclone',
    hurricane,
    plate(hurricane, part(c(12, 12, 2.6))),
  ),
  sky(
    'icicles',
    'es menggantung membeku tetesan musim dingin ice frost frozen winter',
    ice,
    plate(ice, line(6, 7, 7, 7, 1.5)),
    dot(19, 19.5, 1.5),
  ),
  sky(
    'heatwave',
    'gelombang panas gerah kemarau suhu uap heat steam summer hot',
    'M6 21Q3 17 6 12T6 3H18Q21 7 18 12T18 21Z',
    heat(5),
    heat(12),
    heat(19),
  ),
  sky(
    'flood',
    'banjir air rumah bencana genangan high water home disaster',
    house,
    part(
      'M6 16V9M18 16V9M3 11L12 4L21 11M11 16V12H13V16',
      'M5 16V10L3 12L2 10L12 3L22 10L21 12L19 10V16L15 14V11H10V15L7 14Z',
    ),
    swell(17),
    swell(21),
  ),
  sky(
    'sandstorm',
    'badai pasir debu gurun angin kering dust storm desert wind',
    sand,
    part(sand),
    part('M3 8H15A2.5 2.5 0 1 0 12.5 5.5', 'M3 7H15A1.5 1.5 0 1 0 13.5 5.5H11.5A3.5 3.5 0 1 1 15 9H3Z'),
    dot(5, 12),
    dot(19, 13),
    dot(8, 4),
  ),
  sky(
    'water-level',
    'tinggi muka air pasang surut batas pengukur banjir gauge tide depth',
    'M2.5 17Q5 17 7 15Q12 19 17 15Q19 17 21.5 17V21H2.5Z',
    line(10, 3, 10, 16),
    line(10, 4, 17, 4),
    line(10, 8, 14, 8),
    line(10, 12, 17, 12),
    swell(17),
    swell(21),
  ),
  sky(
    'high-tide',
    'ombak besar gelombang air pasang laut pantai sea ocean wave surf',
    tide,
    part(
      tide + 'M6 15Q7 11 10 9',
      'M3 19C3 10 9 3 16 4Q21 4 21 11Q16 7 13 11C8 16 16 18 21 19ZM5 15Q6 11 10 8Q12 8 11 10Q8 12 7 16Z',
    ),
  ),
];
