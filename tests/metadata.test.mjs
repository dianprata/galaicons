import test from 'node:test';
import assert from 'node:assert/strict';
import { hash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { categories, icons, styles } from '../src/index.mjs';

const read = (file) => readFileSync(file, 'utf8');
const home = 'https://galaicons.dev/';
const pages = [
  ['index.html', home],
  ['icons/index.html', home + 'icons/'],
];
const sections = [
  'guide/', 'license/', 'changelog/', 'about/',
  ...Object.keys(categories).map((key) => `categories/${key}/`),
];

function pngSize(path, bytes = readFileSync(path)) {
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', path);
  assert.equal(bytes.toString('ascii', 12, 16), 'IHDR', path);
  assert.equal(bytes.subarray(-8, -4).toString('ascii'), 'IEND', path);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

test('The static build has a distinct 1200 × 630 share image for every icon', () => {
  const seen = new Map();
  for (const { id } of icons) {
    const file = `dist/social/${id}.png`;
    const bytes = readFileSync(file);
    assert.deepEqual(pngSize(file, bytes), [1200, 630], file);
    const key = hash('sha256', bytes);
    assert.ok(!seen.has(key), `${file} duplicates the preview for ${seen.get(key)}`);
    seen.set(key, id);
  }
});

test('Legacy catalog bookmarks redirect permanently to the icon gallery and its sprite', () => {
  const rules = read('dist/_redirects').trim().split(/\r?\n/).map((line) => line.trim().split(/\s+/));
  for (const from of ['/catalog', '/catalog/', '/catalog/index.html', '/catalog/sprite.svg']) {
    const to = from.endsWith('.svg') ? '/icons/sprite.svg' : '/icons/';
    assert.deepEqual(rules.filter(([source]) => source === from), [[from, to, '301']]);
  }
});

test('Open tabs can still load unchanged modules at their original URLs', () => {
  // Serve in place so relative imports in an older tab keep the same module identity.
  assert.match(read('dist/_redirects'), /^\/_astro\/\*\s+\/_assets\/:splat\s+200$/m);
});

test('Missing chunks and fonts never inherit a long cache lifetime', () => {
  const headers = read('dist/_headers');
  const paths = headers.match(/^\/\S+/gm);
  assert.ok(paths.length <= 100);
  assert.equal(new Set(paths).size, paths.length);
  for (const path of ['/_astro/*', '/_assets/*', '/fonts/*.woff2']) {
    assert.ok(headers.includes(path + '\n  Cache-Control: no-store\n'), path);
  }
  for (const page of ['index.html', 'icons/index.html', 'icons/angklung/index.html', '404.html']) {
    const html = read('dist/' + page);
    assert.doesNotMatch(html, /\/_astro\//, page);
    assert.match(html, /\/_assets\/search\.[\w-]+\.js/, page);
  }
});

test('Only files in this build override no-store, with one policy per asset', () => {
  const expected = new Map();
  for (const file of readdirSync('dist/_assets')) {
    assert.match(file, /\.[\w-]{8}\.(js|css|svg)$/);
    expected.set('/_assets/' + file, 'public, max-age=31536000, immutable');
  }
  for (const file of readdirSync('dist/fonts').filter(name => name.endsWith('.woff2'))) {
    expected.set('/fonts/' + file, 'public, max-age=604800');
  }
  const rules = read('dist/_headers').trim().split(/\n\n+/);
  for (const rule of rules) {
    const [path, ...fields] = rule.split('\n');
    if (!fields.some(line => line.includes('max-age') || line.includes('immutable'))) continue;
    assert.ok(expected.has(path), path);
    assert.deepEqual(fields, ['  ! Cache-Control', '  Cache-Control: ' + expected.get(path)], path);
    expected.delete(path);
  }
  assert.equal(expected.size, 0, [...expected.keys()].join(', '));
});

test('The sitemap lists the galleries, information pages, categories and icons exactly once', () => {
  const locations = [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
  const expected = new Set([
    ...pages.map(([, url]) => url),
    ...sections.map((path) => home + path),
    ...icons.map(({ id }) => `${home}icons/${id}/`),
  ]);
  assert.equal(locations.length, expected.size);
  assert.deepEqual(new Set(locations.map((m) => m[1])), expected);
  const robots = read('dist/robots.txt');
  assert.match(robots, /^User-agent: \*\s+Allow: \/$/m);
  assert.ok(robots.includes('Sitemap: ' + home + 'sitemap.xml'));
});

function checkCanonical(head, url) {
  const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.deepEqual(canonical.map((m) => m[1]), [url]);
  assert.ok(head.includes(`property="og:url" content="${url}"`), url);
}

function structuredData(head) {
  return JSON.parse(
    head.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1],
  );
}

function metadata(head) {
  const meta = new Map();
  for (const [, key, value] of head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)) {
    if (key === 'og:image' || key === 'twitter:image') assert.ok(!meta.has(key), 'Duplicate ' + key);
    meta.set(key, value);
  }
  return meta;
}

function checkShareImage(meta, page, file, id) {
  const image = id ? `${home}social/${id}.png` : home + 'galaicons.png';
  assert.equal(page.image, image, file);
  assert.equal(meta.get('og:image'), image, file);
  assert.equal(meta.get('twitter:image'), image, file);
  assert.equal(meta.get('twitter:card'), 'summary_large_image', file);
  assert.equal(meta.get('og:image:type'), 'image/png', file);
  assert.equal(meta.get('og:image:width'), '1200', file);
  assert.equal(meta.get('og:image:height'), '630', file);
  const alt = meta.get('og:image:alt');
  assert.ok(alt?.trim(), file);
  assert.equal(meta.get('twitter:image:alt'), alt, file);
  if (id) {
    assert.doesNotMatch(alt, /[<>]|&(?!\w+;|#\d+;)/, file);
    const words = alt.toLowerCase().replaceAll('-', ' ');
    assert.ok(words.includes(id.replaceAll('-', ' ')), file);
    for (const style of styles) assert.ok(words.includes(style.replaceAll('-', ' ')), file);
  }
}

test('Home, catalog and About metadata describe the same number of designs online and offline', () => {
  const designs = icons.length.toLocaleString('en-US');
  for (const root of ['dist', 'offline']) {
    for (const page of ['index.html', 'icons/index.html', 'about/index.html']) {
      const html = read(`${root}/${page}`);
      const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
      assert.ok(description?.includes(designs), page);
      assert.ok(html.includes(`<meta property="og:description" content="${description}"`), page);
    }
  }
});

test('Information and category pages keep distinct titles, descriptions and public URLs offline', () => {
  for (const root of ['dist', 'offline']) {
    const titles = new Set();
    const descriptions = new Set();
    for (const path of sections) {
      const file = `${root}/${path}index.html`;
      const head = read(file).split('</head>', 1)[0];
      checkCanonical(head, home + path);
      const page = structuredData(head);
      assert.equal(page.url, home + path, file);
      checkShareImage(metadata(head), page, file);
      const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
      assert.ok(title?.trim() && description?.trim(), file);
      assert.ok(!titles.has(title) && !descriptions.has(description), file);
      titles.add(title);
      descriptions.add(description);
    }
  }
});

test('Each hosted and offline icon has distinct metadata and identifies the licensed artwork', () => {
  for (const root of ['dist', 'offline']) {
    const titles = new Set();
    const descriptions = new Set();
    for (const { id } of icons) {
      const url = `${home}icons/${id}/`;
      const file = `${root}/icons/${id}/index.html`;
      const head = read(file).split('</head>', 1)[0];
      checkCanonical(head, url);
      const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
      const description = head.match(/<meta name="description" content="([^"]+)"/)?.[1];
      const name = id.replaceAll('-', ' ');
      assert.ok(title?.toLowerCase().includes(name), file);
      assert.ok(description?.toLowerCase().includes(name), file);
      titles.add(title);
      descriptions.add(description);
      const page = structuredData(head);
      checkShareImage(metadata(head), page, file, id);
      assert.equal(page['@type'], 'WebPage', file);
      assert.equal(page.url, url, file);
      assert.equal(page.mainEntity['@type'], 'ImageObject', file);
      assert.equal(page.mainEntity.license, home + 'icons/LICENSE.txt', file);
    }
    assert.equal(titles.size, icons.length, root);
    assert.equal(descriptions.size, icons.length, root);
  }
});

function checkStructuredData(head, meta, url) {
  const data = structuredData(head);
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(data['@type'], url === home ? 'WebSite' : 'CollectionPage');
  assert.equal(data.name, url === home ? 'galaicons' : meta.get('og:title'));
  assert.equal(data.url, url);
  assert.ok(data.description && data.description === meta.get('description'));
  assert.equal(data.image, meta.get('og:image'));
  assert.equal(data.mainEntity['@type'], 'WebApplication');
  assert.equal(data.mainEntity.url, url);
  assert.equal(data.mainEntity.softwareVersion, JSON.parse(read('package.json')).version);
}

function checkPreviews(head, meta) {
  const title = head.match(/<title>([^<]+)<\/title>/)[1];
  assert.ok(title.includes((icons.length * styles.length).toLocaleString('en-US')));
  for (const prefix of ['og:', 'twitter:']) {
    assert.equal(meta.get(prefix + 'title'), title);
    assert.equal(meta.get(prefix + 'description'), meta.get('description'));
  }
  assert.deepEqual(pngSize('dist/galaicons.png'), [1200, 630]);
  assert.deepEqual(pngSize('.github/social-preview.png'), [1280, 640]);
}

function checkBrowserIcons(head, offline) {
  for (const [name, size] of [
    ['favicon-96.png', 96],
    ['apple-touch-icon.png', 180],
  ]) {
    assert.ok(head.includes('href="/' + name + '"'));
    assert.deepEqual(pngSize('dist/' + name), [size, size]);
    assert.ok(offline.includes('data:image/png;base64,' + readFileSync('dist/' + name, 'base64')));
  }
  assert.match(head, /rel="icon" href="\/mark\.svg"/);
  const ico = readFileSync('dist/favicon.ico');
  assert.equal(ico.readUInt16LE(2), 1);
  assert.deepEqual(
    Array.from({ length: ico.readUInt16LE(4) }, (_, i) => ico[6 + 16 * i]),
    [16, 32, 48],
  );
}

for (const [file, url] of pages) {
  const hosted = read('dist/' + file).split('</head>')[0];
  const portable = read('offline/' + file).split('</head>')[0];
  const meta = metadata(hosted);

  test('Canonical and social links identify ' + url, () => {
    for (const markup of [hosted, portable]) {
      checkCanonical(markup, url);
      checkShareImage(metadata(markup), structuredData(markup), file);
    }
  });

  test('Structured data and build version for ' + file, () => {
    for (const markup of [hosted, portable]) checkStructuredData(markup, meta, url);
  });
  test('Link previews and image dimensions for ' + file, () => checkPreviews(hosted, meta));
  test('Hosted and embedded browser icons for ' + file, () => checkBrowserIcons(hosted, portable));

  test('Only the full gallery preloads all drawings and both galleries work offline for ' + file, () => {
    const chunk = hosted.match(/rel="modulepreload" href="\/_assets\/(icons\.[\w-]+\.js)"/)?.[1];
    const page = read('dist/' + file);
    const entry = page.match(/<script type="module" src="([^"]+)"/)?.[1];
    assert.ok(entry && hosted.includes('rel="modulepreload" href="' + entry + '"'));
    assert.equal(Boolean(chunk), file === 'icons/index.html');
    if (chunk) assert.ok(read('dist/_assets/' + chunk).length);
    else assert.match(page, /id="page-artwork"/);
    assert.doesNotMatch(portable, /<link rel="modulepreload"/);
  });
}
