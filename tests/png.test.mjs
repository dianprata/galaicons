import test from 'node:test';
import assert from 'node:assert/strict';
import { getIcon, styles } from '../src/index.mjs';
import { copyPng, renderPng } from '../src/scripts/png.ts';

const icon = (size, style = 'two-tone') =>
  getIcon('heart', style, { size, color: '#37895c', strokeWidth: 2.5, opacity: 0.4 });

function browser(t) {
  const draws = [];
  const canvas = {
    getContext(type) {
      assert.equal(type, '2d');
      return {
        drawImage(image, ...bounds) {
          assert.ok(image.decoded);
          assert.match(image.src, /^data:image\/svg\+xml[^,]*,/);
          draws.push([decodeURIComponent(image.src.split(',')[1]), ...bounds]);
        },
      };
    },
    toBlob(done, type) {
      done(new Blob(['encoded'], { type }));
    },
  };
  class Image {
    async decode() {
      this.decoded = true;
    }
  }
  class ClipboardItem {
    constructor(data) {
      this.data = data;
    }
  }
  const clipboard = {};
  const document = { createElement(tag) { assert.equal(tag, 'canvas'); return canvas; } };
  const globals = { Image, ClipboardItem, document, navigator: { clipboard } };
  for (const [key, value] of Object.entries(globals)) {
    const original = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (original) Object.defineProperty(globalThis, key, original);
      else delete globalThis[key];
    });
  }
  return { canvas, draws, clipboard, Image, ClipboardItem };
}

test('PNG draws only the original customized art at the requested pixel dimensions', async (t) => {
  const { canvas, draws } = browser(t);
  for (const style of styles) {
    for (const size of [16, 24, 96, 512, 1024]) {
      const svg = icon(size, style);
      const result = await renderPng(svg, size);
      assert.equal(result.type, 'image/png');
      assert.deepEqual([canvas.width, canvas.height], [size, size]);
      assert.deepEqual(draws.splice(0), [[svg, 0, 0, size, size]]);
    }
  }
});

test('PNG rejects invalid dimensions, missing canvas and failed encoding', async (t) => {
  const { canvas, draws } = browser(t);
  for (const size of [0, 10.5, 24.5, 1025, NaN]) {
    await assert.rejects(renderPng(icon(24), size), RangeError);
  }
  assert.equal(draws.length, 0);
  canvas.toBlob = (done) => done(null);
  await assert.rejects(renderPng(icon(24), 24), /encode PNG/);
  canvas.getContext = () => null;
  await assert.rejects(renderPng(icon(24), 24), /Canvas/);
});

test('Copy writes an image promise within the click, before rasterization', async (t) => {
  const { clipboard, draws } = browser(t);
  let data;
  clipboard.write = async ([item]) => {
    data = item.data;
    assert.equal((await data['image/png']).type, 'image/png');
  };
  const result = copyPng(icon(256), 256);
  assert.deepEqual(Object.keys(data), ['image/png']);
  assert.ok(data['image/png'] instanceof Promise);
  assert.equal(draws.length, 0);
  await result;
  assert.deepEqual(draws, [[icon(256), 0, 0, 256, 256]]);
});

test('Unavailable image support, clipboard denial and decoding errors reject the copy', async (t) => {
  const { clipboard, Image, ClipboardItem } = browser(t);
  const copy = () => copyPng(icon(32), 32);
  await assert.rejects(copy(), /unavailable/);
  clipboard.write = () => { throw new Error('denied'); };
  ClipboardItem.supports = () => false;
  await assert.rejects(copy(), /unavailable/);
  ClipboardItem.supports = () => true;
  await assert.rejects(copy(), /denied/);
  Image.prototype.decode = async () => { throw new Error('decode failed'); };
  await assert.rejects(copy(), /denied|decode failed/);
  clipboard.write = async () => {};
  await assert.rejects(copy(), /decode failed/);
});
