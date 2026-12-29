import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const read = (file) => readFileSync(file, 'utf8');
const { version } = JSON.parse(read('package.json'));

test('The hosted and offline pages identify the same project version', () => {
  for (const dir of ['dist', 'dist/icons', 'offline', 'offline/icons']) {
    const file = join(dir, 'index.html');
    const html = read(file);
    const tags = [...html.matchAll(/<meta name="galaicons-version" content="([^"]+)"/g)];
    assert.deepEqual(tags.map((m) => m[1]), [version], file);
    const brand = html.match(/<a\b[^>]*\sid="brand"[^>]*>([\s\S]*?)<\/a>/)?.[1];
    const badge = html.match(/<a\b[^>]*\sid="site-version"[^>]*>[\s\S]*?<\/a>/)?.[0];
    const label = badge?.match(/<small\b[^>]*>([^<]+)<\/small>/)?.[1];
    const expected = version.includes('-beta.') ? 'beta' : 'v' + version;
    assert.equal(label?.trim(), expected, file);
    assert.equal(brand?.replace(/<[^>]+>/g, '').trim(), 'galaicons', file);
    assert.ok(html.includes('aria-label="galaicons home"'), file);
    assert.ok(badge.includes(`aria-label="${expected} changelog"`), file);
    const href = dir.startsWith('dist') ? '/changelog/'
      : (dir.endsWith('/icons') ? '../' : '') + 'changelog/index.html';
    assert.ok(badge.includes(`href="${href}"`), file);
  }
});

test('Beta and stable version commands preserve pending notes and prior entries', (t) => {
  const cwd = mkdtempSync(join(tmpdir(), 'galaicons-version-'));
  t.after(() => rmSync(cwd, { recursive: true, force: true }));
  for (const path of ['package.json', 'package-lock.json', 'README.md', 'CHANGELOG.md',
    'tools/version.mjs', 'src/index.mjs', 'src/draw.mjs', 'src/sets', 'src/lib/render.mjs', 'src/lib/styles.mjs']) {
    cpSync(path, join(cwd, path), { recursive: true });
  }
  const file = join(cwd, 'CHANGELOG.md');
  const manifest = (name) => JSON.parse(read(join(cwd, name)));
  const history = read(file).split('## Unreleased')[1].trim();
  const note = '### Fixed\n\n- Corrected an SVG path.';
  writeFileSync(file, read(file).replace('## Unreleased', '## Unreleased\n\n' + note));
  // npm continues an existing beta or starts the next patch at beta.0.
  const [base, beta] = version.split('-beta.');
  const [major, minor, patch] = base.split('.').map(Number);
  const targetPatch = beta === undefined ? patch + 1 : patch;
  const nextBeta = beta === undefined ? 0 : Number(beta) + 1;
  const target = `${major}.${minor}.${targetPatch}`;
  for (const [level, next] of [
    ['beta', `${target}-beta.${nextBeta}`],
    ['beta', `${target}-beta.${nextBeta + 1}`],
    ['patch', target],
    ['patch', `${major}.${minor}.${targetPatch + 1}`],
    ['minor', `${major}.${minor + 1}.0`],
    ['major', `${major + 1}.0.0`],
  ]) {
    const command = ['run', 'version:' + level];
    if (process.env.npm_execpath) command.unshift(process.env.npm_execpath);
    execFileSync(process.env.npm_execpath ? process.execPath : 'npm', command, { cwd });
    assert.equal(manifest('package.json').version, next);
    const lock = manifest('package-lock.json');
    assert.equal(lock.version, next);
    assert.equal(lock.packages[''].version, next);
    assert.ok(read(join(cwd, 'README.md')).includes(`[v${next}](CHANGELOG.md)`));
    const log = read(file);
    assert.ok(log.includes(`## Unreleased\n\n## ${next} - `));
    assert.equal(log.split(note).length, 2);
    assert.ok(log.trim().endsWith(history));
  }
});
