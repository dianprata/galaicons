import { styles } from './styles.mjs';

export const strokeRange = { min: 0.5, max: 3, step: 0.1, initial: 1.8 };

export function renderIcon(item, style, size, color, { strokeWidth = strokeRange.initial, opacity = 1 } = {}) {
  function paths(data, attributes) {
    return (Array.isArray(data) ? data : [data]).filter(Boolean)
      .map(d => '<path '+attributes+' d="'+d+'"/>').join('');
  }
  const fill = 'fill="'+color+'" fill-rule="evenodd"';
  const stroke = 'fill="none" stroke="'+color+'" stroke-width="'+strokeWidth+'" stroke-linejoin="round" stroke-linecap="round"';
  let artwork;
  if (style === 'two-tone') {
    const { light, lightStroke, dark, darkStroke } = item.layers;
    // Composite once so meeting lines and overlapping fills stay at 40%.
    const secondary = paths(light, fill) + paths(lightStroke, stroke);
    const primary = paths(dark, fill) + paths(darkStroke, stroke);
    artwork = '<g opacity=".4">' + secondary + '</g>' + primary;
  } else {
    artwork = style === 'solid' ? paths(item.solid, fill) :
      paths(item.outline, stroke) + paths(item.ink, fill);
  }
  // Apply opacity once to the composite. Two-tone keeps its relative shading.
  const alpha = opacity === 1 ? '' : ' opacity="' + opacity + '"';
  return '<svg xmlns="http://www.w3.org/2000/svg" width="'+size+'" height="'+size+'" viewBox="0 0 24 24"'+alpha+'>'+artwork+'</svg>';
}

export function createRenderer(items) {
  const byName = new Map(items.map(item => [item.id, item]));
  return function getIcon(id, style='outline', {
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
    return renderIcon(byName.get(id), style, size, color, { strokeWidth, opacity });
  };
}
