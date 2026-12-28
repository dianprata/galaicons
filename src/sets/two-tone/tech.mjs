import { c, r, contours } from '../../draw.mjs';
import { laptopFill, laptopBaseFill, browserTop, browserDots } from '../device-forms.mjs';

const artists = {
  devices: hardware,
  security: hardware,
  connectivity: hardware,
  developer,
  ai,
  design,
  shopping: commerce,
  business: commerce,
  finance: commerce,
  charts: commerce,
};

export default function tech(item) {
  const draw = artists[item.group];
  if (!draw) return;
  const paths = contours(item.outline);
  return draw(item, paths);
}

// Screens, badges and casework read as a single plane. Ports, keys and
// indicator lights are independent marks without a second perimeter.
function face({ ink }, [light, ...darkStroke]) {
  return { light, darkStroke: darkStroke.join(''), dark: ink };
}

function hardware(item, paths) {
  const { id, ink, solid, tone } = item;
  const [a, b, d, e] = paths;
  switch (id) {
    case 'monitor-play':
      return { light: a, dark: e, darkStroke: b + d };
    case 'monitor-split':
      return { light: a, darkStroke: b + d + 'M10 3.9V16.15M10 10H20.6' };
    case 'laptop':
      return { light: laptopFill, dark: laptopBaseFill };
    case 'laptop-lock':
      return { light: laptopFill, dark: [laptopBaseFill, d], darkStroke: e };
    case 'pc-tower':
      return { light: a, darkStroke: b + d, dark: e };
    case 'cpu':
      return { light: a, dark: b, darkStroke: paths.slice(2).join('') };
    case 'printer':
      return { light: tone, dark: [a + 'Z', d, ink] };
    case 'smartwatch':
      return { light: a, dark: solid[1], darkStroke: paths.slice(3).join('') };
    case 'power':
      return { lightStroke: b, darkStroke: a };
    case 'wireless-charger':
      return { light: e, darkStroke: 'M8 8.25Q12 4 16 8.25M5 5.5Q12 -0.75 19 5.5' + d };
    case 'usb-c':
      return { light: b, dark: a + r(8.5, 5, 7, 2, 1), darkStroke: d + e };
    case 'shield':
      return { light: a, dark: tone };
    case 'shield-keyhole':
      return { light: a, dark: b, darkStroke: d };
    case 'key':
      return {
        light: a,
        dark: [
          ink,
          'M8.6 11.3Q9.5 14.5 12.7 15.4L10.6 17.5H9.26Q8.5 17.5 8.5 18.26V19.6L7 21H4.1Q3 21 3 19.9V17Z',
        ],
      };
    case 'fingerprint':
      return { lightStroke: a + e, darkStroke: b + d };
    case 'face-scan':
      return { lightStroke: paths.slice(0, 4).join(''), darkStroke: paths.slice(4).join('') };
    case 'wifi':
      return { lightStroke: a, darkStroke: b + d, dark: ink };
    case 'hotspot':
      return { lightStroke: paths.slice(3).join(''), dark: a, darkStroke: b + d };
    case 'bluetooth':
      return {
        lightStroke: 'M6.5 7.5L12 12L6.5 16.5',
        darkStroke:
          'M12 12L16.65 15.8Q17.5 16.5 16.65 17.2L12.95 20.22Q12 21 12 19.77V4.23Q12 3 12.95 3.78L16.65 6.8Q17.5 7.5 16.65 8.2Z',
      };
    case 'ethernet':
      return { light: a, darkStroke: 'M5.9 10H18.1M9 4v3M12 4v3M15 4v3M12 17v3' };
    case 'signal-bars':
      return { lightStroke: d + e, darkStroke: a + b };
    case 'satellite':
      return { light: b + d, dark: [a, ink], darkStroke: paths.slice(3).join('') };
    case 'radar':
      return { light: a, darkStroke: b + d, dark: ink };
    default:
      return face(item, paths);
  }
}

function nodes(paths, count, end = paths.length) {
  return {
    dark: paths.slice(0, count).join(''),
    lightStroke: paths.slice(count, end).join(''),
    darkStroke: paths.slice(end).join(''),
  };
}

