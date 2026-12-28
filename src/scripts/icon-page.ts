import type { UiButtonElement } from '@ui-sdk/web/button';
import { toast } from '@ui-sdk/web/toast';
import { defaults, readSettings, SETTINGS_KEY } from '../lib/icon-settings.mjs';
import { required } from './dom';

// There is no global settings panel on an icon page. Read saved options on demand
// so Preview and Download all stay in sync with the gallery in other tabs.
export function savedSettings() {
  try {
    return readSettings(localStorage.getItem(SETTINGS_KEY));
  } catch {
    return defaults;
  }
}

export function bindCopyLink() {
  const button = required<UiButtonElement>('ui-button:has(> #copyLink)');
  const link = required<HTMLLinkElement>('link[rel="canonical"]').href;
  const fallback = required('#linkFallback');
  const input = required<HTMLInputElement>('#iconUrl', fallback);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // A blocked clipboard or an offline file should still offer the public URL.
      fallback.hidden = false;
      input.value = link;
      input.focus();
      input.select();
      return;
    }
    fallback.hidden = true;
    toast.success('Link copied.', { id: 'copy-link', duration: 2500 });
  }

  button.addEventListener('action', (event) => event.detail.waitUntil(copyLink()));
}
