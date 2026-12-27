import { c, r, icon } from '../draw.mjs';

// The high cloud leaves room for rain and snow. The lower one overlaps the sky.
const highCloud =
  'M6.5 15a4 4 0 0 1-.55-7.96C6.7 4.35 8.85 2.8 11.6 2.8c3.05 0 5.1 1.9 5.7 4.55A3.83 3.83 0 0 1 17.5 15Z';
const lowCloud = 'M9.8 20.5a3.8 3.8 0 0 1-.48-7.57 5 5 0 0 1 9.67.82 3.43 3.43 0 0 1-.94 6.75Z';
const sunArc = 'M6.6 13A4.28 4.28 0 1 1 13 8.6';
const shortRays = 'M8.8 2.3v1M4.15 4.25l.75.75M2.3 8.9h1';
const moonArc = 'M7.7 13.55A7 7 0 0 1 9.9 2.9Q9.5 9.2 16 9.85';
const drizzle = 'M8 18.2 6.7 21M12.7 18.2 11.4 21M17.4 18.2 16.1 21';
const gusts =
  'M3 8.5h7a2.7 2.7 0 1 0-2.6-3.4M3 12.5h15.3a2.9 2.9 0 1 0-2.8-3.65M6 16.5h6a2.45 2.45 0 1 1-2.38 3.05';
const windTips =
  'M7.35 8.5h2.7a2.7 2.7 0 1 0-2.7-2.7ZM15.4 12.5h2.9a2.9 2.9 0 1 0-2.9-2.9ZM9.55 16.5H12a2.45 2.45 0 1 1-2.45 2.45Z';
const vortex =
  'M3 6.05C3 2.55 21 2.55 21 6.05S3 9.55 3 6.05ZM4.7 11q6.2 2.55 13.7.05M8.1 15q3.9 1.65 8-.25M15.15 18.2Q13.7 19 12 18.9q-1 1.85-3.8 2.3';
const vortexTone = 'M3 6.05C3 2.55 21 2.55 21 6.05L15.15 18.2 12 18.9 4.7 11Z';
const drop =
  'M10.55 3.85Q12 2 13.45 3.85C16 7.3 19.25 10.6 19.25 14a7.25 7.25 0 1 1-14.5 0C4.75 10.6 8 7.3 10.55 3.85Z';
const canopy =
  'M2.55 12.05a9.5 9.5 0 0 1 18.9 0q.05 1.3-1.15.62-2.75-1.57-5.3.58-3-2.5-6 0-2.55-2.15-5.3-.58-1.2.68-1.15-.62Z';
const hook = 'M12 12.45v6a2.65 2.65 0 0 1-5.3 0';
const tube = 'M6.6 12.2V6a3.2 3.2 0 0 1 6.4 0v6.2a5.1 5.1 0 1 1-6.4 0Z';
const marks = 'M16.8 5.25h3.3M16.8 9h1.8M16.8 12.75h3.3';
const outerBand = 'M2.5 17.5V14a9.5 9.5 0 0 1 19 0v3.5';
const middleBand = 'M6.25 17.5V14a5.75 5.75 0 0 1 11.5 0v3.5';
const innerBand = 'M10 17.5V14a2 2 0 0 1 4 0v3.5';
const arc = 'M6.6 16.7a5.4 5.4 0 0 1 10.8 0Z';
const horizon = 'M2.5 16.7h19M6.3 20.5h11.4M3.6 10.35l1.3 1.15M20.4 10.35l-1.3 1.15';
const horizonFill =
  r(1.75, 15.8, 20.5, 2, 1) + r(5.3, 19.5, 13.4, 2, 1) + c(4, 10.7, 1.25) + c(20, 10.7, 1.25);
const flash =
  'M13.15 2.95 4.4 13.05q-1.1 1.4.65 1.4h5.3l-.86 6.1q-.23 1.75 1.15.35l8.9-10.5q1.15-1.4-.6-1.4h-5.32l.77-5.7q.2-1.7-1.24-.35Z';
