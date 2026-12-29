import assert from 'node:assert/strict';
import test from 'node:test';
import sharp from 'sharp';
import { getIcon, icons } from '../src/index.mjs';

const general = `
  home home-plus home-check home-heart home-window home-lock home-search home-star
  accordion carousel tabs table table-freeze-column skeleton-loading sliders
  toggle-left toggle-right checkbox-list radio-group radio-button-selected form form-submit
  input-field dropdown text-area combo-box input-number input-otp range-slider stepper pagination
  dialog bottom-sheet banner panel-left-open panel-left-close panel-right-open panel-right-close
  progress-bar hourglass
`.trim().split(/\s+/);
const files = icons.filter(({ group, id }) => group === 'files' && id !== 'paperclip').map(({ id }) => id);

const scale = 8;
const size = 24 * scale;
async function render(id, style) {
  const svg = getIcon(id, style, { size });
  return sharp(Buffer.from(svg)).ensureAlpha().extractChannel('alpha').raw().toBuffer();
}

function bounds(alpha, region) {
  const [x0, y0, x1, y1] = region.map(n => n * scale);
  let left = size, top = size, right = 0, bottom = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      // Include both inks (102 and 255), excluding faint antialiasing.
      if (alpha[y * size + x] < 32) continue;
      left = Math.min(left, x);
      top = Math.min(top, y);
      right = Math.max(right, x + 1);
      bottom = Math.max(bottom, y + 1);
    }
  }
  return [left, top, right, bottom].map(n => n / scale);
}

// Nearby strokes and badges can hide a smaller panel in the full-icon bounds.
// Each crop isolates one such shape on the 24-unit grid.
const components = {
  accordion: [[0, 5, 24, 19]],
  carousel: [[4, 0, 20, 24]],
  pagination: [[7, 0, 17, 24]],
  'form-submit': [[0, 0, 24, 12]],
  'skeleton-loading': [[0, 0, 11, 12]],
  'input-otp': [[8, 0, 16, 24]],
  'table-freeze-column': [[0, 0, 10, 24], [10, 0, 24, 8.5], [10, 8.5, 24, 15.5], [10, 15.5, 24, 24]],
  files: [[6, 0, 24, 18]],
  'clipboard-clock': [[0, 0, 24, 11]],
};

test('Two-tone controls and files keep the Solid bounds, including inset components', async () => {
  for (const id of [...general, ...files]) {
    const [solid, tone] = await Promise.all([render(id, 'solid'), render(id, 'two-tone')]);
    for (const region of [[0, 0, 24, 24], ...(components[id] ?? [])]) {
      const expected = bounds(solid, region);
      const actual = bounds(tone, region);
      assert.ok(expected[2] > expected[0], `${id} has an empty Solid reference in [${region}]`);
      // A 40% fill can cross the alpha threshold one raster pixel later.
      assert.ok(expected.every((edge, i) => Math.abs(edge - actual[i]) <= 1 / scale),
        `${id} in [${region}] has Two-tone bounds [${actual}], expected Solid [${expected}]`);
    }
  }
});

test('Panels and frozen table cells retain rounded corners and clear gutters', async () => {
  for (const style of ['solid', 'two-tone']) {
    const accordion = await render('accordion', style);
    const carousel = await render('carousel', style);
    const tabs = await render('tabs', style);
    const table = await render('table-freeze-column', style);
    const ink = (alpha, x, y) => alpha[y * scale * size + x * scale] >= 32;
    // Sample just outside and inside the corner of each filled shape.
    assert.ok(!ink(accordion, 3, 7) && ink(accordion, 3.75, 7.75), style + ' accordion');
    assert.ok(!ink(carousel, 6.5, 4) && ink(carousel, 7.25, 4.75), style + ' carousel');
    assert.ok(!ink(tabs, 21.75, 8.25) && ink(tabs, 21.125, 8.875), style + ' pane');
    assert.ok(!ink(table, 2, 2.75) && ink(table, 2.875, 3.625), style + ' column');
    for (const y of [2.5, 9.5, 16.5]) {
      assert.ok(!ink(table, 11.125, y + 0.125) && ink(table, 11.75, y + 0.75), style + ' row ' + y);
    }
    for (const [x, y] of [[10, 12], [16, 8.5], [16, 15.5]]) {
      assert.ok(!ink(table, x, y), `${style} table gutter at ${x},${y}`);
    }
  }
});
