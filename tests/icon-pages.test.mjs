import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getIcon, icons, styles } from '../src/index.mjs';
import { iconFamily, relatedIcons } from '../src/lib/related.mjs';
import { assertGlobalSearch } from './global-search.mjs';

const read = (path) => readFileSync(path, 'utf8');

test('View details stays in the current tab in hosted and offline galleries', () => {
  for (const file of ['dist/index.html', 'dist/icons/index.html', 'offline/index.html', 'offline/icons/index.html']) {
    const html = read(file);
    const [dialog] = html.match(/<ui-dialog id="detail">[\s\S]*?<\/ui-dialog>/);
    const [link] = dialog.match(/<a\b[^>]*id="viewDetails"[^>]*>[\s\S]*?<\/a>/);
    if (file.startsWith('dist/')) assert.match(link, /data-icon-base="\/icons\/"/, file);
    assert.doesNotMatch(link, /\starget=|opens in a new tab/i, file);
    assert.match(link, />\s*View details/, file);
  }
});

function segments(article, id, file) {
  const groups = article.match(/<ui-segmented-control\s[^>]*>[\s\S]*?<\/ui-segmented-control>/g);
  const group = groups?.find((html) => html.includes(' id="' + id + '"'));
  assert.ok(group, file + ' #' + id);
  return [...group.matchAll(/<ui-segmented-control-item\s[^>]*\bvalue="([^"]+)"[^>]*>[\s\S]*?<\/ui-segmented-control-item>/g)];
}

function checkEditor(article, id, file) {
  assert.ok(article.includes('data-icon-page="' + id + '"'), file);
  assert.ok(article.includes('>' + id + '</h1>'), file);
  for (const control of [
    'copyLink', 'iconUrl', 'preview', 'background', 'previewFavorite', 'size', 'color', 'stroke',
    'opacity', 'resetIcon', 'copy', 'download', 'downloadPng', 'sizes', 'contexts', 'code',
    'source', 'copySnippet',
  ]) {
    assert.ok(article.includes(' id="' + control + '"'), file + ' #' + control);
  }
  const copies = article.match(/<button\b[^>]*\sid="copy(?:Link|Snippet)?"[^>]*>[\s\S]*?<\/button>/g) ?? [];
  for (const control of ['copyLink', 'copySnippet', 'copy']) {
    const label = file + ' #' + control;
    const button = copies.find((html) => html.includes(' id="' + control + '"'));
    assert.ok(button, label);
    const marks = [...button.matchAll(/data-icon="([^"]+)"/g)].map((m) => m[1]);
    assert.deepEqual(marks.sort(), ['check', control === 'copyLink' ? 'link' : 'copy'], label);
    assert.match(button, /<span\b[^>]*\sdata-copy-label\b[^>]*>\s*Copy\b/, label);
    assert.match(button, /<span\b(?![^>]*data-icon=)[^>]*aria-hidden="true"[^>]*>[\s\S]*?\bCopied\s*<\/span>/, label);
    assert.doesNotMatch(button, /^<button\b[^>]*\sdata-copied(?=[\s=>])/, label);
  }
  const choices = segments(article, 'detailstyles', file);
  assert.deepEqual(choices.map(([, value]) => value), styles, file);
  for (const [choice, style] of choices) {
    assert.ok(choice.includes(getIcon(id, style)), file + ' ' + style);
  }
  const formats = segments(article, 'codeFormat', file).map(([, value]) => value);
  assert.deepEqual(formats, ['svg', 'html', 'jsx', 'vue', 'astro'], file);
  const backgrounds = [...article.matchAll(/\s(?:value|data-background)="(light|dark|transparent)"/g)];
  assert.deepEqual(backgrounds.map(([, value]) => value).sort(), ['dark', 'light', 'transparent'], file);
  const sizes = [...article.matchAll(/\sdata-size="(\d+)"/g)];
  assert.deepEqual(sizes.map(([, size]) => Number(size)), [16, 20, 24, 32, 48, 64], file);
  const contexts = [...article.matchAll(/\sdata-context="([^"]+)"/g)];
  assert.deepEqual(contexts.map(([, value]) => value).sort(), ['button', 'card', 'input', 'navbar'], file);
  const examples = article.match(/<section\b[^>]*id="contexts"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(examples, file);
  assert.equal((examples.match(/<span\b[^>]*data-sample\b[^>]*aria-hidden="true"/g) ?? []).length, 4, file);
  assert.doesNotMatch(examples, /<(?:div|figure|fieldset|label|details|button)\b[^>]*aria-hidden="true"/, file);
  assert.match(examples, /<button\b[^>]*type="button"[^>]*aria-pressed="false"/, file);
  const options = [...examples.matchAll(/<input\b[^>]*type="radio"[^>]*name="sample-nav"[^>]*value="([^"]+)"[^>]*>/g)];
  assert.equal(options.length, 3, file);
  assert.equal(new Set(options.map(([, value]) => value)).size, 3, file);
  assert.deepEqual(options.filter(([tag]) => /\schecked\b/.test(tag)).map(([, value]) => value), [id], file);
  assert.match(examples, /<details\b[^>]*>\s*<summary\b[\s\S]*?data-card-style[\s\S]*?data-card-color[\s\S]*?data-card-size/, file);
  assert.match(examples, /<label\b[^>]*>[\s\S]*?Input with [^<]+ icon<\/span>\s*<input type="text" name="sample-input"/, file);
}

for (const root of ['dist', 'offline']) {
  test('Every icon has an inline editor, matching artwork and distinct family and related links in ' + root, () => {
    const offline = root === 'offline';
    for (const { id, group } of icons) {
      const file = `${root}/icons/${id}/index.html`;
      const html = read(file);
      assertGlobalSearch(html, file);
      const nav = html.match(/<nav\b[^>]*>[\s\S]*?<\/nav>/)?.[0];
      assert.ok(nav?.includes('href="https://github.com/dianprata/galaicons"'), file);
      const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, value]) => value);
      assert.equal(new Set(ids).size, ids.length, file);
      assert.ok(!ids.includes('viewDetails') && !ids.includes('detail'), file);
      assert.match(html, /<ui-dialog\s[^>]*\bid="collections"/, file);
      assert.doesNotMatch(html, /<ui-dialog-trigger\s[^>]*\bfor="detail"/, file);
      const article = html.match(/<article\b[\s\S]*<\/article>/)?.[0];
      assert.ok(article, file);
      checkEditor(article, id, file);

      const catalog = offline ? '../index.html' : '/icons/';
      const category = offline ? `../../categories/${group}/index.html` : `/categories/${group}/`;
      const iconsLink = article.match(/<a\b[^>]*\shref="([^"]+)"[^>]*>\s*Icons\s*<\/a>/);
      assert.equal(iconsLink?.[1], catalog, file);
      assert.ok(article.includes('href="' + category + '"'), file);
      const family = iconFamily(id).filter((item) => item.id !== id);
      const related = relatedIcons(id, { excludeFamily: true });
      assert.equal(ids.includes('family'), family.length > 0, file);
      assert.equal(ids.includes('related'), related.length > 0, file);
      const pattern = offline ? /href="\.\.\/([^/"]+)\/index\.html"/g : /href="\/icons\/([^/"]+)\/"/g;
      const links = [...article.matchAll(pattern)].map(([, name]) => name);
      assert.deepEqual(links, [...family, ...related].map((item) => item.id), file);
      assert.equal(new Set(links).size, links.length, file);
      assert.ok(!links.includes(id), file);
    }
  });
}
