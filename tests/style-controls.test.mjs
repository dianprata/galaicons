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
