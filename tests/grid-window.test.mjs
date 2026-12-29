import test from 'node:test';
import assert from 'node:assert/strict';
import { getIcon, styles } from '../src/index.mjs';
import { ordered, variants } from '../src/lib/catalog.mjs';
import { initialDesigns } from '../src/lib/grid.mjs';
import { setRenderer } from '../src/scripts/artwork.ts';
import { createGrid } from '../src/scripts/grid.ts';

// A template clone owns its own buttons. Dropping it must not replace the slot.
function clone() {
  const parts = new Map();
  function querySelector(key) {
    if (!parts.has(key)) parts.set(key, {
      dataset: {}, querySelector,
      setAttribute(name, value) { this[name] = value; },
      prepend(id) { this.id = id; },
      focus() { this.focused = true; },
    });
    return parts.get(key);
  }
  return { querySelector };
}

class Card {
  attrs = new Map();
  classList = { contains: (name) => name === 'icon-card' };
  setAttribute(name, value) { this.attrs.set(name, value); }
  removeAttribute(name) { this.attrs.delete(name); }
  hasAttribute(name) { return this.attrs.has(name); }
  set tabIndex(value) { this.setAttribute('tabindex', value); }
  set textContent(value) { this.name = value; this.content = null; }
  replaceChildren(fragment) { this.content = fragment; }
  matches() { return this.focused; }
  querySelector(key) {
    if (key.startsWith('[')) return this.protectedBy && key.includes(this.protectedBy);
    return this.content?.querySelector(key);
  }
}

test('Long scrolling recycles controls but keeps each named and selectable slot in place', async (t) => {
  setRenderer(getIcon);
  const entries = ordered.flatMap(({ id }) => styles.map((variant) => ({ id, variant })));
  const cards = entries.slice(0, initialDesigns * styles.length).map((data) => {
    const card = new Card();
    card.replaceChildren(clone());
    card.querySelector('.tile').dataset = data;
    return card;
  });
  const observed = new Set();
  let notify;
  class IntersectionObserver {
    constructor(callback) { notify = callback; }
    observe(card) { observed.add(card); }
  }
  const document = {
    querySelector: () => ({ content: { cloneNode: clone } }),
    createDocumentFragment: () => ({ append: (card) => cards.push(card) }),
    createElement: () => new Card(),
  };
  const env = { document, HTMLElement: Card, IntersectionObserver, window: { IntersectionObserver } };
  for (const [key, value] of Object.entries(env)) {
    const previous = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (previous) Object.defineProperty(globalThis, key, previous);
      else delete globalThis[key];
    });
  }
  const gallery = {
    querySelectorAll: () => cards, querySelector() {}, append() {},
    hasAttribute: () => true,
    addEventListener(name, listener) { this[name] = listener; },
  };
  const active = new Set();
  const { tiles, mount } = createGrid(gallery, (tile) => {
    assert.ok(!active.has(tile));
    active.add(tile);
  }, (tile) => assert.ok(active.delete(tile)));
  assert.equal(tiles.size, entries.length);
  assert.deepEqual([...observed], cards);
  const selected = [...tiles.values()][3];
  const visit = (batch, isIntersecting) => notify(batch.map((target) => ({ target, isIntersecting })));
  cards[0].focused = true;
  cards[1].protectedBy = 'aria-controls';
  cards[2].protectedBy = 'data-copied';
  for (let i = 0; i < cards.length; i += 60) {
    const batch = cards.slice(i, i + 60);
    visit(batch, true);
    assert.ok(batch.every((card) => card.content));
    assert.ok(active.size <= 60 + 18 + 3);
    visit(batch, false);
  }
  assert.ok(cards.slice(0, 3).every((card) => card.content));
  assert.ok(!active.has(selected));
  assert.equal(selected.card.name, selected.id);
  assert.equal(selected.card.attrs.get('tabindex'), 0);
  assert.equal(selected.card.attrs.get('aria-label'), `${selected.id} (${variants[selected.style]})`);
  gallery.focusin({ target: selected.card, type: 'focusin' });
  assert.ok(active.has(selected));
  assert.ok(selected.card.querySelector('.card-tool').focused);
  assert.deepEqual(selected.card.querySelector('.tile').dataset, entries[3]);
  const button = selected.card.querySelector('.tile');
  const label = button.querySelector('.name').id + button.querySelector('.type').textContent;
  assert.equal(label, selected.id + ' ' + variants[selected.style]);
  assert.equal(button['aria-label'], 'Preview ' + label);
  const glyph = selected.card.querySelector('.tile').querySelector('[data-icon]');
  assert.equal(glyph.innerHTML, getIcon(selected.id, selected.style));
  // Search can mount new first results without an intervening observer callback.
  for (const card of cards.slice(40, 170)) mount(card);
  mount(cards[40]);
  await Promise.resolve();
  assert.ok(cards[40].content);
  assert.ok(active.size <= 18 + 3);
  assert.deepEqual([...tiles.values()].map(({ card }) => card), cards);
});
