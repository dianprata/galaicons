import { c, r, contours } from '../../draw.mjs';

function people({ id, group, outline, solid, tone, ink }) {
  const [body, ...details] = contours(outline);
  if (group === 'emoji') {
    if (id.startsWith('thumbs-')) return { light: details, dark: body };
    if (id === 'face-laugh' || id === 'face-surprised') return { light: body, dark: [ink, ...details] };
    return { light: body, dark: ink, darkStroke: details };
  }
  if (group === 'users') {
    const shapes = contours(solid);
    if (id === 'users') return { light: shapes.slice(2), dark: shapes.slice(0, 2) };
    if (id === 'user-circle') return { light: shapes[0], dark: shapes.slice(1) };
    if (id === 'contact') return { light: body, dark: shapes.slice(1, 3), darkStroke: details };
    const [head, shoulders, pencil] = shapes;
    if (id === 'user-edit') return { light: shoulders, dark: [head, pencil] };
    const badge = id === 'user-heart' ? contours(ink)[0] : ink;
    return { light: shoulders, dark: [head, badge], darkStroke: details.slice(1) };
  }

  if (id === 'messages' || id === 'quote') {
    const [front, back] = contours(solid);
    return { light: back, dark: front };
  }
  if (id === 'chat-heart') return { light: body, dark: details };
  if (id.startsWith('chat') || id === 'mention-bubble')
    return { light: body, dark: ink, darkStroke: details };
  if (id === 'send')
    return {
      light: body,
      dark: 'M10.25 13.75L20.25 3.75Q20.875 4.375 20.5 6Q19 12.5 15 19.75Q13.5 22.5 12.25 19.5Z',
    };
  if (id === 'mail-open') return { light: body, dark: tone };
  if (id === 'mail-unread') return { light: contours(solid)[0], dark: ink };
  if (id === 'mailbox') return { light: body, darkStroke: details };
  if (id.startsWith('mail')) {
    const badge = id === 'mail-heart' ? contours(ink)[0] : ink;
    const flap = id === 'mail' ? 'M5 8Q12 16.5 19 8' : 'M5 7.5Q12 13 19 7.5';
    return { light: body, dark: badge, darkStroke: flap };
  }
  if (id === 'at-sign') return { lightStroke: details, darkStroke: body };
  if (id.startsWith('inbox'))
    return {
      light: 'M3 12L5 6Q6 3 9 3H15Q18 3 19 6L21 12V16H3Z',
      dark: body,
      darkStroke: details.slice(2),
    };
  if (id.startsWith('phone')) {
    // The darker end pieces follow the existing handset's rounded outer edge.
    const receiver = 'M3 7.5C3 4.5 6 1.5 8.1 4.05L10 6.6Q11 8 9.75 9.5L8.9 10.5Q6.1 9.4 3 7.5Z';
    const transmitter =
      'M13.5 15.1L14.5 14.25Q16 13 17.4 14L19.95 15.9C22.5 18 19.5 21 16.5 21Q14.6 17.9 13.5 15.1Z';
    return { light: body, dark: [receiver, transmitter], darkStroke: details };
  }
}

