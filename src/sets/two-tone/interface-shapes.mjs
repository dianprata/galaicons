import { c, r, contours } from '../../draw.mjs';

// A stroke runs on both sides of its path. A filled panel needs the outside
// contour of Solid rather than the centerline of Outline. Keep line details
// independent so callers can still vary the pen width.
const panels = new Set(`
  check-circle clock stopwatch stopwatch-lap timer-start digital-clock
  notification-stack notification-read notification-clear notification-pin do-not-disturb
  user-square user-card user-book contact
  sun moon globe locate turn-left turn-right
  aperture play-circle pause-circle autoplay frame-previous frame-next
  video-play video-pause video-download video-upload video-vertical film subtitles
  closed-captions audio-description smart-speaker boombox
`.trim().split(/\s+/));

function controls(id, paths, layers) {
  const [base, detail, mark] = paths;
  switch (id) {
    case 'replace':
      return {
        light: base + detail,
        darkStroke: 'M13.9 4.88H14.85Q19.13 4.88 19.13 9.15V10.1M16.6 8.05L18.65 10.1Q19.13 10.58 19.6 10.1L21.65 8.05' +
          'M10.1 19.13H9.15Q4.88 19.13 4.88 14.85V13.9M7.4 15.95L5.35 13.9Q4.88 13.43 4.4 13.9L2.35 15.95',
      };
    case 'breadcrumbs':
    case 'pinch-zoom':
      return { ...layers, light: [base, detail] };
    case 'group':
      return { ...layers, dark: paths.slice(0, 4).concat(paths.slice(8)).join('') };
    case 'ungroup':
      return { ...layers, dark: base + detail };
    case 'bring-to-front':
      return { light: r(8, 8, 14.25, 14.25, 5), dark: base };
    case 'send-to-back':
      return { light: c(9, 9, 7.25), dark: base };
    case 'share':
      return { ...layers, dark: base + detail + mark };
    case 'reply':
    case 'forward':
      return { light: base, dark: id === 'reply'
        ? 'M2.6 10.4L10 3Q12 1 12 4V20Q12 23 10 21L2.6 13.6Q1 12 2.6 10.4Z'
        : 'M21.4 10.4L14 3Q12 1 12 4V20Q12 23 14 21L21.4 13.6Q23 12 21.4 10.4Z' };
    case 'focus':
    case 'drag-and-drop':
      return { ...layers, dark: base };
    case 'alarm-ring':
      return {
        light: base,
        darkStroke: 'M2.325 8Q3.25 4.25 7.5 2.325M21.675 8Q20.75 4.25 16.5 2.325' +
          'M12 9.4V13.5L15.08 15.55M8.125 19.375L6.2 21.6M15.875 19.375L17.8 21.6',
      };
    case 'swipe-left':
      return { light: base, darkStroke: 'M15.4 12H2.825M8.075 17.25L2.825 12L8.075 6.75' };
    case 'swipe-right':
      return { light: base, darkStroke: 'M8.6 12H21.175M15.925 6.75L21.175 12L15.925 17.25' };
    case 'swipe-up':
      return { light: base, darkStroke: 'M12 15.4V2.825M6.75 8.075L12 2.825L17.25 8.075' };
    case 'swipe-down':
      return { light: base, darkStroke: 'M12 8.6V21.175M17.25 15.925L12 21.175L6.75 15.925' };
    case 'timer':
      return { light: c(12, 12, 10.25), dark: 'M12 1.75A10.25 10.25 0 1 1 1.75 12H12Z' };
    case 'hourglass-end':
      return { light: base, dark: 'M4 19Q6.5 14.75 12 14.75Q17.5 14.75 20 19Q20 22 17 22H7Q4 22 4 19Z' };
    case 'sundial':
      return { light: base, dark: detail + mark };
    case 'info':
    case 'info-square':
    case 'help':
    case 'help-square':
      return { ...layers, light: base, dark: id.startsWith('info') ? detail : mark };
    case 'megaphone':
      return {
        light: ['M6 7H8Q10 7 12 5.875V16.125Q10 15 8 15H6A4 4 0 0 1 6 7Z', mark],
        dark: detail, darkStroke: 'M21.5 9.4V12.6',
      };
    case 'navigation':
      return {
        light: base,
        dark: 'M21.625 2.125Q22.5 2.75 22 5L15.25 20.5Q13.5 24 11.75 20.75L9.25 16Q9.125 15.75 8.8125 15.4375Z',
      };
    case 'navigation-bar':
    case 'navigation-rail': {
      const bar = id === 'navigation-bar'
        ? 'M2 14H22V16.5A5.5 5.5 0 0 1 16.5 22H7.5A5.5 5.5 0 0 1 2 16.5Z'
        : 'M10 2V22H7.5A5.5 5.5 0 0 1 2 16.5V7.5A5.5 5.5 0 0 1 7.5 2Z';
      return { light: base, dark: bar + paths.slice(2).join('') };
    }
    case 'compass':
      return { light: base, dark: detail + mark };
    case 'scrollbar-vertical':
    case 'scrollbar-horizontal':
      return { light: base, dark: detail };
  }
  if (id.startsWith('calendar')) {
    // Only the top shares the page radius. Keep the curved divider and the
    // adjustable binding rings, with the date mark below the header.
    const header = 'M2.1 9.25V9A4.9 4.9 0 0 1 7 4.1H17A4.9 4.9 0 0 1 21.9 9V9.25Q12 13.5 2.1 9.25Z';
    const date = id === 'calendar-minus' ? '' : paths.slice(2, -2).join('');
    return { ...layers, light: base, dark: date ? [header, date] : header };
  }
}

