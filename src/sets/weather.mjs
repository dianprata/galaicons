import { c, r, icon } from '../draw.mjs';

// The high cloud leaves room for rain and snow. The lower one overlaps the sky.
const highCloud =
  'M6.5 14.5C1.25 13.7 1.35 7.4 6 7C7 4.2 8.85 2.65 11.6 2.65Q16 2.65 17.5 7.3C22.5 7.75 23 13.75 17.5 14.5Q12 16.3 6.5 14.5Z';
const lightningCloud =
  'M6.75 15.3A4.3 4.3 0 0 1 5.64 6.85C6.58 3.62 8.65 2.1 11.6 2.1C14.95 2.1 16.98 3.93 17.85 6.85A4.3 4.3 0 0 1 17.65 15.3';
const sunCloud = 'M9.5 20C4.2 18.75 4.9 12.45 9.5 12.45C11.1 7.05 18.05 7.85 18.9 13.2C22.65 14.1 22.25 19.05 18.5 20Q14 21.6 9.5 20Z';
const lowCloud = sunCloud;
const sunArc = 'M7.225 13.115A4.25 4.25 0 1 1 13.255 8.84';
const shortRays = 'M9 2.5V3.3M4.25 4.25L4.95 4.95M2.5 9H3.3';
const moonStar = 'M18.04 2.45Q18.57 3.69 19.86 4.21Q20.65 4.45 19.86 4.69Q18.57 5.21 18.04 6.45Q17.8 7.2 17.56 6.45Q17.03 5.21 15.74 4.69Q14.95 4.45 15.74 4.21Q17.03 3.69 17.56 2.45Q17.8 1.7 18.04 2.45Z';
const moonArc = 'M7.18 13.04A7 7 0 0 1 9.9 2.9Q9.6 8.33 13.36 8.81';
const drizzle = 'M8 18.2 6.7 21M12.7 18.2 11.4 21M17.4 18.2 16.1 21';
const gusts =
  'M3 7.75Q6 9.25 10 8.5a2.7 2.7 0 1 0-2.6-3.4M3 11.75Q10.5 13.75 18.3 12.5a2.9 2.9 0 1 0-2.8-3.65M6 16Q9 17.25 12 16.5a2.45 2.45 0 1 1-2.38 3.05';
const windTips =
  'M8.32 8.5H10.05A2.7 2.7 0 1 0 7.35 5.8V7.53Q7.35 8.5 8.32 8.5ZM16.44 12.5H18.3A2.9 2.9 0 1 0 15.4 9.6V11.46Q15.4 12.5 16.44 12.5ZM10.43 16.5H12A2.45 2.45 0 1 1 9.55 18.95V17.38Q9.55 16.5 10.43 16.5Z';
const vortex =
  'M3 6.05C3 2.06 21 2.06 21 6.05C21 10.04 3 10.04 3 6.05ZM4.7 11Q10.81 13.9 18.4 11.05M8.1 15Q11.99 16.9 16.1 14.75M15.15 18.2Q13.96 18.86 12.6 18.91Q12 18.9 11.67 19.41Q10.59 20.82 8.2 21.2';
const vortexTone = 'M3 6.05C3 2.06 21 2.06 21 6.05L15.15 18.2L13.13 18.65Q12 18.9 11.21 18.05L4.7 11Z';
const drop =
  'M10.5 3.5Q12 1.5 13.5 3.5C16.5 7 19.75 10 19.75 14C19.75 23.75 4.25 23.75 4.25 14C4.25 10 7.5 7 10.5 3.5Z';
const canopy =
  'M2.5 12C2.5 .75 21.5 .75 21.5 12Q21.5 13.75 20 13Q17.75 11.5 16 13Q15.25 13.75 14 13Q12 11.5 10 13Q8.75 13.75 8 13Q6.25 11.5 4 13Q2.5 13.75 2.5 12Z';
const hook = 'M12 12.5V18C12 22.75 6 22.75 6 18.5';
const tube = 'M6.6 12.2V6a3.2 3.2 0 0 1 6.4 0v6.2a5.1 5.1 0 1 1-6.4 0Z';
const marks = 'M16.8 5.25h3.3M16.8 9h1.8M16.8 12.75h3.3';
const outerBand = 'M2.5 18V14a9.5 9.5 0 0 1 19 0v4';
const middleBand = 'M6.25 18.75V14a5.75 5.75 0 0 1 11.5 0v4.75';
const innerBand = 'M10 18V14a2 2 0 0 1 4 0v4';
const arc = 'M6 16.5C6 9 18 9 18 16.5Z';
const horizon = 'M2.5 16.5H21.5M6.25 20Q12 22 17.75 20M3.5 10.5L4.75 11.75M20.5 10.5L19.25 11.75';
const horizonFill =
  r(1.5, 15.5, 21, 2, 1) + 'M6.5 19Q12 21 17.5 19A1 1 0 0 1 18 21Q12 23 6 21A1 1 0 0 1 6.5 19Z' + c(4, 10.75, 1.375) + c(20, 10.75, 1.375);
