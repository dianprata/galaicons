import '@ui-sdk/web/radio';
import { revealSearchResults } from './gallery-navigation';
import type { UiDialogElement } from '@ui-sdk/web/dialog';
import type { UiInputElement } from '@ui-sdk/web/input';
import type { UiSelectElement } from '@ui-sdk/web/select';
import type { UiRadioGroupElement } from '@ui-sdk/web/radio';
import { catalogTypes, groups, searchCatalog, stylesFor } from '../lib/catalog.mjs';
import { arrangeCards } from '../lib/grid.mjs';
import { sortedDesigns } from '../lib/catalog-view.mjs';
import { bindCatalogView } from './catalog-view';
import { gridFocusTarget } from './grid';
import { required, action } from './dom';
import { library, onLibraryChange } from './library-store';
import type { bindCards } from './cards';

function bindCatalogScroll(toolbar: HTMLElement) {
  const header = required('header');
  const controls = required('#catalogControls');
  const tabs = required('.library');
  const results = required('#results');
  const root = document.documentElement;

  // On narrow screens the wrapper is display: contents. Only the toolbar sticks.
  // Measure the actual rows so opening Customize or a collection moves the sidebar too.
  function measure() {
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
  getStyle: () => keyof typeof catalogTypes,
  cards: ReturnType<typeof bindCards>,
  initialQuery: string | null,
) {
  const filters = required<UiRadioGroupElement>('#filters');
  const mobile = required<UiSelectElement>('#mobilecategory');
  const selectedCount = required('[data-selected-count]', mobile);
  const toolbar = required('.toolbar');
  const showStart = bindCatalogScroll(toolbar);
  const input = required<UiInputElement>('ui-input', toolbar);
  const gallery = required('#tiles');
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
  // Keep the browsing choices intact while the controls show global search results.
  const all = categories[0];
  let category = all;
  let searching = false;
  let categoryScroll = 0;
  const shownCategory = () => (searching ? all : category);
  const browse = required('#browse');
  const favorites = required('#favorites');
  const favoriteCount = required('#favoriteCount');
  const collectionInfo = required('#collectionInfo');
  let onlyFavorites = false;
  let collectionId: string | null = null;
  const currentCollection = () => library.collections.find((item) => item.id === collectionId);

  const formatCount = new Intl.NumberFormat('en-US').format;
  const plurals = new Intl.PluralRules('en');
  let visible = Array.from(gallery.children);
  const focusTarget = (button: HTMLElement) =>
    gridFocusTarget(button, () => visible, cards.mount, stylesFor(getStyle()).length);
  const preview = required<UiDialogElement>('#detail');
  const content = required<HTMLElementTagNameMap['ui-dialog-content']>('ui-dialog-content', preview);
  preview.addEventListener('openchange', (event) => {
    if (event.target !== preview || !event.detail.value) return;
    const target = event.detail.event?.target;
    const button = target instanceof Element ? target.closest<HTMLElement>('.tile') : null;
    content.finalFocus = (button && focusTarget(button)) || 'trigger';
  });
  const preferences = bindCatalogView(gallery, (reorder) => {
    if (reorder) render();
    showStart();
  });

  function updateStatus() {
    const count = visible.length;
    const noun = plurals.select(count) === 'one' ? 'icon' : 'icons';
    const scope = onlyFavorites ? 'Favorites' : currentCollection()?.name;
    const labels = [!searching && scope, shownCategory().label, catalogTypes[getStyle()]].filter(Boolean);
    status.textContent = `${formatCount(count)} ${noun}. ${labels.join(', ')}.`;
  }

  function render() {
    cards.clearCopy();
    const collection = currentCollection();
    const saved = onlyFavorites ? library.favorites : collection?.icons;
    const { items, counts, searching: hasQuery } = searchCatalog(
      search.value,
      category.key,
      saved ? new Set(saved) : null,
    );
    if (searching !== hasQuery) {
      searching = hasQuery;
      empty.toggleAttribute('data-searching', searching);
      preferences.setSearching(searching);
      if (searching) categoryScroll = filters.parentElement?.scrollTop ?? 0;
      filters.value = mobile.value = shownCategory().key;
      filters.parentElement?.scrollTo(0, searching ? 0 : categoryScroll);
      updateLibraryBar();
    }
    const styles = stylesFor(getStyle());
    gallery.toggleAttribute('data-all-types', getStyle() === 'all');
    const countFor = (key: string) => formatCount(counts[key] * styles.length);
    const selectedText = `(${countFor(shownCategory().key)})`;
    if (selectedCount.textContent !== selectedText) selectedCount.textContent = selectedText;
    for (const { key, count, optionCount } of categories) {
      const value = countFor(key);
      if (count.textContent !== value) count.textContent = optionCount.textContent = value;
    }
    const designs = sortedDesigns(items, preferences.sort, searching);
    const matches = designs.flatMap(({ id }) => styles.map((style) => cards.tile(id, style)));
    const active = document.activeElement;
    const restore = active instanceof HTMLElement ? focusTarget(active) : undefined;
    arrangeCards(gallery, visible, matches, searching ? 'ranked' : 'catalog');
    visible = matches;
    cards.syncGrid(matches);
    empty.hidden = items.length !== 0;
    if (!empty.hidden) {
      if (searching) {
        emptyTitle.textContent = `No results for “${search.value.trim()}”`;
        hint.textContent = 'Try another word in English or Indonesian.';
      } else if (saved?.length === 0) {
        emptyTitle.textContent = onlyFavorites ? 'No favorites yet' : 'This collection is empty';
        hint.textContent = onlyFavorites
          ? 'Select the heart on an icon to save it here.'
          : 'Browse icons, choose Select, then save your picks to this collection.';
      } else {
        emptyTitle.textContent = `No icons in ${category.label}`;
        hint.textContent = 'Try a different category.';
      }
    }
    const target = restore?.();
    if (target && target !== document.activeElement) target.focus();
    updateStatus();
  }

  function renderFromStart() {
    render();
    showStart();
    if (document.activeElement === search) revealSearchResults();
  }

  function updateLibraryBar() {
    const collection = searching ? undefined : currentCollection();
    browse.setAttribute('aria-pressed', String(searching || (!onlyFavorites && !collection)));
    favorites.setAttribute('aria-pressed', String(!searching && onlyFavorites));
    favoriteCount.hidden = !library.favorites.length;
    favoriteCount.textContent = formatCount(library.favorites.length);
    required('#openCollections').toggleAttribute('data-active', !!collection);
    collectionInfo.hidden = !collection;
    required('#collectionTitle').textContent = collection?.name ?? '';
  }

  function view(id: string | null, favoritesOnly = false) {
    collectionId = id;
    onlyFavorites = favoritesOnly;
    category = all;
    categoryScroll = 0;
    filters.value = mobile.value = category.key;
    filters.parentElement?.scrollTo(0, 0);
    updateLibraryBar();
    if (!input.api.clear()) renderFromStart();
  }
  action('#browse', () => view(null));
  action('#favorites', () => view(null, searching || !onlyFavorites));
  onLibraryChange(() => {
    const filtered = onlyFavorites || collectionId !== null;
    if (!currentCollection()) collectionId = null;
    updateLibraryBar();
    if (filtered && !searching) render();
  });

  function changeGroup(key: unknown, source: UiSelectElement | UiRadioGroupElement) {
    const next = categories.find((item) => item.key === key);
    if (!next || next === shownCategory()) return;
    // Choosing a category explicitly leaves global search, just like the library tabs.
    if (searching) {
      onlyFavorites = false;
      collectionId = null;
      categoryScroll = filters.parentElement?.scrollTop ?? 0;
    }
    category = next;
    if (source === mobile) filters.value = next.key;
    else mobile.value = next.key;
    if (!input.api.clear()) renderFromStart();
  }

  if (initialQuery) {
    // Seed the native field before the first render. The SDK reads it on mount.
    search.value = initialQuery;
    // Once edited, the original link no longer describes this search.
    search.addEventListener('input', () => {
      const url = new URL(location.href);
      url.searchParams.delete('q');
      try {
        history.replaceState(history.state, '', url);
      } catch {
        // Some browsers forbid changing the query on a local file.
      }
    }, { once: true });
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
  render();
  return { changeStyle: renderFromStart, selected: cards.selected, collectionId: () => collectionId, view };
}
