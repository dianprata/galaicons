import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { names } from '../src/index.mjs';

const root = new URL('../offline/', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const pages = new Set(names.map((id) => new URL('icons/' + id + '/index.html', root).href));

test('Both offline galleries resolve preview links to files in the same icons directory', () => {
  for (const page of ['index.html', 'catalog/index.html']) {
    const link = read(page).match(/<a\b[^>]*\bdata-icon-base="([^"]+)"[^>]*>/);
    assert.ok(link && link[0].includes('data-offline'), page);
    const base = new URL(link[1], new URL(page, root));
    assert.equal(base.href, new URL('icons/', root).href);
  }
});

test('Every offline icon links to the gallery and related files, keeping its public canonical URL', () => {
  const scripts = new Set();
  const sheets = new Set();
  for (const page of pages) {
    const html = read(page);
    const publicUrl = 'https://galaicons.dev/' + page.slice(root.href.length, -'index.html'.length);
    assert.ok(html.includes('rel="canonical" href="' + publicUrl + '"'), page);
    const links = new Set();
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      if (href.startsWith('#')) continue;
      links.add(new URL(href.split(/[?#]/)[0], page).href);
    }
    assert.ok(links.has(new URL('index.html', root).href), page);
    assert.ok(links.has(new URL('catalog/index.html', root).href), page);
    assert.equal(links.intersection(pages).size, 6, page);
    const script = html.match(/<script defer src="([^"]+)"/)?.[1];
    assert.ok(script, page);
    scripts.add(new URL(script, page).href);
    const styles = [...html.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)];
    assert.ok(styles.length, page);
    for (const [, href] of styles) sheets.add(new URL(href, page).href);
  }
  // External modules and fonts can be blocked on file://.
  assert.equal(scripts.size, 1);
  const source = read([...scripts][0]);
  assert.doesNotThrow(() => new Script(source));
  assert.doesNotMatch(source, /\bimport\s*\(|\{\}\.(?:resolve|url)\b/);
  const css = [...sheets].map(read).join('\n');
  assert.match(css, /data:font\/woff2;base64,/);
  assert.doesNotMatch(css, /url\(["']?\//);
});
