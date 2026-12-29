import { c, contours, r } from '../../draw.mjs';

// Solid contains the expanded edge of each plate. Reuse that edge without
// copying its cutouts over the separate marks and adjustable lines.
const ids = names => new Set(names.trim().split(/\s+/));
const plates = ids(`
  keyboard mouse smartphone smartphone-plus smartphone-check smartphone-x smartphone-alert
  tablet e-reader power-bank gamepad
  shield-plus shield-minus shield-check shield-x shield-alert
  mobile-data network-switch ethernet-port
  code-square code-diff terminal terminal-play terminal-check terminal-x test-check
  chatbot ai-safety ai-memory circuit-board vr-headset text-box
`);
const monitors = ids('monitor monitor-check monitor-play monitor-code monitor-chart monitor-split screen-share');
const locks = ids(`
  lock unlock lock-plus lock-minus lock-check lock-x lock-alert
  lock-clock lock-search lock-reset lock-keyhole lock-open-keyhole
`);
const browsers = ids(`
  browser browser-plus browser-check browser-error browser-lock browser-code browser-search
  browser-minus browser-refresh browser-download browser-tabs
`);
const servers = ids('server server-check server-error server-plus server-lock server-clock');

const stand = 'M12 18V21.225M7.65 21.225H16.35';
const families = { devices, security, connectivity, developer, ai, design };

export default function techShapes({ id, group, solid }, layers) {
  const draw = families[group];
  if (!draw) return;
  const parts = contours(solid);
  if (plates.has(id)) return { ...layers, light: parts[0] };
  if (monitors.has(id)) {
    if (id === 'monitor-split') return { light: parts[0], darkStroke: stand + 'M10 4.9V15.1M10 10H19.1' };
    // The stand comes after the arrow on screen-share and before any marks on a monitor.
    const strokes = contours(layers.darkStroke);
    const marks = id === 'screen-share' ? strokes.slice(0, -2) : strokes.slice(2);
    return {
      light: parts[0],
      dark: id === 'monitor-play' ? parts[1] : layers.dark,
      darkStroke: stand + marks.join(''),
    };
  }
  return draw(id, layers, parts);
}

function afterFirst(paths) {
  return contours(paths).slice(1).join('');
}

// Extend the pins inside the case so they stay connected at the smallest line weight.
function chipPins(x) {
  return [x, 24 - x].map(n =>
    'M' + n + ' 2.4V5M' + n + ' 19V21.6M2.4 ' + n + 'H5M19 ' + n + 'H21.6'
  ).join('');
}

function devices(id, layers, s) {
  const [body, detail, third, fourth] = s;
  switch (id) {
    case 'cpu':
      return { light: body, dark: detail, darkStroke: chipPins(9) };
    case 'pc-tower':
      return { ...layers, light: body, dark: fourth };
    case 'ram':
      return { ...layers, light: body, darkStroke: 'M4.4 16V19.6H10.1M13.9 19.6H19.6V16' };
    case 'printer':
      return { light: detail, dark: body + third + fourth };
    case 'smartwatch':
      return { ...layers, light: body, darkStroke: 'M12 8.75V12l2.25 1.75M21.6 11v2' };
    case 'projector':
      return { ...layers, light: body, darkStroke: 'M6.5 18.3V20.1M17.5 18.3V20.1' };
    case 'smart-tv':
      return { ...layers, light: body, darkStroke: 'M8.5 17.5L5 21.3M15.5 17.5L19 21.3' };
    case 'remote-control':
      return { light: body, dark: s.slice(1).join('') };
    case 'earbuds':
      // Extend the earpieces to the rounded edge and reveal the stems through the slots.
      return {
        light: body + detail,
        dark: 'M10.5 7Q10.5 3 6.5 3A5 5 0 0 0 5.5 12.9Q10.5 13.5 10.5 8Z' +
          'M13.5 7Q13.5 3 17.5 3A5 5 0 0 1 18.5 12.9Q13.5 13.5 13.5 8Z' + third + fourth,
      };
    case 'battery-charging':
      return { light: body, dark: third, darkStroke: 'M21.85 9.9V14.1' };
    case 'battery-empty':
      return { light: body, darkStroke: 'M9.9 2.275H14.1' };
    case 'battery':
    case 'battery-low':
    case 'battery-medium':
    case 'battery-full':
    case 'battery-alert':
      return {
        light: body, dark: id === 'battery-alert' ? third : layers.dark,
        darkStroke: 'M21.85 9.9V14.1' + afterFirst(layers.darkStroke),
      };
    case 'plug':
      return { light: body, darkStroke: 'M9 2.9V7.5M15 2.9V7.5M12 18.5V21.1' };
    case 'wireless-charger':
      return { light: body, dark: detail + third, darkStroke: 'M8 8Q12 3.5 16 8M5 5Q12 -1.7 19 5' };
    case 'usb-c':
      return { light: third, dark: body + detail, darkStroke: 'M10 17.5V21.1M14 17.5V21.1' };
    case 'usb-stick':
      // Fixed contacts keep their clearance even with a 3-unit plug stroke.
      return {
        light: body, dark: detail + c(10.5, 5.5, 0.8) + c(13.5, 5.5, 0.8),
        darkStroke: 'M7.75 9V3.75Q7.75 2.4 9.1 2.4H14.9Q16.25 2.4 16.25 3.75V9',
      };
    case 'racing-wheel':
      return {
        light: body, dark: s[4],
        darkStroke: 'M3.9 8.75Q12 10 20.1 8.75' +
          'M4.75 16L8 15Q9.5 14.75 9.75 16.25L10 20.25' +
          'M19.25 16L16 15Q14.5 14.75 14.25 16.25L14 20.25',
      };
    case 'joystick':
      return { ...layers, dark: detail };
    case 'handheld-console':
      return { light: r(1.5, 4, 21, 16, 5.125), dark: detail + fourth, darkStroke: 'M7.75 4.9V19.1M16.25 4.9V19.1' };
    case 'arcade-machine':
      return { light: body + third, dark: detail + fourth + s[4] + s[5], darkStroke: 'M7.4 15.25H16.6' };
  }
}

