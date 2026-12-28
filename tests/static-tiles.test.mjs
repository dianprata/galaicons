import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { getIcon, icons, styles } from '../src/index.mjs';
import { variants } from '../src/lib/catalog.mjs';
import { initialDesigns } from '../src/lib/grid.mjs';

const read = (file) => readFileSync(file, 'utf8');
const sprite = read('dist/catalog/sprite.svg');
const rest = icons.slice(initialDesigns).flatMap(({ id }) =>
  styles.map((style) => ({ id, style, key: style + '-' + id })),
);

test('The scriptless sprite contains the original paths of each remaining design and style', () => {
  const symbols = [...sprite.matchAll(/<symbol id="([^"]+)" viewBox="0 0 24 24">([\s\S]*?)<\/symbol>/g)];
  assert.equal(symbols.length, rest.length);
  for (const [i, { key, id, style }] of rest.entries()) {
    assert.equal(symbols[i][1], key);
    assert.equal(symbols[i][2], getIcon(id, style).replace(/^<svg[^>]*>|<\/svg>$/g, ''), key);
  }
});

for (const dir of ['dist', 'offline']) {
  test('The scriptless catalog continues the initial cards in order in ' + dir, () => {
    const html = read(dir + '/catalog/index.html');
    const fallback = html.match(/<noscript\b[^>]*data-static-tiles[^>]*>([\s\S]*?)<\/noscript>/);
    assert.ok(fallback);
    // An unconditional display utility would paint the raw HTML before JS runs.
    assert.doesNotMatch(fallback[0].split('>')[0], /\b(?:class|style)=/);
    assert.doesNotMatch(read(dir + '/index.html'), /data-static-tiles|\/catalog\/sprite\.svg/);
    assert.doesNotMatch(html.replace(fallback[0], ''), /\/catalog\/sprite\.svg|<symbol id="outline-/);
    const inline = dir === 'offline';
    if (inline) {
      assert.ok(fallback[1].includes(sprite));
      assert.doesNotMatch(fallback[1], /sprite\.svg/);
    }
    const uses = [...fallback[1].matchAll(/<use\b[^>]* href="([^"]+)"/g)];
    const labels = [...fallback[1].matchAll(/<span class="name">\s*([\w-]+)\s*<span class="type">([^<]+)<\/span>/g)];
    assert.equal(uses.length, rest.length);
    assert.equal(labels.length, rest.length);
    for (const [i, { key, id, style }] of rest.entries()) {
      assert.equal(uses[i][1], (inline ? '#' : '/catalog/sprite.svg#') + key);
      assert.equal(labels[i][1], id);
      assert.equal(labels[i][2], variants[style]);
    }
  });
}
