import { c, part, dot, line, plate, group } from './world-parts.mjs';

const sky = group('weather');
const stars = [
  [4, 5],
  [5, 14],
  [17, 6],
  [14, 16],
  [20, 20],
];
// Trim both ends of each segment to the rims, leaving the stars hollow.
const starLinks = stars.slice(1).map(([u, v], i) => {
  const [x, y] = stars[i];
  const f = 2.04 / Math.hypot(u - x, v - y);
  const dx = f * (u - x);
  const dy = f * (v - y);
  return line(x + dx, y + dy, u - dx, v - dy);
});
const orb = c(12, 12, 9.75);
const half = 'M12 2.25A9.75 9.75 0 0 1 12 21.75Z';
const eclipse = 'M19.25 12A7.25 7.25 0 1 0 4.75 12Q12 19.98 19.25 12Z';
const star = 'M15.72 4.44L16.28 5.57Q17 7 18.59 7.18L19.88 7.32Q21.5 7.5 20.35 8.65L19.13 9.87Q18 11 18.35 12.56L18.64 13.88Q19 15.5 17.59 14.62L16.36 13.85Q15 13 13.64 13.85L12.41 14.62Q11 15.5 11.36 13.88L11.65 12.56Q12 11 10.87 9.87L9.65 8.65Q8.5 7.5 10.12 7.32L11.41 7.18Q13 7 13.72 5.57L14.28 4.44Q15 3 15.72 4.44Z';
const meteor = 'M14.88 4.4L13.12 6.6Q12 8 13.64 7.27L19.36 4.73Q21 4 19.96 5.46L17.04 9.54Q16 11 17.76 10.65L19.24 10.35Q21 10 19.81 11.34L13 19A6 6 0 1 1 5 10L14.49 3.96Q16 3 14.88 4.4Z';
const lights = 'M4.61 9.5Q8.5 10.33 11 7Q15.31 1.82 19.63 3.35Q21 4 21 5.6V12.21Q21 14 19.46 13.29Q15.23 11.92 11 17Q8.45 20.41 4.44 19.46Q3 19 3 17.4V10.79Q3 9 4.61 9.5Z';
const high = 'M6 12.75C1.5 12.1 1.7 6.3 6 6Q7.25 2.5 11.75 2.5Q16 2.5 17 6C21.8 6.25 22 12 17 12.75Q11.5 14.5 6 12.75Z';
const low = 'M8 16.5C4 16 4 11.2 8 10.65Q8.75 6 13 6Q17.25 6 18 10.65C22 11.2 22 16 18 16.5Q13 18.5 8 16.5Z';
const highCloud = part(high);
const lowCloud = part(low);
const shower = [line(9, 20, 8, 21.5), line(14, 20, 13, 21.5), line(19, 20, 18, 21.5)];
const drops = 'M5.99 9.17Q2.5 13.42 2.5 16.5A4.5 4.5 0 0 0 11.5 16.5Q11.5 13.42 8.01 9.17Q7 8 5.99 9.17Z';
const gauge = 'M6.29 11.57L7.71 19.43Q8 21 9.6 21H14.4Q16 21 16.29 19.43L17.71 11.57Q18 10 16.4 10H7.6Q6 10 6.29 11.57Z';
const stem = 'M5.75 13V5.5a3.25 3.25 0 0 1 6.5 0V13a5.1 5.1 0 1 1-6.5 0Z';
const hot = 'M9 15V6M7.5 16.5A1.5 1.5 0 1 0 10.5 16.5A1.5 1.5 0 1 0 7.5 16.5Z';
const cold = 'M7.5 16.5A1.5 1.5 0 1 0 10.5 16.5A1.5 1.5 0 1 0 7.5 16.5Z';
const day = 'M5.5 12A6.5 6.5 0 0 1 18.5 12Q12 14.25 5.5 12Z';
const rays = [
  line(12, 2, 12, 3),
  line(4.5, 5, 6, 6.5),
  line(19.5, 5, 18, 6.5),
  line(2, 12, 3, 12),
  line(21, 12, 22, 12),
];
const hurricane = 'M18.42 3.57Q14.93 4.92 14.19 6.28Q14 7 14.66 7.22C23.25 10.39 17.32 20.92 5.75 21.06Q4 21 5.55 20.33Q8.39 19.03 9.51 17.72Q10 17 9.28 16.69C0.77 12.66 6.7 2.99 18.25 2.94Q20 3 18.42 3.57Z';
const ice = 'M4.44 4H19.56Q21 4 21 5.44V8L19.57 12.3Q19 14 18.2 12.4L16.8 9.6Q16 8 15.6 9.75L13.4 19.25Q13 21 12.6 19.25L10.4 9.75Q10 8 9.27 9.64L6.73 15.36Q6 17 5.43 15.3L3 8V5.44Q3 4 4.44 4Z';
const heat = (x) => part('M' + x + ' 21q-3.75-4.5 0-9t0-9', 'M' + (x - 1) + ' 22q-4-5 0-10t0-9l2-1q4 5 0 10t0 9Z');
const swell = (y) => {
  const wave = 'M2.5 ' + y + 'q2.4 0 4-1.5q.75-.75 1.5-.1q4 3.5 8 0q.75-.65 1.5.1q1.6 1.5 4 1.5';
  return part(wave, wave + 'v2q-2.5 0-4.75-1.65q-4.75 3.3-9.5 0q-2 1.65-4.75 1.65Z');
};
const tide = 'M3.06 17.42C3.71 9.2 9.41 3.06 16 4Q20.36 4 20.92 9.32Q21 11 19.64 10.04Q15.58 7.56 13 11C8.59 15.41 14.3 19.05 19.15 19.15Q21 19 19.21 19H4.6Q3 19 3.06 17.42Z';
const sand = 'M2.82 17.5Q7.64 9.48 15 15L20.44 18.11Q22 19 20.21 19H3.79Q2 19 2.82 17.5Z';
const house = 'M6 15.42V9L10.77 5.02Q12 4 13.23 5.02L18 9V15.42Q18 16 17.55 15.64L17.2 15.36Q16.75 15 16.31 15.35Q12 18.65 7.69 15.35Q7.25 15 6.8 15.36L6.45 15.64Q6 16 6 15.42Z';

