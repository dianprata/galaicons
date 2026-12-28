import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getIcon, names, styles } from '../src/index.mjs';
import { relatedIcons } from '../src/lib/related.mjs';
import { assertGlobalSearch } from './global-search.mjs';

const read = (path) => readFileSync(path, 'utf8');

test('Each gallery dialog opens details separately so the current search and edits survive', () => {
  for (const file of ['index.html', 'icons/index.html']) {
    const html = read('dist/' + file);
    const [dialog] = html.match(/<ui-dialog id="detail">[\s\S]*?<\/ui-dialog>/);
    const [link] = dialog.match(/<a\b[^>]*id="viewDetails"[^>]*>[\s\S]*?<\/a>/);
    assert.match(link, /data-icon-base="\/icons\/"/);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="noopener"/);
    assert.match(link, />\s*View details/);
  }
});

test('All detail pages show the correct artwork and open the matching style for editing', () => {
  for (const id of names) {
    const file = `icons/${id}/index.html`;
    const hosted = read('dist/' + file);
    const offline = read('offline/' + file);
    assertGlobalSearch(hosted, 'dist/' + file);
    assertGlobalSearch(offline, 'offline/' + file);
    for (const page of [hosted, offline]) {
      const nav = page.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0];
      assert.ok(nav?.includes('href="https://github.com/dianprata/galaicons"'), id);
    }
    const ids = [...hosted.matchAll(/\sid="([^"]+)"/g)].map(([, value]) => value);
    assert.equal(new Set(ids).size, ids.length, id);
    assert.ok(ids.includes('copyLink') && ids.includes('iconUrl'), id);
    assert.ok(!ids.includes('viewDetails'), id);
    const [article] = hosted.match(/<article\b[\s\S]*?<\/article>/);
    assert.ok(article.includes(`>${id}</h1>`), id);
    const cards = [...article.matchAll(/<ui-dialog-trigger\b[^>]*>[\s\S]*?<\/ui-dialog-trigger>/g)];
    assert.equal(cards.length, styles.length, id);
    for (const [i, style] of styles.entries()) {
      const [card] = cards[i];
      assert.ok(card.includes(`for="detail" payload="${id}"`), id);
      assert.ok(card.includes(`data-variant="${style}"`), id);
      assert.ok(card.includes(getIcon(id, style)), id + ' ' + style);
      assert.ok(offline.includes(card), id);
    }
    assert.match(article, /href="\/icons\/"/, id);
    const links = [...article.matchAll(/href="\/icons\/([^/"]+)\/"/g)];
    assert.deepEqual(links.map(([, name]) => name), relatedIcons(id).map((item) => item.id), id);
  }
});
