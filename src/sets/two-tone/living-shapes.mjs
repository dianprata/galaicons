import { c, contours, r } from '../../draw.mjs';

// These single silhouettes leave all of their detail to the original two inks.
const plates = new Set(`
  train-ticket hot-air-balloon parking road
  soda-can grater corkscrew waffle
  notebook report-card answer-sheet
  heartbeat pulse-monitor defibrillator hospital-sign medical-thermometer medical-id first-aid
  iv-drip prescription blister-pack bone x-ray dental-floss ear eye-chart
  weighing-scale
  stairs elevator light-switch air-conditioner mirror
  billiards weight-plate treadmill trophy dice domino playing-card
  pond
`.trim().split(/\s+/));

// Half the default 1.8 stroke fits between the centerline and the intended edge.
const ground = 'M2.4 21.1H21.6';

const boot = 'M3 4.25Q3 1.875 5.5 1.875H10Q12 1.875 12.5 4L12.75 5.5L15 11L18.875 11.5Q22 12 22 14.5Q22 16 19.25 16H5.5Q3 16 3 14Z';
const groups = new Set(['transport', 'food', 'education', 'health', 'property', 'sports', 'nature', 'animals']);

export default function livingShapes({ id, group, solid }, layers) {
  if (!groups.has(group)) return;
  const s = contours(solid);
  if (plates.has(id)) return { ...layers, light: s[0] };

  // Independent fills can overlap. A compound path preserves the even-odd cutouts.
  const d = contours(layers.darkStroke || '');
  const faces = (light, dark = layers.dark) => ({ ...layers, light, dark });
  const accent = dark => ({ ...layers, dark });
  const pen = (darkStroke, light = s[0], dark = layers.dark) => ({ ...layers, light, dark, darkStroke });

  switch (id) {
    // Vehicles, travel and street fixtures.
    case 'taxi':
      return pen('M11 6.5V12M4 12H18', s[0], [s[3], s[5], s[7]]);
    case 'pickup-truck':
    case 'forklift':
      return faces(s[0], [s[2], s[4]]);
    case 'camper-trailer':
      return faces(s[0], [s[1], s[2]]);
    case 'motorcycle':
      return faces([s[0], s[2]], s[4]);
    case 'bicycle':
      return faces([c(5.75, 15.75, 4.5), s[1]]);
    case 'tractor':
      return faces(s[4], [s[0], s[2]]);
    case 'train':
      return pen('M5 11.5H19M12 3.15V11.5M7.82 17.05L4.5 21.3M16.18 17.05L19.5 21.3M5.66 20H18.34', s[0], [s[3], s[4]]);
    case 'cable-car':
      return pen('M2.5 6L21.7 2.4M12 4.25V8M4 15H20M12 8V15');
    case 'plane-takeoff':
    case 'plane-landing':
      return pen('M2.9 21.1H21.1');
    case 'suitcase':
      return pen(d[3] + d[4], s[0],
        'M8 6.063V4.72Q8 1.5 11.22 1.5H12.78Q16 1.5 16 4.72V6.063A4.5 4.5 0 0 0 15.25 6H14V4.98' +
        'Q14 3.5 12.52 3.5H11.48Q10 3.5 10 4.98V6H8.75A4.5 4.5 0 0 0 8 6.063Z' +
        'M6.75 19.281A4.5 4.5 0 0 0 8.75 19.75H9.25V20.75a1.25 1.25 0 0 1-2.5 0Z' +
        'M14.75 19.75H15.25A4.5 4.5 0 0 0 17.25 19.281V20.75a1.25 1.25 0 0 1-2.5 0Z');
    case 'suitcase-check':
      return pen(d[3], s[0],
        'M8 5.56V4.25Q8 1.75 11 1.75H13Q16 1.75 16 4.25V5.56A4.75 4.75 0 0 0 15.25 5.5H14V4.75' +
        'Q14 3.75 13 3.75H11Q10 3.75 10 4.75V5.5H8.75A4.75 4.75 0 0 0 8 5.56Z' +
        'M6.819 19.59A4.75 4.75 0 0 0 8.75 20H9.25V21.25a1.25 1.25 0 0 1-2.5 0V20A1.25 1.25 0 0 1 6.819 19.59Z' +
        'M14.75 20H15.25A4.75 4.75 0 0 0 17.181 19.59A1.25 1.25 0 0 1 17.25 20V21.25a1.25 1.25 0 0 1-2.5 0Z');
    case 'luggage-tag':
      return pen('M14.75 8.75L21.25 2.25' + d[1], s[0], s[1]);
    case 'airport-tower':
      return faces(s[2], s[0] + s[1]);
    case 'departure-board':
      return pen(d[2] + d[3], s[0], layers.dark +
        'M6.25 5.75V2.75a1.25 1.25 0 0 1 2.5 0V5.75ZM15.25 5.75V2.75a1.25 1.25 0 0 1 2.5 0V5.75Z');
    case 'baggage-claim':
      return faces(s[0], s.slice(1, 5));
    case 'sailboat':
      return faces([s[1], s[2]], s[0]);
    case 'life-buoy':
      return faces(s[0] + s[1], [
        'M4.575 4.575A10.5 10.5 0 0 1 19.425 4.575L15.005 8.995A4.25 4.25 0 0 0 8.995 8.995Z',
        'M4.575 19.425A10.5 10.5 0 0 0 19.425 19.425L15.005 15.005A4.25 4.25 0 0 1 8.995 15.005Z',
      ]);
    case 'seat':
      return pen('M14 13.25V11Q14 8.75 16.25 8.75H21.35M9 18.25V21.6M16 18.25V21.6');
    case 'traffic-light':
      return pen('M3.25 6L6.5 8.5M3.25 12L6.5 14.5M20.75 6L17.5 8.5M20.75 12L17.5 14.5', s[0], s.slice(1, 4));
    case 'railway-crossing':
      return {
        lightStroke: 'M12 7V21.6M8.875 16.25H15.125',
        darkStroke: 'M5 2.6L19 11M5 11L19 2.6',
        dark: [s[4], s[5]],
      };
    case 'toll-booth':
      return faces(s[0], [s[2], s[1]]);

    // Food and kitchenware.
    case 'drink':
      return { light: s[0], dark: [s[2], s[3], 'M4.797 12H19.203L18.974 13.75H5.026Z'] };
    case 'milk':
      return pen('M5.65 13.5C11.09 9.87 12.91 17.13 18.35 13.5', s[1], s[0]);
    case 'egg-carton':
      return pen('M9 13V16M15 13V16', s[0], s.slice(3));
    case 'cutting-board':
    case 'ice-pop':
      return faces(s[0], s.slice(1));
    case 'fried-egg':
      return accent(s[1]);
    case 'cherries':
      return faces([s[0], s[2]], s[5]);
    case 'cake':
      return pen('M2.9 20.6H21.1M12 9V7', s[1], [s[0], s[4]]);
    case 'ice-cream':
      return faces(s[0], s[2]);
    case 'honey-jar':
      return accent(s[2]);
    case 'lollipop':
      return pen('M8.75 15.25L2.6 21.4');

    // School, stationery and science.
    case 'diploma':
      return pen(
        d[0] + d[1] + 'M13.5 15.84V20Q13.5 21.1 14.4 20.56L15.1 20.14Q16 19.6 16.9 20.14L17.6 20.56Q18.5 21.1 18.5 20V15.84',
        s[0], s[3],
      );
    case 'school-bus':
      return pen('M2.9 10.25Q11 12 19.75 10.5M8 5V11M13 5V11M6 2.9H13', s[0], [s[5], s[7]]);
    case 'online-class':
      return { light: s[0], dark: [s[1], 'M10.5 18.5H13.5V21H10.5Z', s[3]] };
    case 'school-desk':
      return {
        light: [s[0], s[4]],
        dark: [s[3], 'M3.25 12.5H5.75V20.75A1.25 1.25 0 0 1 3.25 20.75ZM18.25 12.5H20.75V20.75A1.25 1.25 0 0 1 18.25 20.75Z'],
      };
    case 'school-locker':
      return {
        light: s[0],
        dark: [...s.slice(1, 4),
          'M6.75 20.25A1.25 1.25 0 0 1 6.764 20.065A4.75 4.75 0 0 0 8.75 20.5H9.25V21.25a1.25 1.25 0 0 1-2.5 0Z',
          'M14.75 20.5H15.25A4.75 4.75 0 0 0 17.236 20.065A1.25 1.25 0 0 1 17.25 20.25V21.25a1.25 1.25 0 0 1-2.5 0Z'],
      };
    case 'chalkboard':
      return {
        light: s[0],
        dark: [...s.slice(1, 4),
          'M6.114 17.5H9.071L6.75 21.25Q6 22.4 4.95 21.7Q4 21.1 4.7 19.9Z',
          'M17.886 17.5H14.929L17.25 21.25Q18 22.4 19.05 21.7Q20 21.1 19.3 19.9Z'],
      };
    case 'school-uniform':
      return pen('M8 3.9L12 7.5L16 3.9', s[0], s[2]);
    case 'student-id':
      return accent([s[1], s[5]]);
    case 'backpack':
      return pen('M7.5 21.1V16.95Q7.5 13.5 10.95 13.5H13.05Q16.5 13.5 16.5 16.95V21.1' + d[1] + d[2]);
    case 'teacher':
      return faces(s[2], [s[0], s[1]]);
    case 'book-open':
      return faces(s[1], s[0]);
    case 'book-club':
      return faces([s[2], s[3]], [s[0], s[1]]);
    case 'learning-path':
      return accent([s[0], s[1]]);
    case 'stapler':
      return accent([s[1], s[2]]);
    case 'adhesive-tape':
      return faces(s[0] + s[1], s[2]);
    case 'ruler':
      return faces('M3.54 13.46L13.7 3.3Q16.25 .48 18.8 3.3L20.4 4.9Q23.55 7.75 20.4 10.6L10.6 20.4Q7.75 23.55 4.9 20.4L3.54 19.04Q.46 16.25 3.54 13.46Z');
    case 'set-square':
      return faces(s[0] + s[1]);
    case 'drawing-compass':
      return pen('M12 2.7V3.7M10.25 9.79L5 21.25M13.75 9.79L19 21.25M3.85 13Q12 20.18 20.15 13');
    case 'microscope':
      return pen('M9.25 3L15.75 6.25' + d.slice(1).join(''));
    case 'test-tube-rack':
      return faces([s[0], s[3]]);
    case 'flask':
      return faces(s[0], 'M5.32 13.5Q8.97 11.84 12 13.5Q15 15.1 18.68 13.5L21 17Q24.47 22.26 18 22H6Q-.47 22.26 3 17Z');
    case 'molecule':
      return faces(s.slice(1, 4), s[0]);
    case 'magnet':
      return faces('M3 13V4.72Q3 2.5 5.22 2.5H7.28Q9.5 2.5 9.5 4.72V13A2.5 2.5 0 0 0 14.5 13V4.72Q14.5 2.5 16.72 2.5H18.78Q21 2.5 21 4.72V13A9 9 0 0 1 3 13Z');
    case 'pendulum':
      return { ...accent(s[2]), darkStroke: 'M5.5 2.65H17' };
    case 'planet':
      return pen('M3.71 13.47C2.7 14.96 2 16 2.6 17.1C4.92 21.74 24.16 10.88 21.4 6.9Q20.8 5.9 18.36 6.45', c(12, 12, 9));

    // Care and medical equipment.
    case 'heart-rate-watch':
      return faces(s[0], [s[2], s[3]]);
    case 'blood-pressure-monitor':
      return faces(s[0], [s[1], s[2], s[4]]);
    case 'glucose-meter':
      return faces(s[0], [s[1], s[2]]);
    case 'hospital-bed':
      return pen(
        'M2.4 6V19.85M2.4 16H19.74Q21.1 16 21.1 17.26V19.85M15.5 2.15V7.25M13 4.75H18',
        'M11 16V11.25Q11 9.25 13 9.25H17.55Q22 9.25 22 13.7V16Z', s[0],
      );
    case 'blood-bag':
      return {
        light: s[0],
        dark: [s[1], 'M11 4V2.5a1 1 0 0 1 2 0V4Z',
          'M8.5 18.94A4.75 4.75 0 0 0 9.25 19H10.5V20a1 1 0 0 1-2 0Z',
          'M13.5 19H14.75A4.75 4.75 0 0 0 15.5 18.94V21.5a1 1 0 0 1-2 0Z'],
      };
    case 'medical-record':
    case 'blood-test':
    case 'medicine-bottle':
      return faces(s[1], s[0]);
    case 'medical-calendar':
      return faces(s[0], 'M2.1 9.25V9A4.9 4.9 0 0 1 7 4.1H17A4.9 4.9 0 0 1 21.9 9V9.25Q12 13.5 2.1 9.25Z');
    case 'telemedicine':
      return pen('M12 17V21.35M7.5 21.35H16.5');
    case 'doctor':
      return accent([s[0], s[3]]);
    case 'ambulance':
      return pen('M16.5 12.625H20.25', [s[0], s[2]], [s[1], s[4], s[5]]);
    case 'stretcher':
      return accent([s[0], s[3], s[4]]);
    case 'nurse-cap':
      return pen('M5.75 15H18.25M9.5 9H14.5M12 6.5V11.5', [s[0], r(5, 12.5, 14, 8, 1.625)]);
    case 'stethoscope':
      return { ...accent(s[2]), lightStroke: 'M7.5 12.5V15.85A5.5 5.5 0 0 0 18.5 15.85V11.5' };
    case 'syringe':
      // Back the graduation marks with a continuous barrel to avoid thin seams.
      return {
        light: 'M3.25 15.5Q2.25 14 3.75 12.5L10.57 5.73Q11 5.3 11.43 5.73L17.57 11.87Q18.7 13 17.57 14.14L11.5 20.25Q10 21.75 8.5 20.75Z',
        dark: [s[1], s[2], s[3],
          'M5.256 11.006L7.5 13.25A1 1 0 0 0 8.95 11.85L6.686 9.586ZM7.639 8.639L10.05 11.05A1 1 0 0 0 11.45 9.65L9.044 7.244Z',
          'M1.95 20.65L5.175 17.425L6.575 18.825L3.35 22.05A1 1 0 0 1 1.95 20.65Z'],
      };
    case 'bandage':
      return faces('M2.9 13.75L13.75 2.9A5.2 5.2 0 0 1 21.1 10.25L10.25 21.1A5.2 5.2 0 0 1 2.9 13.75Z', [s[2], s[3]]);
    case 'pill':
      return faces(s[0], s[2]);
    case 'oxygen-tank':
      return pen('M12 2.65V6.5M8.5 2.65H15.5M6.4 11H17.6M6.4 17H17.6');
    case 'lungs':
      return pen('M12 2.9V10L6.5 14M12 10L17.5 14', [
        'M9.75 8.2Q9.98 2.89 6.5 5.9Q1.42 11.15 1.75 18Q1.28 24.81 8.5 20Q9.75 19.15 9.75 17Z',
        'M14.25 8.2Q14.02 2.89 17.5 5.9Q22.58 11.15 22.25 18Q22.72 24.81 15.5 20Q14.25 19.15 14.25 17Z',
      ]);
    case 'virus':
      return faces(s[0], [s[1], s[2], ...s.slice(11)]);
    case 'face-mask':
      return faces('M7.9 5.86L11 4.5Q12 4.1 13 4.5L16.1 5.86Q19 6.9 19 8.5V14Q19 17.5 12 19.8Q5 17.5 5 14V8.5Q5 6.9 7.9 5.86Z');
    case 'wheelchair':
      return faces(c(8.5, 15.5, 6.55), s[0]);
    case 'wheelchair-electric':
      return pen(
        'M5 3.75H7.25Q8.25 3.75 8.5 5L10 12H16.5Q18 12 18.5 13.5L20 17.25H21.85' + d[1],
        s[1], [s[0], s[5]],
      );
    case 'prosthetic-leg':
      return accent([s[1], s[4]]);
    case 'dental-mirror':
      return faces(s[0], s[3]);
    case 'accessibility':
      return pen('M2.65 9Q12 11.75 21.35 9M12 10.375V13.75M7 21.4L12 13.75L17 21.4');
    case 'glasses':
      return pen(d[0] + 'M2.9 11.31L5 6.25Q5.8 4.75 7.5 5.75M21.1 11.31L19 6.25Q18.2 4.75 16.5 5.75', [s[0], s[1]]);

    // Buildings, furnishings and appliances.
    case 'townhouse':
      return pen('M7 20.6V16M17 20.6V16M12 8V20.6', [s[0], s[2]], [s[1], s[3]]);
    case 'hotel':
      return pen(d.slice(0, 4).join('') + ground);
    case 'castle':
      return pen('M9 20.85V17A3 3 0 0 1 15 17V20.85' + d[1] + d[2]);
    case 'warehouse':
      return pen(
        'M7 20.6V16Q7 15 8 15H16Q17 15 17 16V20.6M12 15V20.6' + d[2],
        'M2 20.25V8.75Q2 7.5 3.1 6.9L10.9 2.6Q12 2 13.1 2.6L20.9 6.9Q22 7.5 22 8.75V20.25Q22 21.5 20.75 21.5H3.25Q2 21.5 2 20.25Z',
      );
    case 'barn':
      return faces('M2 20.25V11L5.5 4.5L12 2L18.5 4.5L22 11V20.25Q22 21.5 20.75 21.5H3.25Q2 21.5 2 20.25Z');
    case 'garage':
      return pen(
        'M7 20.6V12.25Q7 11 8.25 11H15.75Q17 11 17 12.25V20.6' + d[1] + d[2],
        'M2 19.02V9Q2 7 3.75 6L10.75 2.25Q12 1.6 13.25 2.25L20.25 6Q22 7 22 9V19.02Q22 21.5 19.52 21.5H4.48Q2 21.5 2 19.02Z',
      );
    case 'construction-crane':
      return pen('M2.4 21H12M5 5L8 2.35Q9 1.6 10.15 2.1L16 5' + d.slice(2).join(''), [s[1], s[0]]);
    case 'for-sale':
      return pen('M5 21.35V2.65' + d.slice(1).join(''), s[4]);
    case 'door':
    case 'doorbell':
      return faces(s[0], s[1]);
    case 'door-closed':
      return pen(d[0] + ground);
    case 'window':
      return pen('M12 3.9V20.85M5.1 10H18.9M2.4 20.85H21.6');
    case 'sofa':
      return pen('M12 4.6V10.5' + d[1] + d[2], [s[0], s[1]], s[2]);
    case 'armchair':
      return faces(s[0], [s[1], s[2], s[3]]);
    case 'stool':
      return {
        light: s[0],
        dark: [s[3], 'M5.242 9.5L2.66 20.69A1.375 1.375 0 0 0 5.34 21.31L8.065 9.5Z',
          'M15.935 9.5L18.66 21.31A1.375 1.375 0 0 0 21.34 20.69L18.758 9.5Z'],
      };
    case 'floor-lamp':
      // Trim the pole and pull cord along the quadratic rim of the shade.
      return {
        light: s[0],
        dark: [s[3], 'M10.75 12.25A1.25 1.25 0 0 1 10.769 12.033Q12 12.09 13.231 12.033A1.25 1.25 0 0 1 13.25 12.25V21H10.75Z',
          'M16 12A1 1 0 0 1 16.03 11.757Q16.925 11.622 17.819 11.426A1 1 0 0 1 18 12V15.5a1 1 0 0 1-2 0Z'],
      };
    case 'crib':
      return pen('M3.025 2.9V21.1M20.975 2.9V21.1', s[2]);
    case 'fireplace':
      return pen('M2.65 21.1H21.35', s[1], [s[0], s[3]]);
    case 'pendant-light':
      return pen('M12 1.9V6.5M9 14.2A3 2.5 0 0 0 15 14.2M12 19.7V20.1M5 19L4 20M19 19L20 20', s[1]);
    case 'wall-outlet':
    case 'laundry-basket':
      return faces(s[0], s.slice(1).join(''));
    case 'fan':
      return faces(s.slice(0, 3), s[3]);
    case 'cooktop':
      return faces(s[0], [s[3], s[4]]);
    case 'oven':
      return pen('M3.9 9H20.1' + d[1] + d[2], s[0], s.slice(1, 4));
    case 'microwave':
      return {
        light: s[0],
        dark: [...s.slice(1, 4),
          'M4 19.623A4.25 4.25 0 0 0 5.75 20H6V21A1 1 0 0 1 4 21Z',
          'M18 20H18.25A4.25 4.25 0 0 0 20 19.623V21A1 1 0 0 1 18 21Z'],
      };
    case 'refrigerator':
      return {
        light: 'M4.25 6.34Q4.25 1.75 8.84 1.75H15.16Q19.75 1.75 19.75 6.34V16.05Q19.75 20.75 15.05 20.75H8.95Q4.25 20.75 4.25 16.05Z',
        dark: [s[1], s[3], 'M4.25 9H19.75V10.75H4.25Z',
          'M6.25 20.182Q7.25 20.715 8.75 20.748V21A1.25 1.25 0 0 1 6.25 21Z',
          'M15.25 20.748Q16.75 20.715 17.75 20.182V21A1.25 1.25 0 0 1 15.25 21Z'],
      };
    case 'water-dispenser':
      return accent(s.slice(2).join(''));
    case 'dishwasher':
      return faces(s[0], 'M3 7.75V6.25A4.5 4.5 0 0 1 7.5 1.75H16.5A4.5 4.5 0 0 1 21 6.25V7.75Z' + s[2]);
    case 'washing-machine':
      return pen('M4.15 7.25H19.85' + d.slice(1).join(''), s[0], s[1]);
    case 'bathtub':
      return pen('M2.4 11H21.6' + d.slice(1).join(''));
    case 'shower':
      return faces(s[1]);
    case 'hand-saw':
      return faces(s[2]);
    case 'hair-dryer':
      return accent([s[2], s[1]]);
    case 'dustpan':
      return accent(s[2]);
    case 'mop':
      return faces(s[2], s[1]);
    case 'soap-bar':
      return accent([layers.dark[0], s[2], s[3]]);
    case 'pliers':
      return {
        lightStroke: 'M7 2.65Q6.25 7.5 10.25 10.25M17 2.65Q17.75 7.5 13.75 10.25',
        dark: [s[2], s[3], s[4] + s[5]],
      };
    case 'tape-measure':
      return pen('M14 20.725H21.85V17.75', s[0], s[1]);
    case 'paint-roller':
      return { ...accent([s[0], s[1]]), lightStroke: 'M17 6.25H19.25Q21.225 6.25 21.225 8V10.5Q21.225 12.25 19 12.5L12 13.5Q10 13.75 10 15.25' };
    case 'toolbox':
      return pen(d[0] + 'M2.9 12.5Q12 14 21.1 12.5');

    // Sports and games.
    case 'goal':
      return pen('M17.69 6.31L21.1 10V17.75Q21.1 19 20.25 19H16.75' + d.slice(1).join(''));
    case 'goalkeeper-gloves':
    case 'whistle':
      return faces(s[0], s[1]);
    case 'rugby-posts':
      return accent(s.slice(3));
    case 'tennis-racket':
      return pen('M8 15L3.25 19.75M2.25 18.75L4.25 20.75' + d[2] + d[3]);
    case 'table-tennis':
      return faces(
        'M6.51 6.9Q9.49 1.06 15 1.75C23.15 2.47 25.1 12.85 17.08 17.44Q13.8 19.4 10.64 18.31Q10 18 9.52 18.55L6.75 21.75Q5.5 23 4 21.75L2.25 20Q1 18.5 2.25 17.25L5.45 14.48Q6 14 5.69 13.36Q5 10.8 6.51 6.9Z',
        s[2],
      );
    case 'badminton-racket':
    case 'sword':
      return faces(s[0], s[3]);
    case 'golf':
      return pen('M10 8.6V17.35', s[0], [
        'M8.75 3.25Q8.75 1.25 10.5 2L20.5 5.5Q22.5 6.25 20.5 7.25L11 10.85Q8.75 11.7 8.75 9.45Z', s[3],
      ]);
    case 'archery':
      return pen('M14.875 13A3.75 3.75 0 1 1 11 9M11 13L16.27 7.73', c(11.25, 12.75, 9), 'M15 7.5V5.25Q15 4.75 15.5 4.25L18.5 1.75Q19.75 .75 19.75 2.5V3.62Q19.75 4.25 20.38 4.25H21.5Q23.25 4.25 22.25 5.5L19.75 8.5Q19.25 9 18.75 9H16.5Q15 9 15 7.5Z');
    case 'running':
      return {
        dark: s[0],
        lightStroke: 'M12.56 8.2L15.68 11.06Q16.5 12 17.64 11.49L21.3 10M10.42 13.86L8.16 16.94Q7.5 18 6.25 18H2.4',
        darkStroke: 'M5 10L6.77 7.52Q7.5 6.5 8.71 6.83L11.79 7.67Q13 8 12.44 9.12L10.56 12.88Q10 14 11.12 14.56L15 16.5L17 21.35',
      };
    case 'racetrack':
      return faces(s[0] + s[1]);
    case 'finish-flag':
      return pen('M3.15 2.9V21.1', 'M3.15 2H19.75A2.25 2.25 0 0 1 22 4.25V13.75A2.25 2.25 0 0 1 19.75 16H3.15Z', [
        r(3.15, 2, 6.85, 7),
        'M16 2H19.75A2.25 2.25 0 0 1 22 4.25V9H16Z',
        r(10, 9, 6, 7),
      ]);
    case 'martial-arts-uniform':
      return faces(
        'M6.875 2.5Q5.75 2.5 5 4.25L1.75 12.25Q1.25 13.5 2.5 14L4.75 15L6.25 11.5L5.125 20.75Q5 22 6.5 22H17.5Q19 22 18.875 20.75L17.75 11.5L19.25 15L21.5 14Q22.75 13.5 22.25 12.25L19 4.25Q18.25 2.5 17.125 2.5L15 2H9Z',
      );
    case 'punching-bag':
      return faces(s[3]);
    case 'gym-bench':
      return faces(s[6]);
    case 'jump-rope':
      return {
        dark: [s[1], s[2]],
        lightStroke: 'M7 12V8A5 5 0 0 1 17 8V12M7 12Q2.3 12.84 4.36 17M17 12Q21.7 12.84 19.64 17',
      };
    case 'skis':
      return pen('M6.2 12.05L9.65 13.2M14.2 12.05L17.65 13.2', [
        'M6.07 9.28L7 5Q7.88 1.49 11.83 1.83Q13 2 12.67 3.21L9.34 15.18L7.41 20.82Q7 22 5.82 21.58L3.93 20.92Q2.75 20.5 3.12 19.3Z',
        'M14.07 9.28L15 5Q15.88 1.49 19.83 1.83Q21 2 20.67 3.21L17.34 15.18L15.41 20.82Q15 22 13.82 21.58L11.93 20.92Q10.75 20.5 11.12 19.3Z',
      ]);
    case 'ice-skate':
      return { light: s[0], dark: [r(6.25, 16, 2.5, 4.5), r(14.75, 16, 2.5, 4.5), s[3]] };
    case 'roller-skate':
      return faces(boot, [s[1], s[2]]);
    case 'podium':
      return { light: [s[0], s[2]], dark: [s[1], ...s.slice(3)] };
    case 'chessboard':
      return faces(s[0], [
        'M2 9V5.25A3.25 3.25 0 0 1 5.25 2H9V9Z',
        'M15 2H18.75A3.25 3.25 0 0 1 22 5.25V9H15Z',
        r(9, 9, 6, 6),
        'M2 15H9V22H5.25A3.25 3.25 0 0 1 2 18.75Z',
        'M15 15H22V18.75A3.25 3.25 0 0 1 18.75 22H15Z',
      ]);
    case 'chess-king':
      return faces([s[0], s[3]], s[4]);
    case 'chess-queen':
    case 'chess-rook':
      return faces([s[0], s[1]], s[2]);
    case 'chess-bishop':
      return faces(['M8 11Q5.17 8.17 11.26 2.65Q12 2 12.72 2.72Q18.25 8.17 16 11Z', s[1]], s[2]);
    case 'chess-knight':
      return faces(s[0], [s[1], s[2]]);
    case 'chess-pawn':
    case 'treasure-chest':
      return faces(s[1], [s[0], s[2]]);
    case 'poker-chip':
      return faces(s[0], [s[1], ...s.slice(3)]);
    case 'potion':
      return faces(s[1], [s[0], 'M4.5 14.375Q8.25 12.375 12 14.375Q15.75 16.375 19.5 14.375A7.5 7.5 0 0 1 4.5 14.375Z']);

    // Plants and outdoor equipment.
    case 'bamboo':
      return faces([s[0], s[1]], [s[2], s[3]]);
    case 'acorn':
      return accent(s[2]);
    case 'sunflower':
      return faces(s[0], s[1] + s.slice(3).join(''));
    case 'rafflesia':
      return faces(s[0], s.slice(1).join(''));
    case 'tent':
      return pen('M10 2.225L14 6.5M14 2.225L10 6.5', s[0], 'M6.5 21.25L11 12.5Q12 10.5 13 12.5L17.5 21.25Z');
    case 'camp-lantern':
      return accent([s[2], s[3], s[1]]);

    // Animals.
    case 'guide-dog':
      return { ...pen('M7 10V7Q7 3.65 10 3.65H12.5'), lightStroke: 'M4 10.5Q2.9 9.75 2.9 7.5' };
    case 'paw-print':
      return accent(s.slice(1));
    case 'sheep':
      return faces(s[0], s.slice(1).join(''));
    case 'fish':
      return faces(s[0], [s[2], s[3]]);
  }
}