export default [
  sky(
    'full-moon',
    'bulan purnama malam terang kawah lunar crater night',
    orb,
    plate(orb, part(c(9, 9, 2.25)), dot(15.5, 12, 1.25), dot(11, 16, 1.3)),
  ),
  sky(
    'half-moon',
    'bulan separuh setengah fase perbani malam lunar phase quarter',
    half,
    part(orb + 'M12 2.25V21.75', orb + 'M11 5A7 7 0 0 0 11 19Z'),
  ),
  sky(
    'solar-eclipse',
    'gerhana matahari bulan langit cahaya sun moon sky',
    eclipse,
    plate(c(12, 12, 7.25), part('M4.75 12Q12 19.98 19.25 12', 'M7.71 13.18Q12 16.82 16.29 13.18Q17.5 12 16.64 13.45Q12 20.55 7.36 13.45Q6.5 12 7.71 13.18Z')),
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
    stars.map(([x, y]) => c(x, y, 2)).join(''),
    ...starLinks,
    ...stars.map(([x, y]) => part(c(x, y, 2), c(x, y, 2.25))),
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
    plate(meteor, part(c(9, 15, 3.25))),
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
    ...[5, 12, 19].map((x) => part(c(x, 19, 2.25), c(x, 19, 2.5))),
  ),
  sky(
    'cloud-wind',
    'awan berangin embusan angin kencang cloudy breeze gusts windy',
    high,
    highCloud,
    part('M3 17H18A2 2 0 1 0 16 15', 'M3.72 16H18A1 1 0 1 0 17 15H15A3 3 0 1 1 18 18H3.72Q3 18 3 17.28V16.72Q3 16 3.72 16Z'),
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
    part('M5 13A4.5 4.5 0 1 1 10.65 6.41', 'M4.5 12A4 4 0 1 1 10 6.5Q8.23 6.94 7.24 9.35Q7 10 6.33 10.06Q4.91 10.36 4.5 12Z'),
    line(2.5, 4, 3, 4.5),
    line(8, 2, 8, 2.5),
    lowCloud,
    ...shower,
  ),
  sky(
    'moon-rain',
    'hujan malam bulan sabit awan gerimis night shower crescent',
    low,
    part('M5 13Q0.95 6.7 6.62 3.24Q8 2.5 7.83 3.97Q7.9 6.52 10.58 6.46', 'M3.59 11.34Q0.71 6.25 6.79 2.66Q8 2 8.06 3.33Q8.3 5.48 9.34 6.21Q10 6.5 9.31 6.76Q8.03 7.43 7.24 9.35Q7 10 6.31 10.06Q5.15 10.3 4.39 11.34Q4 12 3.59 11.34Z'),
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
    part('M8 13H6A3.5 3.5 0 0 1 6 6Q6.72 1.69 12 2.5Q16.21 2.25 17 6A3.5 3.5 0 0 1 17 13H16', high),
    part('M13 11L10.74 14.77Q10 16 11.44 16H12.56Q14 16 13.26 17.23L11 21', 'M12.06 11.32L8.63 16.12Q8 17 9.08 17H9.92Q11 17 10.79 18.06L10.35 20.24Q10 22 11.12 20.6L15.33 15.34Q16 14.5 14.92 14.5H14.08Q13 14.5 13 13.42V11.62Q13 10 12.06 11.32Z'),
    line(5, 16, 3, 20),
    line(20, 16, 18, 20),
  ),
  sky(
    'raindrops',
    'tetes air hujan rintik basah rain water drops wet',
    drops,
    plate(drops, line(5.5, 16, 6, 18, 1.5)),
    part('M15.45 4.11Q12.5 7.42 12.5 10A4 4 0 0 0 20.5 10Q20.5 7.42 17.55 4.11Q16.5 3 15.45 4.11Z'),
    dot(17, 19, 1.5),
  ),
  sky(
    'rain-gauge',
    'pengukur curah hujan ombrometer air meteorologi rainfall measure precipitation',
    'M8.6 15H15.4Q17 15 16.74 16.58L16.26 19.42Q16 21 14.4 21H9.6Q8 21 7.74 19.42L7.26 16.58Q7 15 8.6 15Z',
    plate(gauge, part('M7 15H17', 'M8.92 11.5H15.08Q16 11.5 15.82 12.4L15.68 13.1Q15.5 14 14.58 14H9.42Q8.5 14 8.32 13.1L8.18 12.4Q8 11.5 8.92 11.5Z')),
    line(4, 10, 20, 10),
    line(6, 3, 4, 6),
    line(13, 3, 11, 6),
    line(20, 3, 18, 6),
  ),
  sky(
    'barometer',
    'barometer pengukur tekanan udara atmosfer air pressure forecast meter',
    c(12, 13, 8.875),
    plate(c(12, 13, 8.875), dot(7, 12), dot(12, 8), dot(17, 12), line(12, 16, 9.5, 11.5, 1.8)),
    line(10, 2, 14, 2),
  ),
  sky(
    'weather-vane',
    'arah penunjuk mata angin atap wind direction weathervane',
    'M16.56 4.89L20.44 7.11Q22 8 20.44 8.89L16.56 11.11Q15 12 15 10.21V5.79Q15 4 16.56 4.89Z',
    part('M16.56 4.89L20.44 7.11Q22 8 20.44 8.89L16.56 11.11Q15 12 15 10.21V5.79Q15 4 16.56 4.89Z'),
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
    part(stem + hot, stem + 'M7.34 15V6a1 1 0 0 1 2 0v9a2 2 0 1 1-2 0Z'),
    line(19, 6, 19, 16),
    line(16, 9, 19, 6),
    line(22, 9, 19, 6),
  ),
  sky(
    'temperature-low',
    'suhu turun dingin termometer rendah sejuk thermometer cold falling frost',
    stem,
    plate(stem, part(cold, c(8.34, 16.5, 1.5))),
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
    part('M5 16V19A2.5 2.5 0 1 0 10 19V16', 'M4.72 15H5.28Q6 15 6 15.72V19A1.5 1.5 0 1 0 9 19V15.72Q9 15 9.72 15H10.28Q11 15 11 15.72V19A3.5 3.5 0 1 1 4 19V15.72Q4 15 4.72 15Z'),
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
    plate(hurricane, part(c(12, 12, 2.875))),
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
    'M6 21Q2.58 17.07 6 12Q8.46 7.9 6.88 4.47Q6 3 7.79 3H18Q21.42 6.93 18 12Q15.54 16.1 17.12 19.53Q18 21 16.21 21Z',
    heat(5),
    heat(12),
    heat(19),
  ),
  sky(
    'flood',
    'banjir air rumah bencana genangan high water home disaster',
    house,
    part(
      'M6 15.88V8.7M18 15.88V8.7M3 11L10.74 4.98Q12 4 13.26 4.98L21 11M10.5 16.85V13.5Q10.5 12 12 12Q13.5 12 13.5 13.5V16.85',
      'M5 14.98V11.02Q5 10 4.28 10.72L3.57 11.43Q3 12 2.64 11.28L2.36 10.72Q2 10 2.66 9.54L10.69 3.92Q12 3 13.31 3.92L21.34 9.54Q22 10 21.64 10.72L21.36 11.28Q21 12 20.43 11.43L19.72 10.72Q19 10 19 11.02V14.39Q19 16 17.56 15.28L15.97 14.48Q15 14 15 12.92V12.08Q15 11 13.92 11H11.44Q10 11 10 12.44V13.86Q10 15 8.92 14.64L7.97 14.32Q7 14 6.28 14.72L5.72 15.28Q5 16 5 14.98Z',
    ),
    swell(17),
    swell(21),
  ),
  sky(
    'sandstorm',
    'badai pasir debu gurun angin kering dust storm desert wind',
    sand,
    part(sand),
    part('M3 8H15A2.5 2.5 0 1 0 12.5 5.5', 'M3.72 7H15A1.5 1.5 0 1 0 13.5 5.5H11.5A3.5 3.5 0 1 1 15 9H3.72Q3 9 3 8.28V7.72Q3 7 3.72 7Z'),
    dot(5, 12),
    dot(19, 13),
    dot(8, 4),
  ),
  sky(
    'water-level',
    'tinggi muka air pasang surut batas pengukur banjir gauge tide depth',
    'M3.38 16.94Q4.93 16.7 6.26 15.66Q7 15 7.8 15.59Q12 18.41 16.2 15.59Q17 15 17.74 15.66Q19.07 16.7 20.62 16.94Q21.5 17 21.5 17.9V19.56Q21.5 21 20.06 21H3.94Q2.5 21 2.5 19.56V17.9Q2.5 17 3.38 16.94Z',
    line(10, 3, 10, 16.66),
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
      'M3.06 17.42C3.71 9.2 9.41 3.06 16 4Q20.36 4 20.92 9.32Q21 11 19.64 10.04Q15.58 7.56 13 11C8.59 15.41 14.3 17.49 19.15 18.6Q21 19 19.21 19H4.6Q3 19 3.06 17.42ZM5.22 14.23Q6.39 10.71 10 8Q12 8 11 10Q8.29 11.8 7.21 15.24Q7 16 6.28 15.64L5.72 15.36Q5 15 5.22 14.23Z',
    ),
  ),
];
