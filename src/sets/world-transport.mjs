import { c, r, part, ring, dot, line, plate, group } from './world-parts.mjs';

const vehicle = group('transport');
const wheel = (x, y = 17, radius = 2.5) => ring(x, y, radius, Math.max(1, radius - 1.6));
const wheels = [wheel(6.5), wheel(17.5)];
const van = 'M4 17Q2.5 17 2.5 15V8Q2.5 5 5.5 5H15Q17 5 18 8L21.5 13V15Q21.5 17 20 17M9 17H15';
const pickup = 'M2.5 11H11V6H15Q16 6 17 8L19 11Q21.5 11 21.5 14V17H20M15 17H9M4 17H2.5V11';
const tram = r(4, 7, 16, 11, 2);
const camper = 'M3 16V11A7 7 0 0 1 10 4H13Q19 4 19 10V17H12.5M7.5 17H4Q3 17 3 16';
const rotor = 'M9 11Q9 7 13 7H15Q21 7 21 13Q21 16 18 16H13Q9 16 9 11Z';
const canopy = 'M2.5 12A9.5 9.5 0 0 1 21.5 12Q18 9 15 12Q12 9 9 12Q6 9 2.5 12Z';
const sub = r(6, 9, 15.5, 9, 4.5);
const speedboat = 'M3 10H21L18 14Q17 16 14 16H7Q5 16 4 14Z';
const kayak = 'M12 2Q22 11 12 22Q2 11 12 2Z';
const bridge = 'M2.5 12Q5 9 6 5Q12 16 18 5Q19 9 21.5 12';
const tunnel = 'M3 20V12A9 9 0 0 1 21 12V20H17V12A5 5 0 0 0 7 12V20Z';
const beam = r(2.5, 7, 19, 7, 1.5);
const sign = 'M3 5H17L21 9L17 13H3Z';
const plug = 'M4 21V6Q4 3 7 3H12Q15 3 15 6V21Z';
const bolt = part('M11 7L7 12H12L8 17', 'M11 5L6 13H9L8 19L13 10H10Z');
const meter = r(6, 2.75, 12, 13, 4);
const battery = r(2.5, 7, 19, 13, 2.5);
const engine = 'M6 9H9L11 6H16L18 9V11H21V18H18L16 20H10L6 16Z';
const belt = 'M5 14L14 5L19 10L10 19Z';
const helmet = 'M4 19C-.5 9 5 3 12 3Q20 3 21 10H14L12 13L21 16V19Q21 21 19 21H14Z';
const gas = 'M5 9L10 6H17Q20 6 20 9V19Q20 21 18 21H6Q4 21 4 19V11Z';
const pass = 'M3 7Q3 5 5 5H19Q21 5 21 7V10A2 2 0 0 0 21 14V17Q21 19 19 19H5Q3 19 3 17V14A2 2 0 0 0 3 10Z';

