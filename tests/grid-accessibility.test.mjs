import test from 'node:test';
import assert from 'node:assert/strict';
import { setRenderer } from '../src/scripts/artwork.ts';
import { createGrid, gridFocusTarget } from '../src/scripts/grid.ts';

// Keep the observer idle so keyboard navigation reaches a still-virtual card.
function grid(t) {
  const cards = [];
  const reset = {};
  let focused;
  class Card {
    classList = { contains: (name) => name === 'icon-card' };
    setAttribute() {}
    removeAttribute(key) { if (key === 'tabindex') delete this.tabIndex; }
    hasAttribute(key) { return key === 'tabindex' && this.tabIndex === 0; }
    compareDocumentPosition(from) { return cards.indexOf(from) > cards.indexOf(this) ? 4 : 2; }
    replaceChildren(fragment) { this.fragment = fragment; }
    querySelector(selector) {
      const button = this.fragment.querySelector(selector);
      button.closest = (key) => key === '.icon-card' ? this : null;
      return button;
    }
  }
  function cloneNode() {
    const controls = new Map();
    function querySelector(selector) {
      if (!controls.has(selector)) controls.set(selector, {
        dataset: {}, querySelector, prepend() {}, setAttribute() {},
        matches: (key) => key === selector,
        focus() { focused = this; },
      });
      return controls.get(selector);
    }
    return { querySelector };
  }
  class IntersectionObserver { observe() {} }
  const document = {
    querySelector: (key) => key === '#reset' ? reset : { content: { cloneNode } },
    createDocumentFragment: () => ({ append: (card) => cards.push(card) }),
    createElement: () => new Card(),
  };
  const env = { document, HTMLElement: Card, Node: { DOCUMENT_POSITION_FOLLOWING: 4 },
    IntersectionObserver, window: { IntersectionObserver } };
  for (const [key, value] of Object.entries(env)) {
    const saved = Object.getOwnPropertyDescriptor(globalThis, key);
    Object.defineProperty(globalThis, key, { configurable: true, value });
    t.after(() => {
      if (saved) Object.defineProperty(globalThis, key, saved);
      else delete globalThis[key];
    });
  }
  const gallery = {
    querySelectorAll: () => [], querySelector() {}, append() {},
    hasAttribute: (key) => key === 'data-selecting' && gallery.selecting,
    addEventListener(name, listener) { this[name] = listener; },
  };
  setRenderer(() => '');
  const { mount } = createGrid(gallery, () => {}, () => {});
  function enter(target, relatedTarget) {
    gallery.focusin({ type: 'focusin', target, relatedTarget });
    return focused;
  }
  return { cards, gallery, reset, mount, enter };
}

test('Tab and Shift+Tab reach the first and last controls of a virtual card', (t) => {
  const { cards, gallery, enter } = grid(t);
  assert.equal(enter(cards[1], cards[0]), cards[1].querySelector('.tile'));
  assert.equal(enter(cards[3], cards[4]), cards[3].querySelector('.quick-copy'));
  gallery.selecting = true;
  assert.equal(enter(cards[5], cards[6]), cards[5].querySelector('.card-tool'));
});

test('Filtering preserves the control and variant when the last design disappears', (t) => {
  const { cards, mount, reset } = grid(t);
  let visible = cards.slice(0, 6);
  mount(cards[4]);
  for (const selector of ['.tile', '.card-tool', '.quick-copy']) {
    visible = cards.slice(0, 6);
    cards[4].hidden = false;
    const button = cards[4].querySelector(selector);
    const restore = gridFocusTarget(button, () => visible, mount, 3);
    assert.equal(restore(), button);
    cards[4].hidden = true;
    visible = cards.slice(0, 3);
    assert.equal(restore(), cards[1].querySelector(selector));
    visible = [];
    assert.equal(restore(), reset);
  }
});

test('Closing preview uses the current results after removing or restoring a favorite', (t) => {
  const { cards, mount } = grid(t);
  let visible = cards.slice(0, 4);
  mount(cards[1]);
  const button = cards[1].querySelector('.tile');
  const restore = gridFocusTarget(button, () => visible, mount, 1);
  cards[1].hidden = true;
  visible = [cards[0], cards[2], cards[3]];
  assert.equal(restore(), cards[2].querySelector('.tile'));
  visible = [cards[0], cards[3]];
  assert.equal(restore(), cards[3].querySelector('.tile'));
  cards[1].hidden = false;
  visible = [cards[0], cards[1], cards[3]];
  assert.equal(restore(), button);
});
