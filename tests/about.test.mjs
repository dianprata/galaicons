import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getIcon, styles } from '../src/index.mjs';

function radioChoices(html, name, values) {
  const inputs = [...html.matchAll(/<input\b[^>]*type="radio"[^>]*>/g)]
    .map(([tag]) => tag).filter((tag) => tag.includes(`name="${name}"`));
  assert.deepEqual(inputs.map((tag) => tag.match(/value="([^"]+)"/)?.[1]), values);
  assert.deepEqual(inputs.filter((tag) => /\schecked\b/.test(tag)), [inputs[0]]);
}

for (const root of ['dist', 'offline']) {
  const html = readFileSync(`${root}/about/index.html`, 'utf8');

  test(`The Gala Smile highlights an actual curve on each linked outline in ${root}`, () => {
    const examples = ['chat', 'coffee', 'camera'];
    radioChoices(html, 'smile', examples);
    for (const name of examples) {
      const drawing = html.split(`data-smile="${name}"`)[1]?.split('</div>')[0] ?? '';
      const outline = getIcon(name, 'outline');
      assert.ok(drawing.includes(outline), name);
      const arc = drawing.match(/<path\b[^>]*\sd="M([^"]+Q[^"]+)"[^>]*pathLength="1"/i)?.[1];
      assert.ok(arc && outline.includes(arc), name + ' highlight still follows its original path');
      const link = root === 'dist' ? `/icons/${name}/` : `../icons/${name}/index.html`;
      assert.ok(html.includes(`href="${link}"`), link);
    }
  });

  test(`The 24 × 24 construction grid and style controls use the published camera SVGs in ${root}`, () => {
    radioChoices(html, 'camera-style', styles);
    assert.match(html, /<input\b[^>]*type="checkbox"[^>]*name="show-grid"[^>]*\schecked\b/);
    assert.match(html, /<svg\b[^>]*viewBox="0 0 24 24"[^>]*>\s*<defs[^>]*>\s*<pattern\b[^>]*width="1" height="1"/);
    for (const variant of styles) {
      const drawing = html.split(`data-camera="${variant}"`)[1]?.split('</div>')[0] ?? '';
      assert.ok(drawing.includes(getIcon('camera', variant)), variant);
    }
  });
}