function developer(item, paths) {
  const { id, tone, ink } = item;
  const [a, b, d, e] = paths;
  if (id === 'browser' || id.startsWith('browser-')) {
    return {
      light: a,
      dark: browserTop + browserDots + (id === 'browser-lock' ? d : ''),
      darkStroke: paths.slice(id === 'browser-lock' ? 3 : 2).join(''),
    };
  }
  switch (id) {
    case 'code':
      return { lightStroke: d, darkStroke: a + b };
    case 'code-ai':
      return { light: a, darkStroke: b + d + e };
    case 'indent-code':
      return { lightStroke: b + d, darkStroke: a + paths.slice(3).join('') };
    case 'terminal-split':
      return { light: a, darkStroke: 'M13 5V19' + paths.slice(2).join('') };
    case 'bug':
      return { light: a, darkStroke: paths.slice(1, -1).join('') + 'M12 12V20' };
    case 'command':
      return {
        lightStroke: 'M9.25 9.25H6A3.25 3.25 0 1 1 9.25 6V9.25M14.75 14.75H18A3.25 3.25 0 1 1 14.75 18V14.75',
        darkStroke: 'M9.25 9.25V18A3.25 3.25 0 1 1 6 14.75H14.75M14.75 14.75V6A3.25 3.25 0 1 1 18 9.25H9.25',
      };
    case 'braces':
    case 'brackets':
    case 'parentheses':
      return { lightStroke: b, darkStroke: a };
    case 'code-hash':
    case 'variable':
    case 'binary':
      return { lightStroke: a + b, darkStroke: d + e };
    case 'function':
      return { lightStroke: d + e, darkStroke: a + b };
    case 'regex':
      return { light: a, darkStroke: b + d + e };
    case 'breakpoint':
      return { light: a, dark: e, darkStroke: b + d };
    case 'server':
      return { light: a + b, dark: ink, darkStroke: d + e };
    case 'server-error':
    case 'server-check':
      return { light: a + d + 'q1 0 1-1v-5q0-1-1-1Z', dark: ink, darkStroke: b + e };
    case 'git-commit':
      return nodes(paths, 1);
    case 'git-fork':
    case 'git-merge':
    case 'git-branch':
      return nodes(paths, 3);
    case 'git-branch-plus':
    case 'git-pull-request':
    case 'git-pull-request-closed':
      return nodes(paths, 3, paths.length - 1);
    case 'git-compare':
      return { dark: a + b, lightStroke: d + paths[4], darkStroke: e + paths[5] };
    case 'repository':
      return { light: tone, darkStroke: b + d + 'M18.1 15H7a3 3 0 1 0 0 6h11.1' };
    case 'pipeline':
    case 'workflow':
      return nodes(paths, 2);
    case 'rocket':
      return { light: a, dark: [b, d + 'Z', e + 'Z'], darkStroke: paths.slice(4).join('') };
    case 'webhook':
      return {
        lightStroke: 'M10.25 9.28L6 17M9.5 17H18M16.25 13.97L12 6.25',
        darkStroke:
          'M15.5 6.25A3.5 3.5 0 1 0 10.25 9.28M4.25 13.97A3.5 3.5 0 1 0 9.5 17M16.25 20.03A3.5 3.5 0 1 0 16.25 13.97',
      };
    case 'sitemap':
      return nodes(paths, 4);
    case 'state-machine':
      return { lightStroke: a + b + d + e, dark: paths.slice(4).join('') };
    case 'modules':
      return { light: a + b + d, darkStroke: paths.slice(3).join('') };
    case 'extension':
      return { light: a, dark: 'M9 5A3 3 0 0 1 15 5Q12 7 9 5Z' };
    default:
      return face(item, paths);
  }
}

