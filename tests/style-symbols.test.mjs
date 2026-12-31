import test from 'node:test';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

// Isolate the interior marks so a matching frame cannot mask a size change.
// The heart narrows below the pulse, hence the two overlapping sample areas.
const regions = [
  ['folder-key folder-tree folder-image folder-cloud folder-sync folder-move folder-music', [6.5, 12.75, 17.5, 19.25]],
  ['file-download file-upload', [7.5, 10.75, 16.5, 19.25]],
  ['lock-check', [7.25, 11.5, 16.75, 19.25]],
  ['battery-charging', [6, 7.75, 15.25, 16.25]],
  ['browser-lock', [7, 9.75, 17, 19.5]],
  ['laptop-lock', [7.5, 5.5, 16.5, 13.5]],
  ['mobile-banking', [7, 5, 17, 10.75], [8.5, 11, 15.5, 16], [7.5, 16.5, 16.5, 19.25]],
  ['token', [7, 7, 17, 17]],
  ['heartbeat', [5.25, 10.75, 18.75, 13.25], [8.5, 7.5, 15.5, 16.25]],
];

const scale = 20;
const size = 24 * scale;

async function renderAlpha(id, style, strokeWidth) {
  const svg = getIcon(id, style, { size, strokeWidth });
  return sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
}

// Solid uses negative space. Two-tone folders reveal the 40% backing.
function isMark(id, style) {
  if (style === 'solid') return alpha => alpha < 128;
  if (style === 'outline') return alpha => alpha >= 128;
  if (id.startsWith('folder-')) return alpha => alpha >= 51 && alpha < 179;
  return alpha => alpha >= 179;
}

async function bounds(id, style, areas) {
  const pixels = await renderAlpha(id, style);
  const visible = isMark(id, style);
  const box = [size, size, 0, 0];
  for (const area of areas) {
    const [left, top, right, bottom] = area.map(x => x * scale);
    for (let y = top; y < bottom; y++) {
      for (let x = left; x < right; x++) {
        if (!visible(pixels[y * size + x])) continue;
        box[0] = Math.min(box[0], x);
        box[1] = Math.min(box[1], y);
        box[2] = Math.max(box[2], x + 1);
        box[3] = Math.max(box[3], y + 1);
      }
    }
  }
  assert.ok(box[2] > box[0] && box[3] > box[1], id + ' ' + style);
  return box;
}

test('Interior symbols keep the same dimensions and placement across the three styles', async () => {
  for (const [ids, ...areas] of regions) {
    for (const id of ids.split(' ')) {
      const [outline, solid, tone] = await Promise.all(styles.map(style => bounds(id, style, areas)));
      for (const box of [solid, tone]) {
        assert.ok(box.every((n, i) => Math.abs(n - outline[i]) <= scale * .1), id + ' ' + box + ' vs ' + outline);
      }
    }
  }
});

test('Car-key centers the blade at both the shoulder and tip while retaining the right notch', async () => {
  for (const style of ['solid', 'two-tone']) {
    const alpha = await renderAlpha('car-key', style);
    const row = y => alpha.subarray(y * scale * size, (y * scale + 1) * size);
    const visible = value => value >= (style === 'solid' ? 128 : 51);
    for (const y of [5, 14.25, 15, 20.5, 22.25]) {
      const line = row(y);
      const left = line.findIndex(visible);
      const right = line.findLastIndex(visible);
      assert.ok(left >= 0 && Math.abs(left + right + 1 - size) <= 2, style + ' center at y=' + y);
    }
    assert.ok(!visible(row(17.2)[14.75 * scale]) && visible(row(19)[14.75 * scale]), style + ' notch');
  }
});

test('Small padlocks stay separate from their frames and retain open shackles at maximum weight', async () => {
  for (const [id, above, arch, hole, body, below] of [
    ['laptop-lock', 5.75, 6.75, 8.5, 9.75, 13.25],
    ['browser-lock', 10.125, 11.25, 12.75, 14.5, 19.25],
  ]) {
    for (const style of styles) {
      const pixels = await renderAlpha(id, style, 3);
      const visible = isMark(id, style);
      const sample = y => visible(pixels[Math.floor(y * scale) * size + size / 2]);
      assert.deepEqual([above, arch, hole, body, below].map(sample), [false, true, false, true, false], id + ' ' + style);
    }
  }
});

test('The small Outline openings stay clear at the heaviest stroke', async () => {
  for (const [id, centers] of [
    ['store-pin', [[12, 8], [12, 11]]],
    ['grapes', [[5, 9.25], [12, 9.25], [19, 9.25], [8.5, 14.375], [15.5, 14.375], [12, 19.5]]],
  ]) {
    const alpha = await renderAlpha(id, 'outline', 3);
    for (const [x, y] of centers) {
      const center = Math.floor(y * scale) * size + Math.floor(x * scale);
      for (const offset of [-.4, 0, .4]) {
        assert.ok(alpha[center + Math.round(offset * scale)] < 128, id + ' ' + [x, y]);
      }
    }
  }
});
