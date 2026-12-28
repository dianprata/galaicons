import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { featured, ordered, searchCatalog } from '../src/lib/catalog.mjs';
import { arrangeCards } from '../src/lib/grid.mjs';

test('Filtering keeps controls connected and restores keyboard order with minimal moves', () => {
  const children = [];
  let moves = 0;
  const grid = {
    children,
    get firstElementChild() {
      return children[0] ?? null;
    },
    get lastElementChild() {
      return children.at(-1) ?? null;
    },
    insertBefore(card, anchor) {
      if (children.includes(card)) moves++;
      card.remove();
      assert.ok(anchor === null || children.includes(anchor));
      children.splice(anchor ? children.indexOf(anchor) : children.length, 0, card);
    },
  };
  const cards = new Map(
    ordered.map(({ id }) => [
      id,
      {
        id,
        hidden: false,
        get nextElementSibling() {
          return children[children.indexOf(this) + 1] ?? null;
        },
        get previousElementSibling() {
          return children[children.indexOf(this) - 1] ?? null;
        },
        hasAttribute(key) {
          return key === 'hidden' && this.hidden;
        },
        setAttribute(key) {
          assert.equal(key, 'hidden');
          this.hidden = true;
        },
        remove() {
          const index = children.indexOf(this);
          if (index !== -1) children.splice(index, 1);
        },
      },
    ]),
  );
  function display(items, order) {
    moves = 0;
    const visible = () => children.filter((card) => !card.hidden);
    const matches = items.map(({ id }) => cards.get(id));
    arrangeCards(grid, visible(), matches, order);
    assert.deepEqual(
      visible().map((card) => card.id),
      items.map((item) => item.id),
    );
    assert.equal(children.length, order === 'featured' ? featured.length : ordered.length);
  }
  display(featured, 'featured');
  display(ordered, 'catalog');
  for (const term of ['mail', 'cat', 'opacity', 'user', 'not-a-real-icon']) {
    const { items } = searchCatalog(term);
    display(items, 'ranked');
    display(ordered, 'catalog');
    assert.ok(moves <= items.length, term + ' reconnected unrelated controls');
  }
  for (const term of ['c', 'ca', 'cat', 'kucing', 'kucing pet', '']) {
    const { items } = searchCatalog(term, 'animals');
    assert.ok(items.some((item) => item.id === 'cat'));
    display(items, term ? 'ranked' : 'catalog');
  }
  display(featured, 'featured');
  display(ordered, 'catalog');
});

for (const dir of ['dist', 'offline']) {
  const html = readFileSync(dir + '/index.html', 'utf8');

  test('Favorite buttons share the library heart in ' + dir, () => {
    const shape = html.match(/<g id="favorite-heart"[^>]*>([\s\S]*?)<\/g>/)?.[1];
    const heart = ordered.find(({ id }) => id === 'heart');
    assert.ok(shape?.includes(`d="${heart.outline}"`));
    const references = html.match(/<use href="#favorite-heart"/g);
    assert.equal(references?.length, ordered.length);
  });

  test('Only the landing page defers the non-featured controls in ' + dir, () => {
    const script = html.match(
      /<template id="deferred-icons"><\/template>\s*<script>([\s\S]*?)<\/script>/,
    )?.[1];
    assert.ok(script);
    const ranks = new Map(featured.map(({ id }, index) => [id, String(index + 1)]));
    const cards = ordered.map(({ id }) => ({ id, dataset: { pick: ranks.get(id) } }));
    for (const landing of [true, false]) {
      const parked = [];
      const grid = {
        children: cards.slice(),
        replaceChildren(...items) {
          this.children = items;
        },
      };
      const deferred = {
        content: {
          append(card) {
            parked.push(card);
            grid.children.splice(grid.children.indexOf(card), 1);
          },
        },
      };
      const document = {
        documentElement: { hasAttribute: (name) => name === 'data-featured' && landing },
        getElementById: (id) => ({ tiles: grid, 'deferred-icons': deferred })[id],
      };
      runInNewContext(script, { document });
      assert.deepEqual(parked, landing ? cards.filter((c) => !c.dataset.pick) : []);
      assert.deepEqual(
        grid.children.map((c) => c.id),
        (landing ? featured : ordered).map((c) => c.id),
      );
    }
  });
}
