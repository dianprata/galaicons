import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon } from '../src/index.mjs';

const scale = 32;
const size = 24 * scale;
async function coverage(svg) {
  const pixels = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
  return (x, y) => pixels[Math.floor(y * scale) * size + Math.floor(x * scale)];
}

test('Two-tone feet and supports meet their panels without projecting into them', async () => {
  // Sample both sides of each joint. Curved panels have a different contact
  // height at the center of the foot than at the middle of the panel.
  for (const [id, x, joint] of [
    ['dresser', 7.75, 19], ['microwave', 5, 19.933], ['school-desk', 4.5, 12.5],
    ['online-class', 12, 18.5], ['science-fair', 8.325, 17.9], ['tuning-fork', 12, 16.5],
    ['wardrobe', 6, 20.058], ['refrigerator', 7.5, 20.617],
  ]) {
    const alpha = await coverage(getIcon(id, 'two-tone', { size }));
    for (const foot of new Set([x, 24 - x])) {
      assert.equal(alpha(foot, joint - .15), 102, id + ' panel');
      assert.equal(alpha(foot, joint + .15), 255, id + ' support');
      for (let i = -4; i <= 4; i++) assert.ok(alpha(foot, joint + i / scale) >= 96, id + ' gap');
    }
  }
});

test('Two-tone stripes follow the surface all the way to its edges', async () => {
  // Restrict the comparison to the marked surface, excluding posts, lids and feet.
  for (const [id, left, top, right, bottom, tips] of [
    ['gate', 5, 3, 19, 10, [[7, 6.1], [12, 4.75], [17, 6.1]]],
    ['surfboard', 2, 1, 23, 22, [[3.5, 19.6], [21.6, 2.5], [4.4, 13.75], [20.4, 10.2]]],
    ['drink', 3, 11, 21, 15, [[5.1, 12.9], [18.9, 12.9]]],
    ['refrigerator', 2, 8, 22, 11, [[4.5, 10], [19.5, 10]]],
    ['yoga-mat', 4, 3, 8, 21, [[6, 5.25], [6, 18.75]]],
  ]) {
    const svg = getIcon(id, 'two-tone', { size });
    const [light] = svg.split('</g>');
    const surface = await coverage(light.replace('opacity=".4"', 'opacity="1"') + '</g></svg>');
    const alpha = await coverage(svg);
    for (const [x, y] of tips) assert.equal(alpha(x, y), 255, id + ' missing stripe');
    for (let y = top; y < bottom; y += 1 / scale) {
      for (let x = left; x < right; x += 1 / scale) {
        if (alpha(x, y) >= 192 && surface(x, y) < 64) assert.fail(id + ' protrusion at ' + x + ', ' + y);
      }
    }
  }
});

test('Orange segments have a flat top and a visible gap inside the rind', async () => {
  for (const style of ['solid', 'two-tone']) {
    const alpha = await coverage(getIcon('orange-slice', style, { size }));
    for (const x of [10, 12, 14]) {
      assert.equal(alpha(x, 10.8), 0, style + ' protrusion');
      assert.ok(alpha(x, 11.25) >= 102, style + ' rim');
      assert.equal(alpha(x, 14), x === 12 ? 0 : 255, style + ' divider');
      assert.equal(alpha(x, 17.5), 0, style + ' inner arc');
    }
    for (const width of [16, 20, 24]) {
      const svg = getIcon('orange-slice', style, { size: width });
      const pixels = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
      const center = Math.floor(14 * width / 24) * width + width / 2;
      assert.ok(pixels[center - 2] - pixels[center - 1] > 100 && pixels[center + 1] - pixels[center] > 100,
        style + ' segment contrast at ' + width);
    }
  }
});

test('Two-tone syringe graduations sit on a continuous barrel', async () => {
  const alpha = await coverage(getIcon('syringe', 'two-tone', { size }));
  for (const [x, y] of [[8.2, 12.55], [10.75, 10.35]]) assert.equal(alpha(x, y), 255);
  for (let x = 5.25; x <= 9.75; x += .125) {
    for (let sum = 16.5; sum <= 21; sum += .125) assert.ok(alpha(x, sum - x) >= 102, 'gap at ' + x + ', ' + (sum - x));
  }
});
