import { c, r, part, ring, dot, line, plate, group } from './world-parts.mjs';

const vehicle = group('transport');
const wheel = (x, y = 17, radius = 2.5) => ring(x, y, radius, Math.max(1, radius - 1.6));
const wheels = [wheel(6.5), wheel(17.5)];
const van = 'M4 17Q2.5 17 2.5 14.5V9Q2.5 5 6.5 5H14Q17 5 18.5 8.5L20.5 11.75Q21.5 13.25 21.5 14.75Q21.5 17 20 17M9 17Q12 18 15 17';
const pickup = 'M2.5 11H9.4Q11 11 11 9.4V7.44Q11 6 12.44 6H15Q16 6 17 8L18.5 10.25Q19 11 19.82 11.1Q21.5 11.54 21.5 14V16.46Q21.5 17 20.96 17H20M15 17H9M4 17H3.04Q2.5 17 2.5 16.46V11';
const tram = r(4, 7, 16, 11, 3.25);
const camper = (wheelArch) => 'M3 16V11A7 7 0 0 1 10 4H12.28Q19 4 19 10.72V15.56Q19 17 17.4 17H12.75' + wheelArch + '7.25 17H4Q3 17 3 16';
const rotor = 'M9 11Q9 7 13 7H15Q21 7 21 13Q21 16 18 16H13Q9 16 9 11Z';
const canopy = 'M2.5 12A9.5 9.5 0 0 1 21.5 12Q18.63 9.54 16.1 11.11Q15 12 13.92 11.11Q12 9.89 10.08 11.11Q9 12 7.9 11.11Q5.37 9.54 2.5 12Z';
const sub = r(6, 9, 15.5, 9, 4.5);
const speedboat = 'M4.48 10H19.21Q21 10 19.92 11.43L18 14Q17 16 14 16H7Q5 16 4 14L3.36 11.44Q3 10 4.48 10Z';
const kayak = 'M13.12 3.08Q20.93 11.16 13.02 20.82Q12 22 10.98 20.82Q3.07 11.16 10.88 3.08Q12 2 13.12 3.08Z';
const bridge = 'M2.5 12Q4.55 9.54 5.59 6.41Q6 5 6.71 6.23Q12 14.77 17.29 6.23Q18 5 18.41 6.41Q19.45 9.54 21.5 12';
const tunnel = 'M3 18.56V12A9 9 0 0 1 21 12V18.56Q21 20 19.56 20H18.44Q17 20 17 18.56V12A5 5 0 0 0 7 12V18.56Q7 20 5.56 20H4.44Q3 20 3 18.56Z';
const beam = r(2.5, 7, 19, 7, 2.375);
const sign = 'M4.6 5H17L19.87 7.87Q21 9 19.87 10.13L17 13H4.6Q3 13 3 11.4V6.6Q3 5 4.6 5Z';
const plug = 'M4 19.5V6.95Q4 3 7.95 3H11.05Q15 3 15 6.95V19.5Q15 21 13.4 21H5.6Q4 21 4 19.5Z';
const bolt = part('M11 7L8.12 10.6Q7 12 8.79 12H10.21Q12 12 10.88 13.4L8 17', 'M10.05 6.52L6.57 12.08Q6 13 7.08 13H7.92Q9 13 8.82 14.07L8.29 17.23Q8 19 8.87 17.43L12.48 10.94Q13 10 11.92 10H11.08Q10 10 10.21 8.94L10.65 6.76Q11 5 10.05 6.52Z');
const meter = r(6, 2.75, 12, 13, 5.25);
const battery = r(2.5, 7, 19, 13, 3.75);
const engine = 'M7.08 9H7.92Q9 9 9.6 8.1L10.28 7.08Q11 6 12.3 6H14.7Q16 6 16.72 7.08L18 9V10.28Q18 11 18.72 11H19.92Q21 11 21 12.08V16.92Q21 18 19.92 18H18L16 20H10L6 16V10.08Q6 9 7.08 9Z';
const belt = 'M6.13 12.87L12.87 6.13Q14 5 15.13 6.13L17.87 8.87Q19 10 17.87 11.13L11.13 17.87Q10 19 8.87 17.87L6.13 15.13Q5 14 6.13 12.87Z';
const helmet = 'M4 19C-0.79 8.36 4.3 3 12 3Q19.09 3 20.68 8.51Q21 10 19.4 10H15.3Q14 10 13.28 11.08L12.72 11.92Q12 13 13.23 13.41L19.98 15.66Q21 16 21 16.82V18.28Q21 21 18.28 21H14Z';
const gas = 'M5 9L10 6H16.05Q20 6 20 9.95V18.05Q20 21 17.05 21H6.95Q4 21 4 18.05V11Z';
const pass = 'M3 7.72Q3 5 5.72 5H18.28Q21 5 21 7.72V10A2 2 0 0 0 21 14V16.28Q21 19 18.28 19H5.72Q3 19 3 16.28V14A2 2 0 0 0 3 10Z';

