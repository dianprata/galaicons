import { c, r, icon } from '../draw.mjs';

const transport = (id, ...parts) => icon(id, 'transport', ...parts);
const carGlass = 'M4.5 10l1.6-4.25Q6.8 4 8.7 4h6.6q1.9 0 2.6 1.75L19.5 10Z';
const bumper = 'M4.5 10Q3 11 3 13v2.5Q3 18 5.5 18h13q2.5 0 2.5-2.5V13q0-2-1.5-3Z';
const wheel = (x, y, radius) => c(x, y, radius) + c(x, y, 1.15);
const bikeRims = c(5.75, 15.75, 3.5) + c(18.25, 15.75, 3.5);
const trainCab = r(5, 3, 14, 14.5, 3.75);
const fuselage =
  'M16.8 4.1C18.35 2.55 20.45 2.5 21 3S21.45 5.65 19.9 7.2l-4.15 4.15 2.25 7.8q.2.7-.3 1.2l-1.1 1.1-4.85-6.35-3.5 3.05.2 2.6-1.15 1.1-1.95-3.2-3.2-1.95 1.1-1.15 2.6.2 3.05-3.5-6.35-4.85 1.1-1.1q.5-.5 1.2-.3l7.8 2.25Z';
const bow = 'M5.5 17L3 12.25Q2.45 11 3.75 10.6L12 8l8.25 2.6q1.3.4.75 1.65L18.5 17';
const wake = 'M2.5 20Q4.9 21.8 7.25 20T12 20t4.75 0 4.75 0';
const kickWheels = c(5, 17.25, 2.5) + c(19, 17.25, 2.5);
const taxiTop = 'M4 12l2-4q.75-1.5 2.6-1.5h4.7q1.4 0 2.4 1.5l2.65 4Z';
const sailHull = 'M2.5 16h19l-2.85 3.75Q17.7 21 16 21H8q-1.7 0-2.65-1.25Z';
const gondola = r(4, 8, 16, 13, 4);
const balloon = 'M9 17C7 15.5 4.5 12.8 4.5 9.5a7.5 7.1 0 0 1 15 0c0 3.3-2.5 6-4.5 7.5Z';
const hooks = 'M3 13l.55 1.85Q5 19 12 21.5q7-2.5 8.45-6.65L21 13';
const rim = c(12, 12, 9.5);
const cone = 'M4.5 20.5l5.65-16q.55-1.5 1.85-1.5t1.85 1.5l5.65 16Z';
const signal = r(6.5, 2.5, 11, 19, 4);
const pump = 'M4 21V6q0-3 3-3h5q3 0 3 3v15Z';
const luggage = r(5, 6.5, 14, 12.5, 3);

