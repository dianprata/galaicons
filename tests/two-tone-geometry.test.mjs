import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, icons, styles } from '../src/index.mjs';
import { contours } from '../src/draw.mjs';
import { twoTone } from '../src/sets/two-tone/index.mjs';

// Measure coverage of either ink at the same threshold. The lighter paint is
// intentionally translucent, so make it opaque before measuring the edges.
async function bounds(svg, scale) {
  const size = 24 * scale;
  const alpha = await sharp(Buffer.from(svg.replace('opacity=".4"', 'opacity="1"')))
    .ensureAlpha().extractChannel('alpha').raw().toBuffer();
  assert.equal(alpha.length, size * size);
  let left = size, top = size, right = 0, bottom = 0;
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      if (alpha[y * size + x] < 128) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x + 1);
      bottom = Math.max(bottom, y + 1);
    }
  }
  assert.ok(left < right && top < bottom, 'Empty drawing');
  return [left, top, right, bottom].map(value => value / scale);
}

test('Directional and freeform icons keep their visible size and position across styles', async () => {
  const ids = [
    ...['arrow', 'chevron'].flatMap(shape => ['up', 'down', 'left', 'right'].map(dir => shape + '-' + dir)),
    'corner-up-right', 'arrow-down-left', 'grid', 'line-dashed', 'minus', 'more', 'more-vertical',
    'globe-stand', 'stapler', 'credit-card', 'wardrobe', 'sofa', 'hospital', 'external-link',
    'library-books', 'letter-blocks', 'scooter', 'camera', 'bell', 'heart', 'book', 'panda',
    'reply', 'forward', 'text-bold', 'text-italic', 'check', 'pulse', 'tablet-pill', 'gem',
    'map-route', 'packing-tape', 'pine-cone', 'ladybug', 'jellyfish', 'grapes', 'burger', 'cloud-lightning',
  ];
  const scale = 20;
  for (const id of ids) {
    const boxes = await Promise.all(styles.map(style => bounds(getIcon(id, style, { size: 24 * scale }), scale)));
    const measurements = boxes.map(([l, t, r, b]) => [l, t, r, b, r - l, b - t]);
    for (const [i, label] of ['left', 'top', 'right', 'bottom', 'width', 'height'].entries()) {
      const values = measurements.map(row => row[i]);
      assert.ok(Math.max(...values) - Math.min(...values) <= .25, id + ' ' + label + ' ' + values);
    }
  }
});

async function shrinkage(id, scale) {
  const [outline, solid, tone] = await Promise.all(['outline', 'solid', 'two-tone'].map(async style => {
    const [x, y, right, bottom] = await bounds(getIcon(id, style, { size: 24 * scale }), scale);
    return [right - x, bottom - y];
  }));
  return Math.max(...tone.map((extent, i) => Math.min(outline[i], solid[i]) - extent));
}

test('Two-tone never loses a whole grid unit in width or height against both other styles', async () => {
  for (const { id } of icons) {
    // A coarse pass is sufficient for most icons. Recheck close calls at 40x
    // so sub-unit differences on the edges of round strokes do not round up.
    if (await shrinkage(id, 4) < .75) continue;
    const delta = await shrinkage(id, 40);
    assert.ok(delta < .999, id + ' lost ' + delta + ' units');
  }
});

// In these icons the outside edges alone hide a smaller part, such as the
// camera lens or the squares inside the QR frame. List the Solid contours
// defining those parts. The Two-tone paint order and layer are independent.
const details = [
  [[0], `
    focus alarm-ring stopwatch stopwatch-lap swipe-left swipe-right swipe-up swipe-down
    drag-and-drop phone-call phone-plus phone-incoming phone-outgoing phone-clock sun globe
    location-live locate camera-underwater camera-remote tripod gallery eject microphone
    surround-sound voice-ai roadmap expense-claim contactless recurring-payment bank
    bank-transfer deposit withdraw time-deposit escrow cpu smartwatch racing-wheel key-plus
    key-x security-camera hotspot esim network-switch code-ai regex server-plus server-lock
    server-clock api robot prompt-ai text-ai train cable-car plane-landing luggage-tag seat
    fuel toll-booth rice-bowl cake lollipop graduation-cap pencil-cup drawing-compass
    microscope hospital-bed medical-thermometer doctor syringe iv-drip pharmacy saline-spray
    inhaler oxygen-tank virus dental-mirror accessibility apartment hotel church factory
    construction-crane floor-plan door-closed window stairs fireplace bathtub toolbox goal
    tennis-racket running swimming ice-skate trophy playing-cards sword guide-dog
  `],
  [[1], `
    camera red-eye hand-truck wallets payment-request pay-later savings-goal donation
    chart-area breakpoint cheese fried-egg wheelchair-electric prosthetic-leg skyscraper
    cottage lighthouse shower hair-dryer tape-measure
  `],
  [[2], `
    sundial map-layers watch-history loading-dock school-uniform pendulum stethoscope crib
    dustpan soap-bar medal
  `],
  [[3], 'wind-turbine globe-pin playlist punching-bag'],
  [[4], 'cash-on-delivery for-sale pliers'],
  [[5], 'gong'],
  [[6], 'gym-bench'],
  [[0, 1], 'ungroup pinch-zoom route-off rocket ai-chip scissors glasses'],
  [[1, 2], 'headset headphones satellite jump-rope'],
  [[4, 5], 'background-remove'],
  [[0, 1, 2, 3, 4], 'film-reel'],
  [[0, 2], 'product-variants motorcycle'],
  [[3, 4, 5, 6], 'kanban'],
  [[1, 2, 3], 'chart-mixed'],
  [[0, 2, 4], 'git-branch-plus qr-code'],
  [[0, 1, 2], 'modules'],
  [[4, 5, 6], 'scan-qr'],
  [[2, 4], 'forklift'],
  [[5, 7], 'school-bus'],
  [[0, 3], 'test-tube-rack'],
  [[3, 4], 'stretcher'],
  [[3, 5], 'skateboard'],
];

