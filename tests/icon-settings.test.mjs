import test from 'node:test';
import assert from 'node:assert/strict';
import { getIcon, styles } from '../src/index.mjs';
import { formats, iconCode } from '../src/lib/icon-code.mjs';
import {
  defaults,
  luminance,
  previewSettings,
  readSettings,
  sameSettings,
  sizes,
} from '../src/lib/icon-settings.mjs';

const custom = { size: 64, color: '#6a41dc', strokeWidth: 2.6, opacity: 0.45 };
const restore = (patch) => readSettings(JSON.stringify({ ...custom, ...patch }));

test('Missing or corrupt settings restore automatic colors and the original SVG defaults', () => {
  for (const raw of [null, '', '{', 'null', 'false', '[]', '{}']) {
    assert.deepEqual(readSettings(raw), defaults);
  }
  assert.equal(defaults.color, 'currentColor');
  assert.equal(getIcon('home', 'outline', defaults), getIcon('home', 'outline'));
});

test('Saved sizes, slider endpoints, and transparent icons round-trip without losing zero', () => {
  for (const size of sizes) {
    for (const [strokeWidth, opacity] of [
      [0.5, 0],
      [3, 1],
    ]) {
      const patch = { size, strokeWidth, opacity };
      assert.deepEqual(restore({ ...patch, color: '#6A41DC' }), { ...custom, ...patch });
    }
  }
});

test('Invalid settings fall back independently while valid fields survive', () => {
  const invalid = {
    size: [0, 25, 4097, '32', [32]],
    color: ['#fff', '#abcdef80', 'red', 'url(#paint)', '#abcdef;display:none', ['#abcdef']],
    strokeWidth: [0.4, 1.85, 3.1, '1.7', null],
    opacity: [-0.01, 0.123, 1.01, '0.5', false],
  };
  for (const [field, values] of Object.entries(invalid)) {
    for (const value of values) {
      const restored = restore({ [field]: value });
      assert.deepEqual(restored, { ...custom, [field]: defaults[field] });
      assert.equal(sameSettings(restored, custom), false);
    }
  }
});

test('Individual previews resolve automatic ink and keep local edits out of global settings', () => {
  const automatic = restore({ color: 'currentColor' });
  assert.deepEqual(previewSettings(automatic), { ...custom, color: '#172b26' });
  assert.equal(automatic.color, 'currentColor');
  const settings = restore();
  const local = previewSettings(settings);
  assert.ok(sameSettings(local, settings));
  local.size = 16;
  local.color = '#ffffff';
  assert.deepEqual(settings, custom);
  assert.deepEqual(previewSettings(settings), custom);
});

test('Restored settings produce matching previews, snippets and SVG downloads in all styles', () => {
  const settings = restore();
  for (const style of styles) {
    const expected = getIcon('share', style, custom);
    for (const format of Object.keys(formats)) {
      const { svg, code } = iconCode('share', style, previewSettings(settings), format);
      assert.equal(svg, expected);
      assert.match(code, /="#6a41dc"/);
      assert.match(code, /width(?:=|: )"64"/);
      assert.match(code, /opacity(?:=|: )"0\.45"/);
      if (style === 'solid') assert.doesNotMatch(code, /stroke/);
      else assert.match(code, /(?:stroke-width|strokeWidth)="2\.6"/);
    }
  }
});

test('Canvas luminance distinguishes light and dark colors using linear RGB', () => {
  assert.equal(luminance('#000000'), 0);
  assert.equal(luminance('#ffffff'), 1);
  assert.ok(Math.abs(luminance('#808080') - 0.21586) < 0.00001);
  assert.ok(luminance('#00ff00') > luminance('#0000ff'));
});
