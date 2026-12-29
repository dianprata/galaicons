import assert from 'node:assert/strict';
import { hash } from 'node:crypto';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, names, styles, strokeRange } from '../src/index.mjs';

// Render with a transparent gutter to catch strokes that the 24-unit viewBox would clip.
const scale = 4;
const pad = 2 * scale;
const size = 24 * scale + 2 * pad;

async function raster(id, style, strokeWidth, width = size) {
  const svg = getIcon(id, style, { size: width, strokeWidth })
    .replace('viewBox="0 0 24 24"', 'viewBox="-2 -2 28 28"');
  return sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
}

function checkGutter(alpha, label) {
  for (let row = 0; row < size; row++) {
    const start = row * size;
    const edge = row < pad || row >= size - pad;
    for (let i = 0; i < (edge ? size : pad); i++) {
      if (alpha[start + i] > 2 || alpha[start + size - i - 1] > 2) {
        assert.fail('Clipped artwork: ' + label);
      }
    }
  }
}

test('Rendered icons stay in bounds, keep both tones visible and have distinct artwork', async () => {
  const seen = new Map();
  for (let start = 0; start < names.length; start += 8) {
    await Promise.all(names.slice(start, start + 8).map(async (id) => {
      for (const style of styles) {
        const label = id + ' / ' + style;
        const alpha = await raster(id, style, strokeRange.initial);
        assert.equal(alpha.length, size * size);
        assert.ok(alpha.includes(255), 'Missing primary ink: ' + label);
        if (style === 'two-tone') assert.ok(alpha.includes(102), 'Missing 40% ink: ' + label);
        checkGutter(alpha, label);
        const key = hash('sha256', alpha);
        assert.ok(!seen.has(key), label + ' looks identical to ' + seen.get(key));
        seen.set(key, label);
        if (style !== 'solid') checkGutter(await raster(id, style, strokeRange.max), label);
      }
    }));
  }
});

test('Eye-off keeps both halves of the pupil and a clear gap along the slash', async () => {
  // At maximum stroke width the gap is only 0.2 units wide.
  const zoom = 16;
  const width = 28 * zoom;
  for (const style of styles) {
    const weights = style === 'solid' ? [strokeRange.initial] : [strokeRange.min, strokeRange.initial, strokeRange.max];
    for (const weight of weights) {
      const alpha = await raster('eye-off', style, weight, width);
      const coord = n => width / 2 + Math.floor(n * zoom);
      const pixel = (x, y) => alpha[coord(y) * width + coord(x)];
      const label = style + ' at ' + weight;
      const ink = style === 'two-tone' ? 102 : 255;
      assert.equal(pixel(0, 0), 255, label);
      for (const side of [-1, 1]) {
        assert.equal(pixel(side * 2.5, -side * 2.5), ink, label + ' pupil');
        assert.equal(pixel(0, -side * 6.35), ink, label + ' lid');
        // Scan parallel to the slash at perpendicular offsets in grid units.
        const distances = weight === strokeRange.initial ? [1, 1.6, 2.2] : [1.6];
        for (const distance of distances) {
          const offset = side * Math.round(distance * Math.SQRT2 * zoom);
          for (let x = coord(-9); x <= coord(9); x++) {
            assert.equal(alpha[(x + offset) * width + x], 0, label + ' gap');
          }
        }
      }
    }
  }
});

test('Small details survive overlapping fills in the exported artwork', async () => {
  // Sample the interiors of the shapes, away from antialiased edges.
  for (const [id, style, x, y, expected] of [
    ['avocado', 'solid', 15.25, 7, 0],
    ['photo-album', 'solid', 14, 10, 255],
    ['photo-album', 'solid', 14, 14, 0],
    ['chemistry-beaker', 'two-tone', 10, 17, 102],
    ['chemistry-beaker', 'two-tone', 12, 17, 255],
    ['chart-bullet', 'two-tone', 20, 19, 102],
  ]) {
    const alpha = await raster(id, style, strokeRange.initial);
    assert.equal(alpha[(pad + y * scale) * size + pad + x * scale], expected, id);
  }
});
