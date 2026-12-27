import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { categories, icons, styles } from '../src/index.mjs';

// npm runs preversion before updating the manifests and version afterwards.
const { version } = JSON.parse(readFileSync('package.json', 'utf8'));
const lock = JSON.parse(readFileSync('package-lock.json', 'utf8'));
const readme = readFileSync('README.md', 'utf8');
const changelog = readFileSync('CHANGELOG.md', 'utf8');
const sync = process.argv.includes('--sync') && Boolean(process.env.npm_old_version);
const previous = sync ? process.env.npm_old_version : version;
const summary = /^\[v([^\]]+)\]\(CHANGELOG\.md\).*$/m;
const pending = /^## Unreleased[ \t]*$/gm;
const releases = [...changelog.matchAll(/^## (\S+) - \d{4}-\d{2}-\d{2}$/gm)];

assert.equal(lock.version, version, 'The lockfile version must match package.json');
assert.equal(lock.packages[''].version, version, 'The root package in the lockfile is stale');
assert.equal(readme.match(summary)?.[1], previous, 'Check the README version link');
assert.equal(releases[0]?.[1], previous, 'Check the latest version in CHANGELOG.md');
const sections = [...changelog.matchAll(pending)];
assert.ok(
  sections.length === 1 && sections[0].index < releases[0].index,
  'Keep one Unreleased section above the latest version',
);

const next = process.env.npm_new_version;
if (next) {
  assert.ok(!releases.some(([, id]) => id === next), `Version ${next} is already documented`);
}

if (sync) {
  assert.equal(next, version, 'Run the version change through npm');
  const total = (icons.length * styles.length).toLocaleString('en-US');
  const counts = `${icons.length.toLocaleString('en-US')} icons · ${Object.keys(categories).length} categories · ${total} SVGs`;
  const today = new Date();
  const date = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  // Insert the heading above the pending notes. Previous entries stay byte-for-byte intact.
  const entry = `## Unreleased\n\n## ${version} - ${date}\n\n${counts}`;
  writeFileSync('CHANGELOG.md', changelog.replace(pending, entry));
  writeFileSync('README.md', readme.replace(summary, `[v${version}](CHANGELOG.md) · ${counts}`));
}

console.log(`galaicons v${version}`);