function people(id, paths, layers) {
  const [base, detail, mark] = paths;
  if (id === 'thumbs-up' || id === 'thumbs-down') return { light: detail, dark: base };
  if (id.startsWith('face-') || id === 'smile' || id === 'frown') {
    if (id === 'face-laugh' || id === 'face-surprised') return { light: base, dark: paths.slice(1).join('') };
    return { ...layers, light: base };
  }
  if (id === 'mention-bubble' || (id.startsWith('chat') && id !== 'chat-off')) {
    return { ...layers, light: base, dark: layers.darkStroke ? layers.dark : paths.slice(1).join('') };
  }
  switch (id) {
    case 'send':
      // Split the nose at the midpoint of its quadratic curve.
      return {
        light: 'M3.75 8Q11 4 17.75 2.5Q22.75 1.25 21.5 6.25Q20 13 16 20.25Q13.5 24.75 11.4 20L9.6 14.4L4 12.6Q-.75 10.5 3.75 8Z',
        dark: 'M9.6 14.4L21.1875 2.8125Q22.125 3.75 21.5 6.25Q20 13 16 20.25Q13.5 24.75 11.4 20Z',
      };
    case 'mail':
    case 'mail-plus':
    case 'mail-check':
    case 'mail-x':
    case 'mail-heart':
    case 'mail-more':
      return { ...layers, light: base, dark: paths.slice(2).join('') };
    case 'mail-minus':
    case 'mail-alert':
    case 'mail-star':
      return { light: base, dark: [
        'M2.359375 6.484375Q3.4375 3.25 7.75 3.25H16.25Q20.5625 3.25 21.640625 6.484375Q12 14.5 2.359375 6.484375Z',
        paths.slice(2).join(''),
      ] };
    case 'mail-open':
      return { light: base, dark: 'M2.15625 8.809375Q12 19.25 21.84375 8.809375Q22 9.375 22 10V16Q22 21 17.25 21.75Q12 22.5 6.75 21.75Q2 21 2 16V10Q2 9.375 2.15625 8.809375Z' };
    case 'mailbox':
      return {
        light: 'M1.75 13V9.5A5.25 5.25 0 0 1 7 4.25H17A5.25 5.25 0 0 1 22.25 9.5V13Q22.25 17 12 17Q1.75 17 1.75 13Z',
        darkStroke: 'M7 4.25A5.25 5.25 0 0 1 12.25 9.5V16.5M12 16V21.1M16 10V2.9H20M5.4 9.75H8.6',
      };
    case 'inbox':
    case 'inbox-in':
    case 'inbox-out':
      return { ...layers, light: 'M2 13L4 6Q5 2 9 2H15Q19 2 20 6L22 13V16H2Z', dark: base };
    case 'phone-end':
      return { light: base, dark: [
        'M1.75 14Q5.75 12.25 10 13.75V15.5Q10 18.25 7.25 18.25H4.75Q1.75 18.25 1.75 15.25Z',
        'M14 13.75Q18.25 12.25 22.25 14V15.25Q22.25 18.25 19.25 18.25H16.75Q14 18.25 14 15.5Z',
      ] };
    case 'voicemail':
      return { ...layers, light: base + mark };
    case 'headset':
      return { lightStroke: 'M2.9 12V11.5a9.1 9.1 0 0 1 18.2 0V16M20.5 16.5Q20 21 14 21', dark: [detail + mark, paths[4]] };
  }
  if (id.startsWith('phone') && id !== 'phone-off') {
    if (id === 'phone-forwarded') return { light: base, darkStroke: 'M14.33 6.5H21.275M18.435 3.66L21.275 6.5L18.435 9.34' };
    if (!layers.dark || id === 'phone-clock') return { ...layers, light: base };
    const darkStroke = id === 'phone-check' ? 'M14.07 6.25L16.55 8.83L21.75 3.45' : layers.darkStroke;
    return { darkStroke, light: base, dark: [
      'M2 7.5C2 3.4 6.35 .35 8.9 3.45L10.8 6Q12.25 8 10.5 10.15L10.1 10.65Q6.1 9.4 2 7.5Z',
      'M13.35 13.9L13.85 13.5Q16 11.75 18 13.2L20.55 15.1C23.65 17.65 20.6 22 16.5 22Q14.6 17.9 13.35 13.9Z',
    ] };
  }
}

