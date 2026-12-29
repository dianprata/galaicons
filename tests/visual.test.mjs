import assert from 'node:assert/strict';
import { hash } from 'node:crypto';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, names, styles, strokeRange } from '../src/index.mjs';

// Render with a transparent gutter to catch strokes that the 24-unit viewBox would clip.
const scale = 4;
const pad = 2 * scale;
const size = 24 * scale + 2 * pad;

async function raster(id, style, strokeWidth) {
  const svg = getIcon(id, style, { size, strokeWidth })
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