function security(id, layers, s) {
  const [body, detail, third, fourth] = s;
  if (locks.has(id)) {
    // Both shackles follow the same arc up to the opening on the right.
    const open = id === 'unlock' || id === 'lock-open-keyhole';
    const shackle = 'M7.15 9.5V7A4.85 4.85 0 0 1 ' + (open ? '16.72 5.885' : '16.85 7V9.5');
    return {
      light: body,
      dark: id === 'lock' || id === 'unlock' ? c(12, 14.7, 1.9) : s.slice(1, -1).join(''),
      darkStroke: shackle + afterFirst(layers.darkStroke),
    };
  }
  switch (id) {
    case 'shield':
      return {
        light: body,
        dark: 'M12 1.6Q13 1.6 14 2.1Q16.25 3.25 18.75 3.75Q21.25 4.25 21.25 7V10Q21.25 17.75 14 21.85Q13 22.35 12 22.35Z',
      };
    case 'shield-lock':
    case 'shield-user':
    case 'shield-heart':
    case 'shield-star':
    case 'shield-bolt':
    case 'shield-search':
    case 'shield-clock':
    case 'shield-refresh':
    case 'shield-code':
    case 'shield-globe':
    case 'password':
      return { light: body, dark: s.slice(1).join('') };
    case 'shield-off':
      return { light: body + detail, darkStroke: 'M3.075 3.075L20.925 20.925' };
    case 'shield-keyhole':
      return { light: body, dark: c(12, 10, 2.75), darkStroke: 'M12 12.25V15.6' };
    case 'key':
      return {
        light: body,
        dark: detail + 'M7.65 11Q8.6 15.4 13 16.35L11.1 18.25Q10.8 18.5 10.3 18.5H9.5V19.6' +
          'Q9.5 20 9.1 20.4L7.8 21.7Q7.5 22 7 22H3.6Q2 22 2 20.4V17Q2 16.55 2.4 16.2Z',
      };
    case 'key-plus':
      return { light: body, dark: detail, darkStroke: 'M2.38 4.5H6.38M4.38 2.5V6.5' };
    case 'key-x':
      return { light: body, dark: detail, darkStroke: 'M2.475 2.6L6.275 6.4M6.275 2.6L2.475 6.4' };
    case 'key-round':
      return { light: body, darkStroke: 'M12.75 12H21.35V15.5M16.5 12V14.5' };
    case 'security-key':
      return { light: body, dark: detail + third };
    case 'two-factor':
      return { ...layers, light: body, darkStroke: 'M5.9 17.5H8.85M15.79 12L17.7 13.99L21.5 9.94' };
    case 'incognito':
      return {
        light: third + fourth,
        dark: 'M5.5 10L7.5 4.5Q8 3 9.75 3.5Q12 4.25 14.25 3.5Q16 3 16.5 4.5L18.5 10Q12 11.15 5.5 10Z',
        darkStroke: 'M2.05 9.75Q12 11.4 21.95 9.75M9.75 17.25Q12 15.5 14.25 17.25',
      };
    case 'security-camera':
      return { light: body, dark: detail, darkStroke: 'M2.65 14.15V21.35M2.65 18H8Q10 18 10 16V12' };
  }
}

