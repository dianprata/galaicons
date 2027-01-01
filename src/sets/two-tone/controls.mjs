import { c, contours } from '../../draw.mjs';
import { sign } from '../controls-parts.mjs';
import { doorstep, houseFill } from '../controls-general.mjs';

// Each symbol keeps its original curves. The soft and strong parts can both
// contain lines or closed shapes, independently of the Outline drawing.
function general({ id, solid, ink }, parts) {
  const [body, detail, end] = parts;
  switch (id) {
    case 'home':
      // Close the doorway along the curved base of the filled house.
      return { light: doorstep, dark: 'M9.25 21.486V16a2.75 2.75 0 0 1 5.5 0v5.486Q12 21.664 9.25 21.486Z' };
    case 'home-heart':
    case 'home-window':
      return { light: houseFill, dark: solid.slice(houseFill.length) };
    case 'home-plus':
    case 'home-check':
      return { light: houseFill, darkStroke: parts.slice(1) };
    case 'bookmark-heart':
      return { light: body, dark: detail };
    case 'heart':
      // Follow the lower lobes up to the widest points, then join with a smile.
      return {
        light: body,
        dark: 'M10 19.9C6.3 17.2 2.75 13.9 2.75 9.3Q12 15 21.25 9.3C21.25 13.9 17.7 17.2 14 19.9Q12 21.35 10 19.9Z',
      };
    case 'star':
      return {
        light: body,
        dark: 'M5.4 13.75Q12 16.6 18.6 13.75Q17.75 14.5 18 15.7L18.45 18Q19.25 22.75 15.15 20.45L13 19.3Q12 18.75 11 19.3L8.85 20.45Q4.75 22.75 5.55 18L6 15.7Q6.25 14.5 5.4 13.75Z',
      };
    case 'sparkles':
      return { light: solid[1], dark: body };
    case 'bookmark':
      return {
        light: body,
        dark: 'M5 13.25Q12 16 19 13.25V19Q19 22.5 16.25 20.5L13.65 18.65Q12 17.5 10.35 18.65L7.75 20.5Q5 22.5 5 19Z',
      };
    case 'eye':
      return { light: body, dark: c(12, 12, 3.5) };
    case 'eye-off':
      return { light: solid.slice(0, 2), darkStroke: body };
    case 'settings':
      return { light: body, dark: c(12, 12, 4.5) + c(12, 12, 2.4) };
    case 'sliders':
      return { lightStroke: 'M2.9 5H21.1M2.9 12H21.1M2.9 19H21.1', dark: solid[1] };
    case 'filter':
      return {
        light: body,
        dark: 'M3 6Q3 3.75 5.5 3.75H18.5Q21 3.75 21 6Q21 7.25 19.5 8.75Q12 11.5 4.5 8.75Q3 7.25 3 6Z',
      };
    case 'grid':
      return { light: [detail, end], dark: [body, parts[3]] };
    case 'list':
      return { lightStroke: parts, dark: [5.5, 12, 18.5].map((y) => c(4, y, 1.75)) };
    case 'layers':
      return { lightStroke: [detail, end], dark: body };
    case 'menu':
      return { lightStroke: detail, darkStroke: [body, end] };
    case 'more':
    case 'more-vertical':
      return { light: [solid[0], solid[2]], dark: solid[1] };
    case 'grip-horizontal':
    case 'grip-vertical': {
      const dots = contours(solid);
      const first = (i) => (id === 'grip-horizontal' ? i < 3 : i % 2 === 0);
      return { light: dots.filter((_, i) => !first(i)), dark: dots.filter((_, i) => first(i)) };
    }
    case 'flag':
      return { light: body, darkStroke: 'M4.5 4.5V21' };
    case 'pin':
      return { light: body, dark: 'M10.775 17.231Q12 17.266 13.225 17.231L12.255 22.251Q12 23.549 11.745 22.251Z' };
  }
  // Badges, inset signs and magnifier handles sit on a shared soft base.
  if (/^(bookmark|heart|search|more)-/.test(id) || id === 'search')
    return { light: body, dark: ink, darkStroke: parts.slice(1) };
}

