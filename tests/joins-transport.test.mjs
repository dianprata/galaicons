import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

const scale = 20;
const size = 24 * scale;
const fills = ['solid', 'two-tone'];

async function render(id, style) {
  const svg = getIcon(id, style, { size });
  const pixels = await sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
  return (x, y) => pixels[Math.floor(y * scale) * size + Math.floor(x * scale)];
}

test('The mercury is centered in each thermometer and the stem joins the bulb', async () => {
  for (const id of ['thermometer', 'temperature-high', 'temperature-low']) {
    for (const style of fills) {
      const pixel = await render(id, style);
      const label = id + ' ' + style;
      const stem = id !== 'temperature-low';
      for (const y of stem ? [10, 16.5] : [16.5]) {
        // Scan only the bulb or column, excluding arrows and tick marks.
        const row = Array.from({ length: 15 * scale }, (_, i) => pixel(i / scale, y));
        const edge = a => a >= (style === 'solid' ? 128 : 51);
        const left = row.findIndex(edge), right = row.findLastIndex(edge);
        const interior = row.slice(left, right + 1);
        const mark = a => style === 'solid' ? a < 128 : a > 178;
        assert.ok(interior.some(mark), label);
        assert.ok(Math.abs(interior.findIndex(mark) + interior.findLastIndex(mark) + 1 - interior.length) <= 1, label);
      }
      if (id === 'thermometer') assert.equal(pixel(9.5, 14.4), style === 'solid' ? 0 : 255, label);
    }
  }
});

test('Vehicle windows, posts and mirrors end at the intended edges', async () => {
  // Sample inside and outside each join. 102 is the unobscured 40% backing.
  for (const [id, style, points] of [
    ['bus', 'two-tone', [[9, 3.15, 0], [15, 3.15, 0], [9, 7, 102], [6, 7, 255], [1.7, 11.5, 0], [21.7, 11, 0], [21.7, 12, 102]]],
    ['helicopter', 'two-tone', [[15.1, 7.2, 102], [17, 10, 255], [21.35, 11.9, 0]]],
    ['traffic-barrier', 'two-tone', [[6, 7.1, 102], [18, 14, 102], [9, 9, 255], [21.6, 6.95, 0]]],
    ['car', 'solid', [[2.7, 8.4, 255], [21.3, 8.4, 255]]],
    ['cloud-share', 'outline', [[16.5, 9.5, 0], [14.5, 10.5, 255]]],
    ['keep-dry', 'outline', [[19.15, 5.5, 0], [20.5, 3.5, 255]]],
  ]) {
    const pixel = await render(id, style);
    for (const [x, y, expected] of points) assert.equal(pixel(x, y), expected, id + ' at ' + x + ', ' + y);
  }
});

test('Wheel centers stay round, waves and arrows stay separate, and the snail shell meets the body', async () => {
  for (const style of fills) {
    const scooter = await render('delivery-scooter', style);
    for (const x of [5.5, 18.5]) {
      assert.equal(scooter(x, 17.6), 0, style);
      assert.equal(scooter(x, 17), 255, style);
    }
    const ship = await render('ship', style);
    for (const x of [5.5, 18.5]) assert.equal(ship(x, 18.5), 0, style);
    const transfer = await render('international-transfer', style);
    assert.equal(transfer(16.5, 15.2), 0, style);
    const snail = await render('snail', style);
    for (const [x, y] of [[14, 16.25], [14.5, 15.65]]) assert.ok(snail(x, y) >= 102, style);
  }
});

test('Cloud-moon uses one four-point star and Glacier paints the original ice facets', () => {
  const paths = (id, style) => [...getIcon(id, style).matchAll(/ d="([^"]+)"/g)].map(m => m[1]);
  const star = paths('cloud-moon', 'solid').at(-1);
  for (const style of styles) assert.ok(paths('cloud-moon', style).some(d => d.endsWith(star)), style);
  const [slabs, ridge, wave] = paths('glacier', 'two-tone');
  assert.deepEqual([ridge + slabs, wave], paths('glacier', 'solid'));
});
