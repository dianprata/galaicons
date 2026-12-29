import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { categories, icons, getIcon, styles } from '../src/index.mjs';
import { variants } from '../src/lib/catalog.mjs';
import { iconCode } from '../src/lib/icon-code.mjs';
import { infoPaths, categoryPaths } from '../src/lib/site-pages.mjs';
import { assertGlobalSearch } from './global-search.mjs';

const read = (file) => readFileSync(file, 'utf8');
const releases = [...read('CHANGELOG.md').matchAll(/^## (\S+) - (\d{4}-\d{2}-\d{2})$/gm)];

for (const root of ['dist', 'offline']) {
  const page = (path) => read(root + path + 'index.html');
  const prefix = root === 'dist' ? '/' : '../';

  test(`Static pages have shared navigation, a single title and the expected dialogs in ${root}`, () => {
    for (const path of [...infoPaths, ...categoryPaths]) {
      const html = page(path);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(new Set(ids).size, ids.length, path);
      assert.equal(html.match(/<h1\b/g)?.length, 1, path);
      const dialogs = [...html.matchAll(/<ui-dialog\s[^>]*\bid="([^"]+)"/g)].map((m) => m[1]);
      assert.deepEqual(dialogs.sort(), categoryPaths.includes(path)
        ? ['collections', 'detail', 'globalSearch'] : ['globalSearch'], path);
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
    assert.ok(html.includes('English or Indonesian'));
    assert.match(html, /<span\b[^>]*lang="id"[^>]*>rumah<\/span>/);
    assert.ok(html.includes(root === 'dist' ? 'href="/icons/chat-pin/"' : 'href="../icons/chat-pin/index.html"'));
    const designs = icons.length.toLocaleString('en-US');
    const total = (icons.length * styles.length).toLocaleString('en-US');
    assert.ok(html.includes(`${designs} designs, ${total} SVGs`));
    assert.ok(html.includes(root === 'dist' ? 'href="/icons/#search"' : 'href="../icons/index.html#search"'));
    for (const text of ['⌘ K', 'Ctrl + K', 'Copy SVG', 'Download SVG', 'Copy as PNG', 'Download PNG',
      'Export ZIP', 'HeartIcon.jsx', 'HeartIcon.vue', 'HeartIcon.astro']) assert.ok(html.includes(text), text);
    assert.ok(!html.includes('<script setup>'));
    assert.equal(html.match(/<details\b/g)?.length, 3);
  });

  test(`Guide contents link to each topic in reading order in ${root}`, () => {
    const html = page('/guide/');
    const contents = html.match(/<nav\b[^>]*id="guideContents"[\s\S]*?<\/nav>/)?.[0];
    const targets = [...contents.matchAll(/href="#([^"]+)"/g)].map((m) => m[1]);
    assert.equal(targets.length, 6);
    assert.deepEqual(targets, [...html.matchAll(/<section\b[^>]*id="([^"]+)"/g)].map((m) => m[1]));
    assert.equal(contents.match(/aria-current="location"/g)?.length, 1);
  });

  test(`The Guide preview and all four copyable snippets use the same icon settings in ${root}`, () => {
    const html = page('/guide/');
    const formats = ['html', 'jsx', 'vue', 'astro'];
    const tabs = [...html.matchAll(/<ui-tabs-tab\b[^>]*value="([^"]+)"/g)];
    const panels = [...html.matchAll(/<ui-tabs-panel\b[^>]*value="([^"]+)"[^>]*>[\s\S]*?<code\b[^>]*data-source[^>]*>([\s\S]*?)<\/code>/g)];
    assert.deepEqual(tabs.map((m) => m[1]), formats);
    assert.deepEqual(panels.map((m) => m[1]), formats);
    assert.ok(html.includes('id="guideCopy"') && html.includes('id="guideManual"'));
    for (const [, format, text] of panels) {
      const { svg, code } = iconCode('heart', 'two-tone', { color: '#CE3567', size: 64 }, format);
      assert.ok(html.includes(svg));
      const decoded = text.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
      assert.equal(decoded, code);
    }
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

  test(`Category stickers, style filters, ZIP counts and neighbors match the catalog in ${root}`, () => {
    const keys = Object.keys(categories);
    for (const [index, key] of keys.entries()) {
      const html = page(`/categories/${key}/`);
      const ids = icons.filter((i) => i.group === key).map((i) => i.id);
      const art = html.match(/<div\b[^>]*data-category-art[\s\S]*?<\/div>/)?.[0];
      const stickers = [...art.matchAll(/data-icon="([^"]+)"/g)].map((m) => m[1]);
      assert.equal(new Set(stickers).size, 3, key);
      assert.ok(stickers.includes(categories[key][1]) && stickers.every((id) => ids.includes(id)), key);
      const filter = html.match(/<ui-segmented-control\s[^>]*id="categoryStyles"[\s\S]*?<\/ui-segmented-control>/)?.[0];
      assert.deepEqual([...filter.matchAll(/data-style="([^"]+)"/g)].map((m) => m[1]), ['all', ...styles], key);
      assert.ok(html.includes('id="categoryDownload"') && html.includes(ids.length * styles.length + ' SVGs'), key);
      for (const [rel, step] of [['prev', -1], ['next', 1]]) {
        const neighbor = keys[(index + step + keys.length) % keys.length];
        const target = root === 'dist' ? `/categories/${neighbor}/` : `../${neighbor}/index.html`;
        const link = html.match(new RegExp(`<a\\b[^>]*rel="${rel}"[^>]*>`))?.[0];
        assert.ok(link?.includes(`href="${target}"`), key + ' ' + rel);
      }
    }
  });

  test(`Category cards link to each design in order and expose all SVGs for preview and copy in ${root}`, () => {
    for (const key of Object.keys(categories)) {
      const html = page(`/categories/${key}/`);
      const cards = [...html.matchAll(/<li\b[^>]*>\s*<a\b[^>]*href="[^"]*icons\/([^/]+)\/(?:index.html)?"[\s\S]*?<\/li>/g)];
      assert.deepEqual(cards.map((m) => m[1]), icons.filter((i) => i.group === key).map((i) => i.id));
      for (const [card, id] of cards) {
        const previews = [...card.matchAll(/<ui-dialog-trigger\s[^>]*>[\s\S]*?<\/ui-dialog-trigger>/g)].map((m) => m[0]);
        const copies = card.match(/<button\b[^>]*data-copy-svg[^>]*>[\s\S]*?<\/button>/g) ?? [];
        assert.equal(previews.length, styles.length, id);
        assert.equal(copies.length, styles.length, id);
        for (const [i, style] of styles.entries()) {
          assert.ok(previews[i].includes('for="detail"') && previews[i].includes(`payload="${id}"`), id);
          assert.ok(previews[i].includes(`data-variant="${style}"`), id);
          assert.ok(previews[i].includes(`aria-label="Preview ${id} ${variants[style]}"`), id);
          assert.equal(previews[i].match(/<svg\b[\s\S]*?<\/svg>/)?.[0], getIcon(id, style), id);
          assert.ok(copies[i].includes(`aria-label="Copy SVG for ${id} (${variants[style]})"`), id);
          const marks = [...copies[i].matchAll(/data-icon="([^"]+)"/g)].map((m) => m[1]);
          assert.deepEqual(marks.sort(), ['check', 'copy'], id + ' ' + style);
          assert.match(copies[i], /<span\b[^>]*\sdata-copy-label\b[^>]*>\s*Copy\b/, id);
          assert.match(copies[i], /<span\b(?![^>]*data-icon=)[^>]*aria-hidden="true"[^>]*>[\s\S]*?\bCopied\s*<\/span>/, id);
        }
      }
    }
  });
}
