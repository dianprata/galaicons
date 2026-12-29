// Each entry registers only the UI SDK parts used by this site.
import '@ui-sdk/web/button';
import '@ui-sdk/web/field';
import '@ui-sdk/web/input';
import '@ui-sdk/web/textarea';
import '@ui-sdk/web/select';
import '@ui-sdk/web/slider';
import '@ui-sdk/web/color-picker';
import '@ui-sdk/web/popover';
import '@ui-sdk/web/tooltip';
import '@ui-sdk/web/segmented-control';
import '@ui-sdk/web/radio';
import '@ui-sdk/web/dialog';
import '@ui-sdk/web/collapsible';
import '@ui-sdk/web/toggle';
import '@ui-sdk/web/preferences';
import { toast, type UiToastRegionElement } from '@ui-sdk/web/toast';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { catalogTypes, ordered, parseCatalogType, parseStyle } from '../lib/catalog.mjs';
import { bindCatalog, bindGalleryNavigation } from './catalog';
import { required } from './dom';
import { bindPreview } from './preview';
import { bindCollections } from './collections';
import { bindCards, bindDownloadAll } from './cards';
import { bindCopyLink, savedSettings } from './icon-page';
import { bindTheme } from './theme';
import { bindCustomizer } from './customizer';
import { bindMotion } from './motion';
import { bindIndicators } from './indicators';
import { bindDialogBackdrop } from './dialog';
import { bindGlobalSearch } from './global-search';
import { bindHome } from './home';
import { bindMascotEyes } from './mascot';
import { bindCategory } from './category';

bindMotion();
bindTheme();
for (const dialog of document.querySelectorAll('ui-dialog')) bindDialogBackdrop(dialog);
bindGlobalSearch();

const search = document.querySelector<HTMLInputElement>('#search');
required<UiToastRegionElement>('ui-toast-region').toaster = toast;
const iconPage = document.querySelector<HTMLElement>('[data-icon-page]');
const category = document.querySelector<HTMLElement>('[data-category-page]');
const getSettings = document.querySelector('#tiles') ? bindGallery() : savedSettings;
bindDownloadAll(getSettings);
if (iconPage) {
  bindCopyLink();
  bindCollections(null, iconPage.dataset.iconPage);
  bindPreview(getSettings, iconPage);
} else if (document.querySelector('#detail')) {
  if (category) {
    bindCategory(category);
    bindCollections(null);
  }
  bindPreview(getSettings);
}
const missing = document.querySelector<HTMLElement>('[data-not-found]');
if (missing) {
  const mascot = bindMascotEyes(missing);
  mascot.addEventListener('click', () => {
    mascot.setAttribute('aria-pressed', String(mascot.getAttribute('aria-pressed') !== 'true'));
  });
} else {
  // A broken link ending in #search should still offer recovery on the 404 page.
  bindGalleryNavigation(search);
}
const playground = document.querySelector<HTMLElement>('#playground');
if (playground) bindHome(playground);
const guide = document.querySelector<HTMLElement>('#guideExample');
if (guide) void import('./guide').then(({ bindGuide }) => bindGuide(guide));
bindIndicators();

function bindGallery() {
  const styleControl = required<UiSegmentedControlElement>('#mainstyles');
  const params = new URLSearchParams(location.search);
  const initialStyle = params.get('style') ?? params.get('gaya');
  const parseType = search ? parseCatalogType : parseStyle;
  let style: keyof typeof catalogTypes = parseType(initialStyle);

  styleControl.value = style;
  const customizer = bindCustomizer();
  customizer.setSolid(style === 'solid');
  const cards = bindCards(() => style, customizer.getSettings);
  const catalog = search ? bindCatalog(search, () => style, cards, params.get('q')) : null;
  if (!catalog && initialStyle && initialStyle === style) linkToStyle();
  bindCollections(catalog);

  // Browse all types until the visitor explicitly picks a style on the home page.
  function linkToStyle() {
    for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-catalog]')) {
      link.search = '?style=' + style;
    }
    required('[data-catalog-count]').textContent = ordered.length.toLocaleString('en-US');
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
  return customizer.getSettings;
}
