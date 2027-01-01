import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, styles } from '../src/index.mjs';

async function sample(id, style, size = 480) {
  const svg = getIcon(id, style, { size });
  const alpha = await sharp(Buffer.from(svg)).extractChannel('alpha').raw().toBuffer();
  const at = n => Math.floor(n * size / 24);
  return (x, y) => alpha[at(y) * size + at(x)];
}

test('Supports, outlets and pin tips start on the Two-tone surface boundary', async () => {
  // Test both sides of each join, including points off center on the curved rims.
  for (const [id, seams] of [
    ['blood-bag', [[9.5, 19], [14.5, 19]]],
    ['chalkboard', [[7.5, 17.5], [16.5, 17.5]]],
    ['floor-lamp', [[12, 12.06], [16.4, 11.7], [17.5, 11.49]]],
    ['ice-skate', [[7.5, 16], [16, 16]]],
    ['school-locker', [[7, 20.17], [17, 20.17]]],
    ['stool', [[7, 9.5], [17, 9.5]]],
    ['pin', [[12, 17.25]]],
    ['pin-off', [[12, 18.18]]],
  ]) {
    const read = await sample(id, 'two-tone');
    for (const [x, y] of seams) {
      assert.equal(read(x, y - .15), 102, id + ' panel');
      assert.equal(read(x, y + .15), 255, id + ' support');
      for (let i = -2; i <= 2; i++) assert.ok(read(x, y + i / 20) >= 96, id + ' gap');
    }
  }
});

test('Recolored parts preserve the Solid edges and clear openings', () => {
  const paths = svg => Array.from(svg.matchAll(/ d="([^"]+)"/g), m => m[1]).sort();
  for (const id of ['abacus', 'brush', 'drum', 'inbox-in', 'inbox-out', 'pen-tool', 'podium']) {
    assert.deepEqual(paths(getIcon(id, 'two-tone')), paths(getIcon(id, 'solid')), id);
  }
});

test('Two-tone accents leave openings clear and fit inside the intended shape', async () => {
  for (const [id, points] of [
    ['battery-empty', [[12, 2.5, 255], [6.5, 13, 102], [12, 13, 0]]],
    ['fuel', [[9.375, 7.5, 255], [15.25, 13, 102], [15.75, 13, 255], [15.75, 11, 0]]],
    ['pin', [[12, 7, 102], [12, 22.5, 255], [12.75, 21.5, 0]]],
    ['pin-off', [[12, 21.5, 255], [12.75, 21.5, 0]]],
    ['podium', [[5, 18, 102], [8, 18, 0], [12, 18, 255], [16, 18, 0], [19, 18, 102]]],
    ['wrench', [[6, 18.25, 0], [6, 16.5, 102], [13, 9, 255]]],
  ]) {
    const read = await sample(id, 'two-tone');
    for (const [x, y, alpha] of points) assert.equal(read(x, y), alpha, id + ' at ' + x + ', ' + y);
  }
});

test('Solid move arrows stop at the chevrons and route bends clear the slash', async () => {
  for (const id of ['move-horizontal', 'move-vertical']) {
    const read = await sample(id, 'solid');
    const axis = (x, y) => id === 'move-horizontal' ? read(x, y) : read(y, x);
    for (const x of [2.5, 21.5]) assert.equal(axis(x, 12), 0, id);
    for (let x = 3; x <= 21; x += .1) assert.equal(axis(x, 12), 255, id);
    for (const y of [10.5, 13.5]) assert.equal(axis(12, y), 0, id);
  }
  const read = await sample('route-off', 'solid');
  for (let x = 2; x <= 18; x += .125) {
    assert.equal(read(x, x + 3.75), 0);
    assert.equal(read(x + 3.75, x), 0);
  }
  for (const [x, y] of [[3, 7.5], [21, 16.5], [10, 5.5], [14, 18.5]]) assert.equal(read(x, y), 255);
});

test('Pallet cartons retain a visible center gap at small sizes', async () => {
  for (const style of styles) {
    for (const size of [16, 20, 24]) {
      const read = await sample('pallet', style, size);
      for (const x of [11.75, 12.25]) {
        assert.ok(read(x, 10) < read(x < 12 ? 10 : 14, 10) * .5, style + ' at ' + size);
      }
    }
  }
});