function files({ id, outline, tone, solid, ink }) {
  const [body, rim, ...details] = contours(outline);
  if (id === 'folder-open') return { light: body + 'L19.5 15L3 16.5Z', dark: rim };
  if (id.startsWith('folder')) {
    // Knock the badge through the curved pocket to reveal the pale back.
    const badge = id === 'folder-minus' ? r(8.6, 15.1, 6.8, 1.8, 0.9) : ink;
    return { light: body, dark: tone + badge };
  }
  if (id === 'files') return { lightStroke: rim, dark: body };
  if (id === 'file' || id.startsWith('file-')) {
    const fold = 'M13 2.8V6Q13 9.25 16.25 9.25H19.75Q19.6 8.75 19.2 8.35L14.4 3.55Q13.8 2.95 13 2.8Z';
    const badge = ['file-heart', 'file-edit', 'file-video'].includes(id) ? contours(ink)[0] : ink;
    return { light: body, dark: [fold, badge], darkStroke: details };
  }
  if (id.startsWith('clipboard')) return { light: rim + 'Z', dark: [body, ink], darkStroke: details };
  if (id === 'paperclip')
    return {
      lightStroke: 'M5.25 7.75V14.5C5.25 23.25 18.75 23.25 18.75 14.5V6.5',
      darkStroke: 'M9.5 9V15.25C9.5 18.5 14.5 18.5 14.5 15.25V7.75C14.5 1.5 5.25 1.5 5.25 7.75',
    };
  if (id === 'save') return { light: body, dark: contours(solid).slice(1) };
  if (id === 'archive') return { light: rim + 'Z', dark: body, darkStroke: details };
  if (id.startsWith('database'))
    return {
      light: body,
      dark: ['M3.75 6.5C3.75 1.75 20.25 1.75 20.25 6.5S3.75 11.25 3.75 6.5Z', ink],
      darkStroke: id === 'database' ? 'M5.25 12.5Q12 17.25 18.75 12.5' : details,
    };
  if (id === 'hard-drive') return { light: body + 'Z', dark: rim + r(6, 15.1, 5, 1.8, 0.9) + ink };
  if (id === 'cloud')
    return {
      light: body,
      dark: 'M6.5 19.25C1.35 18.25 1.35 10.5 6 9.5Q10 8.65 11.75 12.75C14.75 11.75 17.5 15.25 15.85 19.67Q11.175 20.65 6.5 19.25Z',
    };
  if (id.startsWith('cloud-')) return { light: body, dark: ink, darkStroke: rim ? [rim, ...details] : [] };
}

function weather({ id, outline, tone, ink }) {
  const lines = contours(outline);
  const [body, ...details] = lines;
  switch (id) {
    case 'cloud-sun':
    case 'cloud-moon':
      // Close the sun and moon against the top of the cloud.
      return {
        light: body,
        dark: details[0] + 'Q10.4 9.4 9.5 12.45Q8.2 12.45 7.2 13.1Z',
        darkStroke: details.slice(1),
      };
    case 'sun-rain':
    case 'moon-rain':
      return {
        light: tone,
        dark: [body + 'Q8.75 7.3 8 10.65Q5.3 11 5 13Z', ink],
        darkStroke: details.filter((d) => d !== tone),
      };
    case 'cloud-hail':
    case 'comet':
    case 'hurricane':
    case 'full-moon':
      return { light: body, dark: [ink, ...details] };
    case 'cloud-rain':
    case 'cloud-drizzle':
    case 'cloud-snow':
    case 'cloud-lightning':
    case 'cloud-wind':
    case 'cloud-fog':
    case 'thunderstorm':
    case 'heavy-rain':
    case 'fog':
      return { light: tone, dark: ink, darkStroke: details };
    case 'sun':
    case 'sun-haze':
    case 'sunrise':
    case 'sunset':
    case 'uv-index':
    case 'aurora':
    case 'sandstorm':
    case 'droplet':
    case 'humidity':
    case 'barometer':
    case 'thermometer':
    case 'icicles':
      return { light: body, dark: ink, darkStroke: details };
    case 'high-tide':
      return {
        light:
          'M3.06 17.42C3.71 9.2 9.41 3.06 16 4Q20.36 4 20.92 9.32Q21 11 19.64 10.04Q15.58 7.56 13 11C9.45 14.55 12.5 17.15 18.3 17.95Q21.25 18.45 18.5 19.1Q11.75 20.5 4.6 19Q3 18.65 3.06 17.42Z',
        darkStroke: details,
      };
    case 'moon':
      return {
        light: body,
        dark: 'M16.45 3.2Q17 1.45 17.55 3.2Q18.2 5.5 20.65 6.45Q22.3 7 20.65 7.55Q18.2 8.5 17.55 10.8Q17 12.55 16.45 10.8Q15.8 8.5 13.35 7.55Q11.7 7 13.35 6.45Q15.8 5.5 16.45 3.2Z',
      };
    case 'half-moon':
      // The same two craters as full-moon sit beside the curved shadow.
      return {
        light: body,
        dark: ['M12 2.25A9.75 9.75 0 0 1 12 21.75A2.25 9.75 0 0 0 12 2.25Z', c(9, 9, 2.25), c(11, 16, 1.3)],
      };
    case 'solar-eclipse':
      return { light: body, dark: tone, darkStroke: details.slice(1) };
    case 'shooting-star':
      return { lightStroke: details, dark: body };
    case 'constellation':
      return { lightStroke: lines.slice(0, 4), dark: tone };
    case 'wind':
    case 'heatwave':
    case 'waves':
      return { lightStroke: [body, details[1]], darkStroke: details[0] };
    case 'wind-turbine':
      return { light: lines.slice(0, 3), dark: lines[3], darkStroke: lines.slice(4) };
    case 'windsock':
      return { light: body, dark: tone, darkStroke: details[0] };
    case 'weather-vane':
      return { lightStroke: details.slice(3), dark: body, darkStroke: details.slice(0, 3) };
    case 'lightning':
      return {
        light: body,
        dark: 'M8.75 14.45Q10.35 14.45 10.13 16.03L9.49 20.55Q9.26 22.3 10.64 20.9L19.54 10.4Q20.69 9 18.94 9H15.22L8.75 14.45Z',
      };
    case 'raindrops':
      return { light: body, dark: [ink, details[1]], darkStroke: details[0] };
    case 'rain-gauge':
      return { light: body + 'Z', dark: tone, darkStroke: details.slice(1) };
    case 'umbrella':
      return { light: body, dark: contours(tone)[1], darkStroke: details.slice(0, 2) };
    case 'rainbow':
      return { lightStroke: details[0], darkStroke: [body, details[1]] };
    case 'temperature-high':
    case 'temperature-low':
      return {
        light: body,
        dark: c(9, 16.5, 2.2),
        darkStroke: details.filter((d) => !d.endsWith('Z')),
      };
    case 'snowflake':
      return {
        lightStroke: lines.filter((_, i) => i % 2 === 1),
        darkStroke: lines.filter((_, i) => i % 2 === 0),
      };
    case 'tornado':
      return { light: tone, dark: body, darkStroke: details };
    case 'water-level':
      return { lightStroke: lines.slice(4), darkStroke: lines.slice(0, 4) };
    case 'flood':
      return { light: tone, dark: lines[3] + 'Z', darkStroke: [lines[2], ...lines.slice(4)] };
  }
}

