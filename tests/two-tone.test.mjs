import assert from 'node:assert/strict';
import test from 'node:test';
import { getIcon, icons, styles, strokeRange } from '../src/index.mjs';
import { twoTone } from '../src/sets/two-tone/index.mjs';
import { cameraFill } from '../src/sets/smile-forms.mjs';
import { c, contours } from '../src/draw.mjs';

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
    c(6, 12, 4) + c(18, 5.5, 3.75) + c(18, 18.5, 3.75),
  ]);
  assert.match(share, /<\/g><path fill="currentColor"/);
  const photo = getIcon('camera', 'two-tone');
  assert.deepEqual(data(photo), [cameraFill, c(12, 12.75, 4.6) + c(17.8, 9.3, 0.95)]);
  assert.doesNotMatch(photo, /stroke/);
});

test('Two-tone dumbbell uses the Solid plates, end caps and grip with only the plates shaded', () => {
  const solid = getIcon('dumbbell', 'solid');
  const tone = getIcon('dumbbell', 'two-tone');
  const [plates, caps, grip] = data(solid);
  const [light, dark] = tone.split('</g>');
  assert.deepEqual(data(light), [plates]);
  assert.deepEqual(data(dark), [caps, grip]);
  assert.equal(tone.replace('<g opacity=".4">', '').replace('</g>', ''), solid);
});

// Keep each compound fill and its cutouts together when assigning the two inks.
const solidParts = `
  apartment api balance-scale barbell basketball-hoop bed bee binoculars bonsai bowling
  boxing-glove broccoli bug cable car-key cash-on-delivery chart-bar-grouped cheese chef-hat church
  clock-fast clock-slow contract-lock cooking-pot cottage crowdfunding cupcake delivery-scooter
  desk dog drag-and-drop dragonfly drill drumstick ear-off eggplant erase-ai face-scan factory
  file-archive forest fountain-pen git-tag glue graduation-cap graphics-card grid-edit highlighter
  hills hockey-stick hospital image-resize inhaler island ladybug lighthouse list-filter
  loading-dock locate-off lotus low-vision medal megaphone-off monitor mosque mushroom orange-slice
  palm-tree payment-terminal peach pear pencil-cup pharmacy pipette playing-cards prompt-history
  prompt-play rainbow ram repository rice-bowl ring-light saline-spray savings-goal scan-card
  scan-document scan-eye scan-heart scan-object scan-target school server-clock server-lock ship
  shrimp shuttlecock sink skateboard skyscraper snail speedboat swimming table-lamp taco
  tap-and-hold tea-bag telescope timer-reset toilet trash truck truck-fast turtle usb-c usb-stick
  user-clock user-crown user-lock user-mail user-message user-off user-pin user-shield user-star
  user-tag users-chat users-heart users-shield utensils video-keyframe watch-history waterfall
  wifi-lock wristwatch
`.trim().split(/\s+/);

test('Two-tone keeps the Solid parts, including holes, at every stroke width', () => {
  // Split only between independent shapes, keeping negative space inside each fill.
  const boundaries = { 'clock-slow': 2, 'grid-edit': 3, crowdfunding: 6 };
  for (const id of solidParts) {
    const solid = data(getIcon(id, 'solid'));
    const tone = getIcon(id, 'two-tone');
    const fills = data(tone);
    const split = boundaries[id];
    if (split) {
      assert.equal(solid.length, 1, id);
      const parts = contours(solid[0]);
      assert.deepEqual(fills, [parts.slice(0, split).join(''), parts.slice(split).join('')], id);
    } else {
      assert.deepEqual(fills.sort(), solid.sort(), id);
    }
    assert.doesNotMatch(tone, /stroke=/, id);
    for (const strokeWidth of [strokeRange.min, strokeRange.max]) {
      assert.equal(getIcon(id, 'two-tone', { strokeWidth }), tone, id);
    }
  }
});

test('Two-tone keeps the foreground pieces in front of their supporting fills', () => {
  for (const [id, foreground] of [
    ['wristwatch', [2]], ['user-off', [2]], ['locate-off', [5]],
    ['barbell', [2, 3, 4]], ['chart-bar-grouped', [0, 2, 4, 5]],
    ['megaphone-off', [2, 3]], ['ear-off', [3]], ['low-vision', [3]], ['cable', [1, 2]],
  ]) {
    const solid = data(getIcon(id, 'solid'));
    const [light, dark] = getIcon(id, 'two-tone').split('</g>');
    assert.deepEqual(data(light), solid.filter((_, index) => !foreground.includes(index)), id);
    assert.deepEqual(data(dark), foreground.map(index => solid[index]), id);
  }
});

test('Smiles, lenses and keyframe cutouts stay open in the foreground', () => {
  for (const [id, index, count] of [
    ['monitor', 0, 2], ['api', 0, 2], ['binoculars', 1, 4], ['video-keyframe', 0, 2],
  ]) {
    const part = data(getIcon(id, 'solid'))[index];
    assert.equal(contours(part).length, count, id);
    assert.deepEqual(data(getIcon(id, 'two-tone').split('</g>')[1]), [part], id);
  }
});

test('Two-tone badges use the complete Solid symbol including its cutouts', () => {
  const badges = `
    user-clock user-shield user-message user-lock user-star user-crown user-tag user-pin user-mail
    users-heart users-shield users-chat contract-lock wifi-lock server-lock server-clock
    tap-and-hold prompt-history prompt-play list-filter
  `.trim().split(/\s+/);
  for (const id of badges) {
    const badge = data(getIcon(id, 'solid')).at(-1);
    const dark = getIcon(id, 'two-tone').split('</g>')[1];
    assert.ok(data(dark).includes(badge), id);
  }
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