function ai(item, paths) {
  const { id, ink, solid, tone } = item;
  const [a, b, d, e, f] = paths;
  // Keep the scan frame behind its subject, with the same corner weights as face-scan.
  if (id === 'barcode-scan' || id === 'hand-tracking' || id.startsWith('scan-')) {
    const lightStroke = a + b + d + e;
    if (id === 'hand-tracking') return { lightStroke, dark: f };
    if (id === 'scan-qr') return { lightStroke, dark: paths.slice(4, 7).join(''), darkStroke: paths[7] };
    return { lightStroke, darkStroke: paths.slice(4).join(''), dark: ink };
  }
  switch (id) {
    case 'robot-vacuum':
      return { light: a, dark: b, darkStroke: 'M3.4 14H20.6' + e };
    case 'token':
    case 'vision':
    case 'ai-assistant':
    case 'ai-chip':
    case 'smart-sensor':
      return { light: a, dark: b, darkStroke: paths.slice(2).join('') };
    case 'ai-model': {
      const [top, left, right, sparkle] = contours(solid);
      return { light: left + right, dark: top + sparkle };
    }
    case 'brain':
      return {
        light: a + b,
        darkStroke:
          'M12 5.75V18.25M5.96 6.8Q6.3 8.5 8 8.5M18.04 6.8Q17.7 8.5 16 8.5M4.7 12Q5.68 11.73 6.75 12.25M19.3 12Q18.32 11.73 17.25 12.25M6.25 17.6Q6.4 15.75 8.5 15M17.75 17.6Q17.6 15.75 15.5 15',
      };
    case 'neural-network':
      return nodes(paths, 5);
    case 'connected-nodes':
      return nodes(paths, 3);
    case 'model-routing':
      return { lightStroke: b + d, dark: a + e + f };
    case 'training-data':
      return {
        light: paths.filter((_, i) => i % 2).join(''),
        dark: paths.filter((_, i) => i % 2 === 0).join(''),
      };
    case 'prompt-ai':
      return { light: a, darkStroke: b + d };
    case 'write-ai':
      return { light: b, dark: a, darkStroke: d };
    case 'magnifier-ai':
      return { light: b + 'Q18.1 13 16.46 12.22Q12.3 10.2 11.65 5.5Q11.45 4 9.5 4Z', dark: a, darkStroke: d };
    case 'magic-wand':
      return { light: a, dark: tone };
    case 'circuit-board':
      return { light: a, dark: ink, darkStroke: 'M8 4V9L12 13V20M15 4V8M4 15H7M20 14H17' };
    case 'hologram':
      return { light: a, darkStroke: 'M6.6 6.9L11.05 9.45Q12 10 12.95 9.45L17.4 6.9M12 9.73V16.25' + e };
    case 'language':
      return { lightStroke: paths.slice(2).join(''), darkStroke: a + b };
    case 'automation':
      return { light: a, dark: [ink, e], darkStroke: b + d };
    case 'drone':
      return { light: a + b + d + e, darkStroke: paths.slice(4).join(''), dark: ink };
    case 'qr-code':
      return { light: tone, dark: ink, darkStroke: paths.slice(3).join('') };
    case 'barcode':
      return { lightStroke: paths.slice(6).join(''), darkStroke: paths.slice(0, 6).join('') };
    default:
      return face(item, paths);
  }
}

