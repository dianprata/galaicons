import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { defaultView, readView, VIEW_KEY, type CatalogView } from '../lib/catalog-view.mjs';
import { required } from './dom';

export function bindCatalogView(gallery: HTMLElement, onChange: (reorder: boolean) => void) {
  const trigger = required('#viewOptions');
  const relevance = required('#view-relevance');
  const groups = {
    layout: required<UiSegmentedControlElement>('#view-layout'),
    density: required<UiSegmentedControlElement>('#view-density'),
    sort: required<UiSegmentedControlElement>('#view-sort'),
  };
  const keys = Object.keys(groups) as (keyof CatalogView)[];
  let view: CatalogView = defaultView;
  let temporary = false;

  function apply(next: CatalogView) {
    view = next;
    for (const key of keys) {
      if (groups[key].value !== view[key]) groups[key].value = view[key];
    }
    if (gallery.dataset.view !== view.layout) gallery.dataset.view = view.layout;
    if (gallery.dataset.density !== view.density) gallery.dataset.density = view.density;
    trigger.toggleAttribute('data-list', view.layout === 'list');
    const customized = keys.some((key) => view[key] !== defaultView[key]);
    trigger.toggleAttribute('data-active', customized);
    return customized;
  }

  function load() {
    if (temporary) return;
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(VIEW_KEY);
    } catch {
      temporary = true;
    }
    const next = readView(raw);
    const reorder = next.sort !== view.sort;
    apply(next);
    return reorder;
  }

  load();
  for (const key of keys) {
    groups[key].addEventListener('valuechange', (event) => {
      const { value } = event.detail;
      if (!value || value === view[key]) return;
      const customized = apply({ ...view, [key]: value });
      if (!temporary) {
        try {
          if (customized) localStorage.setItem(VIEW_KEY, JSON.stringify(view));
          else localStorage.removeItem(VIEW_KEY);
        } catch {
          // File URLs and private windows can deny storage. Keep this page usable.
          temporary = true;
        }
      }
      onChange(key === 'sort');
    });
  }

  function restore() {
    if (load()) onChange(true);
  }
  window.addEventListener('storage', (event) => {
    if (event.key === VIEW_KEY || event.key === null) restore();
  });
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) restore();
  });
  return {
    get sort() { return view.sort; },
    setSearching(searching: boolean) {
      groups.sort.hidden = searching;
      relevance.hidden = !searching;
    },
  };
}
