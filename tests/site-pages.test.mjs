import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { categories, icons, getIcon, styles } from '../src/index.mjs';
import { infoPaths, categoryPaths } from '../src/lib/site-pages.mjs';
import { assertGlobalSearch } from './global-search.mjs';

const read = (file) => readFileSync(file, 'utf8');
const releases = [...read('CHANGELOG.md').matchAll(/^## (\S+) - (\d{4}-\d{2}-\d{2})$/gm)];

for (const root of ['dist', 'offline']) {
  const page = (path) => read(root + path + 'index.html');
  const prefix = root === 'dist' ? '/' : '../';

  test(`Static pages have shared navigation, a single title and only the global search dialog in ${root}`, () => {
    for (const path of [...infoPaths, ...categoryPaths]) {
      const html = page(path);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(new Set(ids).size, ids.length, path);
      assert.equal(html.match(/<h1\b/g)?.length, 1, path);
      assert.equal(html.match(/<ui-dialog\s/g)?.length, 1, path);
      assertGlobalSearch(html, root + path + 'index.html');
      for (const id of ['how', 'catalogLink', 'site-version', 'all']) assert.ok(ids.includes(id), path);
      assert.ok(html.includes('href="https://github.com/dianprata/galaicons"'), path);
      const footer = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
      for (const label of ['Guide', 'License', 'Changelog', 'About', 'Catalog']) {
        assert.ok(footer?.includes('>' + label + '</a>'), path + label);
      }
    }
  });

  test(`Guide has bilingual search, export actions and framework examples in ${root}`, () => {
    const html = page('/guide/');
    assert.ok(html.includes('English or Indonesian') && html.includes('lang="id">rumah</span>'));
    assert.ok(html.includes(root === 'dist' ? 'href="/icons/#search"' : 'href="../icons/index.html#search"'));
    for (const text of ['⌘ K', 'Ctrl + K', 'Copy SVG', 'Download SVG', 'Copy as PNG', 'Download PNG',
      'Export ZIP', 'HeartIcon.jsx', 'HeartIcon.vue', 'HeartIcon.astro']) assert.ok(html.includes(text), text);
    assert.equal(html.match(/<pre\b/g)?.length, 3);
    assert.ok(!html.includes('<script setup>'));
  });

  test(`License links to unmodified icon and code licenses in ${root}`, () => {
    const html = page('/license/');
    for (const [link, original] of [['icons/LICENSE.txt', 'icons/LICENSE.txt'], ['LICENSE.txt', 'LICENSE']]) {
      assert.ok(html.includes(`href="${prefix}${link}"`), link);
      assert.equal(read(root + '/' + link), read(original));
    }
  });

  test(`Changelog shows each dated release in order and excludes drafts in ${root}`, () => {
    const html = page('/changelog/');
    const entries = [...html.matchAll(/<article id="v([^"]+)"[\s\S]*?<time datetime="([^"]+)"/g)];
    assert.deepEqual(entries.map((m) => m.slice(1)), releases.map((m) => m.slice(1)));
    assert.ok(!html.includes('Unreleased'));
  });

  test(`Categories show every design once in catalog order with all three SVGs in ${root}`, () => {
    for (const key of Object.keys(categories)) {
      const html = page(`/categories/${key}/`);
      const cards = [...html.matchAll(/<li\b[^>]*>\s*<a\b[^>]*href="[^"]*icons\/([^/]+)\/(?:index.html)?"[\s\S]*?<\/a>/g)];
      assert.deepEqual(cards.map((m) => m[1]), icons.filter((i) => i.group === key).map((i) => i.id));
      for (const [card, id] of cards) {
        const drawings = card.match(/<svg\b[\s\S]*?<\/svg>/g);
        assert.deepEqual(drawings, styles.map((style) => getIcon(id, style)), id);
      }
    }
  });
}