const sock = 'M4 4.25 20.1 7q1.15.18 1.15 1.3v2.1q0 1.1-1.15 1.3L4 14.45Z';
const wave = (y) => 'M2.5 ' + y + 'q2.4 0 4.75-2.1 4.75 4.2 9.5 0 2.35 2.1 4.75 2.1';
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
  (p) => `M12 12L${p(0, -9.65)}M${p(-2.2, -7.5)}L${p(0, -5.4)} ${p(2.2, -7.5)}`,
).join('');
const crystal = radial(
  6,
  12,
  12,
  (p) =>
    `M${p(-1, -2.2)}L${p(-1, -5.1)} ${p(-3, -7.1)} ${p(-1.7, -8.5)} ${p(-1, -7.75)} ${p(-1, -9.1)}` +
    `Q${p(0, -11.1)} ${p(1, -9.1)}L${p(1, -7.75)} ${p(1.7, -8.5)} ${p(3, -7.1)} ${p(1, -5.1)} ${p(1, -2.2)}Z`,
);
const turbine = radial(
  3,
  12,
  11,
  (p) =>
    `M${p(-1.6, -1.65)}Q${p(-3.7, -5.2)} ${p(-0.65, -8.55)}Q${p(0, -9.35)} ${p(0.5, -8.3)}L${p(1.5, -1.75)}`,
);
const blades = turbine.map((path) => path + 'Z');

