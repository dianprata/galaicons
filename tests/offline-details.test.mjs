import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Script } from 'node:vm';
import { names } from '../src/index.mjs';
import { iconFamily, relatedIcons } from '../src/lib/related.mjs';

const root = new URL('../offline/', import.meta.url);
const read = (file) => readFileSync(new URL(file, root), 'utf8');
const pageFor = (id) => new URL('icons/' + id + '/index.html', root).href;
const gallery = new URL('icons/', root).href;

test('Both offline galleries resolve preview links to files in the same icons directory', () => {
  for (const page of ['index.html', 'icons/index.html']) {
    const link = read(page).match(/<a\b[^>]*\bdata-icon-base="([^"]+)"[^>]*>/);
    assert.ok(link && link[0].includes('data-offline'), page);
    const base = new URL(link[1], new URL(page, root));
    assert.equal(base.href, new URL('icons/', root).href);
  }
});

test('Every offline icon links to its family and related files, keeping its public canonical URL', () => {
  const scripts = new Set();
  const sheets = new Set();
  for (const id of names) {
    const page = pageFor(id);
    const html = read(page);
    const publicUrl = 'https://galaicons.dev/icons/' + id + '/';
    assert.ok(html.includes('rel="canonical" href="' + publicUrl + '"'), page);
    const links = [];
    for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
      if (href.startsWith('#')) continue;
      links.push(new URL(href.split(/[?#]/)[0], page).href);
    }
    assert.ok(links.includes(new URL('index.html', root).href), page);
    assert.ok(links.includes(gallery + 'index.html'), page);
    const details = links.filter((url) => url.startsWith(gallery) && url !== gallery + 'index.html');
    const siblings = iconFamily(id).filter((item) => item.id !== id);
    const related = relatedIcons(id, { excludeFamily: true });
    assert.deepEqual(details, [...siblings, ...related].map((item) => pageFor(item.id)), page);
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