export default [
  vehicle(
    'helicopter',
    'helikopter pesawat baling udara terbang chopper rotor flight',
    rotor,
    plate(rotor, part('M15 7V10.4Q15 12 16.6 12H21', 'M15 9.76V10.74Q15 12 16.26 12H17.74Q19 12 18.87 10.85Q18.39 8.95 16.16 8.59Q15 8.5 15 9.76Z')),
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
    'M6 9H9L11 7H14.21Q16 7 14.92 8.43L11.08 13.57Q10 15 9.01 13.51Z',
    wheel(5.5, 16, 3.25),
    wheel(18.5, 16, 3.25),
    part('M3 9H9L11 7H14.21Q16 7 14.92 8.43L11.08 13.57Q10 15 9.01 13.51L6 9', 'M2.72 8H9L11 6H14.21Q16 6 15.08 7.54L10.92 14.46Q10 16 8.85 14.62L5 10H2.72Q2 10 2 9.28V8.72Q2 8 2.72 8Z'),
    line(18.5, 16, 15, 4.5),
    line(15, 4.5, 12, 4.5),
  ),
  vehicle(
    'pickup-truck',
    'mobil bak terbuka truk pikap muatan cargo utility vehicle',
    'M12.6 6H14.4Q16 6 16.82 7.37L18.08 9.46Q19 11 17.21 11H12.6Q11 11 11 9.4V7.6Q11 6 12.6 6Z',
    part(pickup + 'M9.4 11H19.34', 'M3.6 10H8.4Q10 10 10 8.4V6.6Q10 5 11.6 5H15Q17.07 4.79 18 8L19.5 10Q22 10 22 13V14.92Q22 16 20.92 16H3.6Q2 16 2 14.4V11.6Q2 10 3.6 10Z' + 'M13.08 7H13.92Q15 7 15.6 7.9L16.28 8.92Q17 10 15.7 10H13.08Q12 10 12 8.92V8.08Q12 7 13.08 7Z'),
    ...wheels,
  ),
  vehicle(
    'school-bus',
    'bus sekolah antar jemput siswa transportasi student shuttle children',
    'M2.5 10.25V9Q2.5 5 6.5 5H14Q17 5 18.5 8.5L19.75 10.5Q11 12 2.5 10.25Z',
    part(
      van + 'M2.5 10.25Q11 12 19.75 10.5M8 5V11M13 5V11',
      'M2 14V9Q2 4 6.5 4H14Q17.75 4 19.5 8.25L21 10.75Q22.25 13 22.25 14.75Q22.25 17 20 17C20 14.5 15 14.5 15 17Q12 18 9 17C9 14.5 4 14.5 4 17Q2 17 2 14Z' + r(4, 6, 3, 4, 1.25) + r(9, 6, 3, 4.5, 1.25) + 'M14 7Q14 5.5 15.75 6.5Q17 7.25 17.5 9Q18 10 16.75 10.25L15.25 10.5Q14 10.75 14 9.5Z',
    ),
    line(6, 3, 13, 3),
    ...wheels,
  ),
  vehicle(
    'tram',
    'trem kereta listrik rel kota transit streetcar trolley',
    'M4 9.95Q4 7 6.95 7H17.05Q20 7 20 9.95V11.9Q20 13 18.56 13H5.44Q4 13 4 11.9Z',
    plate(tram, part('M4 13H20M12 7V13', r(6, 9, 5, 4, 1.125) + r(13, 9, 5, 4, 1.125))),
    line(7, 18, 5, 21),
    line(17, 18, 19, 21),
    line(12, 7, 16, 3),
    line(8, 3, 17, 3),
  ),
  vehicle(
    'camper-trailer',
    'karavan trailer rumah berjalan kemah caravan travel camping rv',
    camper('A2.795 2.795 0 0 0 ') + 'Z',
    part(camper('M') + r(7, 8, 6, 4, 1.625), 'M2.5 14.63V11.72Q2.5 3.5 10.72 3.5H12.28Q19.5 3.5 19.5 10.72V14.59Q19.5 16 17.9 16H4.1Q2.5 16 2.5 14.63Z' + r(6, 7, 7, 5, 1.625)),
    wheel(10, 17.5, 2.75),
    part('M18.53 16.75H21.5', r(16.5, 15, 6, 2, 1)),
  ),
  vehicle(
    'tractor',
    'traktor sawah pertanian ladang kendaraan agriculture farmer farm',
    'M6 4H12V10.5H10Q7.75 10.5 6 11.6Z',
    wheel(7, 16, 4.5),
    wheel(18.5, 18, 2.5),
    part(
      'M6 4V11.57M12 4V8.4Q12 10 13.41 10H17.28Q20 10 20 12.72V15.95M11.55 16H16.91',
      'M6.6 4H11.4Q13 4 13 5.6V7.4Q13 9 14.37 9H17.28Q21 9 21 12.72V14.28Q21 16 19.38 16H13.11Q11.5 16 11.05 14.69Q9.45 12.2 6.51 11.88Q5 11 5 9.4V5.6Q5 4 6.6 4Z' + r(7, 5, 4, 4),
    ),
    line(4, 4, 14, 4),
    line(17, 10, 17, 6),
  ),
  vehicle(
    'forklift',
    'forklif angkat gudang garpu barang warehouse loader cargo',
    'M3.72 12H14V18A2 2 0 0 0 10 18H7A2 2 0 0 0 3 18V12.72Q3 12 3.72 12Z',
    part('M3 17.91V12.72Q3 12 3.72 12H4.28Q5 12 5.2 11.31L6.6 6.38Q7 5 8.44 5H9.56Q11 5 11.57 6.32L14 12V17.91M4.28 12H14M7 18H10', 'M2 14.4V11.72Q2 11 2.72 11H3.28Q4 11 4.2 10.31L5.56 5.54Q6 4 7.6 4H10.4Q12 4 12.63 5.47L15 11V14.4Q15 16 13.4 16H3.6Q2 16 2 14.4ZM8.6 11H10.4Q12 11 11.54 9.47L10.76 6.86Q10.5 6 9.6 6H8.9Q8 6 7.82 6.88L7.31 9.43Q7 11 8.6 11Z'),
    wheel(5, 18, 2),
    wheel(12, 18, 2),
    line(17, 4, 17, 17),
    line(17, 17, 22, 17),
  ),
  vehicle(
    'submarine',
    'kapal selam laut air pelayaran underwater vessel ocean',
    sub,
    plate(sub, part(c(16.5, 13.5, 2.25)), dot(10.5, 13.5)),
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
    part('M11 10L9.96 6.53Q9.5 5 11.1 5H12.9Q14.5 5 15.42 6.31L18 10', 'M9.46 6.56L9.04 5.44Q8.5 4 10.04 4H12.9Q14.5 4 15.35 5.36L16.1 6.56Q17 8 15.3 8H11.54Q10 8 9.46 6.56Z'),
    line(3, 6, 5.5, 6),
    line(3, 20.5, 12, 20.5),
  ),
  vehicle(
    'kayak',
    'kano sampan perahu dayung sungai canoe paddle boat',
    kayak,
    plate(kayak, part(r(10, 8, 4, 8, 2))),
    line(6.17, 17.1, 17.83, 6.9),
    part('M2.36 19.56L3 17L4.28 16.36Q5 16 5.57 16.57L6.43 17.43Q7 18 6.64 18.72L6 20L3.44 20.64Q2 21 2.36 19.56Z'),
    part('M21.64 4.44L21 7L19.72 7.64Q19 8 18.43 7.43L17.57 6.57Q17 6 17.36 5.28L18 4L20.56 3.36Q22 3 21.64 4.44Z'),
  ),
  vehicle(
    'parachute',
    'parasut terjun udara olahraga terbang skydiving jump flight',
    canopy,
    plate(canopy, part('M9 12Q9 7.08 11.02 4.18Q12 3 12.98 4.18Q15 7.08 15 12', 'M10.06 7.95Q10.3 6.15 11.34 4.75Q12 4 12.66 4.75Q13.7 6.15 13.94 7.95Q14 9 12.92 9H11.08Q10 9 10.06 7.95Z')),
    line(2.5, 12, 12, 21),
    line(21.5, 12, 12, 21),
    line(9, 12, 12, 21),
    line(15, 12, 12, 21),
  ),
  vehicle(
    'railway-track',
    'rel jalur kereta api stasiun train railroad tracks',
    'M11.44 3H12.56Q14 3 14.39 4.39L18.57 19.46Q19 21 17.4 21H6.6Q5 21 5.43 19.46L9.61 4.39Q10 3 11.44 3Z',
    line(10, 3, 5, 21),
    line(14, 3, 19, 21),
    line(7.5, 6, 16.5, 6),
    line(5.5, 11, 18.5, 11),
    line(3, 17, 21, 17),
  ),
  vehicle(
    'suspension-bridge',
    'jembatan gantung jalan penyeberangan crossing road cable',
    bridge + 'V15H2.5Z',
    part(bridge, 'M2 11Q4.64 7.48 4.96 4.73Q5 4 5.72 4H6.28Q7 4 7.3 4.64Q12 14.36 16.7 4.64Q17 4 17.72 4H18.28Q19 4 19.02 4.71Q19.27 8.27 22 11V12.92Q22 14 21.27 13.25Q19.37 11.26 18.42 9.75Q18 9 17.52 9.62Q12 16.38 6.48 9.62Q6 9 5.58 9.75Q4.63 11.26 2.73 13.25Q2 14 2 12.92Z'),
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
      'M15 13H16Q19 13 19 17A0.85 0.85 0 0 0 20.7 17V9.65Q20.7 9 21.35 9H21.85Q22.5 9 22.5 9.65V17A2.75 2.75 0 0 1 17 17Q17 15.36 15.66 15.06Q15 15 15 14.28Z',
    ),
    line(19, 5, 19, 9),
    line(21.5, 5, 21.5, 9),
    line(19, 9, 21.5, 9),
  ),
  vehicle(
    'tire',
    'ban roda kendaraan pelek mobil tyre wheel rubber',
    c(12, 12, 9.75) + c(12, 12, 5.25),
    plate(
      c(12, 12, 9.75) + c(12, 12, 5.25),
      part('M10.25 2.47L13.28 6.85', line(11.25, 4.25, 13, 5.5, 1.6).solid),
      part('M21.53 10.25L17.15 13.28', line(19.75, 11.25, 18.5, 13, 1.6).solid),
      part('M13.75 21.53L10.72 17.15', line(12.75, 19.75, 11, 18.5, 1.6).solid),
      part('M2.47 13.75L6.85 10.72', line(4.25, 12.75, 5.5, 11, 1.6).solid),
    ),
  ),
  vehicle(
    'car-battery',
    'aki mobil baterai daya listrik pengisian battery power automotive',
    battery,
    plate(
      battery,
      line(6, 13.5, 9, 13.5),
      part('M14 13.5H18M16 11.5V15.5', 'M13.72 12.5H14.28Q15 12.5 15 11.78V11.22Q15 10.5 15.72 10.5H16.28Q17 10.5 17 11.22V11.78Q17 12.5 17.72 12.5H18.28Q19 12.5 19 13.22V13.78Q19 14.5 18.28 14.5H17.72Q17 14.5 17 15.22V15.78Q17 16.5 16.28 16.5H15.72Q15 16.5 15 15.78V15.22Q15 14.5 14.28 14.5H13.72Q13 14.5 13 13.78V13.22Q13 12.5 13.72 12.5Z'),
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
    r(5, 3, 14, 10, 3.875),
    plate(r(5, 3, 14, 10, 3.875), line(10, 8, 14, 8)),
    part('M10 13V20L11.28 21.28Q12 22 12.72 21.28L14.28 19.72Q15 19 14.28 18.28L13.72 17.72Q13 17 13.72 16.28L15 15V13', 'M10 14.6V20L11.28 21.28Q12 22 12.77 21.33L15.32 19.09Q16 18.5 15.28 17.96L14.72 17.54Q14 17 14.64 16.36L16 15V13.72Q16 13 15.28 13H11.6Q10 13 10 14.6Z'),
  ),
  vehicle(
    'speedometer',
    'pengukur kecepatan laju dasbor meter dashboard speed gauge',
    'M3 16.5A10 10 0 1 1 21 16.5Q12 19 3 16.5Z',
    plate('M3 16.5A10 10 0 1 1 21 16.5Q12 19 3 16.5Z', dot(6, 13), dot(8, 8), dot(13, 7), line(12, 14, 17, 10, 2.25)),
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
    plate(helmet, part(c(8, 11, 2))),
    line(4, 19, 14, 21),
  ),
  vehicle(
    'fuel-can',
    'jeriken bensin tangki bahan bakar minyak petrol gasoline jerrycan',
    gas,
    plate(gas, part('M9 11L15 17M9 17L15 11', 'M8.36 10.64L8.64 10.36Q9 10 9.36 10.36L10.92 11.92Q12 13 13.08 11.92L14.64 10.36Q15 10 15.36 10.36L15.64 10.64Q16 11 15.64 11.36L14.08 12.92Q13 14 14.08 15.08L15.64 16.64Q16 17 15.64 17.36L15.36 17.64Q15 18 14.64 17.64L13.08 16.08Q12 15 10.92 16.08L9.36 17.64Q9 18 8.64 17.64L8.36 17.36Q8 17 8.36 16.64L9.92 15.08Q11 14 9.92 12.92L8.36 11.36Q8 11 8.36 10.64Z')),
    line(3, 5, 6, 3),
    line(5, 4, 8, 7),
    line(12, 3, 18, 3),
  ),
  vehicle(
    'parking-meter',
    'parkir meteran bayar koin tiket timer payment car',
    meter,
    plate(meter, part('M9 8Q12 4.58 15 8', 'M8.99 7.69Q12 4.31 15.01 7.69Q16 9 14.21 9H9.79Q8 9 8.99 7.69Z'), line(11, 12, 13, 12)),
    line(12, 16, 12, 21.5),
    line(9, 21.5, 15, 21.5),
  ),
  vehicle(
    'bus-stop',
    'halte bus stasiun penumpang tunggu transit station',
    r(3, 3, 12, 10, 2.875),
    plate(r(3, 3, 12, 10, 2.875), part(r(6, 5, 6, 3, 0.5)), dot(6.5, 10.5, 0.8), dot(11.5, 10.5, 0.8)),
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
      part('M5 14L9 7M11 14L15 7M17 14L20.29 7.35', 'M5.37 12.38L7.63 8.62Q8 8 8.72 8H9.28Q10 8 9.63 8.62L7.37 12.38Q7 13 6.28 13H5.72Q5 13 5.37 12.38ZM11.37 12.38L13.63 8.62Q14 8 14.72 8H15.28Q16 8 15.63 8.62L13.37 12.38Q13 13 12.28 13H11.72Q11 13 11.37 12.38ZM17.37 12.38L19.44 8.93Q20 8 20 9.08V11L19.32 12.36Q19 13 18.28 13H17.72Q17 13 17.37 12.38Z'),
    ),
    line(6, 14, 6, 20),
    line(18, 14, 18, 20),
    line(6, 7, 6, 4),
    line(18, 7, 18, 4),
  ),
  vehicle(
    'boarding-pass',
    'tiket naik pesawat penerbangan bandara penumpang flight travel plane ticket',
    'M16.18 5H18.28Q21 5 21 7.72V10A2 2 0 0 0 21 14V16.28Q21 19 18.28 19H16.18Q15 19 15 17.56V6.44Q15 5 16.18 5Z',
    plate(
      pass,
      part('M6 12H13M8 9L9.92 10.92Q11 12 9.92 13.08L8 15', 'M6.72 11H7.92Q9 11 8.4 10.1L7.4 8.6Q7 8 7.72 8H9L12 11H13.28Q14 11 14 11.72V12.28Q14 13 13.28 13H12L9 16H7.72Q7 16 7.4 15.4L8.4 13.9Q9 13 7.92 13H6.72Q6 13 6 12.28V11.72Q6 11 6.72 11Z'),
      line(16.5, 8, 16.5, 16, 1.6),
    ),
  ),
  vehicle(
    'passport',
    'paspor dokumen perjalanan wisata luar negeri immigration travel identity',
    r(5, 3, 14, 18, 3.25),
    plate(r(5, 3, 14, 18, 3.25), part(c(12, 10, 4.25)), line(9, 17, 15, 17)),
    line(8, 10, 16, 10, 1.5),
    line(12, 6, 12, 14, 1.5),
  ),
];
