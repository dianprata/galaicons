import '@ui-sdk/web/tooltip';
import '@ui-sdk/web/dialog';
import '@ui-sdk/web/preferences';
import { toast, type UiToastRegionElement } from '@ui-sdk/web/toast';
import { bindTheme } from './theme';
import { bindMotion } from './motion';
import { bindDialogBackdrop } from './dialog';
import { bindGlobalSearch, type SearchProvider } from './global-search';
import { bindGalleryNavigation } from './gallery-navigation';
import { bindDownloadAll } from './download';
import { savedSettings } from './saved-settings';
import { required } from './dom';

export function bindSite(provider: SearchProvider, getSettings = savedSettings) {
  bindMotion();
  bindTheme();
  for (const dialog of document.querySelectorAll('ui-dialog')) bindDialogBackdrop(dialog);
  required<UiToastRegionElement>('ui-toast-region').toaster = toast;
  bindGlobalSearch(provider);
  bindDownloadAll(getSettings);
  // Broken links ending in #search should still offer recovery on the 404 page.
  if (!document.querySelector('[data-not-found]')) {
    bindGalleryNavigation(document.querySelector<HTMLInputElement>('#search'));
  }
}
