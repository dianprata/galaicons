import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';

const records = ['package.json', 'package-lock.json', 'README.md', 'CHANGELOG.md'];

function fixture(t, enable = true) {
  const root = mkdtempSync(join(tmpdir(), 'galaicons-git-'));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  const cwd = join(root, 'work');
  for (const file of [...records, 'tools', '.githooks', 'src/index.mjs', 'src/draw.mjs', 'src/sets', 'src/lib/render.mjs', 'src/lib/styles.mjs']) {
    cpSync(file, join(cwd, file), { recursive: true });
  }
  // Isolate Git's index, identity and hooks from the checkout running the test.
  const env = {
    PATH: process.env.PATH, HOME: root, GIT_CONFIG_NOSYSTEM: '1',
    GIT_ALLOW_PROTOCOL: 'file', npm_config_offline: 'true',
  };
  const run = (cmd, ...args) =>
    execFileSync(cmd, args, { cwd, env, encoding: 'utf8', stdio: 'pipe' }).trim();
  const git = (...args) => run('git', ...args);
  const read = (file) => readFileSync(join(cwd, file), 'utf8');
  const write = (file, value) => writeFileSync(join(cwd, file), value);
  const commit = (subject) => git('commit', '-m', subject, '-m',
    'Co-authored-by: OpenBot <335604065+openbotgit[bot]@users.noreply.github.com>');
  git('init', '-b', 'main');
  mkdirSync(join(cwd, '.git/hooks'), { recursive: true });
  git('config', 'user.name', 'Test');
  git('config', 'user.email', 'test@example.com');
  write('work.txt', 'initial');
  git('add', '.');
  commit('Seed the fixture');
  if (enable) {
    run(process.execPath, 'tools/install-hooks.mjs');
    assert.equal(git('config', '--local', '--get', 'core.hooksPath'), '.githooks');
  }
  return { git, commit, read, write, run };
}

const increment = (version) => version.replace(/\d+$/, (n) => String(Number(n) + 1));

test('Installation leaves custom Git hooks in place', (t) => {
  const { git, run, write } = fixture(t, false);
  write('.git/hooks/pre-commit', '#!/bin/sh\nexit 0\n');
  run(process.execPath, 'tools/install-hooks.mjs');
  assert.throws(() => git('config', '--get', 'core.hooksPath'));
  git('config', 'core.hooksPath', 'other-hooks');
  run(process.execPath, 'tools/install-hooks.mjs');
  assert.equal(git('config', '--get', 'core.hooksPath'), 'other-hooks');
});

test('Each commit increments once, including after a manual release, and pushes reuse it', (t) => {
  const { git, commit, read, write, run } = fixture(t);
  git('init', '--bare', '../remote.git');
  git('remote', 'add', 'origin', '../remote.git');
  const verify = (expected) => {
    const show = (file) => git('show', 'HEAD:' + file);
    assert.equal(JSON.parse(show('package.json')).version, expected);
    const lock = JSON.parse(show('package-lock.json'));
    assert.equal(lock.version, expected);
    assert.equal(lock.packages[''].version, expected);
    assert.ok(show('README.md').includes(`[v${expected}](CHANGELOG.md)`));
    assert.ok(show('CHANGELOG.md').includes(`## Unreleased\n\n## ${expected} - `));
    assert.equal(git('status', '--porcelain'), '');
  };
  let version = JSON.parse(read('package.json')).version;
  for (const change of ['one', 'two']) {
    write('work.txt', change);
    git('add', 'work.txt');
    commit(change);
    version = increment(version);
    verify(version);
    const head = git('rev-parse', 'HEAD');
    git('push', 'origin', 'main');
    git('push', 'origin', 'main');
    assert.equal(git('rev-parse', 'HEAD'), head);
    assert.equal(git('ls-remote', 'origin', 'refs/heads/main'), head + '\trefs/heads/main');
    assert.equal(git('status', '--porcelain'), '');
  }
  run('npm', 'run', 'version:patch');
  git('add', ...records);
  commit('Release a patch');
  const stable = version.includes('-beta.') ? version.split('-beta.')[0] : increment(version);
  verify(stable);
  write('work.txt', 'three');
  git('add', 'work.txt');
  commit('Fix after release');
  verify(increment(stable));
});

test('The hook leaves empty commits and unstaged work alone', (t) => {
  const { git, commit, read, write } = fixture(t);
  const before = git('rev-parse', 'HEAD');
  assert.throws(() => commit('Nothing staged'));
  assert.equal(git('rev-parse', 'HEAD'), before);
  assert.equal(git('status', '--porcelain'), '');
  write('work.txt', 'staged');
  git('add', 'work.txt');
  write('work.txt', 'private draft');
  commit('Only the staged edit');
  assert.equal(git('show', 'HEAD:work.txt'), 'staged');
  assert.equal(read('work.txt'), 'private draft');
  assert.equal(git('diff', '--name-only'), 'work.txt');
});

test('An unstaged edit to a version record stops the commit without changing other files', (t) => {
  const { git, commit, read, write } = fixture(t);
  write('README.md', read('README.md') + '\nStaged changes\n');
  git('add', 'README.md');
  write('README.md', read('README.md') + '\nUnstaged changes\n');
  const snapshot = () => [git('rev-parse', 'HEAD'), git('write-tree'), ...records.map(read)];
  const before = snapshot();
  assert.throws(() => commit('Partial README'));
  assert.deepEqual(snapshot(), before);
});

test('A cancelled commit can be retried without a second increment', (t) => {
  const { git, commit, read, write } = fixture(t);
  const next = increment(JSON.parse(read('package.json')).version);
  write('work.txt', 'change');
  git('add', 'work.txt');
  assert.throws(() => git('commit', '-m', ''));
  assert.equal(JSON.parse(git('show', ':package.json')).version, next);
  commit('Retry');
  assert.equal(JSON.parse(git('show', 'HEAD:package.json')).version, next);
  assert.equal(git('status', '--porcelain'), '');
});