function connectivity(id, layers, s) {
  switch (id) {
    case 'wifi-router':
      return { ...layers, light: s[0], darkStroke: 'M5 3.9V11.2M19 3.9V11.2M14.9 15.5h3.2' };
    case 'hotspot':
      return {
        ...layers,
        dark: s[0],
        lightStroke: 'M4.61 5.15a10.075 10.075 0 0 0 0 13.7M19.39 5.15a10.075 10.075 0 0 1 0 13.7',
      };
    case 'esim':
      return { ...layers, light: s[0], darkStroke: chipPins(9.5) };
    case 'cable':
      return {
        dark: s[1] + s[2],
        lightStroke: 'M5.5 11V17.5C5.5 22.7 12 22.7 12 17.5V6.5C12 1.3 18.5 1.3 18.5 6.5V13M4 6V2.65H7V6M17 18V21.35H20V18',
      };
    case 'satellite':
      return {
        light: s[1] + s[2], dark: s[0] + s[4],
        darkStroke: 'M8.125 8.125l1.625 1.625M14.25 14.25l1.625 1.625M14.25 9.75l5.5-5.5' +
          'M5.75 14.25a4 4 0 0 0 4 4M2.15 14.25a7.6 7.6 0 0 0 7.6 7.6',
      };
  }
}

function developer(id, layers, s) {
  if (browsers.has(id)) {
    const header = 'M1.5 7.5V7.25A5.25 5.25 0 0 1 6.75 2H17.25A5.25 5.25 0 0 1 22.5 7.25V7.5Q12 9.25 1.5 7.5Z';
    return { ...layers, light: s[0], dark: header + afterFirst(layers.dark) };
  }
  if (id === 'server-rack') {
    return { light: s[0] + s[3] + s[6], dark: s[1] + s[2] + s[4] + s[5] + s[7] + s[8] };
  }
  if (servers.has(id)) {
    const light = s[0] + s[3];
    const dark = s[1] + s[4];
    switch (id) {
      case 'server-check':
        return { light, dark, darkStroke: 'M13 6.5h4M13.35 17.5L15.47 19.62Q16.25 20.4 17.03 19.62L21.775 14.875' };
      case 'server-plus':
        return { light, dark, darkStroke: 'M13 6.5h4M13.65 17.5h7.7M17.5 13.65v7.7' };
      case 'server-clock':
        return {
          light, dark: dark + 'M17 15.85a.625 .625 0 0 1 1.25 0V17L19.2 17.6a.65 .65 0 1 1-.7 1.1l-1.2-.75Q17 17.75 17 17.3Z',
          darkStroke: 'M13 6.5h4M13.45 17.25a4.175 4.15 0 1 0 8.35 0a4.175 4.15 0 1 0-8.35 0Z',
        };
      default:
        return { light, dark: dark + contours(layers.dark).slice(2).join(''), darkStroke: layers.darkStroke };
    }
  }
  switch (id) {
    case 'code-ai':
      return {
        light: s[0],
        darkStroke: 'M7 7.65L2.525 12.18Q1.775 13 2.525 13.82L7 18.35' +
          'M17 13.75L19.5 16.22Q20.28 17 19.5 17.78L17 20.25M13 10L10 21.35',
      };
    case 'terminal-split':
      return {
        light: s[0],
        darkStroke: 'M12.75 5.25V18.75M16.4 9H19.1M16.4 13H18.15' + contours(layers.darkStroke).at(-1),
      };
    case 'regex':
      return { light: s[0], darkStroke: 'M15 2.4V15.6M9.25 5.72L20.75 12.28M9.25 12.28L20.75 5.72' };
    case 'breakpoint':
      return { light: s[0], dark: s[1], darkStroke: 'M2.4 12H5M19 12H21.6' };
    // Keep the lines between nodes behind the filled terminals.
    case 'git-branch':
    case 'git-merge':
      return { ...layers, dark: s[0] + s[2] + s[5] };
    case 'git-pull-request':
      return { ...layers, dark: s[0] + s[2] + s[5], darkStroke: 'M14.75 2.275L12.28 4.72Q11.5 5.5 12.28 6.28L14.75 8.725' };
    case 'git-branch-plus':
      return { ...layers, dark: s[0] + s[2] + s[4], darkStroke: 'M13.9 18.5h7.2M17.5 14.9v7.2' };
    case 'git-fork':
      return { ...layers, dark: s[0] + s[2] + s[4] };
    case 'git-pull-request-closed':
      return { ...layers, dark: s[0] + s[2] + s[4], darkStroke: 'M14.725 2.725L21.275 9.275M21.275 2.725L14.725 9.275' };
    case 'git-commit':
      return { dark: s[0], lightStroke: 'M2.4 12H7M17 12H21.6' };
    case 'git-compare':
      return {
        dark: s[0] + s[2],
        lightStroke: 'M6 7.5V15.5Q6 19 9.5 19H11.125M18 16.5V8.5Q18 5 14.5 5H12.875',
        darkStroke: 'M8.5 16L10.72 18.22Q11.5 19 10.72 19.78L8.5 22M15.5 8L13.28 5.78Q12.5 5 13.28 4.22L15.5 2',
      };
    case 'git-push':
      return {
        ...layers, light: s[0] + s[2],
        darkStroke: 'M16.875 19.8V4.35M12.525 8.45L16.375 4.6Q16.875 4.1 17.375 4.6L21.225 8.45',
      };
    case 'git-pull':
      return {
        ...layers, light: s[0] + s[2],
        darkStroke: 'M16.875 4.2V19.65M21.225 15.55L17.375 19.4Q16.875 19.9 16.375 19.4L12.525 15.55',
      };
    case 'git-tag':
      return {
        ...layers, light: s[0] + s[2],
        darkStroke: 'M13.9 6.75Q13.9 5.4 15.2 5.4H18.8Q20.1 5.4 20.1 6.75V18.1Q20.1 19.1 19.25 18.4' +
          'L17 16.4L14.75 18.4Q13.9 19.1 13.9 18.1Z',
      };
    case 'git-revert':
      return { ...layers, light: s[0] + s[2], darkStroke: 'M12.5 8H16C23.8 8 23.8 19.35 16 19.35H13.5M16 4.5L12.5 8L16 11.5' };
    case 'pipeline':
    case 'workflow':
      return { ...layers, dark: s[0] + s[1] };
    case 'rocket':
      return { light: s[0], dark: s[1] + s[2] + s[3], darkStroke: 'M5.15 16.9L2.75 19.3M7.45 19.3L5.5 21.25' };
    case 'api':
      return { light: s[0], darkStroke: 'M2.4 12H6M18 12H21.6M9.5 5.4V9M14.5 5.4V9M12 18.5V21.1' };
    case 'sitemap':
      return { ...layers, dark: s.slice(0, 4).join('') };
    case 'state-machine':
      return { ...layers, dark: s.slice(2).join('') };
    case 'container':
      return { light: s[0], darkStroke: 'M7 8.9v6.2M12 8.9v6.2M17 8.9v6.2M6 19v1.6M18 19v1.6' };
    case 'modules':
      return { light: s[0] + s[1] + s[2], darkStroke: 'M13.9 17.5h7.2M17.5 13.9v7.2' };
  }
}

