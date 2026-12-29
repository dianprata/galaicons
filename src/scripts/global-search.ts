import type { UiDialogElement } from '@ui-sdk/web/dialog';
import { categories, getIcon, styles } from '../index.mjs';
import { missingIconQuery, searchShortcut, searchSuggestions } from '../lib/catalog.mjs';
import { required } from './dom';

export function bindGlobalSearch() {
  const dialog = required<UiDialogElement>('#globalSearch');
  const panel = required<HTMLElementTagNameMap['ui-dialog-content']>('ui-dialog-content', dialog);
  const input = required<HTMLInputElement>('#globalQuery', panel);
  const clear = required('#clearQuery', panel);
  const scroller = required('#searchMatches', panel);
  const summary = required('#searchSummary', panel);
  const list = required('#globalResults', panel);
  const empty = required('#searchEmpty', panel);
  const keys = required('#searchKeys', panel);
  const template = required<HTMLTemplateElement>('#searchOption', panel);
  const catalog = required<HTMLAnchorElement>('#searchCatalog', panel);
  const catalogUrl = catalog.href;
  const file = list.hasAttribute('data-offline') ? 'index.html' : '';
  let options: HTMLAnchorElement[] = [];
  let active = -1;

  // Keep focus in the input, including when the highlighted option scrolls.
  function select(index: number) {
    if (index === active || !options[index]) return;
    options[active]?.setAttribute('aria-selected', 'false');
    active = index;
    const option = options[active];
    option.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', option.id);
  }

  function render() {
    const { items, heading, catalogQuery } = searchSuggestions(input.value);
    clear.hidden = !input.value;
    empty.hidden = items.length > 0;
    keys.hidden = list.hidden = items.length === 0;
    input.setAttribute('aria-expanded', String(!list.hidden));
    input.removeAttribute('aria-activedescendant');
    summary.classList.toggle('sr-only', list.hidden);
    summary.textContent = heading;

    // Only the icon data ships with the page. Build a handful of links on demand.
    options = items.map(({ id, group }) => {
      const option = template.content.firstElementChild!.cloneNode(true) as HTMLAnchorElement;
      option.id = 'match-' + id;
      option.href = list.dataset.iconBase + id + '/' + file;
      required('[data-art]', option).innerHTML = styles.map((style) => getIcon(id, style)).join('');
      required('[data-name]', option).textContent = id;
      required('[data-category]', option).textContent = categories[group][0];
      return option;
    });
    list.replaceChildren(...options);
    active = -1;
    if (options.length) select(0);
    scroller.scrollTop = 0;

    const url = new URL(catalogUrl);
    if (catalogQuery) {
      url.searchParams.set('q', catalogQuery);
      url.hash = 'search';
    }
    catalog.href = url.href;
    required('span', catalog).textContent = catalogQuery ? 'View all results' : 'Open catalog';
  }

  input.addEventListener('input', render);
  input.addEventListener('keydown', (event) => {
    if (event.isComposing || event.defaultPrevented || !options.length) return;
    if (event.key === 'Enter') {
      event.preventDefault();
      options[active].click();
    } else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      select((active + step + options.length) % options.length);
      options[active].scrollIntoView({ block: 'nearest' });
    }
  });
  list.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
    const option = event.target.closest<HTMLAnchorElement>('[role="option"]');
    if (option) select(options.indexOf(option));
  });
  clear.addEventListener('click', () => {
    input.value = '';
    render();
    input.focus();
  });

  // The software keyboard can cover part of the layout viewport on phones.
  const viewport = window.visualViewport;
  function fitViewport() {
    if (!viewport) return;
    panel.style.setProperty('--available', viewport.height + 'px');
    panel.style.setProperty('--offset', viewport.offsetTop + 'px');
  }
  panel.initialFocus = () => input;
  dialog.addEventListener('openchange', (event) => {
    if (!event.detail.value) {
      viewport?.removeEventListener('resize', fitViewport);
      viewport?.removeEventListener('scroll', fitViewport);
      return;
    }
    const source = event.detail.event?.target;
    const recover = event.detail.reason === 'trigger-press' && source instanceof Element &&
      source.closest('[data-search-missing]');
    input.value = recover ? missingIconQuery(location.pathname) : '';
    render();
    if (input.value) input.select();
    fitViewport();
    viewport?.addEventListener('resize', fitViewport);
    viewport?.addEventListener('scroll', fitViewport);
  });

  const shortcut = searchShortcut(navigator.platform || navigator.userAgent);
  required('#openSearch').setAttribute('aria-keyshortcuts', shortcut.aria);
  required('[data-search-shortcut]').textContent = shortcut.label;
  document.addEventListener('keydown', (event) => {
    if (event.isComposing || event.defaultPrevented || !shortcut.matches(event)) return;
    if (dialog.open) {
      event.preventDefault();
      input.focus();
      input.select();
      return;
    }
    if (document.querySelector(
      'ui-dialog-content:not([hidden]),ui-select-content:not([hidden]),ui-popover-content:not([hidden])',
    )) return;
    event.preventDefault();
    if (!event.repeat) dialog.api.setOpen(true, { reason: 'shortcut', event });
  });
}
