import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { icons } from '../src/index.mjs';

const read = (file) => readFileSync(file, 'utf8');
const head = read('dist/index.html').split('</head>')[0];
const home = 'https://galaicons.dev/';
const meta = new Map(
  [...head.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map(
    ([, key, value]) => [key, value],
  ),
);

function pngSize(path) {
  const bytes = readFileSync(path);
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', path);
  return [bytes.readUInt32BE(16), bytes.readUInt32BE(20)];
}

test('The sitemap and robots file point to the single canonical site', () => {
  const canonical = [...head.matchAll(/<link rel="canonical" href="([^"]+)"/g)];
  assert.deepEqual(
    canonical.map((m) => m[1]),
    [home],
  );
  const locations = [...read('dist/sitemap.xml').matchAll(/<loc>([^<]+)<\/loc>/g)];
  assert.deepEqual(
    locations.map((m) => m[1]),
    [home],
  );
  const robots = read('dist/robots.txt');
  assert.match(robots, /^User-agent: \*\s+Allow: \/$/m);
  assert.ok(robots.includes('Sitemap: ' + home + 'sitemap.xml'));
});

test('Structured data identifies the gallery and its current build', () => {
  const data = JSON.parse(
    head.match(/<script type="application\/ld\+json">([\s\S]+?)<\/script>/)[1],
  );
  assert.equal(data['@context'], 'https://schema.org');
  assert.equal(data['@type'], 'WebSite');
  assert.equal(data.name, 'galaicons');
  assert.equal(data.url, home);
  assert.ok(data.description && data.description === meta.get('description'));
  assert.equal(data.image, meta.get('og:image'));
  assert.equal(data.mainEntity['@type'], 'WebApplication');
  assert.equal(data.mainEntity.url, home);
  assert.equal(data.mainEntity.softwareVersion, JSON.parse(read('package.json')).version);
});

test('Link previews match the gallery and the published image dimensions', () => {
  const title = head.match(/<title>([^<]+)<\/title>/)[1];
  assert.ok(title.includes(icons.length.toLocaleString('en-US')));
  assert.equal(meta.get('og:url'), home);
  assert.equal(meta.get('twitter:card'), 'summary_large_image');
  for (const prefix of ['og:', 'twitter:']) {
    assert.equal(meta.get(prefix + 'title'), title);
    assert.equal(meta.get(prefix + 'description'), meta.get('description'));
    assert.equal(meta.get(prefix + 'image'), home + 'galaicons.png');
    assert.ok(meta.get(prefix + 'image:alt'));
  }
  const dimensions = pngSize('dist/galaicons.png');
  assert.deepEqual(dimensions, [1200, 630]);
  assert.deepEqual(
    dimensions,
    ['width', 'height'].map((key) => Number(meta.get('og:image:' + key))),
  );
  assert.deepEqual(pngSize('.github/social-preview.png'), [1280, 640]);
});

test('Browser icons cover desktops and home screens and are embedded offline', () => {
  const offline = read('offline/index.html').split('</head>')[0];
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
});

test('Icon data loads with the entry and stays bundled offline', () => {
  const chunk = head.match(/rel="modulepreload" href="\/_astro\/(icons\.[\w-]+\.js)"/)?.[1];
  const entry = head.match(/<script type="module" src="([^"]+)"/)?.[1];
  assert.ok(chunk && entry);
  assert.ok(read('dist' + entry).includes('./' + chunk));
  assert.ok(read('dist/_astro/' + chunk).length);
  assert.match(
    read('dist/_headers'),
    /^\/_astro\/\*\s+Cache-Control: public, max-age=31536000, immutable$/m,
  );
  assert.doesNotMatch(read('offline/index.html'), /<link rel="modulepreload"/);
});