export default [
  icon(
    'cloud-sun',
    'weather',
    'sky sunny partly cloudy day sunshine cerah berawan matahari awan siang cuaca',
    lowCloud + sunArc + shortRays,
    [
      lowCloud,
      'M5.5 12.35A4.4 4.4 0 1 1 13 7.65Q9.3 8.2 8 11.65Q6.5 11.75 5.5 12.35Z',
      c(8.75, 2.25, 1) + c(3.95, 4, 0.95) + c(2.25, 8.8, 0.95),
    ],
    lowCloud,
  ),
  icon(
    'cloud-moon',
    'weather',
    'sky cloudy night crescent moonlight bulan sabit malam awan berawan cuaca',
    lowCloud + moonArc + 'M17.7 3v3M16.2 4.5h3',
    [
      lowCloud,
      'M5.95 12.25A7.1 7.1 0 0 1 10.25 2.4Q9.95 6.2 12.1 7.95Q9 8.8 8 11.55Q6.8 11.8 5.95 12.25Z',
      'M17.8 1.7Q18.3 3.95 20.65 4.45 18.3 4.95 17.8 7.2 17.3 4.95 14.95 4.45 17.3 3.95 17.8 1.7Z',
    ],
    lowCloud,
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
    'M6.1 15a4 4 0 0 1-.15-7.96C6.7 4.35 8.85 2.8 11.6 2.8c3.05 0 5.1 1.9 5.7 4.55A3.83 3.83 0 0 1 17.9 15M13.25 10.2 9 16h6l-4.3 5.65',
    [
      'M7.65 15H6.5a4 4 0 0 1-.55-7.96C6.7 4.35 8.85 2.8 11.6 2.8c3.05 0 5.1 1.9 5.7 4.55A3.83 3.83 0 0 1 17.5 15h-.55L18 13h-3.1l1.3-5.4H13Z',
      'M13.8 9.7 8.2 16.4q-.7.85.4.85h3.1l-1.2 4.45q-.15.7.55.1l5.15-6.25q.65-.85-.45-.85H12.9Z',
    ],
    highCloud,
  ),
  icon(
    'cloud-snow',
    'weather',
    'snowfall flurry sleet hail frozen winter cloudy dingin es salju awan cuaca',
    highCloud,
    highCloud + c(6.75, 18.75, 1.375) + c(12, 20.5, 1.4) + c(17.25, 18.75, 1.375),
    highCloud,
    c(6.75, 18.75, 1.125) + c(12, 20.5, 1.15) + c(17.25, 18.75, 1.125),
  ),
  icon(
    'fog',
    'weather',
    'mist smog haze cloudy foggy visibility smoke kabut mendung asap awan cuaca',
    'M4.1 13.6Q2.5 12.6 2.5 11a4 4 0 0 1 3.45-3.96C6.7 4.35 8.85 2.8 11.6 2.8c3.05 0 5.1 1.9 5.7 4.55a3.8 3.8 0 0 1 2.6 6.25M8 13.5h8M3 17.2h18M6 20.9h12',
    highCloud + r(6, 11.2, 12, 1.8, 0.9) + r(2.5, 16.8, 19, 1.9, 1) + r(5.5, 20.35, 13, 1.9, 1),
    'M4.1 13.6Q2.5 12.6 2.5 11a4 4 0 0 1 3.45-3.96C6.7 4.35 8.85 2.8 11.6 2.8c3.05 0 5.1 1.9 5.7 4.55a3.8 3.8 0 0 1 2.6 6.25Z',
  ),
  icon(
    'wind',
    'weather',
    'breeze air gust windy flow angin udara hembusan sepoi cuaca',
    gusts,
    [
      'M3 9.3a1.15 1.15 0 1 1 0-2.3h7a1.5 1.5 0 1 0-1.4-2.1 1.15 1.15 0 0 1-2.1-.95A3.8 3.8 0 1 1 10 9.3Z',
      'M3 13.8a1.15 1.15 0 0 1 0-2.3h15a1.8 1.8 0 1 0-1.7-2.45 1.15 1.15 0 0 1-2.15-.85A4.1 4.1 0 1 1 18 13.8Z',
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
      'M2 5.8C2 1.1 22 1.1 22 5.8S2 10.5 2 5.8Z' + r(6.5, 4.95, 11, 1.7, 0.9),
      'M3.4 9.65Q11 12 20.5 9.65L18.5 12.8Q12.1 14.6 5.65 12.8Z',
      'M7.25 14.85Q12.1 16.05 17.3 14.65L15.65 17.6Q12.45 18.5 10 17.75Z',
      'M11.1 19.4Q12.8 19.85 15 19.05Q13.1 22.2 8.5 22q-.7-.05 0-.65Q10.15 20.6 11.1 19.4Z',
    ],
    vortexTone,
  ),
  icon(
    'snowflake',
    'weather',
    'cold snow ice frozen crystal winter frost ac salju dingin es beku kristal cuaca',
    branches,
    [c(12, 12, 3.35) + c(12, 12, 1.2), ...crystal],
    'M12 6.5 16.76 9.25v5.5L12 17.5l-4.76-2.75v-5.5Z',
  ),
  icon(
    'droplet',
    'weather',
    'drop water liquid raindrop wet tetes air cair basah hujan cuaca',
    drop + 'M8.3 14.4q.3 2.65 3.1 3.35',
    drop + 'M7.4 14.35a1 1 0 0 1 2-.15q.25 2.15 2.35 2.5a1 1 0 0 1-.35 2q-3.65-.65-4-4.35Z',
    drop,
  ),
  icon(
    'umbrella',
    'weather',
    'rain cover protection shelter parasol payung hujan pelindung teduh cuaca',
    canopy + hook + 'M12 2.45v1.15M9 13.25Q9 6.9 12 3.6q3 3.3 3 9.65',
    [
      canopy,
      'M11 11h2v7.45a3.65 3.65 0 0 1-7.3 0 1 1 0 0 1 2 0 1.65 1.65 0 0 0 3.3 0Z',
      r(11, 1.65, 2, 4, 1),
    ],
    canopy + 'M9 13.25Q9 6.9 12 3.6q3 3.3 3 9.65-3-2.5-6 0Z',
  ),
  icon(
    'thermometer',
    'weather',
    'temperature heat degrees mercury warm fever suhu panas derajat termometer demam cuaca',
    tube + marks + 'M9.8 9v7.25',
    [
      tube + r(8.8, 5.25, 2, 9.25, 1) + c(9.8, 16.4, 1.9),
      r(16, 4.25, 5, 2, 1) + r(16, 8, 3.6, 2, 1) + r(16, 11.75, 5, 2, 1),
    ],
    tube,
    c(9.75, 16.3, 2),
  ),
  icon(
    'rainbow',
    'weather',
    'sky colors arc spectrum rain sunshine pelangi langit warna spektrum cuaca',
    outerBand + middleBand + innerBand + 'M2.5 17.5H10M14 17.5h7.5',
    [
      'M1.75 17.6V14a10.25 10.25 0 0 1 20.5 0v3.6q0 1.2-1.2 1.2h-1.4V14a7.65 7.65 0 0 0-15.3 0v4.8h-1.4q-1.2 0-1.2-1.2Z',
      'M6 18.8V14a6 6 0 0 1 12 0v4.8h-2.6V14a3.4 3.4 0 0 0-6.8 0v4.8Z',
    ],
    outerBand + 'H17.75V14a5.75 5.75 0 0 0-11.5 0v3.5Z',
  ),
  icon(
    'sunrise',
    'weather',
    'dawn morning sun horizon up matahari terbit fajar pagi ufuk cuaca',
    arc + horizon + 'M12 8.3V2.6M9.25 5.35 12 2.6l2.75 2.75',
    [
      arc,
      horizonFill,
      'M11 8.1V5.05l-1.1 1.1a1 1 0 0 1-1.4-1.4l2.8-2.8a1 1 0 0 1 1.4 0l2.8 2.8a1 1 0 0 1-1.4 1.4L13 5.05V8.1a1 1 0 0 1-2 0Z',
    ],
    arc,
  ),
  icon(
    'sunset',
    'weather',
    'dusk evening sun horizon down matahari terbenam senja sore ufuk cuaca',
    arc + horizon + 'M12 2.6v5.7M9.25 5.55 12 8.3l2.75-2.75',
    [
      arc,
      horizonFill,
      'M11 2.65a1 1 0 0 1 2 0v3.1l1.1-1.1a1 1 0 0 1 1.4 1.4l-2.8 2.8a1 1 0 0 1-1.4 0l-2.8-2.8a1 1 0 0 1 1.4-1.4l1.1 1.1Z',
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
      'M4 4.25 9 5.1v8.5l-5 .85ZM10.9 5.43l4.1.7v6.45l-4.1.7ZM16.9 6.45l3.2.55q1.15.18 1.15 1.3v2.1q0 1.1-1.15 1.3l-3.2.55Z',
    ],
    'M9.5 5.2l5.75 1v6.3l-5.75 1Z',
  ),
  icon(
    'waves',
    'weather',
    'sea tide ocean flood water beach ombak gelombang air pasang laut banjir cuaca',
    wave(7.5) + wave(13) + wave(18.5),
    [swell(6.25), swell(11.75), swell(17.25)],
    wave(7.5) + 'v11q-2.4 0-4.75-2.1-4.75 4.2-9.5 0Q5 18.5 2.5 18.5Z',
  ),
  icon(
    'humidity',
    'weather',
    'moisture percent wet water dew kelembapan kelembaban lembap kadar air persen embun cuaca',
    drop + 'M9.6 16.45 14.4 11.65',
    drop +
      c(9.5, 11.5, 1.25) +
      c(14.5, 16.625, 1.25) +
      'M8.9 15.8l4.8-4.8a.92.92 0 0 1 1.3 1.3l-4.8 4.8a.92.92 0 0 1-1.3-1.3Z',
    drop,
    c(9.5, 11.5, 1.125) + c(14.5, 16.625, 1.125),
  ),
  icon(
    'wind-turbine',
    'weather',
    'windmill generator renewable electricity power green kincir turbin angin energi listrik cuaca',
    turbine.join('') + c(12, 11, 2.3) + 'M12 13.3v8M8.5 21.3h7',
    [...blades, c(12, 11, 2.9) + c(12, 11, 1.15), 'M11.25 13h1.5l.6 8h-2.7Z', r(7.5, 20.25, 9, 2, 1)],
    [...blades, c(12, 11, 2.3)],
  ),
];