function design(item, paths) {
  const { id, ink, tone, solid } = item;
  const [a, b, d, e] = paths;
  if (id.startsWith('align-objects-')) return { lightStroke: a, dark: b + d };
  switch (id) {
    case 'pen-tool':
      return { light: a, dark: b + e, darkStroke: d };
    case 'vector':
      return { lightStroke: paths.slice(3).join(''), dark: tone + ink };
    case 'brush':
      return { light: a, dark: b, darkStroke: d };
    case 'scissors':
      return { light: a + b + c(6, 6.5, 1.5) + c(6, 17.5, 1.5), darkStroke: d + e };
    case 'cursor':
      return {
        light: a,
        dark: 'M15.58 14.08L20.06 18.56Q21 19.5 20.06 20.44L19.44 21.06Q18.5 22 17.56 21.06L13.18 16.68Q13 15 15.58 14.08Z',
      };
    case 'color-swatch':
      return { light: solid.slice(1), dark: solid[0] };
    case 'eyedropper':
      return { light: a, dark: b, darkStroke: d + e };
    case 'paint-bucket':
      return { light: a, dark: e, darkStroke: b + d };
    case 'gradient':
      return { light: a, dark: [r(3, 3.5, 4.5, 17, 2.25), ink] };
    case 'contrast':
      return { light: a, dark: ink };
    case 'blend':
      return { light: b, dark: a };
    case 'opacity':
    case 'sticker':
      return { light: a, dark: tone };
    case 'shapes':
      return { light: b + d, dark: a };
    case 'polygon':
      return { light: a, darkStroke: 'M12 3.5V10.9Q12 12 12.96 12.54L19.5 16.2M12.22 11.87L4.5 16.2' };
    case 'corner-radius':
      return { lightStroke: b + d + e, darkStroke: a };
    case 'frame':
      return { lightStroke: a + b, darkStroke: d + e };
    case 'component':
      return { light: b + d, dark: a + e };
    case 'transform':
      return nodes(paths, 4);
    case 'flip-horizontal':
    case 'flip-vertical':
      return { light: b, lightStroke: paths.slice(2).join(''), dark: a };
    case 'text-size':
    case 'typography':
      return { lightStroke: paths.slice(3).join(''), darkStroke: a + b + d };
    case 'text-bold': {
      const [, top, bottom] = contours(solid);
      return {
        light: 'M5 12H18.5A5.5 5.5 0 0 1 15 22H7.95Q5 22 5 19.05Z' + bottom,
        dark: 'M5 4.95Q5 2 7.95 2H14A6 6 0 0 1 18.5 12H5Z' + top,
      };
    }
    case 'text-italic':
      return { lightStroke: a + b, darkStroke: d };
    case 'text-underline':
    case 'text-strikethrough':
      return { lightStroke: b, darkStroke: a };
    case 'text-case':
      return { lightStroke: d + e, darkStroke: a + b };
    case 'text-line-height':
      return { lightStroke: paths.slice(3).join(''), darkStroke: a + b + d };
    case 'text-justify':
    case 'align-left':
    case 'align-right':
    case 'align-center':
      return { lightStroke: b + e, darkStroke: a + d };
    case 'text-ai':
      return { light: a, darkStroke: paths.slice(1).join('') };
    case 'layout-columns':
    case 'layout-rows':
    case 'layout-sidebar':
    case 'layout-header':
      return { light: b, dark: a };
    case 'layout-masonry':
    case 'layout-dashboard':
      return { light: b + d, dark: a + e };
    case 'layout-feed':
      return { light: b + e, dark: a + d };
    case 'layout-split':
      return { light: b + d, dark: a };
    default:
      return face(item, paths);
  }
}

