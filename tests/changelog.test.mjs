import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { getIcon, styles } from '../src/index.mjs';
import { parseReleases } from '../src/lib/releases.mjs';

const releases = parseReleases(readFileSync('CHANGELOG.md', 'utf8'));

for (const dir of ['dist', 'offline']) {
  const html = readFileSync(dir + '/changelog/index.html', 'utf8');
  const articles = new Map([...html.matchAll(/<article id="v([^"]+)"[^>]*>[\s\S]*?<\/article>/g)]
    .map(([article, version]) => [version, article]));

  test('Version links, current marker and disclosures match the published releases in ' + dir, () => {
    const nav = html.match(/<nav\b[^>]*id="versionNav"[\s\S]*?<\/nav>/)[0];
    const links = [...nav.matchAll(/<a\b[^>]*href="#v([^"]+)"[^>]*>/g)];
    assert.deepEqual(links.map(([, version]) => version), releases.map(r => r.version));
    assert.deepEqual(links.filter(([tag]) => tag.includes('aria-current="location"')).map(m => m[1]), [releases[0].version]);
    assert.deepEqual([...html.matchAll(/<article id="v([^"]+)"[^>]*\bdata-current\b/g)].map(m => m[1]), [releases[0].version]);
    assert.match(nav, /aria-controls="releases"/);
    assert.match(nav, /aria-controls="versionLinks"/);
    for (const [i, { version, html: notes }] of releases.entries()) {
      const article = articles.get(version);
      assert.match(article, /<details\b[^>]*>\s*<summary\b[^>]*>[\s\S]*?<\/summary>/);
      assert.equal(/<details\b[^>]*\sopen\b/.test(article), i < 5, version);
      assert.ok(article.includes(notes), version);
    }
    assert.match(articles.get('0.17.1'), /data-kind="Fixed"/);
    assert.deepEqual([...articles.get('0.17.0').matchAll(/data-kind="(\w+)"/g)].map(m => m[1]), ['Improved', 'Fixed']);
    assert.match(articles.get('0.16.1'), /data-kind="Fixed"/);
    assert.match(articles.get('0.16.0'), /data-kind="New"/);
    assert.deepEqual([...articles.get('0.13.0').matchAll(/data-kind="(\w+)"/g)].map(m => m[1]), ['New', 'Improved', 'Fixed']);
  });

  test('The download comparison shows historical data and includes all eight pages in ' + dir, () => {
    const chart = articles.get('0.13.0');
    assert.match(chart, /id="downloadChart"/);
    const options = [...chart.matchAll(/<option\b[^>]*data-before="(\d+)" data-after="(\d+)"[^>]*>([^<]+)<\/option>/g)];
    assert.equal(options.length, 8);
    assert.deepEqual(options[0].slice(1), ['395', '265', 'Home']);
    assert.deepEqual(options.at(-1).slice(1), ['381', '189', 'Changelog']);
    for (const [, before, after, page] of options) {
      assert.ok(Number(before) > Number(after) && Number(after) > 0, page);
    }
    assert.match(chart, /395 KB[\s\S]*265 KB[\s\S]*33% smaller/);
  });

  test('The interactive artwork stays with its original release in ' + dir, () => {
    assert.match(articles.get('0.12.0'), /mascot-eyes[\s\S]*aria-pressed="false"/);
    assert.doesNotMatch(html, /data-not-found\b/);
    const camera = articles.get('0.11.0');
    for (const style of styles) {
      assert.ok(camera.includes(getIcon('camera', style)));
      assert.ok(camera.includes('name="release-style" value="' + style + '"'));
    }
    const playground = articles.get('0.10.0');
    assert.match(playground, /id="releaseSize" type="range" min="16" max="96" value="64"/);
    assert.equal(playground.match(/name="release-color"/g)?.length, 6);
    const copy = articles.get('0.9.0');
    assert.match(copy, /id="releaseCopy"[\s\S]+id="releaseCopyStatus"[\s\S]+id="releaseManual"/);
    const source = copy.match(/<textarea\b[^>]*id="releaseSource"[^>]*>([\s\S]*?)<\/textarea>/)[1];
    const svg = getIcon('rocket', 'two-tone', { color: '#00764F', size: 64 });
    assert.equal(source.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&quot;', '"'), svg);
    assert.ok(copy.includes(svg));
  });
}
