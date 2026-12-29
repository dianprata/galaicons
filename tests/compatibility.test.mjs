import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import * as library from 'galaicons';
import { getIcon, names, styles } from '../src/index.mjs';
import { parseLibrary } from '../src/lib/library.mjs';
import { sitePaths } from '../src/lib/site-pages.mjs';

// Frozen from the three SVG folders at 2c07f06. Adding or reordering icons
// should never require rewriting the list of names already in use.
const fixture = new URL('./fixtures/icon-ids-0.16.1.txt', import.meta.url);
const published = readFileSync(fixture, 'utf8').trim().split(/\s+/);
const categories = `
  general actions datetime notifications arrows navigation users communication emoji files
  weather maps photography media audio shopping business finance charts devices security
  connectivity developer ai design transport food education health property sports nature animals
`.trim().split(/\s+/);

test('Published icon names, bookmarks and category URLs remain available', () => {
  assert.equal(new Set(published).size, 2000);
  const ids = new Set(names);
  const paths = new Set(sitePaths);
  for (const path of ['/', '/icons/', '/guide/', '/license/', '/changelog/', '/about/']) {
    assert.ok(paths.has(path), path);
  }
  for (const id of published) {
    assert.ok(ids.has(id), 'Missing icon: ' + id);
    assert.ok(paths.has('/icons/' + id + '/'), id);
  }
  for (const slug of categories) assert.ok(paths.has('/categories/' + slug + '/'), slug);
});

test('Saved favorites and collections keep every published icon ID', () => {
  const saved = {
    favorites: published,
    collections: [{ id: 'all-2026', name: 'Saved icons', icons: published }],
  };
  assert.deepEqual(parseLibrary(JSON.stringify(saved)), saved);
});

test('The package entry and SVG subpaths resolve to the same artwork as the local module', () => {
  assert.deepEqual(library.names, names);
  assert.deepEqual(library.styles, styles);
  for (const id of published) {
    for (const style of ['outline', 'solid', 'two-tone']) {
      const path = 'galaicons/icons/' + style + '/' + id + '.svg';
      const file = new URL(import.meta.resolve(path));
      assert.equal(readFileSync(file, 'utf8').trim(), library.getIcon(id, style), path);
    }
  }
});

test('The README example, defaults and option boundaries stay compatible', () => {
  const options = { size: 32, color: '#00734f', strokeWidth: 2.1, opacity: 0.8 };
  const svg = getIcon('chat-pin', 'two-tone', options);
  assert.equal(library.getIcon('chat-pin', 'two-tone', options), svg);
  assert.match(svg, /<svg\b[^>]*\bwidth="32"/);
  assert.match(svg, /<svg\b[^>]*\bopacity="0\.8"/);
  assert.match(svg, /="#00734f"/);
  assert.equal(getIcon('map-layers'), getIcon('map-layers', 'outline', {
    size: 24, color: 'currentColor', strokeWidth: 1.8, opacity: 1,
  }));
  for (const size of [1, 4096]) {
    const outline = getIcon('chat-pin', 'outline', { ...options, size, color: '#ABC' });
    assert.ok(outline.includes('width="' + size + '"'));
    assert.match(outline, /stroke="#ABC"/);
    assert.match(outline, /stroke-width="2\.1"/);
  }
  assert.throws(() => getIcon('Chat Pin'), RangeError);
  assert.throws(() => getIcon('chat-pin', 'Two Tone'), RangeError);
  for (const size of [0, 1.5, 4097]) {
    assert.throws(() => getIcon('chat-pin', 'solid', { size }), RangeError);
  }
});
