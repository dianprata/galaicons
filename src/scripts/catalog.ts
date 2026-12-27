import type { UiDialogElement } from '@ui-sdk/web/dialog';
import type { UiInputElement } from '@ui-sdk/web/input';
import type { UiSelectElement } from '@ui-sdk/web/select';
import type { UiRadioGroupElement } from '@ui-sdk/web/radio';
import { groups, searchCatalog, searchShortcut, variants } from '../lib/catalog.mjs';
import { required, action } from './dom';
import { library, onLibraryChange } from './library-store';
import type { bindCards } from './cards';

export function bindGalleryNavigation(
  search: HTMLInputElement,
  guide: UiDialogElement,
  gallery: ReturnType<typeof bindCatalog>,
) {
  const detail = required<UiDialogElement>('#detail');
  const collections = required<UiDialogElement>('#collections');
  const menus = document.querySelectorAll<UiSelectElement>('ui-select');
  const shortcut = searchShortcut(navigator.platform || navigator.userAgent);
  const root = document.documentElement;
  search.setAttribute('aria-keyshortcuts', shortcut.aria);
  required('[data-search-shortcut]').textContent = shortcut.label;

  function focusSearch(block: ScrollLogicalPosition) {
    search.focus({ preventScroll: true });
    search.select();
    search.scrollIntoView({ block });
  }

  // Anchors work in both builds. Back restores the original featured grid.
  function syncView() {
    const expanded = location.hash === '#search' || location.hash === '#cari';
    const wasFeatured = root.hasAttribute('data-featured');
    root.toggleAttribute('data-featured', !expanded);
    if (wasFeatured && expanded) gallery.view(null);
    else gallery.render();
    const skip = required<HTMLAnchorElement>('#skip');
    skip.href = expanded ? '#search' : '#main';
    skip.textContent = expanded ? 'Skip to search' : 'Skip to content';
    if (expanded) focusSearch('start');
  }
  function openSearch() {
    if (root.hasAttribute('data-featured')) location.hash = 'search';
    else focusSearch('nearest');
  }
  window.addEventListener('hashchange', syncView);
  syncView();

  required('a[href="#search"]', guide).addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    guide.addEventListener('openchangecomplete', openSearch, { once: true });
    guide.open = false;
  });

  document.addEventListener('keydown', (event) => {
    if (event.isComposing || event.defaultPrevented || !shortcut.matches(event)) return;
    if (
      detail.open ||
      guide.open ||
      collections.open ||
      Array.from(menus).some((menu) => menu.open) ||
      document.querySelector('ui-popover-content:not([hidden])')
    )
      return;
    event.preventDefault();
    if (!event.repeat) openSearch();
  });
}

function bindCatalogScroll(toolbar: HTMLElement) {
  const header = required('header');
  const controls = required('#catalogControls');
  const tabs = required('.library');
  const results = required('#results');
  const root = document.documentElement;

  // On narrow screens the wrapper is display: contents. Only the toolbar sticks.
  // Measure the actual rows so opening Customize or a collection moves the sidebar too.
  function measure() {
    if (root.hasAttribute('data-featured')) {
      root.style.removeProperty('--catalog-nav');
      root.style.removeProperty('--catalog-top');
      return;
    }
    const desktop = controls.offsetHeight > 0;
    const nav = desktop ? header.offsetHeight : 0;
    const top = nav + (desktop ? controls : toolbar).offsetHeight;
    root.style.setProperty('--catalog-nav', nav + 'px');
    root.style.setProperty('--catalog-top', top + 'px');
  }
  const observer = new ResizeObserver(measure);
  for (const row of [header, controls, toolbar]) observer.observe(row, { box: 'border-box' });
  measure();

  return function showStart() {
    const desktop = controls.offsetHeight > 0;
    const top = (desktop ? controls : toolbar).getBoundingClientRect().bottom;
    const start = (desktop ? results : tabs).getBoundingClientRect().top;
    if (start < top) window.scrollBy(0, start - top);
  };
}

