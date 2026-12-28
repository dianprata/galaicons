import { getIcon } from '../index.mjs';
import { parseStyle, variants } from '../lib/catalog.mjs';
import { deferredTiles } from '../lib/grid.mjs';
import { required } from './dom';

export interface Tile {
  id: string;
  style: keyof typeof variants;
  card: HTMLElement;
}

// Keep a small, named slot for every variant so native Find, Tab, the scrollbar
// and Select all work even for results the visitor has never scrolled to.
export function createGrid(gallery: HTMLElement, bind: (tile: Tile) => void) {
  const tiles = new Map<string, Tile>();
  const pending = new WeakMap<HTMLElement, Tile>();
  const template = document.querySelector<HTMLTemplateElement>('#tile-template');
  const observer =
    template && 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const card = entry.target as HTMLElement;
              if (entry.isIntersecting && !card.hidden) mount(card);
            }
          },
          { rootMargin: '650px 0px' },
        )
      : null;

  function mount(card: HTMLElement) {
    const tile = pending.get(card);
    if (!tile || !template) return;
    observer?.unobserve(card);
    pending.delete(card);
    const { id, style } = tile;
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    const button = required('.tile', fragment);
    const glyph = required('[data-icon]', button);
    required('ui-dialog-trigger', fragment).setAttribute('payload', id);
    required('ui-tooltip-trigger[for="cardFavoriteTip"]', fragment).setAttribute('payload', id);
    button.dataset.id = glyph.dataset.icon = id;
    button.dataset.variant = style;
    button.setAttribute('aria-label', `Preview ${id} (${variants[style]})`);
    glyph.innerHTML = getIcon(id, style);
    required('.name', button).prepend(id);
    required('.type', button).textContent = variants[style];
    required('.card-tool', fragment).setAttribute('aria-label', `Favorite ${id}`);
    required('.quick-copy', fragment).setAttribute('aria-label', `Copy SVG for ${id} (${variants[style]})`);
    card.removeAttribute('tabindex');
    card.removeAttribute('aria-label');
    card.removeAttribute('role');
    card.replaceChildren(fragment);
    bind(tile);
  }

  for (const card of gallery.querySelectorAll<HTMLElement>('.icon-card')) {
    const { id, variant } = required('.tile', card).dataset;
    if (!id) throw new Error('Missing icon ID');
    const tile: Tile = { id, style: parseStyle(variant), card };
    tiles.set(tile.style + '/' + tile.id, tile);
    bind(tile);
  }
  if (template) {
    gallery.querySelector('noscript')?.remove();
    const slots = document.createDocumentFragment();
    for (const { id, style } of deferredTiles()) {
      const card = document.createElement('div');
      card.className = 'icon-card';
      card.tabIndex = 0;
      card.setAttribute('role', 'group');
      card.setAttribute('aria-label', `${id} (${variants[style]})`);
      card.textContent = id;
      const tile = { id, style, card };
      tiles.set(style + '/' + id, tile);
      pending.set(card, tile);
      slots.append(card);
      observer?.observe(card);
    }
    gallery.append(slots);
    if (!observer) for (const { card } of tiles.values()) mount(card);

    // A keyboard jump or tap can beat the first observer callback.
    function activate(event: Event) {
      const card = event.target;
      if (!(card instanceof HTMLElement) || !card.classList.contains('icon-card')) return;
      if (event.type === 'focusin' && !pending.has(card)) return;
      mount(card);
      const selecting = gallery.hasAttribute('data-selecting');
      const button = required(selecting ? '.card-tool' : '.tile', card);
      if (event.type === 'focusin') button.focus();
      else button.click();
    }
    gallery.addEventListener('focusin', activate);
    gallery.addEventListener('click', activate);
  }
  return { tiles, mount };
}
