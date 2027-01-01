import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

async function sample(id, style, strokeWidth = 1.8, size = 384) {
  const svg = getIcon(id, style, { size, strokeWidth });
  const data = await sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
  const at = n => Math.floor(n * size / 24);
  return (x, y) => data[at(y) * size + at(x)];
}

test('Swipe arrows reach the contact edge without entering the ring or its shading', async () => {
  for (const [dir, dx, dy] of [['left', -1, 0], ['right', 1, 0], ['up', 0, -1], ['down', 0, 1]]) {
    const id = 'swipe-' + dir;
    const axis = (read, d) => read(12 + dx * (d - 6), 12 + dy * (d - 6));
    for (const width of [0.5, 1.8, 3]) {
      const outline = await sample(id, 'outline', width);
      assert.equal(axis(outline, 3 - width / 2), 0, id);
      assert.equal(axis(outline, 3.25), 255, id);
    }
    const shaded = await sample(id, 'two-tone');
    assert.equal(axis(shaded, 3.75), 102, id);
    assert.equal(axis(shaded, 4.25), 255, id);
  }
});

test('Calendar week has four distinct bars at small sizes', async () => {
  for (const size of [16, 20, 24]) {
    for (const style of styles) {
      const read = await sample('calendar-week', style, 1.8, size);
      let bars = 0, inside = false;
      for (let x = 0; x < size; x++) {
        const center = (x + .5) * 24 / size;
        if (center < 5 || center > 19) continue;
        const a = read(center, 16.25);
        const mark = style === 'solid' ? a < 128 : a >= (style === 'two-tone' ? 179 : 128);
        if (mark && !inside) bars++;
        inside = mark;
      }
      assert.equal(bars, 4, style + ' at ' + size);
    }
  }
});

test('User off keeps both sides clear along the diagonal from head to shoulder', async () => {
  for (const style of ['solid', 'two-tone']) {
    const read = await sample('user-off', style);
    for (let x = 4; x <= 19; x += .125) {
      for (const offset of [-2.75, 2.75]) assert.equal(read(x, x + offset), 0, style);
    }
    const fill = style === 'solid' ? 255 : 102;
    for (const [x, y] of [[12, 6], [7.25, 12], [9, 18]]) assert.equal(read(x, y), fill, style);
  }
});

test('Small marks, cutouts and joins survive changes in paint and stroke', async () => {
  // Sample interiors on the 24-unit grid, away from antialiased edges.
  for (const [id, style, points] of [
    ['key-round', 'two-tone', [[7.25, 12, 0], [12, 12, 102], [14, 12, 255]]],
    ['timer', 'two-tone', [[3.5, 8.5, 102], [5.5, 5.5, 102], [8.5, 3.5, 102], [8, 8, 0]]],
    ['log-in', 'solid', [[11, 6.75, 0], [11, 17.25, 0], [12, 8, 255], [12, 16, 255]]],
    ['paste', 'solid', [[12, 8.25, 255], [14, 8.25, 255], [12, 7.25, 0]]],
    ['paste', 'two-tone', [[12, 8.25, 102], [14, 8.25, 102], [12, 7.25, 0]]],
    ['megaphone-plus', 'outline', [[16.2, 11, 0]]],
    ['megaphone-plus', 'solid', [[16.5, 11, 0]]],
    ['division', 'outline', [[12, 12, 255]]],
    ['text-highlight', 'outline', [[12, 20, 255]]],
    ...styles.map(style => ['double-tap', style, [[3.25, 7.5, 0], [17, 7.5, 0]]]),
  ]) {
    for (const width of [0.5, 1.8, 3]) {
      const read = await sample(id, style, width);
      for (const [x, y, alpha] of points) assert.equal(read(x, y), alpha, [id, style, width, x, y].join(' '));
    }
  }
});
