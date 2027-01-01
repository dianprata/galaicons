import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

async function sample(id, style, size = 480) {
  const svg = getIcon(id, style, { size });
  const data = await sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
  const at = n => Math.floor(n * size / 24);
  return (x, y) => data[at(y) * size + at(x)];
}

test('All progress tips align, and health capacity stays inside one bar', async () => {
  for (const style of styles) {
    const read = await sample('progress-bar', style);
    assert.equal(read(13.3, 12), 255, style);
    assert.equal(read(13.5, 12), style === 'two-tone' ? 102 : 0, style);
  }
  const health = await sample('health-bar', 'solid');
  for (const x of [14, 15, 16, 17, 18]) {
    assert.equal(health(x, 18.75), 0);
    for (const y of [16.5, 21]) assert.equal(health(x, y), 255);
  }
});

test('Laces and strings cross without islands in the Solid cutouts', async () => {
  for (const [id, surface, segments] of [
    ['american-football', [8, 10], [[9, 15, 15, 9], [9, 12, 12, 15], [12, 9, 15, 12]]],
    ['badminton-racket', [15, 6], [[12.75, 7, 17, 11.25], [17, 7, 12.75, 11.25]]],
  ]) {
    const read = await sample(id, 'solid');
    for (const [x1, y1, x2, y2] of segments) {
      for (let i = 0; i <= 20; i++) {
        assert.equal(read(x1 + (x2 - x1) * i / 20, y1 + (y2 - y1) * i / 20), 0, id);
      }
    }
    assert.equal(read(...surface), 255, id);
  }
});

test('Solid symbols retain the signal levels, round brows and separate diagonal marks', async () => {
  for (const [id, foreground, background] of [
    ['wifi', [[12, 3.8], [12, 9], [12, 14], [12, 19.25]], [[12, 6.5], [12, 11.5], [12, 16.6]]],
    ['face-angry', [[5.65, 7.2], [18.35, 7.2]], [[6.5, 8], [17.5, 8], [10.7, 10.2], [13.3, 10.2]]],
    ['rocket', [[4, 18], [6, 20.75]], [[5.7, 19], [6.7, 16.3]]],
    ['unlink', [[11, 17], [8.4, 21.5], [15.5, 2.25], [12.875, 5.25]], [[12, 12]]],
  ]) {
    const read = await sample(id, 'solid');
    for (const point of foreground) assert.equal(read(...point), 255, id);
    for (const point of background) assert.equal(read(...point), 0, id);
  }
});

test('Half moon, banknote and pretzel are distinguished by their internal contours', async () => {
  const moon = await sample('half-moon', 'two-tone');
  for (const y of [5, 12, 19]) {
    assert.equal(moon(11.9, y), 102);
    assert.equal(moon(12.1, y), 255);
  }
  for (const style of ['solid', 'two-tone']) {
    const note = await sample('money-counter', style);
    assert.equal(note(4, 3.25), 255);
    assert.equal(note(4, 2), 0);
    assert.equal(note(17, 1.75), 255);
    const twist = await sample('pretzel', style);
    for (const x of [8, 16]) assert.equal(twist(x, 13), style === 'solid' ? 0 : 255);
  }
});

test('Small counters retain contrast on 16, 20 and 24 pixel grids', async () => {
  for (const size of [16, 20, 24]) {
    const pack = await sample('blister-pack', 'outline', size);
    for (const x of [8.25, 15.75]) assert.ok(pack(x, 12) < 155);
    const grid = await sample('waffle', 'outline', size);
    for (const x of [6.75, 17.25]) for (const y of [6.75, 17.25]) assert.ok(grid(x, y) < 80);
    const seeds = await sample('sunflower', 'solid', size);
    for (const [x, y] of [[10.5, 11], [13.5, 11], [12, 13.875]]) assert.ok(seeds(x, y) < 180);
    const book = await sample('dictionary', 'solid', size);
    assert.ok(book(12, 9.75) > 100);
    const chart = await sample('chart-histogram', 'solid', size);
    for (const x of [6.5, 12, 17.5]) assert.ok(chart(x, 15) < 115);
    const dots = await sample('gradient', 'solid', size);
    for (const y of [6.75, 10.25, 13.75, 17.25]) assert.ok(dots(17.5, y) < 130);
    for (const style of ['outline', 'solid']) {
      const bike = await sample('bicycle', style, size);
      assert.ok(bike(11.4, 10) < 65, style);
    }
  }
});

test('Speakers, film tail and sand grains maintain clear gaps', async () => {
  for (const id of ['volume-up', 'volume-down']) {
    const speaker = await sample(id, 'outline');
    assert.equal(speaker(15, 12), 0);
    assert.equal(speaker(16.5, 12), 255);
  }
  const reel = await sample('film-reel', 'outline');
  const tail = await sample('film-reel', 'two-tone');
  assert.equal(reel(12, 3.7), 0);
  assert.equal(tail(12, 20.35), 102);
  assert.equal(tail(12, 21), 255);
  const sand = await sample('sandstorm', 'outline');
  assert.equal(sand(4.5, 10.4), 255);
  assert.equal(sand(5, 12.3), 0);
});
