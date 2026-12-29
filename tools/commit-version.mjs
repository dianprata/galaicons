import { execFileSync } from 'node:child_process';
import { lstatSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';

const records = ['package.json', 'package-lock.json', 'README.md', 'CHANGELOG.md'];
const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
const read = (file) => readFileSync(file, 'utf8');

// A stable release follows every beta of the same target.
function parts(version) {
  const match = /^(\d+)\.(\d+)\.(\d+)(?:-beta\.(\d+))?$/.exec(version);
  if (!match) throw new Error('Expected a stable or numbered beta version: ' + version);
  return match.slice(1).map((part) => part === undefined ? Infinity : Number(part));
}

function prepare(dir, previous) {
  // Use only the staged catalog and notes. Run npm outside the checkout so a
  // failed lifecycle script cannot leave a half-updated set of version files.
  const files = git('ls-files', '-z', '--', ...records, 'tools/version.mjs',
    'src/index.mjs', 'src/draw.mjs', 'src/sets', 'src/lib/render.mjs', 'src/lib/styles.mjs');
  execFileSync('git', ['checkout-index', '--prefix=' + dir + '/', '-z', '--stdin'], { input: files });
  const manifest = () => JSON.parse(read(join(dir, 'package.json'))).version;
  const env = { ...process.env };
  for (const key of git('rev-parse', '--local-env-vars').split('\n')) delete env[key];
  const options = { cwd: dir, env, stdio: ['ignore', 'ignore', 'inherit'] };
  if (manifest() === previous) {
    const level = previous.includes('-beta.') ? 'beta' : 'patch';
    execFileSync('npm', ['run', 'version:' + level], options);
  }
  // A manual release or a retry after a cancelled commit already has a bump.
  const next = manifest();
  const from = parts(previous);
  const to = parts(next);
  const index = to.findIndex((part, i) => part !== from[i]);
  if (index < 0 || to[index] < from[index]) throw new Error('Version must advance past ' + previous);
  execFileSync(process.execPath, ['tools/version.mjs'], options);
  return next;
}

function commitVersion() {
  // Do not turn an ordinary empty commit attempt into a release.
  if (!git('rev-parse', '--revs-only', 'HEAD') || !git('diff', '--cached', '--name-only')) return;
  const previous = JSON.parse(git('show', 'HEAD:package.json')).version;
  if (basename(process.env.GIT_INDEX_FILE || '').startsWith('next-index-')) {
    throw new Error('Stage the intended paths with git add, then run git commit without paths.');
  }
  const originals = new Map();
  for (const file of records) {
    if (!lstatSync(file).isFile()) throw new Error('Expected a regular file: ' + file);
    originals.set(file, read(file));
  }
  const dirty = git('diff', '--name-only', '--', ...records);
  if (dirty) throw new Error('Stage or stash unstaged version edits before committing:\n' + dirty);
  const dir = mkdtempSync(join(tmpdir(), 'galaicons-commit-'));
  try {
    const next = prepare(dir, previous);
    const changes = new Map();
    for (const [file, original] of originals) {
      if (read(file) !== original) throw new Error(file + ' changed during the commit. Review and retry.');
      const output = read(join(dir, file));
      if (original !== output) changes.set(file, output);
    }
    if (changes.size) {
      try {
        for (const [file, output] of changes) writeFileSync(file, output);
        git('add', '--', ...changes.keys());
      } catch (error) {
        for (const file of changes.keys()) writeFileSync(file, originals.get(file));
        throw error;
      }
    }
    console.log('galaicons v' + next);
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

try {
  commitVersion();
} catch (error) {
  console.error('galaicons: ' + error.message);
  process.exitCode = 1;
}
