import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { icons } from '../src/index.mjs';
import { categoryPaths, infoPaths, sitePaths } from '../src/lib/site-pages.mjs';

const read = (file) => readFileSync(file, 'utf8');
const anchorLinks = (html) => [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((m) => m[1]);

test('The offline About page links to separate, unchanged copies of the video and poster', () => {
  const hosted = read('dist/about/index.html');
  const offline = read('offline/about/index.html');
  assert.ok(!offline.includes('data:video/mp4'));
  for (const file of ['media/galaicons.mp4', 'media/galaicons-cover.webp']) {
    assert.ok(hosted.includes(`="/${file}"`), file);
    assert.ok(offline.includes(`="../${file}"`), file);
    assert.ok(!offline.includes(`="/${file}"`), file);
    const original = readFileSync('dist/' + file);
    assert.ok(original.length && original.equals(readFileSync('offline/' + file)), file);
  }
});

for (const root of ['dist', 'offline']) {
  const offline = root === 'offline';
  const base = new URL(`../${root}/`, import.meta.url);
  const page = (path) => new URL(path.slice(1) + 'index.html', base);

  // Match how the static host serves /folder/. A file: URL must point to the actual file.
  function resolve(ref, from) {
    if (offline) assert.doesNotMatch(ref, /^\//, from.href);
    const target = ref.startsWith('/') ? new URL('.' + ref, base) : new URL(ref, from);
    if (!offline && target.pathname.endsWith('/')) target.pathname += 'index.html';
    assert.ok(target.href.startsWith(base.href), `${from.href} → ${ref}`);
    return target;
  }

  test(`No ${root} page links to the retired catalog route`, () => {
    const retired = /\s(?:href|src|action|data-url|data-icon-base)="(?:https?:\/\/galaicons\.dev\/|\/|(?:\.\.?\/)*)catalog(?:[/?#"]|\.html\b)/i;
    for (const path of sitePaths) {
      const link = read(page(path)).match(retired);
      assert.equal(link?.[0], undefined, path);
    }
  });

  test(`New pages resolve local links, fragments and assets in ${root}`, () => {
    for (const path of [...infoPaths, ...categoryPaths]) {
      const from = page(path);
      const html = read(from);
      const refs = html.matchAll(/<(a|link|script|img|source)\b[^>]*?\s(?:href|src)="([^"]+)"[^>]*>/g);
      for (const [tag, element, ref] of refs) {
        if (/^data:/.test(ref) || tag.includes('rel="canonical"')) continue;
        if (element === 'a' && /^https:\/\//.test(ref)) {
          assert.notEqual(new URL(ref).origin, 'https://galaicons.dev', tag);
          continue;
        }
        const target = resolve(ref, from);
        assert.ok(statSync(target).isFile(), `${path} → ${ref}`);
        if (target.hash && target.pathname.endsWith('.html')) {
          const id = decodeURIComponent(target.hash.slice(1));
          assert.ok(read(target).includes(`id="${id}"`), `${path} → ${ref}`);
        }
      }
    }
  });

  test(`Catalog, categories and all icon details link to one another in ${root}`, () => {
    const catalog = page('/icons/');
    const links = anchorLinks(read(catalog));
    const categories = new Set(links.filter((ref) => ref.includes('categories/'))
      .map((ref) => resolve(ref, catalog).pathname));
    assert.deepEqual(categories, new Set(categoryPaths.map((path) => page(path).pathname)));
    for (const path of categoryPaths) {
      const category = page(path);
      const members = icons.filter(({ group }) => path === `/categories/${group}/`);
      const details = anchorLinks(read(category))
        .filter((ref) => /(?:^|\/)icons\/[^/]+\//.test(ref))
        .map((ref) => resolve(ref, category).pathname);
      assert.equal(details.length, members.length, path);
      for (const { id } of members) {
        const icon = page(`/icons/${id}/`);
        assert.ok(details.includes(icon.pathname), id);
        assert.ok(anchorLinks(read(icon)).some((ref) =>
          ref.includes('categories/') && resolve(ref, icon).pathname === category.pathname), id);
      }
    }
  });
}
