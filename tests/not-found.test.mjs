import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { parseConfigFileTextToJson } from 'typescript';
import { assertGlobalSearch } from './global-search.mjs';

const file = 'dist/404.html';
const html = readFileSync(file, 'utf8');
const head = html.split('</head>', 1)[0];
const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
const text = (markup = '') => markup.replace(/<(?:[^">]|"[^"]*")*>/g, ' ').replace(/\s+/g, ' ').trim();

test('Cloudflare serves the 404 document only as a hosted fallback', () => {
  const path = 'wrangler.jsonc';
  const { config } = parseConfigFileTextToJson(path, readFileSync(path, 'utf8'));
  assert.equal(config.assets.not_found_handling, '404-page');
  assert.match(head, /<meta\b(?=[^>]*name="robots")[^>]*content="[^"]*\bnoindex\b/i);
  assert.doesNotMatch(head, /<link\b[^>]*rel="canonical"/);
  assert.equal(existsSync('offline/404.html'), false);
  assert.equal(existsSync('offline/404/index.html'), false);
});

test('The 404 identifies the missing page and gives the mascot a named control', () => {
  const title = main.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0];
  assert.match(text(title), /\b404\b/);
  assert.match(text(title), /Page not found/i);
  assert.match(main, /\bmascot-eyes\b/);
  assert.match(main, /<button\b(?=[^>]*class="[^"]*\bmascot\b)[^>]*aria-label="[^"]+"/);
});

test('Missing pages offer global icon search and a direct way home', () => {
  assertGlobalSearch(html, file);
  assert.match(main, /\sdata-search-missing\b/);
  const trigger = main.match(/<ui-dialog-trigger\b[^>]*for="globalSearch"[^>]*>[\s\S]*?<\/ui-dialog-trigger>/)?.[0];
  assert.match(trigger, /<button\b/);
  assert.match(text(trigger), /Search icons/i);
  const home = main.match(/<a\b[^>]*href="\/"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.equal(text(home), 'Back home');
});

test('The 404 styles and scripts resolve even under a nested missing URL', () => {
  const missing = new URL('https://galaicons.dev/icons/haert/');
  const assets = [...html.matchAll(/<(?:script|link)\b[^>]*\s(?:href|src)="([^"]+)"/g)]
    .map(([, ref]) => new URL(ref, missing)).filter((url) => url.origin === missing.origin);
  for (const ext of ['.css', '.js']) assert.ok(assets.some((url) => url.pathname.endsWith(ext)), ext);
  for (const { pathname } of assets) assert.ok(existsSync('dist' + pathname), pathname);
});