function places(id, paths, layers) {
  const [base, detail, mark] = paths;
  if (id === 'location-share' || (id.startsWith('map-pin-') && id !== 'map-pin-check')) {
    return { ...layers, light: base, dark: layers.darkStroke ? layers.dark : paths.slice(1).join('') };
  }
  switch (id) {
    case 'wind-turbine':
      return { ...layers, dark: paths[3] };
    case 'tornado':
      return { ...layers, light: 'M2 5.8C2 .44 22 .44 22 5.8L15.15 18.2L13.13 18.65Q12 18.9 11.21 18.05L4.7 11Z', dark: base };
    case 'map':
      return { light: base + mark, dark: detail };
    case 'globe-pin':
    case 'map-layers':
      return { ...layers, dark: paths.slice(-2).join('') };
    case 'location-live':
      return { light: base, dark: detail, darkStroke: 'M5.5 14.5C.125 16.25 2.5 21.35 12 21.35S23.875 16.25 18.5 14.5' };
    case 'route':
      return { ...layers, dark: base + mark };
    case 'route-off':
      return { ...layers, light: base + detail, lightStroke: 'M16 5.5H10.75M17.5 18.5C23.46 18.5 23.46 12 17.5 12H17M8 18.5H13M7 12H6.5C.54 12 .54 5.5 6.5 5.5' };
    case 'route-alt':
      return { ...layers, dark: base + detail };
  }
}

