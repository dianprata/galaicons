import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { styles } from '../src/index.mjs';
import { featured, ordered, searchCatalog } from '../src/lib/catalog.mjs';
import { sortedDesigns } from '../src/lib/catalog-view.mjs';
import { arrangeCards, deferredTiles, initialDesigns } from '../src/lib/grid.mjs';

test('Initial cards and unvisited slots together cover every selection exactly once', () => {
  const all = ordered.flatMap(({ id }) => styles.map((style) => ({ id, style })));
  const initial = all.slice(0, initialDesigns * styles.length);
  const grid = [...initial, ...deferredTiles()];
  assert.deepEqual(grid, all);
  const keys = new Set(grid.map(({ id, style }) => style + '/' + id));
  assert.equal(keys.size, all.length);
  for (const query of ['camra', 'telpon', 'tong sampah', 'wi-fi', 'keranjang belanja']) {
    for (const { id } of searchCatalog(query).items) {
      for (const style of styles) assert.ok(keys.has(style + '/' + id));
    }
  }
});

function mockGrid(entries) {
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
    entries.map(({ id }) => [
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
  return function display(items, order) {
    moves = 0;
    const visible = () => children.filter((card) => !card.hidden);
    const matches = items.map(({ id }) => cards.get(id));
    arrangeCards(grid, visible(), matches, order);
    assert.deepEqual(
      visible().map((card) => card.id),
      items.map((item) => item.id),
    );
    assert.equal(children.length, entries.length);
    return moves;
  };
}

test('Filtering keeps controls connected and restores keyboard order with minimal moves', () => {
  const display = mockGrid(ordered);
  display(ordered, 'catalog');
  for (const term of ['mail', 'cat', 'opacity', 'user', 'not-a-real-icon']) {
    const { items } = searchCatalog(term);
    display(items, 'ranked');
    const moves = display(ordered, 'catalog');
    assert.ok(moves <= items.length, term + ' reconnected unrelated controls');
  }
  for (const term of ['c', 'ca', 'cat', 'kucing', 'kucing pet', '']) {
    const { items } = searchCatalog(term, 'animals');
    assert.ok(items.some((item) => item.id === 'cat'));
    display(items, term ? 'ranked' : 'catalog');
  }
  display(ordered, 'catalog');
});

test('Changing sort keeps variants together and restores filtered order after a ranked search', () => {
  const cards = (items, types = styles) =>
    items.flatMap(({ id }) => types.map((style) => ({ id: style + '/' + id })));
  const original = cards(ordered);
  const display = mockGrid(original);
  const alphabetical = sortedDesigns(ordered, 'asc', false);
  const descending = sortedDesigns(ordered, 'desc', false);
  const favorites = new Set(['home', 'camera', 'wallet', 'cat']);
  const saved = descending.filter(({ id }) => favorites.has(id));
  const ranked = searchCatalog('panah', 'all', favorites).items;
  assert.equal(ranked[0].id, 'arrow-left');

  display(original, 'catalog');
  display(cards(alphabetical), 'catalog');
  display(cards(descending), 'catalog');
  display(cards(saved, ['solid']), 'catalog');
  display(cards(ranked, ['solid']), 'ranked');
  display(cards(saved, ['solid']), 'catalog');
  display(cards(saved), 'catalog');
  display(cards(descending), 'catalog');
  assert.equal(display(cards(descending), 'catalog'), 0);
  display(original, 'catalog');
});

for (const dir of ['dist', 'offline']) {
  for (const [page, icons] of [['index.html', featured], ['icons/index.html', ordered.slice(0, initialDesigns)]]) {
    const file = dir + '/' + page;
    const html = readFileSync(file, 'utf8');
    const types = icons === featured ? ['outline'] : styles;

    test('Favorite buttons share the library heart in ' + file, () => {
      const shape = html.match(/<g id="favorite-heart"[^>]*>([\s\S]*?)<\/g>/)?.[1];
      const heart = ordered.find(({ id }) => id === 'heart');
      assert.ok(shape?.includes(`d="${heart.outline}"`));
      const references = html.match(/<use href="#favorite-heart"/g);
      const template = html.match(/<template id="tile-template">([\s\S]*?)<\/template>/)?.[1];
      assert.equal(Boolean(template), icons !== featured);
      assert.equal(references?.length, icons.length * types.length + Number(Boolean(template)));
      assert.match(html, /<ui-tooltip id="cardFavoriteTip"[^>]*>\s*<ui-tooltip-content\b[^>]*>\s*Add to favorites\s*<\/ui-tooltip-content>/);
      const triggers = [...html.matchAll(/<ui-tooltip-trigger for="cardFavoriteTip" payload="([\w-]+)">\s*<ui-toggle>/g)];
      assert.deepEqual(triggers.map((match) => match[1]), icons.flatMap(({ id }) => types.map(() => id)));
      if (template) {
        assert.match(template, /<ui-tooltip-trigger for="cardFavoriteTip">\s*<ui-toggle>/);
        assert.match(template, /<ui-dialog-trigger for="detail"/);
        assert.match(template, /<ui-toggle>/);
        assert.match(template, /class="type"/);
        assert.match(template, /<use href="#favorite-heart"/);
        assert.doesNotMatch(template, /\s(?:payload|data-id|data-variant)=/);
      }
    });

    test('Initial interactive cards preserve order and the first viewport in ' + file, () => {
      if (icons !== featured) {
        assert.ok(initialDesigns * styles.length >= 36 && initialDesigns * styles.length <= 72);
      }
      assert.doesNotMatch(html, /id="deferred-icons"/);
      const grid = html.split('id="tiles"')[1].split('</section>')[0];
      assert.deepEqual(
        [...grid.matchAll(/<button\b[^>]*\sdata-id="([^"]+)" data-variant="([^"]+)"/g)]
          .map(([, id, style]) => [id, style]),
        icons.flatMap(({ id }) => types.map((style) => [id, style])),
      );
    });
  }
}
