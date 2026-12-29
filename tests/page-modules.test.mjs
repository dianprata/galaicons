import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { artwork, getIcon, icons, styles } from '../src/index.mjs';
import { featured } from '../src/lib/catalog.mjs';
import { createRenderer } from '../src/lib/render.mjs';

const read = (file) => readFileSync(file, 'utf8');
const pages = [
  'index', 'icons/index', 'categories/general/index', 'icons/home/index',
  'guide/index', 'license/index', 'about/index', 'changelog/index', '404',
];

test('Shared button styles outrank the reset regardless of CSS chunk order', () => {
  for (const page of pages) {
    for (const dir of page === '404' ? ['dist'] : ['dist', 'offline']) {
      const path = dir + '/' + page + '.html';
      const head = read(path).split('</head>', 1)[0];
      // An earlier stylesheet can establish the components layer before the base
      // reset. The layer order must be fixed before any page-specific styles.
      const first = head.match(/<link\b[^>]*rel="stylesheet"[^>]*>|<style\b[^>]*>([\s\S]*?)<\/style>/i);
      const order = first?.[1]?.match(/^\s*@layer\s+([^;{]+);/)?.[1];
      assert.deepEqual(order?.split(',').map(name => name.trim()),
        ['properties', 'theme', 'base', 'ui-sdk', 'components', 'utilities'], path);
    }
  }
});

test('Every page preloads just the static import graph, never exports or hidden controls', () => {
  for (const page of pages) {
    const html = read('dist/' + page + '.html');
    const expected = new Set();
    function visit(file) {
      if (expected.has(file)) return;
      expected.add(file);
      const code = read('dist/_assets/' + file);
      for (const [, dependency] of code.matchAll(/(?:\bfrom|\bimport)\s*["']\.\/([^"']+\.js)["']/g)) {
        visit(dependency);
      }
    }
    for (const [, file] of html.matchAll(/<script type="module" src="\/_assets\/([^"]+)"/g)) visit(file);
    assert.ok(expected.size > 1, page);
    const preloads = [...html.matchAll(/rel="modulepreload" href="\/_assets\/([^"]+)"/g)].map(m => m[1]);
    assert.deepEqual(preloads.sort(), [...expected].sort(), page);
    const includes = (name) => preloads.some(file => file.startsWith(name + '.') && file.split('.').length === 3);
    assert.equal(includes('icons'), page === 'icons/index', page);
    assert.equal(includes('compact-search'), page !== 'icons/index', page);
    assert.equal(includes('editor-controls'), page === 'icons/home/index', page);
    assert.equal(includes('zip'), false, page);
    if (page !== '404') {
      const offline = read('offline/' + page + '.html');
      assert.doesNotMatch(offline, /\/_(astro|assets)\/|rel="modulepreload"/);
      for (const [, src] of offline.matchAll(/<script [^>]*src="([^"]+)"/g)) {
        const path = new URL('../offline/' + page + '.html', import.meta.url);
        assert.doesNotMatch(read(new URL(src, path)), /\/_(astro|assets)\//);
      }
    }
  }
});

test('Editors can render exactly the drawings available locally on each page', () => {
  for (const page of pages) {
    const html = read('dist/' + page + '.html');
    const data = html.match(/<script id="page-artwork" type="application\/json">(.*?)<\/script>/)?.[1];
    const expected = new Set([...html.matchAll(/\sdata-(?:id|suggestion)="([^"]+)"/g)].map(m => m[1]));
    if (page === 'index') {
      for (const { id } of featured) expected.add(id);
      for (const [, id] of html.matchAll(/name="play-icon" value="([^"]+)"/g)) expected.add(id);
    } else if (page === 'icons/home/index') expected.add('home');
    else if (page === 'guide/index') expected.add('heart');
    else if (page !== 'categories/general/index') {
      assert.equal(data, undefined, page);
      continue;
    }
    const items = JSON.parse(data);
    assert.deepEqual(items.map(i => i.id).sort(), [...expected].sort(), page);
    const render = createRenderer(items);
    for (const id of expected) {
      for (const style of styles) assert.equal(render(id, style), getIcon(id, style));
    }
  }
});

test('Serialized artwork preserves all exported SVGs and customized layers', () => {
  const render = createRenderer(JSON.parse(JSON.stringify(icons.map(artwork))));
  const settings = { size: 128, color: '#9a25de', strokeWidth: 2.3, opacity: 0.6 };
  for (const { id } of icons) {
    for (const style of styles) {
      const path = 'icons/' + style + '/' + id + '.svg';
      assert.equal(render(id, style), read(path).trim(), path);
      assert.equal(render(id, style, settings), getIcon(id, style, settings), path);
    }
  }
});
