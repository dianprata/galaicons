import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

// The exposed corner of the panel can sit well inside the icon's overall bounds.
// Reference the outer edge, including the default 0.9 units around the centerline.
const corners = [
  // Icon, x, y, outside radius, horizontal direction.
  ['cinema-seats', 3.1, 3.1, 4.315, -1],
  ['arcade-machine', 4.1, 1.6, 2.181, -1],
  ['repository', 19.9, 2.1, 1.8, 1],
  ['transform', 2.1, 2.1, 2.65, -1],
  ['external-link', 2.2, 4.5, 6.044, -1],
  ['bring-to-front', 22.25, 8, 5, 1],
  ...['trash', 'trash-clock', 'trash-empty', 'trash-restore', 'trash-x']
    .map(id => [id, 7.6, 1.85, 3.034, -1]),
];
const scale = 32;
const size = 24 * scale;

async function coverage(id, style, strokeWidth) {
  const svg = getIcon(id, style, { size, strokeWidth }).replace('opacity=".4"', 'opacity="1"');
  const alpha = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
  return (x, y) => alpha[Math.floor(y * scale) * size + Math.floor(x * scale)] >= 128;
}

test('Control panels and handles preserve their larger visible corner at each pen weight', async () => {
  for (const [id, x, y, radius, direction] of corners) {
    for (const style of styles) {
      for (const width of style === 'outline' ? [.5, 1.8, 3] : [1.8]) {
        const covered = await coverage(id, style, width);
        const edge = radius + (width - 1.8) / 2;
        for (const angle of [Math.PI / 6, Math.PI / 4, Math.PI / 3]) {
          for (const offset of [-.08, .08]) {
            const px = x + direction * ((edge + offset) * Math.cos(angle) - radius);
            const py = y + radius - (edge + offset) * Math.sin(angle);
            assert.equal(covered(px, py), offset < 0, `${id} ${style} at ${width}, ${px},${py}`);
          }
        }
      }
    }
  }
});

test('Chat-off keeps the upper bubble curve across the diagonal cut', async () => {
  for (const style of styles) {
    const covered = await coverage('chat-off', style, 1.8);
    // The cubic tangent nearest the top right sits halfway across the exposed curve.
    assert.ok(!covered(20.05, 4.53), style);
    assert.ok(covered(19.9, 4.72), style);
  }
});

test('Megaphone-off keeps the lower horn attached and both cuts parallel to the slash', async () => {
  for (const style of ['solid', 'two-tone']) {
    const covered = await coverage('megaphone-off', style, 1.8);
    for (const [side, xs] of [[1, [5, 8, 11]], [-1, [12, 15, 17]]]) {
      for (const x of xs) {
        assert.ok(!covered(x, x + side * 3.4), style + ' gap at ' + x);
        assert.ok(covered(x, x + side * 3.6), style + ' horn at ' + x);
      }
    }
    // Follow the lower lip from the barrel across the top of the handle.
    for (let x = 8; x <= 11.5; x += .25) {
      assert.ok(covered(x, x + 4.25), style + ' join at ' + x);
    }
  }
});

test('Graphics card keeps the bracket and connector aligned and both fan centers clear', async () => {
  for (const style of styles) {
    const covered = await coverage('graphics-card', style, 1.8);
    for (const [x, y] of [[2.5, 3.5], [4.5, 20.5], [5.5, 6], [5.5, 17], [22.25, 11.5],
      [9, 18.5], [16, 18.5], [12.5, 20]]) {
      assert.ok(covered(x, y), `${style} at ${x},${y}`);
    }
    assert.ok(!covered(12.5, 18.5), style + ' connector opening');

    for (const x of [9.5, 16.5]) {
      assert.ok(!covered(x, 11.5), style + ' fan center at ' + x);
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        for (const radius of [1, 1.25, 2.75, 3]) {
          const ink = style === 'outline' ? radius > 1.125 && radius < 2.875 : radius > 2.875;
          assert.equal(covered(x + dx * radius, 11.5 + dy * radius), ink,
            `${style} fan at ${x}, radius ${radius}`);
        }
      }
    }
  }
});

test('Two-tone graphics card connector starts flush with the bottom of the panel', async () => {
  const svg = getIcon('graphics-card', 'two-tone', { size });
  const alpha = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
  const ink = (x, y) => alpha[Math.floor(y * scale) * size + Math.floor(x * scale)];
  for (const x of [8.25, 9, 9.75, 15.25, 16, 16.75]) {
    assert.equal(ink(x, 17.8), 102, '40% panel at ' + x);
    assert.equal(ink(x, 18), 255, 'opaque connector at ' + x);
  }
  assert.equal(ink(12.5, 18), 0, 'open space between the connector legs');
});
