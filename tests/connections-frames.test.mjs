import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon } from '../src/index.mjs';

const scale = 24;
const size = 24 * scale;
async function sample(id, style = 'two-tone') {
  const svg = getIcon(id, style, { size });
  const alpha = await sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
  return (x, y) => alpha[Math.floor(y * scale) * size + Math.floor(x * scale)];
}

// Probe both sides of each contact, including its mirror across the vertical axis.
async function joint(id, x, y, above, below) {
  const pixel = await sample(id);
  for (const px of new Set([x, 24 - x])) {
    assert.equal(pixel(px, y - .125), above, id + ' above ' + px);
    assert.equal(pixel(px, y + .125), below, id + ' below ' + px);
    for (let i = -2; i <= 2; i++) assert.ok(pixel(px, y + i / scale) >= 95, id + ' gap');
  }
}

test('Handles, hangers and wheels end at the edge of each case', async () => {
  for (const [id, x, y] of [
    ['briefcase', 8.5, 5.6], ['briefcase-check', 8.5, 5.5], ['briefcase-lock', 8.5, 5.5],
    ['briefcase-plus', 8.5, 5.5], ['briefcase-search', 8.5, 5.5], ['business-trip', 8.5, 6.25],
    ['suitcase', 9, 6], ['suitcase-check', 9, 5.5], ['departure-board', 7.5, 5.75],
    ['cash-register', 12, 8.5],
  ]) await joint(id, x, y, 255, 102);
  await joint('suitcase', 7.25, 19.493, 102, 255);
  await joint('suitcase-check', 7.25, 19.757, 102, 255);
});

test('Monitor stands and TV feet follow the lower curve of the screen', async () => {
  for (const id of ['monitor-chart', 'monitor-check', 'monitor-code', 'monitor-play', 'monitor-split', 'screen-share']) {
    await joint(id, 12, 18.125, 102, 255);
    const pixel = await sample(id);
    assert.equal(pixel(7.75, 21), 255, id);
    assert.equal(pixel(16.25, 21), 255, id);
  }
  await joint('presentation', 12, 16, 102, 255);
  await joint('smart-tv', 6.75, 17.684, 102, 255);
  await joint('smart-tv', 8.75, 17.956, 102, 255);
});

test('Cables, pins and antennas meet the casing without protruding', async () => {
  await joint('plug', 8.25, 6.985, 255, 102);
  await joint('plug', 9.75, 7.235, 255, 102);
  await joint('plug', 12, 18.625, 102, 255);
  await joint('usb-c', 10.25, 17.75, 255, 102);
  await joint('wifi-router', 4.25, 11.083, 255, 102);
  await joint('wifi-router', 5.75, 10.752, 255, 102);
});

test('The airplane nose has no secondary rim and the softbox panel is vertically centered', async () => {
  const nose = await sample('airplane-mode');
  assert.equal(nose(12, 2), 255);
  assert.equal(nose(12, 1.5), 0);
  await joint('softbox', 12, 16.242, 102, 255);
  for (const style of ['solid', 'two-tone']) {
    const pixel = await sample('softbox', style);
    const frame = style === 'solid' ? 255 : 102;
    const panel = style === 'solid' ? 0 : 255;
    for (const sign of [-1, 1]) {
      assert.equal(pixel(12, 8.921 + sign * 4), panel, style);
      assert.equal(pixel(12, 8.921 + sign * 4.3), frame, style);
    }
  }
});
