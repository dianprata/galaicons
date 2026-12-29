import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const html = readFileSync('dist/500.html', 'utf8');
const head = html.split('</head>', 1)[0];
const main = html.match(/<main\b[\s\S]*?<\/main>/)?.[0];
const text = (markup = '') => markup.replace(/<(?:[^">]|"[^"]*")*>/g, ' ').replace(/\s+/g, ' ').trim();

test('The 500 document stays out of search results and the offline gallery', () => {
  assert.match(head, /<meta\b(?=[^>]*name="robots")[^>]*content="[^"]*\bnoindex\b/i);
  const sitemap = readFileSync('dist/sitemap.xml', 'utf8');
  assert.doesNotMatch(sitemap, /<loc>https?:\/\/[^/]+\/500(?:\.html|\/(?:index\.html)?)?<\/loc>/);
  assert.equal(existsSync('offline/500.html'), false);
  assert.equal(existsSync('offline/500/index.html'), false);
});

test('The 500 page explains the error and retries the original URL without JavaScript', () => {
  assert.match(html, /<html\b[^>]*\slang="en"/);
  const heading = text(main.match(/<h1\b[^>]*>[\s\S]*?<\/h1>/)?.[0]);
  assert.match(heading, /\b500 Server error/i);
  assert.doesNotMatch(head, /<base\b|<meta\b[^>]*http-equiv="refresh"/i);
  const retry = main.match(/<a\b[^>]*\shref=""[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.equal(text(retry), 'Retry');
});

test('The 500 illustration and controls work independently of the gallery assets', () => {
  assert.doesNotMatch(head, /<link\b[^>]*rel="(?:stylesheet|modulepreload|preload)"/i);
  assert.doesNotMatch(html, /<(?:script|img|image|use)\b[^>]*\s(?:src|href)="(?!data:|#)/i);
  assert.doesNotMatch(html, /url\(\s*["']?(?:https?:|\/|\.\/)/i);
  assert.match(main, /<svg\b/);
  assert.match(main, /<button\b(?=[^>]*class="[^"]*\bmascot\b)[^>]*aria-label="[^"]+"/);
  assert.match(html, /prefers-reduced-motion/);
});