const flash =
  'M13.15 2.95L4.4 13.05Q3.3 14.45 5.05 14.45H8.75Q10.35 14.45 10.13 16.03L9.49 20.55Q9.26 22.3 10.64 20.9L19.54 10.4Q20.69 9 18.94 9H15.22Q13.62 9 13.83 7.41L14.39 3.3Q14.59 1.6 13.15 2.95Z';
const sock = 'M5.58 4.52L20.1 7Q21.25 7.18 21.25 8.3V10.4Q21.25 11.5 20.1 11.7L5.58 14.18Q4 14.45 4 12.85V5.85Q4 4.25 5.58 4.52Z';
const wave = (y) => 'M2.5 ' + y + 'q2.4 0 4-1.5q.75-.75 1.5-.1q4 3.5 8 0q.75-.65 1.5.1q1.6 1.5 4 1.5';
const swell = (y) =>
  wave(y) + 'v2.75q-2.5 0-4.75-1.65-4.75 3.3-9.5 0Q5 ' + (y + 2.75) + ' 2.5 ' + (y + 2.75) + 'Z';

// Repeat the same branch about an optical center, with compact SVG coordinates.
function radial(count, cx, cy, draw) {
  return Array.from({ length: count }, (_, i) => {
    const a = (i * Math.PI * 2) / count;
    const co = Math.cos(a),
      si = Math.sin(a);
    const point = (x, y) =>
      [cx + x * co - y * si, cy + x * si + y * co].map((v) => Number(v.toFixed(2))).join(' ');
    return draw(point);
  });
}
const branches = radial(
  6,
  12,
  12,
  (p) => `M12 12L${p(0, -9.25)}M${p(-2.5, -7.25)}L${p(0, -5.15)} ${p(2.5, -7.25)}`,
).join('');
const crystal = radial(
  6,
  12,
  12,
  (p) =>
    `M${p(-1, -2.2)}L${p(-1, -5.1)} ${p(-3, -7.1)} ${p(-1.7, -8.5)} ${p(-1, -7.75)} ${p(-1, -9.1)}` +
    `Q${p(0, -11.1)} ${p(1, -9.1)}L${p(1, -7.75)} ${p(1.7, -8.5)} ${p(3, -7.1)} ${p(1, -5.1)} ${p(1, -2.2)}Z`,
);
const turbine = (tint = false) => radial(
  3,
  12,
  11,
  (p) =>
    `M${p(-1.77, -1.83)}Q${p(-3.7, -5.2)} ${p(-0.65, -8.55)}Q${p(0, -9.35)} ${p(0.5, -8.3)}L${p(1.65, -1.95)}` +
    (tint ? `A2.55 2.55 0 0 0 ${p(-1.77, -1.83)}Z` : ''),
);
const rotors = turbine();
const blades = rotors.map((path) => path + 'Z');