export default [
  vehicle(
    'helicopter',
    'helikopter pesawat baling udara terbang chopper rotor flight',
    rotor,
    plate(rotor, part('M15 7V12H21', 'M15 8.5V12H19Q19 8.5 15 8.5Z')),
    line(14, 7, 14, 3),
    line(8, 3, 20, 3),
    line(3, 10, 9, 12),
    line(3, 7, 3, 12),
    line(14, 16, 14, 20),
    line(10, 20, 20, 20),
  ),
  vehicle(
    'motorcycle',
    'sepeda motor roda dua otomotif motorbike ride',
    'M4 9H10L12 7H16L10 15Z',
    wheel(5.5, 16, 3.25),
    wheel(18.5, 16, 3.25),
    part('M3 9H9L11 7H16L10 15L6 9', 'M2 8H9L11 6H16L10 16L5 10H2Z'),
    line(18.5, 16, 15, 4.5),
    line(15, 4.5, 12, 4.5),
  ),
  vehicle(
    'pickup-truck',
    'mobil bak terbuka truk pikap muatan cargo utility vehicle',
    'M11 6H16L19 11H11Z',
    part(pickup + 'M11 11H19', 'M2 10H10V5H15Q17 5 18 8L19.5 10Q22 10 22 13V16H2Z' + 'M12 7H15L17 10H12Z'),
    ...wheels,
  ),
  vehicle(
    'school-bus',
    'bus sekolah antar jemput siswa transportasi student shuttle children',
    'M2.5 11V8Q2.5 5 5.5 5H15Q17 5 18 8L20 11Z',
    part(
      van + 'M2.5 11H20M8 5V11M13 5V11',
      'M2 16V8Q2 4 5 4H15Q17 4 18.5 7L22 13V16Z' + r(4, 6, 3, 4, 0.5) + r(9, 6, 3, 4, 0.5) + 'M14 6H16L18 10H14Z',
    ),
    line(6, 3, 13, 3),
    ...wheels,
  ),
  vehicle(
    'tram',
    'trem kereta listrik rel kota transit streetcar trolley',
    'M4 9Q4 7 6 7H18Q20 7 20 9V13H4Z',
    plate(tram, part('M4 13H20M12 7V13', r(6, 9, 5, 4, 0.5) + r(13, 9, 5, 4, 0.5))),
    line(7, 18, 5, 21),
    line(17, 18, 19, 21),
    line(12, 7, 16, 3),
    line(8, 3, 17, 3),
  ),
  vehicle(
    'camper-trailer',
    'karavan trailer rumah berjalan kemah caravan travel camping rv',
    camper + 'H12.5Z',
    part(camper + r(7, 8, 6, 4, 1), 'M2.5 16V11Q2.5 3.5 10 3.5H13Q19.5 3.5 19.5 10V16Z' + r(6, 7, 7, 5, 1)),
    wheel(10, 17.5, 2.75),
    line(19, 17, 21.5, 17),
  ),
  vehicle(
    'tractor',
    'traktor sawah pertanian ladang kendaraan agriculture farmer farm',
    'M4 4H13V11H9L4 12Z',
    wheel(7, 16, 4.5),
    wheel(18.5, 18, 2.5),
    part(
      'M4 4H14M6 4V11M12 4V10H18Q20 10 20 12V15M12 16H16',
      'M5 4H13V9H18Q21 9 21 12V15H12Q11 11 5 11Z' + r(7, 5, 4, 4),
    ),
    line(4, 4, 14, 4),
    line(17, 10, 17, 6),
  ),
  vehicle(
    'forklift',
    'forklif angkat gudang garpu barang warehouse loader cargo',
    'M3 12H14V17H3Z',
    part('M3 17V12H5L7 5H11L14 12V17M5 12H14', 'M2 16V11H4L6 4H12L15 11V16ZM7 11H12L10.5 6H8Z'),
    wheel(5, 18, 2),
    wheel(12, 18, 2),
    line(17, 4, 17, 17),
    line(17, 17, 22, 17),
  ),
  vehicle(
    'submarine',
    'kapal selam laut air pelayaran underwater vessel ocean',
    sub,
    plate(sub, part(c(16.5, 13.5, 2)), dot(10.5, 13.5)),
    line(12, 9, 12, 5),
    line(12, 5, 15, 5),
    line(3, 13.5, 6, 13.5),
    line(3, 10, 3, 17),
  ),
  vehicle(
    'speedboat',
    'perahu cepat kapal motor laut speed motorboat marine',
    speedboat,
    part(speedboat),
    part('M11 10L9.5 5H14.5L18 10', 'M10 8L8.5 4H14.5L17 8Z'),
    line(3, 6, 5.5, 6),
    line(3, 20.5, 12, 20.5),
  ),
  vehicle(
    'kayak',
    'kano sampan perahu dayung sungai canoe paddle boat',
    kayak,
    plate(kayak, part(r(10, 8, 4, 8, 2))),
    line(4, 19, 20, 5),
    part('M2 21L3 17L5 16L7 18L6 20Z'),
    part('M22 3L21 7L19 8L17 6L18 4Z'),
  ),
  vehicle(
    'parachute',
    'parasut terjun udara olahraga terbang skydiving jump flight',
    canopy,
    plate(canopy, part('M9 12Q9 6 12 3Q15 6 15 12', 'M10 9Q10 6 12 4Q14 6 14 9Z')),
    line(2.5, 12, 12, 21),
    line(21.5, 12, 12, 21),
    line(9, 12, 12, 21),
    line(15, 12, 12, 21),
  ),
  vehicle(
    'railway-track',
    'rel jalur kereta api stasiun train railroad tracks',
    'M10 3H14L19 21H5Z',
    line(10, 3, 5, 21),
    line(14, 3, 19, 21),
    line(7, 6, 17, 6),
    line(5, 11, 19, 11),
    line(3, 17, 21, 17),
  ),
  vehicle(
    'suspension-bridge',
    'jembatan gantung jalan penyeberangan crossing road cable',
    bridge + 'V15H2.5Z',
    part(bridge, 'M2 11Q5 7 5 4H7Q12 15 17 4H19Q19 8 22 11V14Q19 11 18 9Q12 17 6 9Q5 11 2 14Z'),
    line(6, 4, 6, 20),
    line(18, 4, 18, 20),
    line(2.5, 15, 21.5, 15),
  ),
  vehicle(
    'road-tunnel',
    'terowongan jalan bawah tanah lintasan underpass passage',
    tunnel,
    part(tunnel),
    line(12, 14, 12, 15),
    line(12, 19, 12, 21),
  ),
  vehicle(
    'charging-station',
    'stasiun pengisian daya kendaraan listrik ev electric charger',
    plug,
    plate(plug, bolt),
    line(2.5, 21, 16.5, 21),
    part(
      'M15 14H16Q18 14 18 17A1.75 1.75 0 0 0 21.5 17V9',
      'M15 13H16Q19 13 19 17A.85 .85 0 0 0 20.7 17V9H22.5V17A2.75 2.75 0 0 1 17 17Q17 15 15 15Z',
    ),
    line(19, 5, 19, 9),
    line(21.5, 5, 21.5, 9),
    line(19, 9, 21.5, 9),
  ),
  vehicle(
    'tire',
    'ban roda kendaraan pelek mobil tyre wheel rubber',
    c(12, 12, 9.5) + c(12, 12, 5),
    plate(
      c(12, 12, 9.5) + c(12, 12, 5),
      part('M10.5 3L13 6', line(11.25, 4.25, 13, 5.5, 1.6).solid),
      part('M21 10.5L18 13', line(19.75, 11.25, 18.5, 13, 1.6).solid),
      part('M13.5 21L11 18', line(12.75, 19.75, 11, 18.5, 1.6).solid),
      part('M3 13.5L6 11', line(4.25, 12.75, 5.5, 11, 1.6).solid),
    ),
  ),
  vehicle(
    'car-battery',
    'aki mobil baterai daya listrik pengisian battery power automotive',
    battery,
    plate(
      battery,
      line(6, 13.5, 9, 13.5),
      part('M14 13.5H18M16 11.5V15.5', 'M13 12.5H15V10.5H17V12.5H19V14.5H17V16.5H15V14.5H13Z'),
    ),
    line(6, 4, 9, 4),
    line(15, 4, 18, 4),
  ),
  vehicle(
    'engine',
    'mesin mobil motor bengkel otomotif check engine mechanic',
    engine,
    plate(engine, line(10, 13, 14, 13)),
    line(10, 3, 16, 3),
    line(13, 3, 13, 6),
    line(2.5, 10, 2.5, 16),
    line(2.5, 13, 6, 13),
  ),
  vehicle(
    'car-key',
    'kunci mobil kendaraan kendali remote fob ignition',
    r(5, 3, 14, 10, 3),
    plate(r(5, 3, 14, 10, 3), line(10, 8, 14, 8)),
    part('M10 13V20L12 22L15 19L13 17L15 15V13', 'M10 13V20L12 22L16 18.5L14 17L16 15V13Z'),
  ),
  vehicle(
    'speedometer',
    'pengukur kecepatan laju dasbor meter dashboard speed gauge',
    'M3 17A10 10 0 1 1 21 17Z',
    plate('M3 17A10 10 0 1 1 21 17H3Z', dot(6, 13), dot(8, 8), dot(13, 7), line(12, 14, 17, 10, 2.25)),
    line(6, 21, 18, 21),
  ),
  vehicle(
    'seat-belt',
    'sabuk pengaman keselamatan mobil safety buckle restraint',
    belt,
    plate(belt, line(10, 14, 14, 10, 2)),
    line(3, 21, 7.5, 16.5, 3.5),
    line(16.5, 7.5, 21, 3, 3.5),
    line(5, 11, 13, 19, 2),
  ),
  vehicle(
    'motorcycle-helmet',
    'helm motor kepala pelindung pengendara safety rider visor',
    helmet,
    plate(helmet, part(c(8, 11, 1.8))),
    line(4, 19, 14, 21),
  ),
  vehicle(
    'fuel-can',
    'jeriken bensin tangki bahan bakar minyak petrol gasoline jerrycan',
    gas,
    plate(gas, part('M9 11L15 17M9 17L15 11', 'M8 11L9 10L12 13L15 10L16 11L13 14L16 17L15 18L12 15L9 18L8 17L11 14Z')),
    line(3, 5, 6, 3),
    line(5, 4, 8, 7),
    line(12, 3, 18, 3),
  ),
  vehicle(
    'parking-meter',
    'parkir meteran bayar koin tiket timer payment car',
    meter,
    plate(meter, part('M9 8Q12 5 15 8', 'M8 9Q12 3 16 9Z'), line(11, 12, 13, 12)),
    line(12, 16, 12, 21.5),
    line(9, 21.5, 15, 21.5),
  ),
  vehicle(
    'bus-stop',
    'halte bus stasiun penumpang tunggu transit station',
    r(3, 3, 12, 10, 2),
    plate(r(3, 3, 12, 10, 2), part(r(6, 5, 6, 3, 0.5)), dot(6.5, 10.5, 0.8), dot(11.5, 10.5, 0.8)),
    line(9, 13, 9, 21),
    line(13, 17, 21, 17),
    line(15, 17, 15, 21),
    line(20, 17, 20, 21),
  ),
  vehicle(
    'road-sign',
    'rambu petunjuk arah kanan penunjuk jalan direction right signpost',
    sign,
    plate(sign, line(7, 9, 13, 9)),
    line(12, 13, 12, 21),
    line(9, 21, 15, 21),
  ),
  vehicle(
    'traffic-barrier',
    'pembatas jalan palang pekerjaan konstruksi blokir road closed construction',
    beam,
    plate(
      beam,
      part('M5 14L9 7M11 14L15 7M17 14L20 8', 'M5 13L8 8H10L7 13ZM11 13L14 8H16L13 13ZM17 13L20 8V11L19 13Z'),
    ),
    line(6, 14, 6, 20),
    line(18, 14, 18, 20),
    line(6, 7, 6, 4),
    line(18, 7, 18, 4),
  ),
  vehicle(
    'boarding-pass',
    'tiket naik pesawat penerbangan bandara penumpang flight travel plane ticket',
    'M15 5H19Q21 5 21 7V10A2 2 0 0 0 21 14V17Q21 19 19 19H15Z',
    plate(
      pass,
      part('M6 12H13M8 9L11 12L8 15', 'M6 11H9L7 8H9L12 11H14V13H12L9 16H7L9 13H6Z'),
      line(16.5, 8, 16.5, 16, 1.6),
    ),
  ),
  vehicle(
    'passport',
    'paspor dokumen perjalanan wisata luar negeri immigration travel identity',
    r(5, 3, 14, 18, 2),
    plate(r(5, 3, 14, 18, 2), part(c(12, 10, 4)), line(9, 17, 15, 17)),
    line(8, 10, 16, 10, 1.5),
    line(12, 6, 12, 14, 1.5),
  ),
];
