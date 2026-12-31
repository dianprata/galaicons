import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon } from '../src/index.mjs';

// A point on the feature itself, independent of path order and nearby marks.
// The bell and shop are cutouts in Solid. Two-tone uses dark ink for those and the target ring.
const features = {
  ...Object.fromEntries(['upload', 'check', 'download', 'edit', 'location', 'plus', 'resize']
    .map(action => ['image-' + action, [3, 12]])),
  'plus-minus': [12, 8],
  'price-alert': [13, 10, 'cutout'],
  target: [7.5, 12, 'ring'],
  'store-pin': [12, 6.5, 'cutout'],
  coffee: [18, 9.5],
  'paint-bucket': [20, 16.5],
  'hearing-loop': [9, 2.5],
  'currency-convert': [9.5, 12],
};

const scale = 16;
const size = 24 * scale;

async function bounds(id, style, [x, y, kind]) {
  const svg = getIcon(id, style, { size });
  const alpha = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
  const cutout = style === 'solid' && kind === 'cutout';
  const threshold = style === 'two-tone' ? (kind ? 179 : 51) : 128;
  const mask = alpha.map(value => Number(cutout ? value < threshold : value >= threshold));
  const stack = [size * y * scale + x * scale];
  let l = size, t = size, r = 0, b = 0;
  while (stack.length) {
    const i = stack.pop();
    if (!mask[i]) continue;
    mask[i] = 0;
    const col = i % size, row = Math.floor(i / size);
    l = Math.min(l, col);
    t = Math.min(t, row);
    r = Math.max(r, col + 1);
    b = Math.max(b, row + 1);
    stack.push(i - 1, i + 1, i - size, i + size);
  }
  assert.ok(l < r && t < b && l > 0 && t > 0 && r < size && b < size, id + ' ' + style);
  return [l, t, r, b].map(value => value / scale);
}

test('frames, inset symbols and separate details keep their visible edges across styles', async () => {
  for (const [id, point] of Object.entries(features)) {
    const boxes = await Promise.all(['outline', 'solid', 'two-tone'].map(style => bounds(id, style, point)));
    for (let edge = 0; edge < 4; edge++) {
      const values = boxes.map(box => box[edge]);
      assert.ok(Math.max(...values) - Math.min(...values) <= 0.1875, id + ' ' + JSON.stringify(boxes));
    }
  }
});
