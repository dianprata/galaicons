import { c, contours } from '../../draw.mjs';

const groups = new Set([
  'transport',
  'food',
  'education',
  'health',
  'property',
  'sports',
  'nature',
  'animals',
]);

export default function living({ id, group, outline, solid, tone, ink }) {
  if (!groups.has(group)) return;
  const p = contours(outline);
  const t = contours(tone);
  const marks = [ink].flat().filter(Boolean);

  // The usual plate construction has a closed body followed by line details
  // and small ink marks. Exceptions below separate independent objects first.
  function body(light = p[0], lines = p.slice(1), accents = []) {
    return { light, darkStroke: lines, dark: marks.concat(accents) };
  }

  switch (id) {
    // Vehicles: wheels sit on the axle, with a continuous cabin behind them.
    case 'car':
      return body(p[1] + 'Q12 12 4.5 10Z', [p[0], ...p.slice(2)]);
    case 'taxi':
      return body(
        [
          p[0],
          'M5.61 12H18.35Q21.5 12 21.5 15V16Q21.5 17.75 19.78 17.75H4.22Q2.5 17.75 2.5 16V14Q2.5 12 4 12Z',
        ],
        [p[1], p[2], 'M4 12H18'],
        p.slice(6),
      );
    case 'pickup-truck':
      return body(p[0] + 'H3.04Q2.5 17 2.5 16.46V11Z', p[3], p.slice(4));
    case 'camper-trailer':
      return body(tone, p[4], [p[2], p[3]]);
    case 'bus': {
      const [cabin, ...windows] = contours(solid[0]);
      return { light: cabin, dark: [...windows, ...solid.slice(1)] };
    }
    case 'helicopter': {
      const [cabin, window] = contours(solid[0]);
      // End the supports and tail on the cabin, clear of the inset window.
      const supports = 'M13 7V3H15V7ZM13 16H15V20H13Z';
      const tail = 'M3.316 9.051L9 10.946Q9 12.212 9.236 13.133L2.684 10.949Z';
      return { light: cabin, dark: [window, supports, solid[2], tail, solid[4], solid[6]] };
    }
    case 'traffic-barrier': {
      const [panel, ...stripes] = contours(solid[0]);
      const posts = x => 'M' + x + ' 14.9V20a1 1 0 0 1-2 0v-5.1ZM' + x + ' 6.1h-2V4a1 1 0 0 1 2 0Z';
      return { light: panel, dark: [...stripes, posts(7), posts(19)] };
    }
    case 'school-bus':
      return body(p[0] + 'Q12 18 4 17Z', p.slice(2, 6), p.slice(6));
    case 'motorcycle':
      return body(p.slice(0, 2), p.slice(3).concat('M3 9H9'), tone);
    case 'bicycle':
    case 'scooter':
      return body(p.slice(0, 2), p.slice(2));
    case 'tractor':
      return body(
        'M6 4H12V8.4Q12 10 13.41 10H17.28Q20 10 20 12.72V16H6Z',
        ['M6 10H13.41', p[5], p[6]],
        p.slice(0, 2),
      );
    case 'forklift':
      return body(p[0] + 'Z', [p[1], p[5], p[6]], p.slice(3, 5));
    case 'railway-track':
      return { lightStroke: p.slice(2), darkStroke: p.slice(0, 2) };
    case 'plane':
      // Accent the fuselage from nose to tail between the lighter wings.
      return body(
        p[0],
        [],
        'M16 4.6C19.6 1 23 4.4 19.4 8L15.8 11.6L11.85 15.4L8.45 18.1L5.9 15.55L8.6 12.15L12.4 8.2Z',
      );
    case 'parachute':
      return { light: p[0], lightStroke: p.slice(4), dark: p[1] + 'Z', darkStroke: p.slice(2, 4) };
    case 'hot-air-balloon':
      return body(p[0], p[3], t[1]);
    case 'sailboat':
      return body([p[1], p[2]], [], p[0]);
    case 'kayak':
      return body(p[0] + p[1], p[2], p.slice(3));
    case 'anchor':
      return { lightStroke: [p[1], p[4], p[5]], darkStroke: [p[0], p[2], p[3]] };
    case 'life-buoy':
      return body(p[0] + p[1], [], tone);
    case 'tire':
      return body(
        c(12, 12, 10.25) + c(12, 12, 4.75),
        'M10.5 3.5L12.75 5.75M20.5 10.5L18.25 12.75M13.5 20.5L11.25 18.25M3.5 13.5L5.75 11.25',
      );
    case 'doughnut':
      return body(p[0] + p[1], p.slice(2));
    case 'road-tunnel':
      return body(p[0], 'M12 12.5V14.5M12 18.5V21');
    case 'road':
      return body(tone, p.slice(2));
    case 'suspension-bridge':
      return body(tone);
    case 'traffic-cone':
      return body(p[0], p[1], tone);

    // Food and drink: separate ingredients, skins, toppings and utensils.
    case 'coffee':
      return body(tone, ['M16.9 9.75H18A3.35 3.35 0 0 1 18 16.45H16.5', ...p.slice(2)]);
    case 'milk':
      return body(p[0], p[2], p[1]);
    case 'bread':
      return body(p[0], [], p[0] + contours(solid)[1]);
    case 'fried-egg':
    case 'avocado':
    case 'flower':
    case 'doorbell':
    case 'whistle':
      return body(p[0], p.slice(2), p[1]);
    case 'burger':
      return body(tone, [], 'M4.1 10.5C1.3 10.5 1.3 15.95 4.5 15.95H11L12.92 17.39Q14 18.2 15.08 17.39L17 15.95H19.5C22.7 15.95 22.7 10.5 19.9 10.5Q12 13.65 4.1 10.5Z');
    case 'sushi':
      return body(p[0], [], [tone, p[2]]);
    case 'grapes':
      return body(tone, p[7], [solid[3], solid[4], p[6]]);
    case 'cherries':
      return body([p[0], p[1]], p[2], p[3]);
    case 'corn':
      return body(tone, [], [p[1], p[2] + 'Z']);
    case 'pineapple':
      return body(p[0], [], p[1]);
    case 'cake':
      return body(p[1] + 'Z', p.slice(2), p[0]);
    case 'ice-cream':
      return body(p[0], p[2], p[1] + 'Q12 13.9 7.56 12.65Z');
    case 'honey-jar':
      return body(tone, p[1], p[2]);

    // Books, stationery, mathematical symbols and lab equipment.
    case 'science-fair':
      return body(p[0], p[1], [
        'M7.075 17.9H9.575L6.8 21.6A1 1 0 0 1 5.2 20.4Z',
        'M14.425 17.9H16.925L18.8 20.4A1 1 0 0 1 17.2 21.6Z',
      ]);
    case 'diploma':
      return body(p[0] + 'Z', [p[1], p[2], p[4]], p[3]);
    case 'ribbon-scroll':
      return body(p[0], p.slice(1, 3), p[3]);
    case 'student-id':
      return body(p[0], p.slice(2, 5), [p[1], p[5]]);
    case 'book':
      return body(tone, ['M7.5 15.5A2.75 2.75 0 0 0 7.5 21H19.25', p[1], p[2]]);
    case 'book-open':
      return body(p[1], [], p[0]);
    case 'book-audio':
      return body(p[0], p[1], p.slice(2));
    case 'library-books':
      return body(tone, [p[1], p[4]], p[2]);
    case 'letter-blocks':
      return body([p[0], p[3], p[5]], p[6], [contours(solid[0])[1], p[4]]);
    case 'spell-check':
      return { lightStroke: p.slice(0, 2), darkStroke: p.slice(2) };
    case 'eraser':
      return body(p[0], p[2], tone);
    case 'set-square':
      return body(p[0] + p[1], 'M4.25 9.5H5.5M4.25 14H5.5M4.25 18.5H5.5');
    case 'abacus':
      return { light: [solid[0], ...solid.slice(2)], dark: solid[1] };
    case 'square-root':
    case 'pi':
      return { lightStroke: p.slice(1), darkStroke: p[0] };
    case 'division':
      return body(solid[0]);
    case 'venn-diagram':
      return body(p, [], tone);
    case 'test-tube':
      return body(p[1] + 'Z', [p[0], p[2], p[3]]);
    case 'test-tube-rack':
      return body([p[0], p[2]], [p[1], p[3], p[4]]);
    case 'flask':
      return body(p[1] + 'Z', p[0], tone);
    case 'chemistry-beaker':
      // Cut the bubble out of the liquid so the glass shows through.
      return { light: p[0], darkStroke: p[2], dark: tone + ink };
    case 'atom':
      return { lightStroke: p[0], darkStroke: p[1], dark: ink };
    case 'molecule':
      return body(p.slice(1, 4), p.slice(4), p[0]);
    case 'dna':
      return { lightStroke: [p[0], p[2], p[3]], darkStroke: p[1] };

    // Health: solid identifiers stand out against the softer equipment.
    case 'pulse':
      return {
        lightStroke: 'M2.5 12H5.75M18.25 12H21.5',
        darkStroke:
          'M5.75 12Q7 12 7.44 10.83L9.51 5.31Q10 4 10.34 5.36L13.66 18.64Q14 20 14.49 18.69L16.56 13.17Q17 12 18.25 12',
      };
    case 'hospital-bed':
      return body(p[0], p.slice(2), p[1]);
    case 'medical-cross':
      return body(p[0], [], tone);
    case 'medical-record':
    case 'medicine-bottle':
      return body(tone, p.slice(2), p[0]);
    case 'ambulance':
      return body([p[0] + 'Z', p[2] + 'H12.6Z'], p[3], p.slice(4));
    case 'emergency-siren':
      return body(p[0], p.slice(2), p[1]);
    case 'stethoscope':
      return { lightStroke: p[1], darkStroke: p[0], dark: p[2] };
    case 'cotton-swab':
    case 'lungs':
    case 'glasses':
      return body(p.slice(0, 2), p.slice(2));
    case 'blood-bag':
      return body(p[0], p.slice(2), p[1]);
    case 'blood-test':
      return body(p[1] + 'Z', p.slice(2), p[0]);
    case 'pill-box':
      return body(tone, 'M8.875 5.5V18.5M15.125 5.5V18.5M3.5 12H20.5');
    case 'pill':
      return body(p[0], p[2], p[1] + 'Z');
    case 'tablet-pill':
      return body(c(12, 12, 10), [], tone);
    case 'blister-pack':
      return { light: t[0], dark: t.slice(1) };
    case 'bone':
      return body(p[0], 'M9.8 14.2L14.2 9.8');
    case 'crutch':
      return { lightStroke: p[1], darkStroke: [p[0], ...p.slice(2)] };
    case 'wheelchair':
      return body(t[1], p.slice(1, 3), p[0]);
    case 'toothbrush':
      return body(solid[1], [], solid[0]);
    case 'ear':
      return body(tone, p[1]);
    case 'hearing-aid':
      return { lightStroke: tone, dark: solid[1], darkStroke: p[1] };
    case 'awareness-ribbon':
      return body([solid[0], solid[2]], [], solid[1]);

    // Buildings, furniture and appliances.
    case 'building':
      return body(tone, p[2], p[1] + 'Z');
    case 'townhouse':
      return body([p[0], tone], [p[2], p[3], 'M11.5 8V21']);
    case 'construction-crane':
      return body([p[0] + 'Z', p[2]], [p[1], ...p.slice(3)]);
    case 'for-sale':
      return body(p[4], [...p.slice(0, 4), p[5]]);
    case 'gate':
      // The three bars follow the same quadratic arch as the Solid panel.
      return {
        light: contours(solid[2])[0],
        dark: [solid[0], solid[1],
          'M3 17H6V6.544Q7 5.89 8 5.453V17H11V4.635Q12 4.525 13 4.635V17H16V5.453Q17 5.89 18 6.544V17H21V19H3Z'],
      };
    case 'fence':
      return body(p.slice(0, 3), p.slice(3));
    case 'window':
      return body(p[0], ['M12 3.9V20.5M5.1 10H18.9', p[3]]);
    case 'sofa':
      return body(p[0] + 'L17 15H7Z', [p[1], p[3], p[4]], p[2]);
    case 'armchair':
      return body(tone, p.slice(2), p[1]);
    case 'pendant-light':
      return body(p[1], [p[0], ...p.slice(2)]);
    case 'fan':
      return body(tone, [], p[3]);
    case 'ceiling-fan':
      return body(p.slice(0, 2), [p[2], p[3], p[5]], p[4]);
    case 'radiator':
      return body(p.slice(0, 4), p.slice(4));
    case 'wardrobe':
      return body(tone, p.slice(3, 5), [
        'M11 1.85H13V13.35H20.9V15.15H3.1V13.35H11Z',
        'M4.75 19.303A4.65 4.65 0 0 0 7.25 20.373V21.15A1.25 1.25 0 0 1 4.75 21.15Z',
        'M16.75 20.373A4.65 4.65 0 0 0 19.25 19.303V21.15A1.25 1.25 0 0 1 16.75 21.15Z',
      ]);
    case 'dresser':
      return body(tone, p.slice(4), [
        'M2 10.25H22V11.75H2Z',
        'M6.75 19H8.75V21A1 1 0 0 1 6.75 21ZM15.25 19H17.25V21A1 1 0 0 1 15.25 21Z',
      ]);
    case 'floor-plan':
      return body(tone, 'M11 3.5V12M3.5 12H14M18 12H20.5M15 20.5V16');
    case 'cooktop':
      return body(p[0], p.slice(1, 3), p.slice(3));
    case 'microwave':
      return body(p[0], p.slice(2), p[1]);

    // Sports: keep the ball seams, markings and moving joints readable.
    case 'football':
      return body(c(12, 12, 10.5), [], contours(solid).slice(1));
    case 'basketball':
    case 'baseball':
    case 'tennis-ball':
      // Keep the round ends of the seams inside the ball.
      return body(c(12, 12, 10.65));
    case 'volleyball':
      return body(
        p[0],
        [],
        'M11.12 8.46Q11.05 5.29 12.78 2.28A9.75 9.75 0 0 1 16.88 3.56Q14 8 15.5 13.01Q18.2 14.39 20.03 17.54A9.75 9.75 0 0 1 16.87 20.45Q14.46 15.73 9.38 14.53Q6.87 16.18 3.19 16.18A9.75 9.75 0 0 1 2.25 11.99Q7.54 12.27 11.12 8.46Z',
      );
    case 'table-tennis':
      return body(p[0], p[1], p[2]);
    case 'golf':
      return body(p[0], p[2], p[1]);
    case 'archery':
      return body(t[0], p.slice(1, 3), p[3]);
    case 'running':
      return { lightStroke: p.slice(2), darkStroke: p[1], dark: p[0] };
    case 'racetrack':
      return body(p[0] + p[1], 'M12 5.5V8M15 5.57V8.04');
    case 'finish-flag':
      return body(p[0], p[1], tone);
    case 'scoreboard':
      return body(tone, ['M12 5.6V18.4', p[2], p[3]]);
    case 'dumbbell':
      return { light: solid[0], dark: solid.slice(1) };
    case 'soccer-field':
      return body(tone, 'M12 5.1V8.1M12 15.9V18.9');
    case 'swim-goggles':
    case 'skis':
      return body(p.slice(0, 2), p.slice(2));
    case 'boxing-ring':
      return { light: tone, lightStroke: p[1], darkStroke: [p[0], ...p.slice(3)] };
    case 'gym-bench':
      return { light: p[6], lightStroke: p.slice(3, 6), darkStroke: p.slice(0, 3) };
    case 'jump-rope':
      return { lightStroke: p.slice(0, 3), dark: p.slice(3) };
    case 'yoga-mat':
      return body([contours(solid[0])[0], c(17, 10, 5)], [], [
        'M5 5H7V19H5Z', c(17, 10, 5) + c(17, 10, 3.125),
      ]);
    case 'surfboard':
      // Trim the spine and both cross stripes to the rounded ends and rails.
      return {
        light: 'M3.04 19.5C3.6 8.9 10.18 2.29 20.83 1.73Q22.33 1.69 22.29 3.19C21.71 13.82 15.1 20.4 4.5 20.96Q3 21 3.04 19.5Z',
        dark: [
          'M3.04 19.5L20.83 1.73Q22.33 1.69 22.29 3.19L4.5 20.96Q3 21 3.04 19.5Z',
          'M3.853 14.397C4.058 13.667 4.299 12.964 4.575 12.29L11.71 19.425C11.036 19.701 10.333 19.942 9.603 20.147Z',
          'M12.464 3.778C13.099 3.465 13.763 3.186 14.455 2.941L21.059 9.545C20.814 10.237 20.535 10.901 20.222 11.536Z',
        ],
      };
    case 'chessboard':
      return body(p[0], [], tone);
    case 'chess-king':
    case 'chess-queen':
    case 'chess-bishop':
      return body([p[0], p[1]], ['M9 11H15', ...p.slice(2, -1)], p.at(-1));
    case 'chess-knight':
      return body(p[0], [], p[1]);
    case 'chess-rook':
      return body([p[0], 'M8 10H16L17 17.5H7Z'], 'M8 11H16', p[3]);
    case 'chess-pawn':
      return body('M9.91 10.2L7 17.5H17L14.09 10.2Z', [], [p[0], p[3]]);

    // Plants, landscapes and animals.
    case 'bamboo':
      return body(p.slice(0, 2), p.slice(4), p.slice(2, 4));
    case 'sprout':
      return body(p.slice(0, 2), p.slice(2));
    case 'acorn':
      return body(tone, p.slice(2), p[0]);
    case 'grass':
      return body(
        p[0],
        [],
        'M8.86 14.26Q8.69 8.32 12.72 4.19Q14 3 13.79 4.74Q13.36 9.51 14.42 13.28Q14.9 15.9 12.85 18Q12 19 11.15 18Q9.15 16.36 8.86 14.26Z',
      );
    case 'wheat':
      return body(p.slice(0, 4), p[5], p[4]);
    case 'paw-print':
      return body(p[0], [], p.slice(1));
    case 'rabbit':
      return body(p[0], 'M6.8 5.6L7.95 8.2M17.2 5.6L16.05 8.2');
    case 'bat':
      // Eye cutouts belong to the body, not the lighter wings underneath.
      return {
        light: p[0],
        dark: 'M9.3 9.5Q12 8.25 14.7 9.5C16.2 12.1 13.2 16.5 12 17.4C10.8 16.5 7.8 12.1 9.3 9.5Z' + ink,
      };
    case 'panda':
      return body(p[0], p.slice(1, 3), [p[3] + 'Z', p[4] + 'Z']);
    case 'jellyfish':
      return body(tone);
    case 'fish':
      return body(p[0], p[2], p[1]);
    case 'crab':
      return body(p[0], p.slice(3), p.slice(1, 3));
    default:
      // Most plates have a single contour (e.g. cup) with open details
      // (handle and steam). Do not draw the perimeter again as a dark rim.
      if (!p[0].endsWith('Z')) throw new Error('Missing Two-tone body: ' + id);
      return body();
  }
}
