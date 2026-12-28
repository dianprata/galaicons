import assert from 'node:assert/strict';
import test from 'node:test';
import { getIcon, icons, styles, strokeRange } from '../src/index.mjs';
import { twoTone } from '../src/sets/two-tone/index.mjs';
import { camera } from '../src/sets/smile-forms.mjs';
import { c } from '../src/draw.mjs';

const paths = (value) => [value].flat().filter(Boolean);
const data = (svg) => Array.from(svg.matchAll(/ d="([^"]+)"/g), (match) => match[1]);

test('Every Two-tone drawing has two independent layers and no complete Outline overlay', () => {
  for (const icon of icons) {
    const { id } = icon;
    const { light, lightStroke, dark, darkStroke } = twoTone(icon);
    const secondary = [...paths(light), ...paths(lightStroke)];
    const primary = [...paths(dark), ...paths(darkStroke)];
    assert.ok(secondary.length && primary.length, id);
    for (const d of [...secondary, ...primary]) {
      assert.equal(typeof d, 'string', id);
      assert.match(d, /^M[MmLlVvHhCcSsTtQqAaZz0-9, .+-]+$/, id);
    }
    assert.notEqual(paths(darkStroke).join(''), paths(icon.outline).join(''), id);
    assert.notDeepEqual(secondary, primary, id);
    const svg = getIcon(id, 'two-tone');
    const layers = svg.match(/^<svg [^>]+><g opacity="\.4">(.+)<\/g>(.+)<\/svg>$/);
    assert.ok(layers, id);
    assert.deepEqual(data(layers[1]), secondary, id);
    assert.deepEqual(data(layers[2]), primary, id);
    assert.doesNotMatch(svg, /(?:fill|stroke)-opacity/, id);
  }
});

test('Two-tone uses 1.8 on lines only and keeps its fills when the line width changes', () => {
  for (const item of icons) {
    const { id } = item;
    const { lightStroke, darkStroke } = twoTone(item);
    const strokes = paths(lightStroke).length + paths(darkStroke).length;
    const svg = getIcon(id, 'two-tone');
    assert.equal(
      (svg.match(/stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/g) ?? []).length,
      strokes,
      id,
    );
    for (const strokeWidth of [strokeRange.min, strokeRange.max]) {
      const custom = getIcon(id, 'two-tone', { strokeWidth });
      assert.equal(custom, svg.replaceAll('stroke-width="1.8"', 'stroke-width="' + strokeWidth + '"'), id);
    }
  }
});

test('The approved arrow, share and camera have distinct parts, without extra rims or arrowhead fill', () => {
  const arrow = getIcon('arrow-up', 'two-tone');
  assert.deepEqual(data(arrow), ['M12 20.75L12 4.25', 'M5.5 10L10.75 4.75Q12 3.5 13.25 4.75L18.5 10']);
  assert.equal((arrow.match(/fill="none"/g) ?? []).length, 2);
  assert.ok(arrow.indexOf('20.75') < arrow.indexOf('</g>'));
  const share = getIcon('share', 'two-tone');
  assert.deepEqual(data(share), [
    'M6 12L18 5.5M6 12L18 18.5',
    c(6, 12, 3.25) + c(18, 5.5, 3.25) + c(18, 18.5, 3.25),
  ]);
  assert.match(share, /<\/g><path fill="currentColor"/);
  const photo = getIcon('camera', 'two-tone');
  assert.deepEqual(data(photo), [camera, c(12, 12.75, 3.65) + c(17.8, 9.3, 0.95)]);
  assert.doesNotMatch(photo, /stroke/);
});

test('Opacity applies once to the whole icon, preserving the secondary contrast', () => {
  for (const id of ['camera', 'arrow-up', 'share']) {
    for (const style of styles) {
      const svg = getIcon(id, style);
      for (const opacity of [0, 0.5]) {
        assert.equal(
          getIcon(id, style, { opacity }),
          svg.replace('24 24">', '24 24" opacity="' + opacity + '">'),
        );
      }
    }
  }
});
