import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { runInNewContext } from 'node:vm';

const read = path => readFileSync(path, 'utf8');
const html = read('dist/icons/index.html');
const offline = read('offline/icons/index.html');
const link = 'https://galaicons.dev/icons/?q=eye-off&style=two-tone&tag=a%2Bb&tag=b#search';

// Exercise the actual inline script without loading any of the gallery modules.
function visit(href, { ready = false, online = true, page = html } = {}) {
  const script = [...page.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .find(([, body]) => body.includes('catalogError'));
  assert.ok(script);
  const result = { requests: [] };
  const button = {
    addEventListener(event, callback) {
      assert.equal(event, 'click');
      result.retry = callback;
    },
    focus() { result.focused = true; },
  };
  const notice = { hidden: true, querySelector: () => button };
  const elements = new Map([['catalogError', ready ? null : notice]]);
  let loaded;
  const state = { page: 'icons' };
  runInNewContext(script[1], {
    URL,
    requestAnimationFrame(callback) { callback(); },
    navigator: { onLine: online },
    location: { href, protocol: new URL(href).protocol, replace(url) { result.requests.push(url); } },
    history: {
      state,
      replaceState(previous, _, url) {
        assert.equal(previous, state);
        result.cleaned = url.href;
      },
    },
    document: {
      head: { append() {} },
      createElement: () => ({}),
      addEventListener(event, callback, options) {
        assert.equal(event, 'DOMContentLoaded');
        assert.equal(options.once, true);
        loaded = callback;
      },
      querySelector: () => page.match(/<script type="module" src=/),
      getElementById(id) {
        if (!elements.has(id)) elements.set(id, { hidden: false });
        return elements.get(id);
      },
    },
  });
  assert.deepEqual(result.requests, []);
  loaded();
  return { result, notice, elements };
}

test('Catalog recovery leaves a working page and its history alone', () => {
  assert.deepEqual(visit(link, { ready: true }).result, { requests: [] });
  assert.doesNotMatch(read('dist/index.html'), /_galaRetry/);
  assert.match(html, /id="catalogError" hidden/);
});

test('Catalog recovery refreshes stale HTML once and restores the search URL on success', () => {
  const { result } = visit(link);
  assert.equal(result.requests.length, 1);
  const retry = result.requests[0];
  assert.ok(new URL(retry).searchParams.has('_galaRetry'));
  assert.deepEqual(visit(retry, { ready: true }).result, { requests: [], cleaned: link });
});

test('Catalog recovery stops after the automatic attempt and offers a native Retry', () => {
  const first = visit(link).result.requests[0];
  const { result, notice, elements } = visit(first);
  assert.deepEqual(result.requests, []);
  assert.equal(notice.hidden, false);
  assert.equal(result.focused, true);
  assert.equal(elements.get('catalogControls').hidden, true);
  assert.equal(elements.get('catalogGrid').hidden, true);
  assert.match(html, /<button type="button"[^>]*>Retry<\/button>/);
  result.retry();
  assert.equal(result.requests.length, 1);
  const manual = result.requests[0];
  assert.deepEqual(visit(manual).result.requests, []);
  assert.equal(visit(manual, { ready: true }).result.cleaned, link);
});

test('Catalog recovery never navigates offline or in the self-contained gallery', () => {
  const disconnected = visit(link, { online: false });
  assert.equal(disconnected.notice.hidden, false);
  assert.deepEqual(disconnected.result.requests, []);
  for (const href of ['file:///offline/icons/index.html', 'http://localhost/offline/icons/']) {
    assert.deepEqual(visit(href, { page: offline }).result, { requests: [] });
  }
});
