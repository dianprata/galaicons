import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { getIcon, icons, names, styles, categories, strokeRange } from '../src/index.mjs';
import { pack } from '../tools/pack.mjs';
import { twoTone } from '../src/sets/two-tone/index.mjs';
import { contours } from '../src/draw.mjs';

test('Catalog IDs, categories and search keywords', () => {
  assert.equal(icons.length, 2000);
  assert.equal(new Set(names).size, icons.length);
  assert.deepEqual(styles, ['outline', 'solid', 'two-tone']);
  for (const [group, [label, symbol]] of Object.entries(categories)) {
    assert.ok(label.trim(), group);
    assert.ok(icons.some((record) => record.group === group && record.id === symbol),
      `${group} must contain its own category icon ${symbol}`);
  }
  for (const record of icons) {
    assert.match(record.id, /^[a-z][a-z0-9-]*$/);
    assert.ok(record.keywords.trim() && categories[record.group]);
    for (const field of ['outline', 'solid', 'tone', 'ink']) {
      const paths = [record[field]].flat().filter(Boolean);
      if (field !== 'ink') assert.ok(paths.length, record.id + ' ' + field);
      for (const d of paths) {
        assert.match(d, /^[Mm][MmLlVvHhCcSsTtQqAaZz0-9, .+-]+$/, record.id + ' ' + field);
      }
    }
  }
  assert.match(icons.find((i) => i.id === 'home').keywords, /rumah/);
  assert.match(icons.find((i) => i.id === 'cart').keywords, /keranjang/);
});

test('Badged icons keep the silhouette of their base icon', () => {
  const families = [
    'home', 'heart', 'camera', 'bell', 'calendar', 'folder', 'file', 'chat',
    'monitor', 'smartphone', 'shield', 'lock', 'browser', 'wallet', 'cart',
  ];
  // Separate objects, open flaps and interrupted contours for diagonal slashes.
  const distinct = new Set([
    'folder-open', 'camera-off', 'camera-bag', 'camera-remote', 'camera-instant',
    'camera-action', 'camera-underwater', 'camera-lens',
  ]);
  for (const family of families) {
    const base = icons.find(icon => icon.id === family);
    const contour = base.outline.match(/^M[^Z]+Z/)?.[0];
    assert.ok(contour, family);
    const variants = icons.filter(({ id, group }) =>
      id.startsWith(family + '-') && group === base.group && !distinct.has(id));
    assert.ok(variants.length, family);
    for (const variant of variants) {
      assert.ok(variant.outline.startsWith(contour), variant.id);
    }
  }
});

test('Scan icons share the four rounded corners of scan-line in every style', () => {
  const scans = icons.filter(({ id }) => id.startsWith('scan-'));
  const reference = scans.find(({ id }) => id === 'scan-line');
  const frame = contours(reference.outline).slice(0, 4).join('');
  const fill = reference.solid[0];
  assert.match(frame, /^M3 8V6\.48Q3 3 6\.48 3H8/);
  assert.equal(contours(fill).length, 4);
  const filled = new Set(['scan-card', 'scan-document', 'scan-eye', 'scan-heart', 'scan-object', 'scan-target']);
  for (const item of scans) {
    assert.ok(item.outline.startsWith(frame), item.id + ' Outline');
    assert.equal(item.solid[0], fill, item.id + ' Solid');
    const layers = twoTone(item);
    if (filled.has(item.id)) {
      assert.equal(layers.light, fill, item.id + ' Two-tone');
      assert.equal(layers.lightStroke, undefined, item.id);
    } else {
      assert.equal(layers.lightStroke, frame, item.id + ' Two-tone');
    }
  }
});

