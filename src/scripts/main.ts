// Each entry registers only the UI SDK parts used by this site.
import '@ui-sdk/web/button';
import '@ui-sdk/web/field';
import '@ui-sdk/web/input';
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
import type { UiDialogElement } from '@ui-sdk/web/dialog';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { parseStyle, variants } from '../lib/catalog.mjs';
import { bindCatalog, bindGalleryNavigation } from './catalog';
import { required } from './dom';
import { bindPreview } from './preview';
import { bindCollections } from './collections';
import { bindCards } from './cards';
import { bindTheme } from './theme';
import { bindCustomizer } from './customizer';
import { bindMotion } from './motion';
import { bindIndicators } from './indicators';
import { bindDialogBackdrop } from './dialog';

bindMotion();
bindTheme();
for (const dialog of document.querySelectorAll('ui-dialog')) bindDialogBackdrop(dialog);
const guide = required<UiDialogElement>('#guide');

const styleControl = required<UiSegmentedControlElement>('#mainstyles');
const gallery = required('#tiles');
const tiles = new Map<string, HTMLElement>();
let style: keyof typeof variants = 'outline';

for (const trigger of gallery.querySelectorAll<HTMLElement>('ui-dialog-trigger[for="detail"]')) {
  const id = trigger.getAttribute('payload');
  if (id) tiles.set(id, trigger.parentElement!);
}
required<UiToastRegionElement>('ui-toast-region').toaster = toast;
const customizer = bindCustomizer();
bindPreview(() => style, customizer.getSettings);
const search = document.querySelector<HTMLInputElement>('#search');
const cards = bindCards(tiles, () => style, customizer.getSettings);
const catalog = search ? bindCatalog(search, tiles, () => style, cards) : null;
if (!catalog) cards.syncGrid();
bindCollections(catalog);

function changeStyle(next: keyof typeof variants) {
  if (style === next) return;
  style = next;
  customizer.setSolid(next === 'solid');
  cards.refresh();
  catalog?.updateStatus();
  // Keep native links usable with the selected style, including in a new tab or offline.
  for (const link of document.querySelectorAll<HTMLAnchorElement>('a[data-catalog]')) {
    link.search = style === 'outline' ? '' : '?style=' + style;
  }
}

styleControl.addEventListener('valuechange', (event) =>
  changeStyle(parseStyle(event.detail.value)),
);
const params = new URLSearchParams(location.search);
const initialStyle = parseStyle(params.get('style') ?? params.get('gaya'));
if (initialStyle !== 'outline') {
  styleControl.value = initialStyle;
  changeStyle(initialStyle);
}
bindGalleryNavigation(search, guide);
bindIndicators();
