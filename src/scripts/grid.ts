import { getIcon } from './artwork.ts';
import { parseStyle, previewLabel, variants } from '../lib/styles.mjs';
import { deferredTiles } from '../lib/grid.mjs';
import { required } from './dom.ts';

export interface Tile {
  id: string;
  style: keyof typeof variants;
  card: HTMLElement;
}

// One batch can be ready for Enter while the viewport still shows other results.
export const firstResults = 18;

// The same card can disappear behind a preview or while its favorite button
// is focused. Resolve against the latest results, even after several edits.
export function gridFocusTarget(
  button: HTMLElement,
  visible: () => readonly Element[],
  mount: (card: HTMLElement) => void,
  stylesPerDesign: number,
) {
  const card = button.closest<HTMLElement>('.icon-card');
  if (!card) return;
  const position = visible().indexOf(card);
  if (position < 0) return;
  return () => {
    if (!card.hidden) return button;
    const matches = visible();
    // Removing the last design should keep the same style on its predecessor.
    const last = matches.length - stylesPerDesign + (position % stylesPerDesign);
    const next = matches[Math.min(position, last)];
    if (!(next instanceof HTMLElement)) return required('#reset');
    mount(next);
    const selector = ['.card-tool', '.quick-copy'].find((key) => button.matches(key)) ?? '.tile';
    return required(selector, next);
  };
}

// Keep a small, named slot for every variant so native Find, Tab, the scrollbar
// and Select all work even for results the visitor has never scrolled to.
export function createGrid(
  gallery: HTMLElement,
  bind: (tile: Tile) => void,
  unbind: (tile: Tile) => void,
) {
  const tiles = new Map<string, Tile>();
  const byCard = new WeakMap<HTMLElement, Tile>();
  const distant = new Set<Tile>();
  let scheduled = false;
  const template = document.querySelector<HTMLTemplateElement>('#tile-template');
  const observer =
    template && 'IntersectionObserver' in window
      ? new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              const card = entry.target as HTMLElement;
              const tile = byCard.get(card)!;
              if (entry.isIntersecting && !card.hidden) {
                distant.delete(tile);
                mount(card, true);
              } else if (!card.hasAttribute('tabindex')) {
                distant.add(tile);
              }
            }
            recycle();
          },
          { rootMargin: '650px 0px' },
        )
      : null;

  function slot({ card, id, style }: Tile) {
    card.tabIndex = 0;
    card.setAttribute('role', 'group');
    card.setAttribute('aria-label', `${id} (${variants[style]})`);
    card.textContent = id;
  }

  // Keep a small buffer for direction changes. A dialog keeps aria-controls
  // on its opener through the closing animation, until focus can return.
  function recycle() {
    let excess = distant.size - firstResults;
    for (const tile of distant) {
      if (excess-- <= 0) break;
      const { card } = tile;
      if (card.matches(':focus-within, :hover') || card.querySelector('[aria-controls], [data-copied]'))
        continue;
      distant.delete(tile);
      unbind(tile);
      slot(tile);
    }
  }

  function mount(card: HTMLElement, nearby = false) {
    const tile = byCard.get(card);
    if (!tile || !template) return;
    if (!card.hasAttribute('tabindex')) {
      // A repeated search hit can move to the top before the observer runs.
      if (!nearby && distant.delete(tile)) distant.add(tile);
      return;
    }
    const { id, style } = tile;
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    const button = required('.tile', fragment);
    const glyph = required('[data-icon]', button);
    required('ui-dialog-trigger', fragment).setAttribute('payload', id);
    required('ui-tooltip-trigger[for="cardFavoriteTip"]', fragment).setAttribute('payload', id);
    button.dataset.id = glyph.dataset.icon = id;
    button.dataset.variant = style;
    button.setAttribute('aria-label', previewLabel(id, style));
    glyph.innerHTML = getIcon(id, style);
    required('.name', button).prepend(id);
    required('.type', button).textContent = ' ' + variants[style];
    required('.card-tool', fragment).setAttribute('aria-label', `Favorite ${id}`);
    required('.quick-copy', fragment).setAttribute('aria-label', `Copy SVG for ${id} (${variants[style]})`);
    card.removeAttribute('tabindex');
    card.removeAttribute('aria-label');
    card.removeAttribute('role');
    card.replaceChildren(fragment);
    bind(tile);
    // Manually activated results can stay outside the observer's margin.
    if (observer && !nearby) {
      distant.add(tile);
      // Let the catalog finish reordering and restoring focus first.
      if (!scheduled) {
        scheduled = true;
        queueMicrotask(() => {
          scheduled = false;
          recycle();
        });
      }
    }
  }

  for (const card of gallery.querySelectorAll<HTMLElement>('.icon-card')) {
    const { id, variant } = required('.tile', card).dataset;
    if (!id) throw new Error('Missing icon ID');
    const tile: Tile = { id, style: parseStyle(variant), card };
    tiles.set(tile.style + '/' + tile.id, tile);
    bind(tile);
    byCard.set(card, tile);
    observer?.observe(card);
  }
  if (template) {
    gallery.querySelector('noscript')?.remove();
    const slots = document.createDocumentFragment();
    for (const { id, style } of deferredTiles()) {
      const card = document.createElement('div');
      card.className = 'icon-card';
      const tile = { id, style, card };
      tiles.set(style + '/' + id, tile);
      byCard.set(card, tile);
      slot(tile);
      slots.append(card);
      observer?.observe(card);
    }
    gallery.append(slots);
    if (!observer) for (const { card } of tiles.values()) mount(card);

    // A keyboard jump or tap can beat the first observer callback.
    function activate(event: FocusEvent | MouseEvent) {
      const card = event.target;
      if (!(card instanceof HTMLElement) || !card.classList.contains('icon-card')) return;
      if (event.type === 'focusin' && !card.hasAttribute('tabindex')) return;
      mount(card);
      const selecting = gallery.hasAttribute('data-selecting');
      // Shift+Tab enters a newly mounted card at its last available control.
      const from = event.relatedTarget;
      const backwards =
        event.type === 'focusin' &&
        from instanceof HTMLElement &&
        (card.compareDocumentPosition(from) & Node.DOCUMENT_POSITION_FOLLOWING) !== 0;
      const button = required(selecting ? '.card-tool' : backwards ? '.quick-copy' : '.tile', card);
      if (event.type === 'focusin') button.focus();
      else button.click();
    }
    gallery.addEventListener('focusin', activate);
    gallery.addEventListener('click', activate);
  }
  return { tiles, mount };
}
