import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { parseReleases } from '../src/lib/releases.mjs';

test('The changelog keeps every published version and its own historical counts', () => {
  const markdown = readFileSync('CHANGELOG.md', 'utf8');
  const releases = parseReleases(markdown);
  const versions = [...markdown.matchAll(/^## (\S+) - \d{4}-\d{2}-\d{2}$/gm)].map((m) => m[1]);
  assert.deepEqual(releases.map((entry) => entry.version), versions);
  assert.equal(releases[0].version, JSON.parse(readFileSync('package.json', 'utf8')).version);
  const first = releases.find((entry) => entry.version === '0.1.0-beta.1');
  assert.equal(first.counts, '400 icons · 20 categories · 1,200 SVGs');
  assert.match(first.html, /<h3>Icon library<\/h3><ul><li>/);
  assert.match(first.html, /<code>⌘ K<\/code>/);
  assert.doesNotMatch(first.html, /400 icons/);
});

test('Unreleased notes stay private, even when the next entry has no notes', () => {
  const counts = '10,023 icons · 40 categories · 30,069 SVGs';
  const markdown = [
    '# Changelog', '## Unreleased', '- Draft', '## 10.12.30 - 2026-12-28', '', counts, '',
    '## 10.12.30-beta.11 - 2026-12-28', '- **Copy** the icon', '  to the clipboard.', '- Save it.',
    '## 10.12.30-beta.9 - 2026-12-27',
  ].join('\r\n');
  assert.deepEqual(parseReleases(markdown), [
    { version: '10.12.30', date: '2026-12-28', counts, html: '' },
    {
      version: '10.12.30-beta.11', date: '2026-12-28', counts: '',
      html: '<ul><li><strong>Copy</strong> the icon to the clipboard.</li><li>Save it.</li></ul>',
    },
    { version: '10.12.30-beta.9', date: '2026-12-27', counts: '', html: '' },
  ]);
});

test('Only trusted formatting tags are generated, even inside headings, code and bold text', () => {
  const [release] = parseReleases([
    '## 1.0.0 - 2026-12-28', '### <script> & notes', '<img src="https://example.org">',
    '- **</li>**', '- `<svg>**keep**</svg>`', '- ![picture](https://example.org)',
  ].join('\n'));
  assert.match(release.html, /<h3>&lt;script&gt; &amp; notes<\/h3>/);
  assert.ok(release.html.includes('<strong>&lt;/li&gt;</strong>'));
  assert.ok(release.html.includes('<code>&lt;svg&gt;**keep**&lt;/svg&gt;</code>'));
  assert.doesNotMatch(release.html, /<(?!\/?(?:h3|p|ul|li|strong|code)>)/);
});
