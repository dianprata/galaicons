import test from 'node:test';
import assert from 'node:assert/strict';
import { getIcon, styles } from '../src/index.mjs';
import { bindQuickCopy } from '../src/scripts/quick-copy.ts';

import { setRenderer } from '../src/scripts/artwork.ts';

setRenderer(getIcon);
const settings = { size: 96, color: '#be1d77', strokeWidth: 2.4, opacity: 0.6 };

function setup(t) {
  const clipboard = {};
  const status = { textContent: '' };
  const source = { focus() { this.focused = true; }, select() { this.selected = true; } };
  const dialog = {
    addEventListener() {},
    open: false,
    showModal() { this.open = true; },
    close() { this.open = false; },
    querySelector: (selector) => selector === '#quickSource' && source,
  };
  const document = {
    querySelector: (selector) => ({ '#quickStatus': status, '#quickFallback': dialog })[selector],
  };
  const tile = { dataset: { id: 'camera', variant: 'outline' } };
  const card = { isConnected: true, querySelector: (selector) => selector === '.tile' && tile };
  class Element {
    closest(selector) { return selector === '.quick-copy' ? this : card; }
    setAttribute(key) { this[key] = true; }
    removeAttribute(key) { delete this[key]; }
  }
  const env = { window: globalThis, navigator: { clipboard }, Element, document };
  for (const [key, value] of Object.entries(env)) {
    const saved = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (saved) Object.defineProperty(globalThis, key, saved);
      else delete globalThis[key];
    });
  }
  const gallery = {
    addEventListener(name, listener) { this[name] = listener; },
    hasAttribute(name) { return name === 'data-selecting' && this.selecting; },
  };
  const clear = bindQuickCopy(gallery, () => settings);
  t.after(clear);
  const button = new Element();
  return { gallery, clipboard, status, button, source, dialog, tile, clear,
    click: () => gallery.click({ target: button }) };
}

test('Quick copy uses the live variant and export settings, and skips selection mode', async (t) => {
  const { gallery, clipboard, status, button, click, tile, clear } = setup(t);
  const writes = [];
  clipboard.writeText = async (text) => writes.push(text);
  for (const style of styles) {
    tile.dataset.variant = style;
    await click();
    assert.equal(button['data-copied'], true);
    assert.match(status.textContent, /camera .* SVG copied/);
  }
  clear();
  gallery.selecting = true;
  await click();
  assert.deepEqual(writes, styles.map((style) => getIcon('camera', style, settings)));
  assert.equal(status.textContent, '');
  assert.ok(!button['data-copied']);
});

test('A denied clipboard selects the same SVG and a stale request cannot replace the latest result', async (t) => {
  const { clipboard, status, button, source, dialog, click, clear } = setup(t);
  let deny;
  clipboard.writeText = () => new Promise((resolve, reject) => { deny = reject; });
  const pending = click();
  clipboard.writeText = async () => {};
  await click();
  deny(new Error('denied'));
  await pending;
  assert.equal(button['data-copied'], true);
  assert.equal(dialog.open, false);

  delete clipboard.writeText;
  await click();
  assert.ok(!button['data-copied']);
  assert.equal(status.textContent, '');
  assert.ok(dialog.open && source.focused && source.selected);
  assert.equal(source.value, getIcon('camera', 'outline', settings));
  clear();
  assert.equal(dialog.open, false);
});