function ai(id, layers, s) {
  switch (id) {
    case 'robot':
      return { light: s[0], dark: s[1] + s[2] + s.at(-1), darkStroke: 'M2.15 11.9v4.2M21.85 11.9v4.2M12 7V4.75' };
    case 'robot-happy':
    case 'robot-sad':
    case 'robot-sleep':
    case 'robot-typing':
    case 'robot-error':
    case 'robot-heart':
    case 'robot-wink':
    case 'robot-thinking':
    case 'robot-code':
      return { ...layers, light: s[0], dark: s.at(-1) + afterFirst(layers.dark) };
    case 'robot-vacuum':
    case 'ai-assistant':
    case 'vision':
      return { ...layers, light: s[0], dark: s[1] };
    case 'smart-sensor':
      return { light: s[0], dark: s[1], darkStroke: 'M8 18.5Q12 23.45 16 18.5' };
    case 'ai-chip':
      return { light: s[0], dark: s[1], darkStroke: chipPins(8.5) };
    case 'brain':
      // Keep a continuous surface beneath the adjustable creases.
      return {
        light: 'M12 5C12 .735 6.5 .935 5.5 4.75Q5.4 5.75 4.4 6.1C2.36 6.8 1.46 9.75 2.92 11.55' +
          'Q3.6 12.25 2.92 13C1.34 15.35 2.93 18.6 5.08 18.95Q6.1 19 6.35 19.95C7.75 23.23 12 22.6 12 19' +
          'C12 22.6 16.25 23.23 17.65 19.95Q17.9 19 18.92 18.95C21.07 18.6 22.66 15.35 21.08 13' +
          'Q20.4 12.25 21.08 11.55C22.54 9.75 21.64 6.8 19.6 6.1Q18.6 5.75 18.5 4.75C17.5 .935 12 .735 12 5Z',
        darkStroke: 'M12 5V19' + afterFirst(layers.darkStroke),
      };
    case 'neural-network':
      return { ...layers, dark: s.slice(0, 5).join('') };
    case 'connected-nodes':
      return { ...layers, dark: s.slice(0, 3).join('') };
    case 'model-routing':
      return { ...layers, dark: s[0] + s[5] + s[6] };
    case 'training-data':
      return { light: s[1] + s[3] + s[5] + s[7], dark: s[0] + s[2] + s[4] + s[6] + s[8] };
    case 'decision-tree':
      return { ...layers, dark: s[0] + s[4] + s[5] };
    case 'prompt-ai':
      return { light: s[0], darkStroke: 'M2.45 5.45L9.22 12.22Q10 13 9.22 13.78L2.45 20.55M11.9 20.6H20.1' };
    case 'prompt-library':
      return { light: s[0], darkStroke: 'M6.15 3.5Q12 1.55 17.85 3.5' + afterFirst(layers.darkStroke) };
    case 'write-ai':
      return { ...layers, light: s[1], dark: s[0] };
    case 'magnifier-ai':
      return {
        light: 'M10 2.75A9.25 9.25 0 1 0 19.25 13.25Q19.25 12.45 18.25 12.25Q12 11 11.4 4Q11.25 2.75 10 2.75Z',
        dark: s[0], darkStroke: 'M16.19 17.17L21.5 22',
      };
    case 'magic-wand':
      return { light: s[0], dark: s[1] + s[2] + s[3] };
    case 'automation':
      return {
        light: s[0],
        dark: s[1] + s[2] + s[3],
        darkStroke: 'M16.5 9V10.75L14.9 12.45Q14.25 13.15 14.9 13.85L16.25 15.25' +
          'M16.5 10.75L19.25 11.95Q20.1 12.35 19.85 13.15L19.1 14.8',
      };
    case 'drone':
      return { ...layers, light: s[0] + s[2] + s[4] + s[6], dark: s[10] };
    case 'qr-code':
      // The two small dots must stay separate from the track at maximum width.
      return {
        light: s[0] + s[2] + s[4], dark: s[1] + s[3] + s[5] + c(21, 14, 1) + c(21, 21, 1),
        darkStroke: 'M14 14.25H16.25Q17.25 14.25 17.25 15.25V16.5Q17.25 17.5 18.25 17.5H21M14 19V20Q14 21 15 21H17.5',
      };
    case 'scan-qr':
      // Only the three inner squares change. Keep the standard scan frame.
      return { ...layers, dark: s[4] + s[5] + s[6] };
  }
}