const scale = 8;
function component(path) {
  const size = 24 * scale;
  return bounds(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24"><path fill-rule="evenodd" d="${path}"/></svg>`, scale);
}

test('Two-tone interior shapes retain their Solid size and position', async () => {
  const byId = new Map(icons.map(item => [item.id, item]));
  async function check(id, references) {
    const { light, dark } = twoTone(byId.get(id));
    const actual = await Promise.all(contours([light, dark].flat()).map(component));
    for (const reference of references) {
      const expected = await component(reference);
      assert.ok(actual.some(box => expected.every((edge, i) => Math.abs(edge - box[i]) <= 1 / scale)),
        id + ' missing a Two-tone shape at [' + expected + ']');
    }
  }
  for (const [indices, names] of details) {
    for (const id of names.trim().split(/\s+/)) {
      const solid = contours(byId.get(id).solid);
      await check(id, indices.map(i => solid[i]));
    }
  }
  // The two halves of the box are joined under the adjustable median line.
  await check('chart-box-plot', [contours(byId.get('chart-box-plot').solid).slice(4).join('')]);
});

test('The finish flag meets its pole at every weight and matches the visible Solid edges', async () => {
  // The fabric goes under the pole so it cannot separate when the pen
  // narrows. Measure where the fabric becomes visible on the lower row.
  const size = 24 * scale;
  const reference = contours(icons.find(item => item.id === 'finish-flag').solid)[1];
  const expected = await component(reference);
  for (const strokeWidth of [.5, 1.8, 3]) {
    const svg = getIcon('finish-flag', 'two-tone', { size, strokeWidth });
    const pixels = await sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
    const start = 12 * scale * size;
    const row = pixels.subarray(start, start + size);
    assert.ok(row.subarray(3 * scale, 6 * scale).every(value => value >= 102), 'Gap at ' + strokeWidth);
    if (strokeWidth !== 1.8) continue;
    const col = pixels.filter((_, i) => i % size === 12 * scale);
    const visible = [
      row.indexOf(102), col.findIndex(a => a > 0),
      row.findLastIndex(a => a > 0) + 1, col.findLastIndex(a => a > 0) + 1,
    ].map(value => value / scale);
    assert.ok(expected.every((edge, i) => Math.abs(edge - visible[i]) <= 1 / scale), String(visible));
  }
});

const openDetails = {
  moon: [[17, 7]],
  loader: [[18, 6], [12, 12]],
  'home-lock': [[12, 14], [10, 11]],
  'cloud-lock': [[12, 14], [10, 11]],
  'notification-pin': [[7, 10], [7, 14], [16.25, 11], [16.25, 16]],
  'face-tongue': [[8.5, 9.5], [15.5, 9.5], [12, 16]],
  'steering-wheel': [[12, 12.5], [12, 7], [7, 16], [17, 16]],
};

const coverage = svg => sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();

test('Splitting a single Solid fill preserves the perimeter, cutouts and open ends', async () => {
  const scale = 16;
  const size = 24 * scale;
  for (const [id, holes] of Object.entries(openDetails)) {
    const tone = getIcon(id, 'two-tone', { size });
    assert.doesNotMatch(tone, /stroke=/, id);
    const [solid, flat, shaded] = await Promise.all([
      coverage(getIcon(id, 'solid', { size })),
      coverage(tone.replace('opacity=".4"', 'opacity="1"')),
      coverage(tone),
    ]);
    const at = (x, y) => shaded[y * scale * size + x * scale];
    for (const [x, y] of holes) assert.equal(at(x, y), 0, id + ' opening at ' + x + ',' + y);
    if (id.endsWith('-lock')) assert.equal(at(12, 10), 255, id + ' shackle');

    // Normalizing the inks must yield a continuous fill. Allow antialiasing
    // only along the original edges, never at an internal color boundary.
    for (let i = 0; i < flat.length; i++) {
      if (flat[i] === solid[i]) continue;
      const inside = solid[i] >= 128;
      if (inside === (flat[i] >= 128) && Math.abs(flat[i] - solid[i]) <= 8) continue;
      const edge = [-size, -1, 1, size].some(step => (solid[i + step] >= 128) !== inside);
      assert.ok(edge, id + ' unexpected edge at pixel ' + i);
    }
  }
});

test('Both Two-tone fills remain visible at small sizes and independent of pen width', async () => {
  for (const id of Object.keys(openDetails)) {
    for (const size of [16, 24]) {
      const tone = getIcon(id, 'two-tone', { size });
      for (const strokeWidth of [0.5, 3]) {
        assert.equal(getIcon(id, 'two-tone', { size, strokeWidth }), tone, id);
      }
      const pixels = await coverage(tone);
      assert.ok(pixels.includes(102), id + ' secondary');
      assert.ok(pixels.includes(255), id + ' primary');
    }
  }
});