// The same bag, card and wallet keep their light face even when a darker
// action badge replaces the smile, signature strip or clasp.
function commerce(item, paths) {
  const { id, ink, solid, tone } = item;
  const [a, b, d, e, f, g] = paths;
  if (id === 'cart' || id.startsWith('cart-')) {
    return { light: b, dark: ink, darkStroke: a + paths.slice(2).join('') };
  }
  if (id === 'wallet' || id.startsWith('wallet-')) {
    return {
      light: b,
      dark: id === 'wallet' ? [solid[0], d + 'Z'] : solid[0],
      darkStroke: id === 'wallet' ? '' : paths.slice(2).join(''),
    };
  }
  if (id === 'credit-card' || id.startsWith('card-')) {
    return { light: a, dark: [tone, ink].flat().filter(Boolean), darkStroke: paths.slice(2).join('') };
  }
  switch (id) {
    case 'shopping-bag-favorite':
      return { light: a, dark: d, darkStroke: b };
    case 'shopping-bag-lock':
      return { light: a, dark: d, darkStroke: b + e };
    case 'store':
      return { light: b + 'Z', dark: [a, d + 'Z'] };
    case 'store-pin':
      return { light: a, dark: b + d + r(11.25, 10.5, 1.5, 2.5, 0.7) };
    case 'cash-register':
      return { light: a, dark: b + ink, darkStroke: d + 'M4 15Q12 16.5 20 15' + f };
    case 'tag':
      return { light: a, dark: b };
    case 'ticket':
    case 'coupon': {
      const x = id === 'ticket' ? 14 : 9;
      return { light: a, darkStroke: `M${x} 5.5V7.25M${x} 11V13M${x} 16.75V18.45` + (f ?? '') };
    }
    case 'gift':
      return { light: b + 'Z', dark: a + e, darkStroke: 'M12 12V20.1' };
    case 'gift-card':
      return { light: a, dark: b, darkStroke: 'M10 8V20.1M3.4 12.7Q12 14.8 20.6 12.7' + f };
    case 'package':
      return {
        light: a,
        darkStroke: 'M4.9 7.75L10.1 10.2Q12 11.1 13.9 10.2L19.1 7.75M12 10.65V19.9M8.9 5.12L16 9.2',
      };
    case 'package-open':
      return { light: [a + 'Z', e + 'L12 6Z', tone], dark: b, darkStroke: 'M12 12V20.4' };
    case 'package-add':
    case 'package-check':
    case 'package-return':
    case 'package-cancel':
      return { light: a, dark: b + 'Z', darkStroke: paths.slice(2).join('') };
    case 'truck':
      return { light: a + 'Z', dark: f + g, darkStroke: b + d + e };
    case 'truck-fast':
      return {
        light: a + 'H6Q4 17 4 15L5 7Q5 5 7 5Z',
        dark: f + g,
        darkStroke: d + e + paths.slice(6).join(''),
      };
    case 'hand-truck':
      return { light: b, dark: d, darkStroke: a + e };
    case 'pallet':
      return { light: a + b, darkStroke: 'M7 6V9M17 6V9' + paths.slice(4).join('') };
    case 'fragile':
      return { light: a, darkStroke: b + d + 'M12.25 4.5L10 7L13 8L10.5 11' };
    case 'briefcase':
      return { light: a, darkStroke: b + 'M3.95 11.55Q12 15.95 20.05 11.55' + e };
    case 'money-roll':
      return { light: a, dark: tone, darkStroke: e + f };
    case 'balance-scale':
    case 'exchange':
      return { light: a + b, dark: ink, darkStroke: paths.slice(2).join('') };
    case 'award':
      return { light: a, dark: b + d + 'Q12 19 6.7 13.95Z' };
    case 'percent':
      return { light: a + b, darkStroke: d };
    case 'split-payment':
      return { lightStroke: a + d, darkStroke: b + e };
    case 'bank-transfer':
      return { light: f, lightStroke: a + b + d + e, darkStroke: paths.slice(5).join('') };
    case 'atm':
      return { light: b, dark: a + f, darkStroke: e };
    case 'investment':
      return { light: d, dark: a + b, darkStroke: e };
    case 'stock':
      return { light: a + b + d, darkStroke: paths.slice(3).join('') };
    case 'bond':
      return { light: [a + 'Z', f + 'Z'], dark: e, darkStroke: b + d };
    case 'savings-jar':
      return { light: a, dark: b, darkStroke: d + e };
    case 'safe':
      return { light: a, dark: b, darkStroke: paths.slice(2).join('') };
    case 'coins':
      return { light: b + 'Z', dark: a, darkStroke: 'M4.9 13C6.8 17 17.2 17 19.1 13' };
    case 'banknote':
    case 'cash-stack':
    case 'money-bag':
    case 'ethereum':
      return { light: a, dark: [b, ink].flat().filter(Boolean), darkStroke: paths.slice(2).join('') };
    case 'currency-convert':
      return { light: d, darkStroke: a + b };
    case 'chart-bar':
      return { light: a + d, dark: b };
    case 'chart-line':
    case 'trending-up':
    case 'trending-down':
      return { lightStroke: a, darkStroke: b };
    case 'chart-area':
      return { lightStroke: a, dark: b };
    case 'chart-pie':
      return { light: a, dark: b };
    case 'chart-donut':
      return { light: a + b, dark: tone };
    default:
      return face(item, paths);
  }
}
