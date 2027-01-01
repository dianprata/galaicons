import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

// Sample on both sides of a joint in 24-unit coordinates, away from antialiased edges.
async function check(id, style, samples) {
  const scale = 16, size = 24 * scale;
  const svg = getIcon(id, style, { size });
  const alpha = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
  for (const [x, y, expected] of samples) {
    const i = Math.floor(y * scale) * size + Math.floor(x * scale);
    assert.equal(alpha[i], expected, id + ' ' + style + ' at ' + x + ', ' + y);
  }
}

test('Two-tone mounts, handles and cables meet the housing without protruding into it', async () => {
  for (const [id, samples] of [
    ['audio-jack', [[12, 9, 255], [12, 10, 102], [12, 13, 0], [12, 18.5, 102], [12, 19, 255]]],
    ['boombox', [[6.5, 5.75, 255], [6.5, 6.25, 102], [17.5, 5.75, 255], [17.5, 6.25, 102]]],
    ['microphone-stand', [[12, 17.25, 102], [12, 17.75, 255]]],
    ['projector', [[6.5, 18.75, 102], [6.5, 19.25, 255], [17.5, 18.75, 102], [17.5, 19.25, 255]]],
    ['ring-light', [[10, 16.5, 255], [12, 16.5, 255], [12, 18, 102]]],
    ['camera-bag', [[12, 11.75, 102], [12, 13.625, 255], [12, 15, 255]]],
  ]) await check(id, 'two-tone', samples);

  // The hood meets the arm along a slope, higher on the left.
  await check('security-camera', 'solid', [[9, 12.625, 255], [11, 13.3125, 255]]);
  await check('security-camera', 'two-tone', [[9, 12.25, 102], [9, 12.75, 255], [11, 13, 102], [11, 13.5, 255]]);
});

test('The spacebar curves, the landscape rises and the three circuit traces end in round pads', async () => {
  await check('keyboard', 'solid', [[8.5, 15.25, 0], [12, 15, 255], [12, 16.5, 0], [15.5, 15.25, 0]]);
  await check('image-collage', 'solid', [[4.25, 14, 0], [6.75, 11.75, 0], [6.75, 14, 255], [9.25, 14, 0]]);
  await check('circuit-board', 'solid', [[15, 9.5, 0], [8.5, 15, 0], [15.5, 14, 0]]);
});

test('The oximeter slot crosses both inks and the pencil cap stays separate', async () => {
  await check('pulse-oximeter', 'two-tone', [[17.25, 9.5, 0], [17.25, 13, 0], [9, 16, 102]]);
  await check('save-as', 'two-tone', [[16.75, 16.25, 255], [17.75, 15.25, 0], [18.75, 14.25, 255]]);
});

test('Media controls have a complete B, a separate play button and clear space around the podcast head', async () => {
  for (const style of styles) {
    await check('playback-loop-ab', style, [[15.25, 15, 255], [16.5, 13.5, 0], [16.5, 10.5, 0]]);
    await check('watch-history', style, [[8.5, 7.75, 0], [12.25, 9, 255]]);
    await check('podcast', style, [[12, 6, 0], [12, 8.75, 255], [12, 11.25, 0]]);
  }
});
