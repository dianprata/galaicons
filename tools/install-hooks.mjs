import { execFileSync, spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';

// Only configure this checkout. Respect shared hooks and custom Git templates.
if (!process.env.CI && existsSync('.git')) {
  const git = (...args) => execFileSync('git', args, { encoding: 'utf8' }).trim();
  const hooks = spawnSync('git', ['config', '--get', 'core.hooksPath'], { encoding: 'utf8' });
  if (hooks.status === 1) {
    const dir = git('rev-parse', '--git-path', 'hooks');
    if (!existsSync(dir) || readdirSync(dir).every((name) => name.endsWith('.sample'))) {
      git('config', '--local', 'core.hooksPath', '.githooks');
      console.log('Enabled automatic galaicons versioning in this checkout.');
    } else {
      console.warn('Kept existing Git hooks. See README.md for automatic versioning.');
    }
  } else if (hooks.stdout?.trim() !== '.githooks') {
    console.warn('Git hook configuration unchanged. See README.md for automatic versioning.');
  }
}