export function bindCatalog(
  search: HTMLInputElement,
  tiles: Map<string, HTMLElement>,
  getStyle: () => keyof typeof variants,
  cards: ReturnType<typeof bindCards>,
) {
  const filters = required<UiRadioGroupElement>('#filters');
  const mobile = required<UiSelectElement>('#mobilecategory');
  const selectedCount = required('[data-selected-count]', mobile);
  const toolbar = required('.toolbar');
  const showStart = bindCatalogScroll(toolbar);
  const input = required<UiInputElement>('ui-input', toolbar);
  const gallery = required('#tiles');
  const picks = Array.from(gallery.querySelectorAll<HTMLElement>('[data-pick]'))
    .sort((a, b) => Number(a.dataset.pick) - Number(b.dataset.pick));
  const status = required('#status');
  const empty = required('#empty');
  const emptyTitle = required('h2', empty);
  const hint = required('#hint');

  // The SDK can move popup contents outside the select on browsers without native popovers.
  const categories = Object.entries(groups).map(([key, [label]]) => ({
    key,
    label,
    count: required(`ui-radio[data-group="${key}"] small`, filters),
    optionCount: required(`[data-option-count="${mobile.id}-${key}"]`),
  }));
  let category = categories[0];
  const browse = required('#browse');
  const favorites = required('#favorites');
  const favoriteCount = required('#favoriteCount');
  const collectionInfo = required('#collectionInfo');
  let onlyFavorites = false;
  let collectionId: string | null = null;
  const currentCollection = () => library.collections.find((item) => item.id === collectionId);
  const scopeName = () => (onlyFavorites ? 'Favorites' : currentCollection()?.name);

  const plurals = new Intl.PluralRules('en');
  function updateStatus() {
    if (document.documentElement.hasAttribute('data-featured')) {
      status.textContent = '';
      return;
    }
    const count = gallery.childElementCount;
    const noun = plurals.select(count) === 'one' ? 'icon' : 'icons';
    const filters = [scopeName(), category.label, variants[getStyle()]].filter(Boolean);
    status.textContent = `${count} ${noun}. ${filters.join(', ')}.`;
  }

  // Keep matching controls mounted as the query narrows. Moving every result
  // would reconnect two SDK elements per card on each keystroke.
  function showCards(matches: HTMLElement[]) {
    const keep = new Set<Element>(matches);
    for (const card of Array.from(gallery.children)) {
      if (!keep.has(card)) card.remove();
    }
    let cursor = gallery.firstElementChild;
    for (const card of matches) {
      if (card === cursor) cursor = card.nextElementSibling;
      else gallery.insertBefore(card, cursor);
    }
    cards.syncGrid();
  }

  function render() {
    if (document.documentElement.hasAttribute('data-featured')) {
      cards.endSelection();
      showCards(picks);
      empty.hidden = true;
      updateStatus();
      return;
    }
    const collection = currentCollection();
    const saved = onlyFavorites ? library.favorites : collection?.icons;
    const { items, counts } = searchCatalog(
      search.value,
      category.key,
      saved ? new Set(saved) : null,
    );
    selectedCount.textContent = `(${counts[category.key]})`;
    for (const { key, count, optionCount } of categories) {
      count.textContent = optionCount.textContent = String(counts[key]);
    }
    const matches = items.map((item) => {
      const tile = item && tiles.get(item.id);
      if (!tile) throw new Error('Missing tile: ' + item?.id);
      return tile;
    });
    const active = document.activeElement;
    const previous = active?.closest('.icon-card');
    const position = previous ? Array.from(gallery.children).indexOf(previous) : -1;
    showCards(matches);
    empty.hidden = items.length !== 0;
    if (!empty.hidden) {
      const query = search.value.trim();
      if (saved?.length === 0) {
        emptyTitle.textContent = onlyFavorites ? 'No favorites yet' : 'This collection is empty';
        hint.textContent = onlyFavorites
          ? 'Select the heart on an icon to save it here.'
          : 'Browse icons, choose Select, then save your picks to this collection.';
      } else {
        emptyTitle.textContent = query
          ? `No results for “${query}”`
          : `No icons in ${category.label}`;
        hint.textContent =
          category.key !== 'all'
            ? 'Try a different category.'
            : saved
              ? 'Try a different word or search all icons.'
              : 'Try another word in English or Indonesian.';
      }
    }
    if (position !== -1 && active instanceof HTMLElement && active !== document.activeElement) {
      const next = matches[Math.min(position, matches.length - 1)];
      const fallback = next?.querySelector<HTMLElement>(
        active.matches('.card-tool') ? '.card-tool' : '.tile',
      );
      (active.isConnected ? active : (fallback ?? required('#reset'))).focus({
        preventScroll: true,
      });
    }
    updateStatus();
  }

  function renderFromStart() {
    render();
    showStart();
  }

  function updateLibraryBar() {
    const collection = currentCollection();
    if (!collection) collectionId = null;
    browse.setAttribute('aria-pressed', String(!onlyFavorites && !collection));
    favorites.setAttribute('aria-pressed', String(onlyFavorites));
    favoriteCount.hidden = !library.favorites.length;
    favoriteCount.textContent = String(library.favorites.length);
    required('#openCollections').toggleAttribute('data-active', !!collection);
    collectionInfo.hidden = !collection;
    required('#collectionTitle').textContent = collection?.name ?? '';
  }

  function view(id: string | null, favoritesOnly = false) {
    collectionId = id;
    onlyFavorites = favoritesOnly;
    category = categories[0];
    filters.value = mobile.value = category.key;
    filters.parentElement?.scrollTo(0, 0);
    updateLibraryBar();
    if (!input.api.clear()) renderFromStart();
  }
  action('#browse', () => view(null));
  action('#favorites', () => view(null, !onlyFavorites));
  onLibraryChange(() => {
    const filtered = onlyFavorites || collectionId !== null;
    updateLibraryBar();
    if (filtered && !document.documentElement.hasAttribute('data-featured')) render();
  });

  function changeGroup(key: unknown, source: UiSelectElement | UiRadioGroupElement) {
    const next = categories.find((item) => item.key === key);
    if (!next || next === category) return;
    category = next;
    if (source === mobile) filters.value = next.key;
    else mobile.value = next.key;
    renderFromStart();
  }

  filters.addEventListener('valuechange', (event) => changeGroup(event.detail.value, filters));
  mobile.addEventListener('valuechange', (event) => changeGroup(event.detail.value, mobile));
  search.addEventListener('input', renderFromStart);
  required('ui-button', empty).addEventListener('action', () => {
    view(null);
    search.focus();
  });

  search.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' || event.isComposing || event.defaultPrevented) return;
    const first = cards.first();
    if (!first) return;
    event.preventDefault();
    first.focus();
    first.click();
  });

  updateLibraryBar();
  return { render, updateStatus, selected: cards.selected, collectionId: () => collectionId, view };
}