export default [
  icon(
    'cloud-sun',
    'weather',
    'sky sunny partly cloudy day sunshine cerah berawan matahari awan siang cuaca',
    sunCloud + sunArc + shortRays,
    [
      sunCloud,
      'M5.65 12.35A4.5 4.5 0 1 1 13.2 7.1Q9.7 7.55 8.2 10.85Q6.7 11.05 5.65 12.35Z',
      c(9, 2.45, 1.1) + c(4.2, 4.2, 1.1) + c(2.45, 9, 1.1),
    ],
    sunCloud,
  ),
  icon(
    'cloud-moon',
    'weather',
    'sky cloudy night crescent moonlight bulan sabit malam awan berawan cuaca',
    lowCloud + moonArc,
    [
      lowCloud,
      'M5.95 12.25A7.1 7.1 0 0 1 10.25 2.4Q10 5.52 11.41 7.25Q12.1 7.95 11.19 8.26Q8.84 9.23 8 11.55Q6.8 11.8 5.95 12.25Z',
      moonStar,
    ],
    lowCloud,
    moonStar,
  ),
  icon(
    'cloud-rain',
    'weather',
    'rainy drizzle shower monsoon water hujan gerimis air awan cuaca',
    highCloud + drizzle,
    [
      highCloud,
      ...[8, 12.7, 17.4].map(
        (x) => 'M' + (x - 1) + ' 17.65a1.1 1.1 0 0 1 2 .95l-1.3 2.8a1.1 1.1 0 0 1-2-.95Z',
      ),
    ],
    highCloud,
  ),
  icon(
    'cloud-lightning',
    'weather',
    'thunder thunderstorm storm cloudy electric badai petir awan kilat guntur cuaca',
    'M6.75 14.4A3.4 3.4 0 0 1 6.35 7.62C7.2 4.48 8.83 3 11.6 3C14.65 3 16.32 4.6 17.15 7.65A3.4 3.4 0 0 1 17.65 14.4M13.25 10.2L10.06 14.55Q9 16 10.79 16H13.21Q15 16 13.91 17.43L10.7 21.15',
    [
      lightningCloud + 'H16.95L17.62 13.72Q18 13 17.19 13H16.02Q14.9 13 15.16 11.91L15.93 8.72Q16.2 7.6 15.05 7.6H13L7.65 15.3Z',
      'M12.65 11.07L8.2 16.4Q7.5 17.25 8.6 17.25H10.58Q11.7 17.25 11.41 18.33L10.5 21.7Q10.35 22.4 11.05 21.8L16.2 15.55Q16.85 14.7 15.75 14.7H13.93Q12.9 14.7 13.08 13.69L13.48 11.46Q13.8 9.7 12.65 11.07Z',
    ],
    lightningCloud + 'Q12 17 6.75 15.3Z',
  ),
  icon(
    'cloud-snow',
    'weather',
    'snowfall flurry sleet hail frozen winter cloudy dingin es salju awan cuaca',
    highCloud,
    highCloud + c(6.75, 18.75, 1.5) + c(12, 20.5, 1.5) + c(17.25, 18.75, 1.5),
    highCloud,
    c(6.75, 18.75, 1.25) + c(12, 20.5, 1.25) + c(17.25, 18.75, 1.25),
  ),
  icon(
    'fog',
    'weather',
    'mist smog haze cloudy foggy visibility smoke kabut mendung asap awan cuaca',
    'M4.1 13.6Q2.5 12.6 2.5 11A4 4 0 0 1 5.95 7.04C6.8 3.97 8.46 2.8 11.6 2.8C15.08 2.8 16.62 4.33 17.3 7.35A3.8 3.8 0 0 1 19.9 13.6M8 13.5H16M3 17.2H21M6 20.9H18',
    highCloud + r(6, 11.2, 12, 1.8, 0.9) + r(2.5, 16.8, 19, 1.9, 1) + r(5.5, 20.35, 13, 1.9, 1),
    'M4.1 13.6Q2.5 12.6 2.5 11A4 4 0 0 1 5.95 7.04C6.8 3.97 8.46 2.8 11.6 2.8C15.08 2.8 16.62 4.33 17.3 7.35A3.8 3.8 0 0 1 19.9 13.6Z',
  ),
  icon(
    'wind',
    'weather',
    'breeze air gust windy flow angin udara hembusan sepoi cuaca',
    gusts,
    [
      'M3 8.8a1.15 1.15 0 1 1 .5-2.25Q6.5 7.5 10 7a1.5 1.5 0 1 0-1.4-2.1 1.15 1.15 0 0 1-2.1-.95A3.8 3.8 0 1 1 10 9.3Z',
      'M3 13a1.15 1.15 0 1 1 .5-2.25Q10.5 12.5 18 11.5a1.8 1.8 0 1 0-1.7-2.45 1.15 1.15 0 0 1-2.15-.85A4.1 4.1 0 1 1 18 13.8Z',
      'M6 15.9h6a3.35 3.35 0 1 1-3.1 4.65 1.1 1.1 0 0 1 2.05-.85A1.15 1.15 0 1 0 12 18.1H6a1.1 1.1 0 1 1 0-2.2Z',
    ],
    windTips,
  ),
  icon(
    'tornado',
    'weather',
    'cyclone twister vortex hurricane storm wind angin puting beliung badai topan pusaran cuaca',
    vortex,
    [
      'M2 5.8C2 0.44 22 0.44 22 5.8C22 11.16 2 11.16 2 5.8Z' + r(6.5, 4.95, 11, 1.7, 0.9),
      'M4.75 10.03Q11.3 11.66 19.2 9.95Q20.5 9.65 19.78 10.78L18.5 12.8Q12.1 14.85 5.65 12.8L4.21 10.78Q3.4 9.65 4.75 10.03Z',
      'M8.65 15.14Q12.3 15.76 16.13 14.93Q17.3 14.65 16.71 15.71L15.65 17.6Q12.45 18.5 10 17.75L8.24 15.89Q7.25 14.85 8.65 15.14Z',
      'M11.64 19.51Q12.82 19.68 14.22 19.3Q15 19.05 14.53 19.73Q12.57 22.18 8.5 22Q7.8 21.95 8.5 21.35Q9.85 20.74 10.74 19.82Q11.1 19.4 11.64 19.51Z',
    ],
    vortexTone,
  ),
  icon(
    'snowflake',
    'weather',
    'cold snow ice frozen crystal winter frost ac salju dingin es beku kristal cuaca',
    branches,
    [c(12, 12, 3.625) + c(12, 12, 1.375), ...crystal],
    'M13.39 7.3L15.37 8.45Q16.76 9.25 16.76 10.85V13.15Q16.76 14.75 15.37 15.55L13.39 16.7Q12 17.5 10.61 16.7L8.63 15.55Q7.24 14.75 7.24 13.15V10.85Q7.24 9.25 8.63 8.45L10.61 7.3Q12 6.5 13.39 7.3Z',
  ),
  icon(
    'droplet',
    'weather',
    'drop water liquid raindrop wet tetes air cair basah hujan cuaca',
    drop + 'M8 14Q8.5 17.5 12 17.5',
    drop + 'M7 14A1 1 0 0 1 9 13.75Q9.5 16.5 12 16.5A1 1 0 0 1 12 18.5Q7.5 18.5 7 14Z',
    drop,
  ),
  icon(
    'umbrella',
    'weather',
    'rain cover protection shelter parasol payung hujan pelindung teduh cuaca',
    canopy + hook + 'M12 2.5V3.53M8.75 13.33Q8.75 7 12 3.6Q15.25 7 15.25 13.33',
    [
      canopy + 'M5.5 9Q6.5 6.75 9 6.25A0.875 0.875 0 0 1 9.5 8Q7.75 8.5 7.25 9.75A0.96 0.96 0 0 1 5.5 9Z',
      'M11 12H13V18C13 24 5 24 5 18.5A1 1 0 0 1 7 18.5C7 21.5 11 21.5 11 18Z',
      r(11, 1.65, 2, 4, 1),
    ],
    canopy + 'M8.75 13Q8.75 7 12 3.75Q15.25 7 15.25 13Q14.75 13.5 14 13Q12 11.5 10 13Q9.25 13.5 8.75 13Z',
  ),
  icon(
    'thermometer',
    'weather',
    'temperature heat degrees mercury warm fever suhu panas derajat termometer demam cuaca',
    tube + marks + 'M9.8 9v7.25',
    [
      tube + 'M8.182 14.525V6.25a1 1 0 0 1 2 0v8.275a2.125 2.125 0 1 1-2 0Z',
      r(16, 4.25, 5, 2, 1) + r(16, 8, 3.6, 2, 1) + r(16, 11.75, 5, 2, 1),
    ],
    tube,
    c(9.75, 16.3, 2.25),
  ),
  icon(
    'rainbow',
    'weather',
    'sky colors arc spectrum rain sunshine pelangi langit warna spektrum cuaca',
    outerBand + middleBand + innerBand + 'M2.5 18Q6.25 19.5 10 18M14 18q3.75 1.5 7.5 0',
    [
      'M1.75 17.26V14A10.25 10.25 0 0 1 22.25 14V17.26Q22.25 18.8 20.71 18.8H20.03Q19.65 18.8 19.65 18.3V14A7.65 7.65 0 0 0 4.35 14V18.3Q4.35 18.8 3.97 18.8H3.29Q1.75 18.8 1.75 17.26Z',
      'M6 17.86V14A6 6 0 0 1 18 14V17.86Q18 18.8 17.06 18.8H16.34Q15.4 18.8 15.4 17.86V14A3.4 3.4 0 0 0 8.6 14V17.86Q8.6 18.8 7.66 18.8H6.94Q6 18.8 6 17.86Z',
    ],
    outerBand + 'Q19.625 18.75 17.75 18.75V14a5.75 5.75 0 0 0-11.5 0v4.75Q4.375 18.75 2.5 18Z',
  ),
  icon(
    'sunrise',
    'weather',
    'dawn morning sun horizon up matahari terbit fajar pagi ufuk cuaca',
    arc + horizon + 'M12 8.3V3.2M9.25 5.35L11.01 3.59Q12 2.6 12.99 3.59L14.75 5.35',
    [
      arc,
      horizonFill,
      'M11 8.1V5.61Q11 5.05 10.6 5.45L9.9 6.15A1 1 0 0 1 8.5 4.75L11.3 1.95A1 1 0 0 1 12.7 1.95L15.5 4.75A1 1 0 0 1 14.1 6.15L13.4 5.45Q13 5.05 13 5.61V8.1A1 1 0 0 1 11 8.1Z',
    ],
    arc,
  ),
  icon(
    'sunset',
    'weather',
    'dusk evening sun horizon down matahari terbenam senja sore ufuk cuaca',
    arc + horizon + 'M12 2.6V7.7M9.25 5.55L11.01 7.31Q12 8.3 12.99 7.31L14.75 5.55',
    [
      arc,
      horizonFill,
      'M11 2.65A1 1 0 0 1 13 2.65V5.19Q13 5.75 13.4 5.35L14.1 4.65A1 1 0 0 1 15.5 6.05L12.7 8.85A1 1 0 0 1 11.3 8.85L8.5 6.05A1 1 0 0 1 9.9 4.65L10.6 5.35Q11 5.75 11 5.19Z',
    ],
    arc,
  ),
  icon(
    'lightning',
    'weather',
    'bolt power thunder electric energy flash zap petir halilintar kilat energi listrik cuaca',
    flash,
    flash,
    flash,
  ),
  icon(
    'windsock',
    'weather',
    'flag air wind direction airport breeze penunjuk arah angin bandara cuaca',
    sock + 'M4 2.5V21M9.5 5.2v8.3M15.25 6.2v6.3',
    [
      r(2.8, 1.75, 2.4, 20.25, 1.2),
      'M5.58 4.52L7.42 4.83Q9 5.1 9 6.7V12Q9 13.6 7.42 13.87L5.58 14.18Q4 14.45 4 12.85V5.85Q4 4.25 5.58 4.52ZM12.38 5.68L13.52 5.88Q15 6.13 15 7.63V11.08Q15 12.58 13.52 12.83L12.38 13.03Q10.9 13.28 10.9 11.78V6.93Q10.9 5.43 12.38 5.68ZM18.05 6.65L20.1 7Q21.25 7.18 21.25 8.3V10.4Q21.25 11.5 20.1 11.7L18.05 12.05Q16.9 12.25 16.9 11.08V7.62Q16.9 6.45 18.05 6.65Z',
    ],
    'M11.08 5.47L13.67 5.93Q15.25 6.2 15.25 7.8V10.9Q15.25 12.5 13.67 12.77L11.08 13.23Q9.5 13.5 9.5 11.9V6.8Q9.5 5.2 11.08 5.47Z',
  ),
  icon(
    'waves',
    'weather',
    'sea tide ocean flood water beach ombak gelombang air pasang laut banjir cuaca',
    wave(7.5) + wave(13) + wave(18.5),
    [swell(6.25), swell(11.75), swell(17.25)],
    wave(7.5) + 'v11q-2.4 0-4-1.5q-.75-.75-1.5-.1q-4 3.5-8 0q-.75-.65-1.5.1q-1.6 1.5-4 1.5Z',
  ),
  icon(
    'humidity',
    'weather',
    'moisture percent wet water dew kelembapan kelembaban lembap kadar air persen embun cuaca',
    drop + 'M9.6 16.45 14.4 11.65',
    drop +
      c(9.5, 11.5, 1.375) +
      c(14.5, 16.625, 1.375) +
      'M8.9 15.8l4.8-4.8a.92.92 0 0 1 1.3 1.3l-4.8 4.8a.92.92 0 0 1-1.3-1.3Z',
    drop,
    c(9.5, 11.5, 1.25) + c(14.5, 16.625, 1.25),
  ),
  icon(
    'wind-turbine',
    'weather',
    'windmill generator renewable electricity power green kincir turbin angin energi listrik cuaca',
    rotors.join('') + c(12, 11, 2.5) + 'M12 13.55V21.3M8.5 21.3h7',
    [...blades, c(12, 11, 3.125) + c(12, 11, 1.25), 'M11.79 13H12.21Q12.75 13 12.79 13.54L13.28 20.03Q13.35 21 12.38 21H11.62Q10.65 21 10.72 20.03L11.21 13.54Q11.25 13 11.79 13Z', r(7.5, 20.25, 9, 2, 1)],
    [...turbine(true), c(12, 11, 2.5)],
  ),
];
