import '@ui-sdk/web/collapsible';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { catalogTypes, parseCatalogType, parseStyle } from '../lib/styles.mjs';
import { names } from '../lib/names.mjs';
import { bindCards } from './cards';
import { bindCustomizer } from './customizer';
import { bindCollections } from './collections';
import { bindPreview } from './preview';
import { required } from './dom';

export function bindGallery(bindCatalog?: typeof import('./catalog').bindCatalog) {
  const search = bindCatalog ? required<HTMLInputElement>('#search') : null;
  const styleControl = required<UiSegmentedControlElement>('#mainstyles');
  const params = new URLSearchParams(location.search);
  const initialStyle = params.get('style') ?? params.get('gaya');
  const parseType = search ? parseCatalogType : parseStyle;
  let style: keyof typeof catalogTypes = parseType(initialStyle);

  styleControl.value = style;
  const customizer = bindCustomizer();
  customizer.setSolid(style === 'solid');
  const cards = bindCards(() => style, customizer.getSettings);
  const catalog = bindCatalog && search ? bindCatalog(search, () => style, cards, params.get('q')) : null;
  if (!catalog && initialStyle && initialStyle === style) linkToStyle();
  bindCollections(catalog);

  // Browse all types until the visitor explicitly picks a style on the home page.
  function linkToStyle() {
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-catalog]')) {
      link.search = '?style=' + style;
    }
    required('[data-catalog-count]').textContent = names.length.toLocaleString('en-US');
  }

  styleControl.addEventListener('valuechange', (event) => {
    const next: keyof typeof catalogTypes = parseType(event.detail.value);
    if (style === next) return;
    style = next;
    customizer.setSolid(next === 'solid');
    if (catalog) catalog.changeStyle();
    else {
      cards.refresh();
      linkToStyle();
    }
  });
  bindPreview(customizer.getSettings);
  return customizer.getSettings;
}