export default [
  transport(
    'car',
    'mobil kendaraan otomotif sedan auto drive vehicle',
    carGlass + bumper + 'M5 18v2.5M19 18v2.5M6.5 14H8m8 0h1.5M4.5 10l-2-1M19.5 10l2-1',
    [
      'M2.25 13q0-1.7 1.2-3.25L5.25 5Q6 3 8.65 3h6.7q2.65 0 3.4 2l1.8 4.75q1.2 1.55 1.2 3.25v3.3q0 2.45-2.5 2.45H4.75q-2.5 0-2.5-2.45Z' +
        'M5.95 9.5l1.25-3.3q.45-1.1 1.7-1.1h6.2q1.25 0 1.7 1.1l1.25 3.3Z' +
        r(5, 13, 3.75, 2.25, 1.125) +
        r(15.25, 13, 3.75, 2.25, 1.125),
      r(3.25, 16.5, 4, 4.75, 1.5),
      r(16.75, 16.5, 4, 4.75, 1.5),
    ],
    bumper,
  ),

  transport(
    'bus',
    'bis angkutan umum kendaraan penumpang coach transit shuttle',
    'M4.5 17Q2.5 17 2.5 15V7q0-3 3-3H17q3 0 3.45 3L21.5 14q.4 3-2 3M2.5 11.5h18.6M9 4v7.5M15 4v7.5M9.5 17h5' +
      c(7, 17.5, 2.5) +
      c(17, 17.5, 2.5),
    [
      'M2 7q0-3.75 3.75-3.75h11.4q3.5 0 4 3.5L22 14q.45 2.5-2.5 2.5H4.75Q2 16.5 2 14.75Z' +
        r(4, 5.5, 4, 5, 0.65) +
        r(10, 5.5, 4, 5, 0.65) +
        'M16 5.5h1q1.85 0 2.1 2l.35 3H16Z',
      wheel(7, 18, 3),
      wheel(17, 18, 3),
    ],
    'M2.5 11.5V7q0-3 3-3H17q3 0 3.45 3l.65 4.5Z',
  ),

  transport(
    'bicycle',
    'sepeda gowes kayuh velo bike cycle cycling pedal',
    bikeRims + 'M5.75 15.75L10 8.5h5.75l-4 7.25H5.75M11.75 15.75L9.25 6H7.5M18.25 15.75L14.5 4.5H18',
    [
      c(5.75, 15.75, 4.25) + c(5.75, 15.75, 2.25),
      c(18.25, 15.75, 4.25) + c(18.25, 15.75, 2.25),
      'M4.95 15.2L9.5 7.45h6.25l.85 1.35-4.3 7.95H5.75q-1.6 0-.8-1.55ZM7.45 14.75h3.7l2.9-5.3h-3.4Z',
      'M8.2 6l1.95-.5 2.6 10-1.95.5Z',
      r(6.5, 5, 3.75, 2, 1),
      'M13.55 4.8q-.4-1.3.95-1.3H18a1 1 0 0 1 0 2h-2.1l3.3 9.95a1 1 0 0 1-1.9.6Z',
    ],
    bikeRims,
  ),

  transport(
    'train',
    'kereta api rel stasiun lokomotif rail railway metro subway mrt',
    trainCab + 'M5 11.5h14M12 3v8.5M7.5 17.5l-3 4m12-4 3 4M6 20h12',
    [
      r(4.25, 2.25, 15.5, 15.75, 4) +
        r(6.5, 5, 4.5, 6, 1) +
        r(13, 5, 4.5, 6, 1) +
        c(8, 14.5, 1.2) +
        c(16, 14.5, 1.2),
      'M7 16.5L3.8 20.6a1 1 0 0 0 1.6 1.2l.65-.85h11.9l.65.85a1 1 0 0 0 1.6-1.2L17 16.5h-2.5l1.95 2.5h-8.9l1.95-2.5Z',
    ],
    'M5 11.5V6.75A3.75 3.75 0 0 1 8.75 3h6.5A3.75 3.75 0 0 1 19 6.75v4.75Z',
    c(8.5, 14.5, 1.05) + c(15.5, 14.5, 1.05),
  ),

  transport(
    'plane',
    'pesawat terbang penerbangan bandara udara airplane flight aircraft travel',
    fuselage,
    fuselage,
    fuselage,
  ),

  transport(
    'ship',
    'kapal laut feri pelabuhan cruise ferry vessel boat port',
    bow + 'M12 8v8M6 9.8V7q0-2 2-2h8q2 0 2 2v2.8M12 5V2.5' + wake,
    [
      'M2.3 12q-.6-1.5 1.1-2L11 7.6v10q-1.9-.9-3.95.3l-1.5.55ZM13 7.6l7.6 2.4q1.7.5 1.1 2l-3.25 6.45-1.5-.55Q14.9 16.7 13 17.6Z',
      'M5.25 7.9V6.6q0-2.5 2.5-2.5h8.5q2.5 0 2.5 2.5v1.3L12 5.75Z',
      r(10.75, 1.75, 2.5, 3.25, 1),
      'M2 20.8a1 1 0 0 1 1-1.7q1.9 1.25 3.75.05 2.9-1.8 5.75 0 1.85 1.2 3.75 0 2.85-1.8 5.75 0a1 1 0 0 1-1 1.7q-1.9-1.2-3.75 0-2.9 1.8-5.75 0-1.85-1.2-3.75 0-2.85 1.8-5.75-.05Z',
    ],
    bow + 'Z',
  ),

  transport(
    'scooter',
    'skuter otopet listrik roda kick electric ride mobility',
    kickWheels +
      'M7.5 17.25H12q1.5 0 2.25-1.5l3.25-5.5M19 17.25L16.5 5.5q-.25-1.25-1.5-1.25h-3M3 12q5-1.6 7.75 2',
    [
      wheel(5, 17.25, 3.1),
      wheel(19, 17.25, 3.1),
      'M7 16h5q.75 0 1.1-.7l3.6-6.1 1.85 1.05-3.75 6.5q-.85 1.6-2.7 1.6H7Z',
      'M12 3h3q2.15 0 2.6 2.1l2.1 10-2.2.4L15.4 5.8q-.1-.55-.65-.55H12A1.125 1.125 0 0 1 12 3Z',
      'M2.5 11a8 8 0 0 1 9 2.1 1 1 0 0 1-1.5 1.35 6 6 0 0 0-6.8-1.6A1 1 0 0 1 2.5 11Z',
    ],
    kickWheels + 'M3 12q5-1.6 7.75 2L12 17.25H7.5Q7.5 14.75 5 14.75Z',
  ),

  transport(
    'taxi',
    'taksi mobil penumpang angkutan cab rideshare driver',
    taxiTop +
      'M11 6.5V12M9.5 3.25h3M4 12q-1.5 0-1.5 2v2q0 1.75 2 1.75M18.35 12q3.15.25 3.15 3v1q0 1.75-2 1.75M9.5 17.75h5' +
      c(7, 18, 2.5) +
      c(17, 18, 2.5),
    [
      'M1.75 14q0-1.7 1.6-2.75l2-4q.85-1.75 3.25-1.75h4.6q2 0 3.2 1.75l2.7 3.9q3.15.75 3.15 3.85Q22.25 16.5 20 16.5H4q-2.25 0-2.25-1.5Z' +
        'M5.65 11.5l1.5-3q.45-.85 1.5-.85h1.25v3.85ZM12 11.5V7.65h1.2q.95 0 1.55 1l1.95 2.85Z',
      wheel(7, 18, 3),
      wheel(17, 18, 3),
      r(8.5, 2.1, 5, 2.2, 1.1),
    ],
    taxiTop,
  ),

  transport(
    'sailboat',
    'perahu layar kapal laut berlayar yacht sailing boat marine',
    sailHull + 'M11 3v10H3.5ZM15 6.5l5.5 6.5H15Z',
    [
      'M1.9 15.5h20.2L19.15 20q-1.05 1.65-3.4 1.65h-7.5q-2.35 0-3.4-1.65Z',
      'M10.4 2.65q1.35-1.75 1.35.6V13.5H2.4ZM14 5.5q0-1.65 1.1-.35l6.65 8.35H14Z',
    ],
    'M11 3v10H3.5Z' + sailHull,
  ),

  transport(
    'cable-car',
    'kereta gantung gondola wisata ropeway lift aerial tramway',
    gondola + 'M2.5 6l19-3.5M12 4.25V8M4 15h16M12 8v7',
    [
      r(3.25, 7.5, 17.5, 14.25, 4) + r(5.5, 9.75, 5.5, 5, 1) + r(13, 9.75, 5.5, 5, 1),
      'M2.4 5l19-3.5a1 1 0 0 1 .36 2l-19 3.5a1 1 0 0 1-.36-2Z',
      r(10.75, 4, 2.5, 5),
    ],
    'M4 15h16v2a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4Z',
  ),

  transport(
    'hot-air-balloon',
    'balon udara wisata terbang penerbangan flying adventure ride',
    balloon + 'M12 2.4Q6.5 8 11 17M12 2.4Q17.5 8 13 17M10 20.5q2 1 4 0',
    [
      'M9 17.25C7 16 3.75 12.9 3.75 9.5a8.25 7.75 0 0 1 16.5 0c0 3.4-3.25 6.5-5.25 7.75Z' +
        'M12 4q-4.5 4.5 0 11.75Q16.5 8.5 12 4Z',
      'M8.9 19h6.2l-.45 1.7q-.25 1.3-1.65 1.3h-2q-1.4 0-1.65-1.3Z',
    ],
    balloon + 'M12 2.4Q6.5 8 11 17h2Q17.5 8 12 2.4Z',
  ),

  transport(
    'anchor',
    'jangkar kapal pelabuhan laut pelaut mooring nautical maritime',
    c(12, 5, 2.5) + hooks + 'M12 7.5v14M8.5 11h7M3 16.5V13l3.5 1M21 16.5V13l-3.5 1',
    [
      c(12, 5, 3.4) + c(12, 5, 1.4),
      r(10.75, 7, 2.5, 14.5, 1.25),
      r(7.25, 9.75, 9.5, 2.5, 1.25),
      'M2 12.8q0-1.15 1.15-.85l4.65 1.5-2.35 1.4Q7.3 18 12 20q4.7-2 6.55-5.15l-2.35-1.4 4.65-1.5Q22 11.65 22 12.8v5.05l-1.75-1.35Q18 20.2 12 22.25 6 20.2 3.75 16.5L2 17.85Z',
    ],
    c(12, 5, 2.5) + hooks + 'Q12 17.5 3 13Z',
  ),

  transport(
    'life-buoy',
    'pelampung penyelamatan laut keselamatan lifebuoy safety rescue ring',
    rim + c(12, 12, 4.25) + 'M5.25 5.25L9 9m6 6 3.75 3.75M18.75 5.25L15 9m-6 6-3.75 3.75',
    c(12, 12, 10) +
      c(12, 12, 4) +
      'M5.4 6.9l1.5-1.5L8.8 7.3 7.3 8.8ZM17.1 5.4l1.5 1.5-1.9 1.9-1.5-1.5ZM18.6 17.1l-1.5 1.5-1.9-1.9 1.5-1.5ZM6.9 18.6l-1.5-1.5 1.9-1.9 1.5 1.5Z',
    'M5.25 5.25a9.5 9.5 0 0 1 13.5 0L15 9a4.25 4.25 0 0 0-6 0ZM5.25 18.75a9.5 9.5 0 0 0 13.5 0L15 15a4.25 4.25 0 0 1-6 0Z',
  ),

  transport(
    'steering-wheel',
    'setir kemudi sopir mobil berkendara drive driver automobile',
    rim + 'M2.6 11Q12 8 21.4 11M2.75 13Q11 13 10.5 21.4M21.25 13Q13 13 13.5 21.4',
    c(12, 12, 10) +
      'M4.45 10A7.8 7.8 0 0 1 19.55 10Q12 7.5 4.45 10ZM4.45 13.5Q9.25 13.9 9.2 19.25A7.8 7.8 0 0 1 4.45 13.5ZM19.55 13.5Q14.75 13.9 14.8 19.25A7.8 7.8 0 0 0 19.55 13.5Z' +
      c(12, 12.5, 1.15),
    'M2.6 11Q12 8 21.4 11v2Q13 13 13.5 21.4h-3Q11 13 2.6 13Z',
    c(12, 12.5, 1),
  ),

  transport(
    'road',
    'jalan raya tol lajur lintasan highway motorway street lane',
    'M2.5 20.5L8 3.5M21.5 20.5L16 3.5M12 4v2.5M12 10v3M12 17v3.5',
    'M2.25 19.75l5-15.5q.5-1.5 2-1.5h5.5q1.5 0 2 1.5l5 15.5q.5 1.5-1 1.5H3.25q-1.5 0-1-1.5Z' +
      r(11, 4.5, 2, 3, 1) +
      r(11, 9.5, 2, 4, 1) +
      r(11, 15.5, 2, 4, 1),
    'M2.5 20.5L8 3.5h8l5.5 17Z',
  ),

  transport(
    'traffic-light',
    'lampu lalu lintas merah rambu jalan signal stoplight intersection',
    signal + 'M3 6l3.5 2.5M3 12l3.5 2.5M21 6l-3.5 2.5M21 12l-3.5 2.5',
    [
      r(6, 2, 12, 20, 4) + [6.75, 12, 17.25].map((y) => c(12, y, 1.75)).join(''),
      'M2 5.25h5v5q-4-1-5-5ZM2 11.75h5v5q-4-1-5-5ZM22 5.25h-5v5q4-1 5-5ZM22 11.75h-5v5q4-1 5-5Z',
    ],
    signal,
    [6.75, 12, 17.25].map((y) => c(12, y, 1.55)),
  ),

  transport(
    'traffic-cone',
    'kerucut pembatas jalan lalu lintas perbaikan safety construction caution',
    cone + 'M2.5 20.5h19M8.5 9h7M6.5 15h11',
    [
      'M4 19.5l5.6-16q.5-1.4 2.4-1.4t2.4 1.4l5.6 16Z' + 'M9.5 9h5l1.7 4.75H7.8Z',
      r(1.75, 19, 20.5, 2.75, 1.375),
    ],
    'M8.5 9h7l2 6h-11Z',
  ),

  transport(
    'parking',
    'parkir tempat kendaraan mobil rambu garage sign lot',
    r(3, 3, 18, 18, 4.5) + 'M9.5 17V7h3.25a3.25 3.25 0 0 1 0 6.5H9.5',
    r(2, 2, 20, 20, 5) +
      'M8 17V7q0-1.1 1.1-1.1h3.5a4.5 4.5 0 0 1 0 9h-2.2V17a1.2 1.2 0 0 1-2.4 0ZM10.4 8.15v4.5h2.1a2.25 2.25 0 0 0 0-4.5Z',
    r(3, 3, 18, 18, 4.5),
  ),

  transport(
    'fuel',
    'pompa bensin bahan bakar spbu solar gas petrol station pump',
    pump +
      'M2.5 21h14M4 11h11M15 13h1.5q1.5 0 1.5 1.5v2.25a1.75 1.75 0 0 0 3.5 0V8.5L18.5 5M21.5 10.5h-2q-1 0-1-1V8.25l1.5-1.5',
    [
      r(3.25, 2.25, 12.25, 19, 3) + r(5.5, 4.75, 7.75, 5.75, 1.25),
      r(1.75, 19.5, 15.25, 2.5, 1.25),
      'M14 12h2.5q2.5 0 2.5 2.5v2.25a.75.75 0 0 0 1.5 0V11.5H19q-1.5 0-1.5-1.5V8.5q0-.6.5-1.1l.8-.75-1.1-1.3a1 1 0 0 1 1.5-1.3l2.8 3.3q.5.55.5 1v8.4a2.75 2.75 0 0 1-5.5 0V15q0-1-1-1h-2Z',
    ],
    'M4 11h11v10H4Z',
  ),

  transport(
    'suitcase',
    'koper bagasi perjalanan liburan wisata travel luggage baggage trolley',
    luggage + 'M9 6.5V4q0-1.5 1.5-1.5h3Q15 2.5 15 4v2.5M8 19v2.5M16 19v2.5M9.5 10.5V15M14.5 10.5V15',
    [
      r(4.25, 6, 15.5, 13.75, 3.25) + r(8.5, 9.25, 2, 7, 1) + r(13.5, 9.25, 2, 7, 1),
      'M8 7V4q0-2.5 2.5-2.5h3Q16 1.5 16 4v3h-2V4.5q0-1-1-1h-2q-1 0-1 1V7Z',
      r(6.75, 18, 2.5, 4, 1.25),
      r(14.75, 18, 2.5, 4, 1.25),
    ],
    luggage,
  ),
];