function actions({ id, tone, solid, ink }, parts) {
  const [first, second, third] = parts;
  if (id.endsWith('-circle') || id.endsWith('-square') || id.startsWith('zoom-') || id === 'backspace')
    return { light: first, dark: ink, darkStroke: parts.slice(1) };
  switch (id) {
    case 'plus':
    case 'close':
    case 'equal':
    case 'check-check':
      return { lightStroke: first, darkStroke: second };
    case 'minus':
      return { lightStroke: 'M4.5 12H12', darkStroke: 'M12 12H19.5' };
    case 'plus-minus':
      return { lightStroke: third, darkStroke: [first, second] };
    case 'check':
      return {
        lightStroke: 'M5.15 12.3L9.12 16.27Q9.51 16.66 9.9 16.66',
        darkStroke: 'M9.9 16.66Q10.29 16.66 10.68 16.27L19.25 7.7',
      };
    case 'ban':
      return { lightStroke: first, darkStroke: second };
    case 'edit':
      return {
        light: first,
        dark: 'M13.5 5.25L15.25 3.5Q17.5 1.25 19.75 3.5L20.5 4.25Q22.75 6.5 20.5 8.75L18.75 10.5Z',
        darkStroke: third,
      };
    case 'copy':
    case 'copy-check':
    case 'copy-x':
      return { light: tone, dark: id === 'copy' ? solid[1] : solid[0], darkStroke: parts.slice(2) };
    case 'download':
    case 'upload':
      return { lightStroke: first, darkStroke: [second, third] };
    case 'share':
      // Opaque nodes cover the ends of the connectors at every stroke width.
      return { lightStroke: 'M6 12L18 5.5M6 12L18 18.5', dark: tone };
    case 'link':
    case 'unlink':
      return { lightStroke: [first, second], darkStroke: parts.slice(2) };
    case 'log-in':
      return { light: tone, darkStroke: [second, third] };
    case 'log-out':
      return { light: solid[0], darkStroke: [second, third] };
    case 'undo':
    case 'redo':
      return { lightStroke: second, darkStroke: first };
    case 'reply':
    case 'forward':
      return {
        light: first,
        dark:
          id === 'reply'
            ? 'M3.78 11.22L10.13 4.87Q11 4 11 5.23V18.77Q11 20 10.13 19.13L3.78 12.78Q3 12 3.78 11.22Z'
            : 'M20.22 11.22L13.87 4.87Q13 4 13 5.23V18.77Q13 20 13.87 19.13L20.22 12.78Q21 12 20.22 11.22Z',
      };
    case 'enter':
      return { lightStroke: first, darkStroke: second };
    case 'focus':
      return { lightStroke: parts.slice(0, 4), dark: tone };
  }
}

function direction({ id, solid }, parts) {
  const [shaft, head, end, other] = parts;
  if (id.endsWith('-circle')) return { light: shaft, darkStroke: [head, end] };
  if (id.startsWith('sort-')) return { lightStroke: parts.slice(0, 3), darkStroke: parts.slice(3) };
  if (id.startsWith('move-')) return { lightStroke: end, darkStroke: [shaft, head] };
  if (id.startsWith('chevron-')) {
    // Split the quadratic at its tangent so both arms meet in a smooth tip.
    const angle = { right: 0, down: 90, left: 180, up: 270 }[id.slice(8)];
    const [lightStroke, darkStroke] = sign(
      ['M-3.5 -6.75L2.13 -1.12Q2.69 -0.56 2.69 0', 'M2.69 0Q2.69 0.56 2.13 1.12L-3.5 6.75'],
      12,
      12,
      1,
      angle,
    );
    return { lightStroke, darkStroke };
  }
  switch (id) {
    case 'swap':
    case 'swap-vertical':
    case 'refresh':
    case 'expand':
    case 'minimize':
      return { lightStroke: [shaft, end], darkStroke: [head, other] };
    case 'external-link':
      return { light: solid[0], darkStroke: [head, end] };
    case 'navigation':
      return {
        light: shaft,
        dark: 'M20.875 3.125Q21.375 3.625 20.75 5.25L14.5 20Q13.5 22.5 12.25 20L10 15.75Q9.7 15.175 9.2625 14.7375Z',
      };
    case 'compass':
      return { light: shaft, dark: head + c(12, 12, 1.15) };
  }
  if (/^(arrow|corner|u-turn|rotate|chevrons)-/.test(id))
    return { lightStroke: shaft, darkStroke: parts.slice(1) };
}

export default function controls(item) {
  const { id, group, outline, ink, solid, tone } = item;
  if (!['general', 'actions', 'datetime', 'notifications', 'arrows', 'navigation'].includes(group)) return;
  const parts = contours(outline);
  switch (group) {
    case 'general':
      return general(item, parts);
    case 'actions':
      return actions(item, parts);
    case 'arrows':
    case 'navigation':
      return direction(item, parts);
    case 'datetime':
      if (id.startsWith('calendar'))
        return { light: parts[0], dark: [tone, ink], darkStroke: [parts[1], parts[2], ...parts.slice(4)] };
      return { light: parts[0], darkStroke: parts.slice(1) };
    case 'notifications':
      if (id === 'megaphone') return { light: [parts[0], parts[2] + 'Z'], dark: tone, darkStroke: parts[3] };
      if (id.startsWith('bell'))
        return { light: parts[0], dark: [solid[1], ink], darkStroke: parts.slice(2) };
      return { light: parts[0], dark: ink, darkStroke: parts.slice(1) };
  }
}