function design(id, layers, s) {
  switch (id) {
    case 'vector':
      return { ...layers, dark: s[6] + s[7] + s[3] + s[1] + s[2] };
    case 'scissors':
      return { light: s.slice(0, 4).join(''), darkStroke: 'M8.73 8.73L20.95 20.85M8.73 15.27L20.95 3.15' };
    case 'eyedropper':
      return {
        light: s[0],
        dark: 'M13.125 7.375L17.75 2.75A2.5 2.5 0 1 1 21.25 6.25L16.625 10.875Z',
        darkStroke: 'M10.5 4.5L19.5 13.5M6.5 12.75H14.25',
      };
    case 'gradient':
      return {
        light: s[0],
        dark: 'M6.5 2.75H7.5V21.25H6.5A4.5 4.5 0 0 1 2 16.75V7.25A4.5 4.5 0 0 1 6.5 2.75Z' + s.slice(1).join(''),
      };
    case 'contrast':
      return { light: s[0], dark: 'M12 1.5A10.5 10.5 0 0 1 12 22.5Z' };
    case 'blend':
    case 'layout-columns':
    case 'layout-rows':
    case 'layout-sidebar':
    case 'layout-header':
      return { light: s[1], dark: s[0] };
    case 'shapes':
    case 'layout-split':
      return { light: s[1] + s[2], dark: s[0] };
    case 'component':
    case 'layout-dashboard':
    case 'layout-masonry':
      return { light: s[1] + s[2], dark: s[0] + s[3] };
    case 'layout-feed':
      return { light: s[1] + s[3], dark: s[0] + s[2] };
    case 'transform':
      return { ...layers, dark: s.slice(2).join('') };
    case 'text-ai':
      return { light: s[0], darkStroke: 'M3.9 16h6.2M3.9 11h5.2M3.9 6h5.2M3.9 21.35h15.2M13.9 16h5.2' };
    case 'page-break':
      return { light: s[0] + s[1], darkStroke: 'M2.4 12h3.7M10.15 12h3.7M17.9 12h3.7' };
  }
}
