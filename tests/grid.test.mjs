import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { featured, ordered } from '../src/lib/catalog.mjs';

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