test('Arrow caps stay behind the rounded tip and only the shaft is shaded', () => {
  const arrows = icons.filter(({ id }) =>
    /^(arrow|corner)-(up|down|left|right)(-(up|down|left|right))?$/.test(id));
  assert.equal(arrows.length, 12);
  for (const arrow of arrows) {
    const { id, outline } = arrow;
    const [shaft, head] = outline.match(/M[^M]+/g);
    const layers = twoTone(arrow);
    assert.equal(layers.lightStroke, shaft, id);
    assert.equal([layers.darkStroke].flat().join(''), head, id);
    assert.ok(!layers.light && !layers.dark, id);
    // For a symmetric quadratic head the tip is the midpoint of the curve,
    // not the control point. The shaft must meet it from the inside.
    const [x, y] = shaft.split('L').at(-1).split(' ').map(Number);
    const [a, b, cx, cy, u, v] = head.match(/L([^Q]+)Q([^L]+)/).slice(1)
      .flatMap(pair => pair.split(' ').map(Number));
    const dx = (a + 2 * cx + u) / 4 - x;
    const dy = (b + 2 * cy + v) / 4 - y;
    assert.ok(dx * (2 * cx - a - u) + dy * (2 * cy - b - v) >= 0, id);
    assert.ok(Math.hypot(dx, dy) < 0.25, id);
  }
});

test('Share connectors meet the rings without crossing their inner edges', () => {
  const { outline, tone } = icons.find(icon => icon.id === 'share');
  assert.ok(outline.startsWith(tone));
  const links = outline.slice(tone.length).match(/M[^M]+/g);
  assert.equal(links.length, 2);
  for (const [i, link] of links.entries()) {
    const [x1, y1, x2, y2] = link.match(/[\d.]+/g).map(Number);
    const distances = [Math.hypot(x1 - 6, y1 - 12), Math.hypot(x2 - 18, y2 - [5.5, 18.5][i])];
    for (const distance of distances) {
      // A round cap and the ring extend equally far on either side of their paths.
      assert.ok(distance >= 3.25 && distance <= 3.25 + strokeRange.min / 2, link);
    }
  }
});

test('Lens handles, alarm feet and route ends stop at the edges of their rings', () => {
  const atEdge = (id, point, ring) => {
    const [x, y] = point;
    const [cx, cy, radius] = ring;
    const gap = Math.hypot(x - cx, y - cy) - radius;
    assert.ok(gap >= 0 && gap < strokeRange.min / 2, id + ' gap ' + gap);
  };
  const links = (id) => {
    const { outline, tone } = icons.find(item => item.id === id);
    assert.ok(outline.startsWith(tone), id);
    return outline.slice(tone.length).match(/M[^M]+/g)
      .map(path => path.match(/[\d.]+/g).map(Number));
  };
  for (const id of ['search', 'search-check', 'search-x', 'search-more', 'zoom-in', 'zoom-out']) {
    atEdge(id, links(id)[0], [10.5, 10.5, 8]);
  }
  for (const id of ['alarm-clock', 'alarm-check', 'alarm-plus', 'alarm-x']) {
    const [, , leftFoot, rightFoot] = links(id);
    for (const foot of [leftFoot, rightFoot]) atEdge(id, foot, [12, 13, 8.375]);
  }
  const [route] = links('route');
  atEdge('route start', route, [5.5, 5.5, 2.75]);
  atEdge('route end', route.slice(-2), [18.5, 18.5, 2.75]);
});

test('Sparkles keeps the same small four-point star in all three styles', () => {
  const item = icons.find(icon => icon.id === 'sparkles');
  const [main, accent] = item.solid;
  assert.equal(item.outline, main);
  assert.equal(item.ink, accent);
  assert.equal(twoTone(item).light, accent);
});

test('Menu, grip and loader dots have filled centers even at the thinnest stroke', () => {
  for (const id of ['more', 'more-vertical', 'grip-horizontal', 'grip-vertical', 'loader-dots']) {
    const { outline, ink } = icons.find(item => item.id === id);
    assert.deepEqual(ink, outline, id);
  }
});

test('All SVGs correspond to the source and have distinct variants', () => {
  const variants = new Set();
  for (const style of styles) {
    const dir = join('icons', style);
    const files = readdirSync(dir)
      .filter((file) => file.endsWith('.svg'))
      .sort();
    assert.deepEqual(files, names.map((id) => id + '.svg').sort());
    for (const name of names) {
      const path = join(dir, name + '.svg');
      const xml = getIcon(name, style);
      assert.equal(readFileSync(path, 'utf8'), xml + '\n', path);
      assert.match(xml, /viewBox="0 0 24 24"/);
      assert.ok(xml.includes('currentColor'));
      if (style === 'outline') assert.ok(xml.includes('stroke-width="1.8"'), path);
      if (style === 'solid') assert.doesNotMatch(xml, /stroke=/, path);
      assert.equal(xml.includes('<g opacity=".4">'), style === 'two-tone', path);
      variants.add(xml);
    }
  }
  assert.equal(variants.size, icons.length * styles.length);
});