function maps({ id, outline, tone, ink }) {
  const [body, ...details] = contours(outline);
  switch (id) {
    case 'map':
      return { light: body, dark: 'M9 3.5L15 6V20.5L9 18Z' };
    case 'location':
      return { light: body, dark: details };
    case 'route':
      return { lightStroke: details[1], dark: tone };
    case 'milestone':
      return { light: body + 'Z', dark: tone, darkStroke: [details[0], details[2]] };
    case 'globe':
    case 'globe-stand':
    case 'map-pin-check':
    case 'locate':
    case 'signpost':
      return { light: body, dark: ink, darkStroke: details };
  }
}

function photography({ id, outline, solid, tone, ink }) {
  const [body, ...details] = contours(outline);
  if (id.startsWith('camera')) {
    const light = body;
    const indicator = c(17.8, 9.3, 0.95);
    if (id === 'camera') return { light, dark: c(12, 12.75, 3.65) + indicator };
    return { light, dark: indicator + ink, darkStroke: details };
  }
  switch (id) {
    case 'aperture':
      return { light: body, dark: contours(solid)[1] };
    case 'webcam':
      return { light: body, dark: [details[0], details[1] + 'Q12 19 7.86 16.71Z'] };
    case 'image':
      return { light: body, dark: [tone, ink] };
    case 'image-plus':
      return { light: body + 'Q13 12 11 4Z', dark: tone, darkStroke: details.slice(0, 2) };
    case 'image-ai':
      return {
        light: details[0] + 'V17.5Q3 21 6.5 21H17.5Q21 21 21 17.5V12.5Q11 13.5 10 4Z',
        dark: [body, ink, details[2]],
      };
    case 'gallery':
      return {
        light: body,
        darkStroke: details[0],
        dark: [ink, details[1] + 'A4.75 4.75 0 0 1 12.25 21H7.75A4.75 4.75 0 0 1 3.06 16.94Z'],
      };
    case 'crop':
      return { lightStroke: details, darkStroke: body };
  }
}