// A lens is a filled disc in Two-tone. Only the outer edge of the Solid
// ring is needed, unless the original artwork includes a reflection.
function photography(id, paths, layers) {
  const [base, detail, mark, extra] = paths;
  switch (id) {
    case 'camera':
      return { light: base, dark: detail + c(17.8, 9.3, .95) };
    case 'camera-instant':
      return { light: base, dark: [detail + extra, paths[4] + paths[5], layers.dark[2]] };
    case 'camera-action':
      return { light: base, dark: [detail + mark, paths[4]] };
    case 'camera-underwater':
      return { light: [base, extra], dark: detail + paths[4] + paths[5],
        darkStroke: 'M2.6 20.1Q5 21.85 7.25 20.1Q9.625 18.35 12 20.1T16.75 20.1Q19 18.35 21.4 20.1' };
    case 'camera-remote':
      return { ...layers, light: base, dark: detail };
    case 'camera-lens':
    case 'red-eye':
      return { light: base, dark: detail + extra };
    case 'tripod':
      return { lightStroke: 'M12 7.5V20M12 9.25L4.275 21.475M12 9.25L19.725 21.475', dark: base, darkStroke: 'M16.25 5.5L21.225 8.625' };
    case 'webcam':
      return { light: base, dark: [detail, 'M7 16L4 20Q3 22 5 22H19Q21 22 20 20L17 16Q12 19 7 16Z'] };
    case 'exposure-compensation':
      return { ...layers, light: base, dark: 'M3.611 20.389L20.389 3.611A5.5 5.5 0 0 1 22 7.5V16.5A5.5 5.5 0 0 1 16.5 22H7.5A5.5 5.5 0 0 1 3.611 20.389Z' + extra };
    case 'film-roll':
      return { light: paths.slice(3).join(''), dark: base + detail + mark };
    case 'photo-album':
      return { light: base, dark: ['M7.5 2V22H7A4 4 0 0 1 3 18V6A4 4 0 0 1 7 2Z', mark + extra] };
    case 'photo-booth':
      return { ...layers, light: base, dark: [
        'M12.5 7.25H21.5V18.25A3.75 3.75 0 0 1 17.75 22H12.5C12.5 17 14 16 15.5 14C14 12 12.5 11.5 12.5 7.25Z',
        'M2.5 7.25V5.75A3.75 3.75 0 0 1 6.25 2H17.75A3.75 3.75 0 0 1 21.5 5.75V7.25Z' + mark,
      ] };
    case 'contact-sheet':
      return { ...layers, light: base + paths.slice(5).join('') };
    case 'image':
      return { light: base, dark: [
        'M2.3 15.55L6.53 11.32Q8.5 9.35 10.47 11.32L12.46 13.31Q13 13.85 13.54 13.31L14.35 12.5Q16 10.85 17.65 12.5L21.7 15.55A5.65 5.65 0 0 1 16.05 21.2H7.95A5.65 5.65 0 0 1 2.3 15.55Z',
        mark,
      ] };
    case 'image-ai':
      return {
        light: 'M10 3H7.34Q2 3 2 8.34V16.55Q2 22 7.45 22H16.55Q22 22 22 16.55V12.75Q11 13.5 10 3Z',
        dark: [base, layers.dark[1], 'M2 16.55L6.83 11.92Q9 9.52 11.17 11.92L13.08 13.83Q13.5 14.25 13.91 13.84L14.64 13.11Q16.5 11.05 18.36 13.11L22 16.55Q22 22 16.55 22H7.45Q2 22 2 16.55Z'],
      };
    case 'image-heart':
    case 'image-lock':
      return {
        light: 'M11.39 3H6.95Q2 3 2 7.95V16.05Q2 21 6.95 21H17.05Q22 21 22 16.05V12Q13 12 11.39 3Z',
        dark: ['M2.06 17.1L7.4 11.76Q9 10.16 10.6 11.76L19.45 20.61Q18.49 21 17.05 21H6.95Q2.55 21 2.06 17.1Z', paths.slice(1).join('')],
      };
    case 'image-broken':
      return { light: base, dark: mark + detail };
    case 'image-compare':
      return { ...layers, light: 'M7 3H17Q22 3 22 8V16Q22 21 17 21H7Q2 21 2 16V8Q2 3 7 3Z', dark: [
        'M2 16L6.25 11.5Q7.75 10 9.25 11.5L12 14.25V21H7Q2 21 2 16Z',
        'M12 16L15 13Q16.5 11.5 18 13L22 16Q22 21 17 21H12Z',
      ] };
    case 'image-collage':
      return { light: base + extra, dark: [detail, 'M2 16L6 12Q7 11 8 12L11.5 15.5V19A3 3 0 0 1 8.5 22H5A3 3 0 0 1 2 19Z', mark] };
    case 'gallery':
      return { ...layers, light: base, dark: [
        mark, 'M2.3 16.45L5.45 13.3Q7.2 11.55 8.95 13.3L10.29 14.64Q10.7 15.05 11.11 14.64L11.84 13.91Q13.4 12.35 14.96 13.91L17.7 16.45A5.25 5.25 0 0 1 12.45 21.7H7.55A5.25 5.25 0 0 1 2.3 16.45Z',
      ] };
    case 'background-remove':
      return { ...layers, dark: paths.slice(4).join('') };
  }
}