test('The standalone archive contains all SVGs and the icon license', () => {
  const expected = new Map();
  for (const style of styles) {
    for (const name of names) {
      expected.set(style + '/' + name + '.svg', getIcon(name, style) + '\n');
    }
  }
  expected.set('LICENSE.txt', readFileSync('icons/LICENSE.txt', 'utf8'));
  const zip = readFileSync('galaicons-svg.zip');
  assert.equal(zip.readUInt32LE(zip.length - 22), 0x06054b50);
  assert.equal(zip.readUInt16LE(zip.length - 12), expected.size);
  assert.ok(zip.equals(pack(expected)), 'The root archive differs from the SVG sources');
});

test('The Astro download matches the standalone archive byte for byte', () => {
  const zip = readFileSync('galaicons-svg.zip');
  assert.ok(zip.equals(readFileSync('dist/galaicons-svg.zip')), 'The Astro download is stale');
});

test('SVG generation accepts sizes and safe colors', () => {
  const mark = getIcon('home', 'two-tone', { size: 48, color: '#007a4e' });
  assert.match(mark, /width="48" height="48"/);
  assert.ok(mark.includes('#007a4e') && !mark.includes('currentColor'));
  assert.throws(() => getIcon('missing'));
  assert.throws(() => getIcon('star', 'flat'));
  assert.throws(() => getIcon('star', 'solid', { size: -1 }));
  assert.throws(() => getIcon('star', 'solid', { color: '" onclick="foo' }));
});

// Resolve links as a static host would, including relative links and CSS font URLs.
const site = 'https://galaicons.test';
function checkAsset(ref, base) {
  if (!ref || ref.startsWith('#')) return;
  const url = new URL(ref.replaceAll('&amp;', '&'), base);
  if (url.origin !== site) return;
  const pathname = decodeURIComponent(url.pathname);
  let file = join('dist', pathname);
  if (statSync(file, { throwIfNoEntry: false })?.isDirectory()) file = join(file, 'index.html');
  const info = statSync(file, { throwIfNoEntry: false });
  assert.ok(info?.isFile() && info.size, base.pathname + ' points to missing or empty ' + file);
  if (file.endsWith('.css')) checkCss(readFileSync(file, 'utf8'), url);
  return pathname;
}

function checkCss(css, base) {
  assert.doesNotMatch(css, /FIGTREE_DATA|BRICOLAGE_DATA/);
  for (const [, ref] of css.matchAll(/url\(\s*["']?([^"'()\s]+)["']?\s*\)/gi)) {
    checkAsset(ref, base);
  }
}

function checkPage(pathname) {
  const base = new URL(pathname, site);
  const html = readFileSync(join('dist', pathname, 'index.html'), 'utf8');
  const markup = html.replace(/<!--[\s\S]*?-->|<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  for (const [, css] of markup.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) checkCss(css, base);
  const page = markup.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '');
  assert.doesNotMatch(page, /\{\{\s*[\w.-]+\s*\}\}|FIGTREE_DATA|BRICOLAGE_DATA/);
  assert.match(page, /<title\b[^>]*>\s*[^\s<]+/i);
  assert.equal([...page.matchAll(/<h1\b/gi)].length, 1);
  const main = page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1];
  assert.ok(main, 'The page must include main content');
  const text = (value) =>
    value
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  assert.ok(text(main.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i)?.[1] ?? ''), 'Empty heading');
  assert.ok(text(main.replace(/<h1\b[^>]*>[\s\S]*?<\/h1>/i, '')), 'Only a heading was rendered');
  const paths = new Set();
  for (const [, ref] of markup.matchAll(/\s(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    paths.add(checkAsset(ref, base));
  }
  assert.ok(paths.has('/galaicons-svg.zip'), pathname + ' must link to the ZIP download');
  for (const [, ref] of html.matchAll(/<script\b[^>]*?\ssrc=["']([^"']+)["']/gi))
    checkAsset(ref, base);
}

for (const pathname of ['/', '/icons/']) {
  test('Astro renders static content and valid local links at ' + pathname, () => checkPage(pathname));
}
