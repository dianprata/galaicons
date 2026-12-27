import { strokeRange } from '../index.mjs';

export const SETTINGS_KEY = 'galaicons.customizer.v1';
export const sizes = [16, 20, 24, 32, 48, 64, 96];
export const defaultColor = '#172b26';
export const defaults = Object.freeze({
  size: 24,
  color: 'currentColor',
  strokeWidth: strokeRange.initial,
  opacity: 1,
});

/** @typedef {{size: number, color: string, strokeWidth: number, opacity: number}} IconSettings */

/** @param {IconSettings} a @param {IconSettings} b */
export function sameSettings(a, b) {
  return (
    a.size === b.size &&
    a.color === b.color &&
    a.strokeWidth === b.strokeWidth &&
    a.opacity === b.opacity
  );
}

/**
 * Accept only values the controls can produce. Never pass untrusted CSS from storage to the grid.
 * @param {string | null} raw
 * @returns {IconSettings}
 */
export function readSettings(raw) {
  if (!raw) return defaults;
  let data;
  try {
    data = JSON.parse(raw);
  } catch {
    return defaults;
  }
  const { size, color, strokeWidth, opacity } = data ?? {};
  return {
    size: sizes.includes(size) ? size : defaults.size,
    color:
      typeof color === 'string' && /^#[a-f\d]{6}$/i.test(color)
        ? color.toLowerCase()
        : defaults.color,
    strokeWidth:
      Number.isFinite(strokeWidth) &&
      strokeWidth >= strokeRange.min &&
      strokeWidth <= strokeRange.max &&
      Number(strokeWidth.toFixed(1)) === strokeWidth
        ? strokeWidth
        : defaults.strokeWidth,
    opacity:
      Number.isFinite(opacity) &&
      opacity >= 0 &&
      opacity <= 1 &&
      Number(opacity.toFixed(2)) === opacity
        ? opacity
        : defaults.opacity,
  };
}

/** The individual color picker needs a concrete HEX color, even with automatic grid colors.
 * @param {IconSettings} settings
 */
export function previewSettings(settings) {
  return { ...settings, color: settings.color === defaults.color ? defaultColor : settings.color };
}

/** Relative luminance for deciding when a custom color needs a contrasting canvas.
 * @param {string} hex
 */
export function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const n = Number.parseInt(hex.slice(start, start + 2), 16) / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
