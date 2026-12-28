import type { UiButtonElement } from '@ui-sdk/web/button';
import type { UiTextareaElement } from '@ui-sdk/web/textarea';
import { toast } from '@ui-sdk/web/toast';
import type { UiToggleElement } from '@ui-sdk/web/toggle';
import { library, onLibraryChange, save } from './library-store';
import type { UiCollapsibleElement } from '@ui-sdk/web/collapsible';
import type { UiDialogElement } from '@ui-sdk/web/dialog';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { formats, iconCode } from '../lib/icon-code.mjs';
import { parseStyle } from '../lib/catalog.mjs';
import {
  luminance,
  previewSettings,
  sameSettings,
  type IconSettings,
} from '../lib/icon-settings.mjs';
import { bindIconSettings } from './icon-settings';
import { required } from './dom';
import { popMark } from './motion';

type Style = ReturnType<typeof parseStyle>;

export function bindPreview(getSettings: () => IconSettings) {
  const dialog = required<UiDialogElement<string>>('#detail');
  const content = required('ui-dialog-content', dialog);
  const title = required('#iconTitle', content);
  const details = content.querySelector<HTMLAnchorElement>('#viewDetails');
  const preview = required('#preview', content);
  const reset = required<UiButtonElement>('ui-button:has(> #resetIcon)', content);
  const styles = required<UiSegmentedControlElement>('#detailstyles', content);
  const format = required<UiSegmentedControlElement>('#format', content);
  const code = required<UiCollapsibleElement>('#code', content);
  const textarea = required<UiTextareaElement>('ui-textarea', content);
  const source = required<HTMLTextAreaElement>('#source', textarea);
  const copy = required('#copy', content);
  const copyLabel = required('[data-copy-label]', copy);
  const download = required<HTMLAnchorElement>('#download', content);
  const favorite = required<UiToggleElement>('#previewFavorite');
  let icon = '';
  let initialStyle: Style = 'outline';
  let style: Style = initialStyle;
  let settings = previewSettings(getSettings());
  const controls = bindIconSettings('', (next) => {
    settings = next;
    render();
  });
  let selected: keyof typeof formats = 'svg';
  let copyTimer: number | undefined;

  function clearConfirmation() {
    window.clearTimeout(copyTimer);
    copy.removeAttribute('data-copied');
    toast.dismiss('copy');
  }

  function syncFavorite() {
    favorite.pressed = library.favorites.includes(icon);
  }
  onLibraryChange(syncFavorite);
  favorite.addEventListener('pressedchange', (event) => {
    if (event.detail.value) popMark(favorite);
    if (icon) save({ type: 'favorite', ids: [icon], add: event.detail.value });
  });

  function render() {
    if (!icon) return;
    reset.disabled = style === initialStyle && sameSettings(settings, previewSettings(getSettings()));
    controls.setSolid(style === 'solid');
    const { svg, code: snippet } = iconCode(icon, style, settings, selected);
    preview.innerHTML = svg;
    preview.style.setProperty('--icon-scale', String(0.9 * Math.sqrt(settings.size / 96)));
    preview.toggleAttribute('data-light', luminance(settings.color) > 0.35);
    const label = formats[selected];
    copyLabel.textContent = `Copy ${label}`;
    source.setAttribute('aria-label', `${label} code`);
    textarea.value = snippet;
    source.scrollTop = 0;
    download.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    download.download = icon + '-' + style + '.svg';
    clearConfirmation();
  }

  styles.addEventListener('valuechange', (event) => {
    style = parseStyle(event.detail.value);
    render();
  });
  format.addEventListener('valuechange', (event) => {
    const value = event.detail.value;
    if (!value || !Object.hasOwn(formats, value)) return;
    selected = value as keyof typeof formats;
    render();
  });

  function restoreGlobal() {
    style = initialStyle;
    styles.value = style;
    settings = previewSettings(getSettings());
    controls.set(settings, style === 'solid');
    render();
  }

  reset.addEventListener('action', () => {
    const hadFocus = reset.contains(document.activeElement);
    restoreGlobal();
    if (hadFocus) required('[aria-checked="true"]', styles).focus();
  });

  code.addEventListener('openchangecomplete', () => {
    if (dialog.open && code.open) source.scrollIntoView({ block: 'nearest' });
  });

  async function copyCode() {
    const text = source.value;
    clearConfirmation();
    let copied = false;
    try {
      await navigator.clipboard.writeText(text);
      copied = true;
    } catch {
      if (source.value !== text || !dialog.open) return;
      const wasOpen = code.open;
      code.open = true;
      // Clipboard access may be unavailable in an offline file. Keep the text selected for manual copying.
      await new Promise(requestAnimationFrame);
      if (source.value !== text || !dialog.open) return;
      source.focus();
      source.select();
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      if (copied) {
        code.open = wasOpen;
        copy.focus();
      }
    }
    if (source.value !== text || !dialog.open) return;
    if (copied) {
      copy.setAttribute('data-copied', '');
      copyTimer = window.setTimeout(() => copy.removeAttribute('data-copied'), 2500);
      toast.success(`${formats[selected]} copied.`, { id: 'copy', duration: 2500 });
    } else {
      toast.info('Use your device’s Copy command to copy the selected code.', {
        id: 'copy',
        duration: 8000,
      });
    }
  }

  required<UiButtonElement>('ui-button:has(> #copy)', content).addEventListener(
    'action',
    (event) => {
      event.detail.waitUntil(copyCode());
    },
  );

  // Read the current trigger on every open, including consecutive visits to the same icon.
  dialog.addEventListener('openchange', (event) => {
    if (event.target !== dialog) return;
    if (!event.detail.value) {
      clearConfirmation();
      return;
    }
    const target = event.detail.event?.target;
    const tile = target instanceof Element ? target.closest<HTMLElement>('.tile') : null;
    initialStyle = parseStyle(tile?.dataset.variant);
    queueMicrotask(() => {
      const id = dialog.api.getPayload();
      if (!dialog.open || !id) return;
      icon = id;
      syncFavorite();
      title.textContent = id;
      if (details) {
        const file = details.hasAttribute('data-offline') ? 'index.html' : '';
        details.href = details.dataset.iconBase + id + '/' + file;
      }
      code.open = false;
      restoreGlobal();
      content.scrollTop = 0;
    });
  });
}