function media(id, paths, layers) {
  const [base, detail, mark, extra] = paths;
  switch (id) {
    case 'pause':
    case 'stop-circle':
    case 'record':
    case 'video':
    case 'video-transition':
    case 'picture-in-picture':
    case 'music-player':
    case 'radio':
    case 'vinyl':
      return { ...layers, light: base, dark: detail };
    case 'stop':
      return { light: base, dark: 'M3.3 12Q12 15.75 20.7 12V14.95A5.75 5.75 0 0 1 14.95 20.7H9.05A5.75 5.75 0 0 1 3.3 14.95Z' };
    case 'screen-record':
      return { light: base, dark: detail, darkStroke: 'M12 17.25V21.35M6.9 21.35H17.1' };
    case 'eject':
      return { lightStroke: 'M2.9 20.6H21.1', dark: base };
    case 'microphone':
    case 'surround-sound':
      return { ...layers, dark: base };
    case 'voice-ai':
      return { lightStroke: 'M2.65 10v6M7.5 5v14M12 12v9.1M16.5 15v3M21 14v5', dark: base };
    case 'playlist':
      return { lightStroke: 'M2.9 4.65H18.1M2.9 10H12.1M2.9 15H9.1', dark: extra };
    case 'watch-history':
      return { lightStroke: 'M3.5 8A9.5 9.5 0 1 1 3 15.25M2.85 3.75V8.5H7.75', dark: mark };
    case 'video-ai':
      return { light: detail, dark: base + mark };
    case 'video-plus':
      return { ...layers, light: base, dark: mark };
    case 'video-timeline':
      return { ...layers, light: base + detail + mark + extra };
    case 'video-split':
      return { ...layers, light: base + detail };
    case 'film-reel':
      return { light: base, dark: paths.slice(1).join(''), darkStroke: 'M12 21.6H22.1' };
    case 'headphones':
      return { ...layers, dark: detail + mark };
    case 'microphone-stand':
      return { ...layers, light: base, darkStroke: 'M12 16.5V21.35M6.4 21.35H17.6' };
    case 'speaker':
      return { light: base, dark: detail + mark };
    case 'stereo':
      return { ...layers, light: base + detail };
    case 'audio-jack':
      return { ...layers, light: mark, dark: base + detail };
    case 'audio-mixer':
      return { ...layers, dark: paths.slice(3).join('') };
    case 'cassette':
      return { light: base, dark: [detail + extra + paths[4], mark] };
    case 'gramophone':
      return { light: [mark, base], dark: [extra + detail, 'M4.75 6.25C1 6.25 .75 10.75 3.5 12.75L6.5 15H13L8 11.5Q4 9 4.75 6.25Z'] };
    case 'sheet-music':
      return { ...layers, light: base, dark: [mark, c(10.375, 15.75, 2.875)], darkStroke: 'M12.375 15.75V10.5L15.75 12.25' };
    case 'piano':
      return { light: base, dark: [
        r(5.5, 3, 3.5, 10, 1.25) + r(15, 3, 3.5, 10, 1.25),
        r(6.375, 11, 1.75, 10, .875) + r(11.125, 3, 1.75, 18, .875) + r(15.875, 11, 1.75, 10, .875),
      ] };
    case 'tambourine':
      return { ...layers, light: base + detail };
    case 'gong':
      return { light: paths[5], dark: paths[6], darkStroke: 'M2.4 3.4Q12 4.9 21.6 3.4M4 4V20.85M20 4V20.85M2.4 20.85H5.6M18.4 20.85H21.6M9 4.25V8.5M15 4.25V8.5' };
  }
}

export default function interfaceShapes({ id, solid, group }, layers) {
  const paths = contours(solid);
  if (panels.has(id)) return { ...layers, light: paths[0] };
  switch (group) {
    case 'actions':
    case 'datetime':
    case 'notifications':
    case 'navigation':
      return controls(id, paths, layers);
    case 'users':
    case 'communication':
    case 'emoji':
      return people(id, paths, layers);
    case 'maps':
    case 'weather':
      return places(id, paths, layers);
    case 'photography':
      return photography(id, paths, layers);
    case 'media':
    case 'audio':
      return media(id, paths, layers);
  }
}
