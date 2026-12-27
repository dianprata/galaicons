import core from './sets/core.mjs';
import move from './sets/move.mjs';
import people from './sets/people.mjs';
import media from './sets/media.mjs';
import transport from './sets/transport.mjs';
import food from './sets/food.mjs';
import education from './sets/education.mjs';
import weather from './sets/weather.mjs';
import developer from './sets/developer.mjs';
import ai from './sets/ai.mjs';
import health from './sets/health.mjs';
import finance from './sets/finance.mjs';
import property from './sets/property.mjs';
import sports from './sets/sports.mjs';
import nature from './sets/nature.mjs';
import design from './sets/design.mjs';
import controls from './sets/controls.mjs';
import studio from './sets/studio.mjs';
import world from './sets/world.mjs';
import life from './sets/life.mjs';

export const styles = ['outline', 'solid', 'two-tone'];
export const categories = {
  general: ['General', 'home'],
  actions: ['Actions', 'edit'],
  navigation: ['Navigation', 'compass'],
  social: ['Chat & social', 'chat'],
  files: ['Files', 'folder'],
  media: ['Media', 'image'],
  commerce: ['Business', 'shopping-bag'],
  system: ['System', 'monitor'],
  transport: ['Transport', 'car'],
  food: ['Food & drink', 'coffee'],
  education: ['Education', 'graduation-cap'],
  weather: ['Weather', 'cloud-sun'],
  developer: ['Developer', 'code'],
  ai: ['AI & tech', 'robot'],
  health: ['Health', 'heartbeat'],
  finance: ['Finance', 'investment'],
  property: ['Home & living', 'building'],
  sports: ['Sports', 'football'],
  nature: ['Nature', 'leaf'],
  design: ['Design', 'pen-tool'],
};
const groupOrder = Object.keys(categories);
export const icons = [
  core, move, people, media, transport, food, education, weather,
  developer, ai, health, finance, property, sports, nature, design,
  controls, studio, world, life,
]
  .flat()
  .sort((a, b) => groupOrder.indexOf(a.group) - groupOrder.indexOf(b.group));
export const names = icons.map(i => i.id);
const byName = new Map(icons.map(i => [i.id, i]));

export const strokeRange = { min: 0.5, max: 3, step: 0.1, initial: 1.8 };

export function drawIcon(item, style, size, color, { strokeWidth = strokeRange.initial, opacity = 1 } = {}) {
  function paths(data, attributes) {
    return (Array.isArray(data) ? data : [data]).filter(Boolean)
      .map(d => '<path '+attributes+' d="'+d+'"/>').join('');
  }
  const fill = 'fill="'+color+'" fill-rule="evenodd"';
  const stroke = 'fill="none" stroke="'+color+'" stroke-width="'+strokeWidth+'" stroke-linejoin="round" stroke-linecap="round"';
  const artwork = style === 'solid' ? paths(item.solid, fill) :
    (style === 'two-tone' ? paths(item.tone, fill+' fill-opacity=".22"') : '') +
    paths(item.outline, stroke) + paths(item.ink, fill);
  // Apply opacity once to the composite. Two-tone keeps its relative shading.
  const alpha = opacity === 1 ? '' : ' opacity="' + opacity + '"';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24"'+alpha+'>'+artwork+'</svg>';
}

export function getIcon(id, style='outline', {
  size=24, color='currentColor', strokeWidth=strokeRange.initial, opacity=1,
}={}) {
  if (!byName.has(id)) throw new RangeError('Unknown icon: '+id);
  if (!styles.includes(style)) throw new RangeError('Unknown style: '+style);
  if (!Number.isInteger(size) || size<1 || size>4096) throw new RangeError('Expected size from 1 to 4096');
  if (typeof color!=='string' || !/^(?:currentColor|#(?:[a-f0-9]{3}|[a-f0-9]{6}))$/i.test(color)) throw new RangeError('Expected a hex color or currentColor');
  if (!Number.isFinite(strokeWidth) || strokeWidth < strokeRange.min || strokeWidth > strokeRange.max)
    throw new RangeError('Stroke width must be between ' + strokeRange.min + ' and ' + strokeRange.max);
  if (!Number.isFinite(opacity) || opacity < 0 || opacity > 1)
    throw new RangeError('Opacity must be between 0 and 1');
  return drawIcon(byName.get(id),style,size,color,{strokeWidth, opacity});
}
