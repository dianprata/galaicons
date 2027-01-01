import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

function pixels(id, style, size, strokeWidth = 1.8) {
  const svg = getIcon(id, style, { size, strokeWidth });
  return sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
}

async function sample(id, style, strokeWidth) {
  const data = await pixels(id, style, 384, strokeWidth);
  return (x, y) => data[Math.floor(y * 16) * 384 + Math.floor(x * 16)];
}

test('Calendar badges, upload arrow and dataset stay distinct from similar icons at small sizes', async () => {
  for (const [id, peer, style] of [
    ['calendar-clock', 'calendar-pin', 'two-tone'],
    ['calendar-star', 'calendar-plus', 'two-tone'],
    ['folder-upload', 'folder-plus', 'outline'],
    ...styles.map(s => ['training-data', 'grid-compact', s]),
  ]) {
    for (const size of [16, 20, 24]) {
      const [a, b] = await Promise.all([id, peer].map(name => pixels(name, style, size)));
      const count = a.filter((v, i) => Math.abs(v - b[i]) >= 64).length;
      assert.ok(count >= 6, [id, style, size, count].join(' '));
    }
  }
});

test('Year view keeps four columns of three distinct months at small sizes', async () => {
  for (const style of styles) {
    for (const size of [16, 20, 24]) {
      const data = await pixels('calendar-year', style, size);
      const ink = a => style === 'solid' ? 255 - a : style === 'two-tone' ? (a - 102) / .6 : a;
      const read = (x, y) => ink(data[Math.floor(y * size / 24) * size + Math.floor(x * size / 24)]);
      for (const y of [12.75, 15.75, 18.5]) {
        for (const x of [6.5, 9.75, 14.25, 17.5]) {
          assert.ok(read(x, y) > 105, [style, size, x, y]);
          if (y < 18) assert.ok(read(x, y + 1.5) < 60, [style, size, x, y]);
        }
        for (const x of [8.125, 12, 15.875]) assert.ok(read(x, y) < 50, [style, size, x, y]);
      }
    }
  }
});

test('Sync arrows keep the inner wings clear of the opposite shaft', async () => {
  for (const [id, y, reach] of [['calendar-sync', 16.25, 2.625], ['file-sync', 15, 3.125],
    ['folder-sync', 16, 2.125], ['cloud-sync', 13.75, 2.875]]) {
    for (const style of id === 'cloud-sync' ? ['outline'] : styles) {
      const read = await sample(id, style);
      const background = style === 'outline' ? 0 : style === 'solid' || id === 'folder-sync' ? 255 : 102;
      for (const sign of [-1, 1]) {
        const x = 12 + sign * reach;
        assert.equal(read(x, y - sign * .5), background, id + ' ' + style);
        assert.notEqual(read(x, y + sign * 1.1), background, id + ' ' + style);
      }
    }
  }
});

test('Small counters and glints stay separated at both ends of the stroke range', async () => {
  for (const [id, points] of [
    ['file-pdf', [[5.75, 17.75, 0], [18.25, 12, 0]]],
    ['calendar-year', [[6.5, 19.4, 0], [17.5, 19.4, 0]]],
    ['cloud-link', [[7, 10.75, 0], [17, 10.75, 0]]],
    ['digital-clock', [[13.25, 12, 0], [15.5, 12, 0], [18, 12, 0]]],
    ['input-otp', [[6.2, 12, 0], [13.7, 12, 0], [21.2, 12, 0]]],
    ['otp', [[6, 10, 0], [13.5, 10, 0], [21, 10, 0], [19.5, 8.75, 255]]],
    ['shield-globe', [[9.25, 10.25, 0], [14.75, 12.75, 0]]],
    ['user-book', [[7.25, 16, 0], [7.25, 8, 0]]],
    ['red-eye', [[12, 12, 0], [13, 11, 255]]],
  ]) {
    for (const width of [.5, 1.8, 3]) {
      const read = await sample(id, 'outline', width);
      for (const [x, y, expected] of points) assert.equal(read(x, y), expected, [id, width, x, y].join(' '));
    }
  }
  const book = await sample('user-book', 'two-tone');
  for (const y of [8, 16]) assert.equal(book(7, y), 102);
});

test('PDF counters and passcode dots stay open on a 16 pixel grid', async () => {
  for (const style of styles) {
    const data = await pixels('file-pdf', style, 16);
    const ink = a => style === 'solid' ? 255 - a : style === 'two-tone' ? (a - 102) / .6 : a;
    const row = Array.from(data.subarray(9 * 16, 10 * 16), ink);
    for (const x of [5, 8]) assert.ok(row[x] < 75 && row[x-1] > 125 && row[x+1] > 125, style);
  }
  const boxes = await pixels('input-otp', 'solid', 16);
  for (const x of [3, 8, 13]) assert.ok(boxes[8 * 16 + x] < 120, 'input ' + x);
});