function playback({ id, outline, solid, ink, tone }) {
  const [body, ...details] = contours(outline);
  switch (id) {
    // Curve the break between the two surfaces of the playback buttons.
    case 'play':
      return { light: body, dark: 'M5 11Q12 15.5 20.875 12Q20.875 13.125 19 14.25L9 19.75Q5 22 5 17.5Z' };
    case 'stop':
      return {
        light: body,
        dark: 'M4 12Q12 15.75 20 12V14.75A5.25 5.25 0 0 1 14.75 20H9.25A5.25 5.25 0 0 1 4 14.75Z',
      };
    case 'play-circle':
    case 'stop-circle':
    case 'record':
    case 'pause':
    case 'rewind':
    case 'fast-forward':
    case 'video':
    case 'video-play':
    case 'picture-in-picture':
      return { light: body, dark: details };
    case 'pause-circle':
    case 'video-pause':
    case 'subtitles':
      return { light: body, darkStroke: details };
    case 'eject':
      return { lightStroke: details, dark: body };
    case 'skip-back':
    case 'skip-forward':
      return { lightStroke: body, dark: details };
    case 'repeat':
    case 'repeat-one':
      return {
        lightStroke: [body, details[1]],
        darkStroke: [details[0], ...details.slice(2)],
      };
    case 'shuffle':
      return { lightStroke: [body, details[0]], darkStroke: details.slice(1) };
    case 'playlist':
      return { lightStroke: [body, details[0], details[1]], dark: details[2] };
    case 'video-ai':
      return { light: tone, dark: [body, details[1]] };
    case 'film':
      return { light: body, dark: contours(solid).slice(1) };
    case 'film-strip': {
      const [frame, ...holes] = contours(solid);
      return { light: frame, dark: holes };
    }
    case 'film-reel':
      return { light: body, dark: [ink, ...details.slice(0, 4)], darkStroke: details[4] };
    case 'clapperboard':
      return { light: body, dark: contours(solid).slice(2).join(''), darkStroke: details[3] };
  }
}

function audio({ id, outline, solid, ink }) {
  const [body, ...details] = contours(outline);
  switch (id) {
    case 'music':
    case 'music-note':
    case 'music-ai': {
      const shapes = contours(solid);
      // Keep the beam and stems continuous, with opaque noteheads.
      if (id === 'music-ai')
        return { light: [shapes[2], shapes[3], shapes[5]], dark: [shapes[0], shapes[1], shapes[4]] };
      return { light: shapes[0], dark: shapes.slice(1) };
    }
    case 'music-player':
      return { light: body, dark: details[0], darkStroke: details[1] };
    case 'headphones':
      return { lightStroke: body, dark: details };
    case 'microphone':
      return { lightStroke: details, dark: body };
    case 'speaker':
      return { light: body, dark: [ink, details[0]] };
    case 'smart-speaker':
    case 'volume':
    case 'mute':
      return { light: body, darkStroke: details };
    case 'equalizer':
      return { lightStroke: [body, details[3]], darkStroke: details.slice(0, 3) };
    case 'voice-wave':
      return { lightStroke: [details[0], details[2]], darkStroke: [body, details[1], details[3]] };
    case 'radio':
      return { light: body, dark: details[3], darkStroke: details.slice(0, 3) };
    case 'podcast':
      return { lightStroke: [body, details[0]], dark: [ink, details[1]] };
    case 'vinyl':
      return { light: body, dark: details[0], darkStroke: details.slice(1) };
    case 'cassette':
      return { light: body, dark: [details[0] + ink, details[1] + 'Z'] };
    case 'voice-ai':
      return { lightStroke: details, dark: body };
  }
}

export default function media(item) {
  switch (item.group) {
    case 'users':
    case 'communication':
    case 'emoji':
      return people(item);
    case 'files':
      return files(item);
    case 'weather':
      return weather(item);
    case 'maps':
      return maps(item);
    case 'photography':
      return photography(item);
    case 'media':
      return playback(item);
    case 'audio':
      return audio(item);
  }
}
