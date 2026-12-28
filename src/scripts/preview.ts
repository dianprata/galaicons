import type { UiButtonElement } from '@ui-sdk/web/button';
import type { UiTextareaElement } from '@ui-sdk/web/textarea';
import { toast } from '@ui-sdk/web/toast';
import type { UiToggleElement } from '@ui-sdk/web/toggle';
import { library, onLibraryChange, save } from './library-store';
import type { UiCollapsibleElement } from '@ui-sdk/web/collapsible';
import type { UiDialogElement } from '@ui-sdk/web/dialog';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { exportFormats, iconCode } from '../lib/icon-code.mjs';
import { parseStyle } from '../lib/catalog.mjs';
import {
  luminance,
  previewSettings,
  sameSettings,
  type IconSettings,
} from '../lib/icon-settings.mjs';
import { bindIconSettings } from './icon-settings';
import { downloadBlob, required } from './dom';
import { popMark } from './motion';
import { copyPng, renderPng } from './png';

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
  const pngButton = required<HTMLButtonElement>('#downloadPng', content);
  const pngHint = required('#pngHint', content);
  const codeToggle = required('ui-collapsible-trigger button', code);
  const exportError = required('#exportError', content);
  const favorite = required<UiToggleElement>('#previewFavorite');
  let icon = '';
  let initialStyle: Style = 'outline';
  let style: Style = initialStyle;
  let settings = previewSettings(getSettings());
  const controls = bindIconSettings('', (next) => {
    settings = next;
    render();
  });
  let selected: keyof typeof exportFormats = 'svg';
  let artwork = '';
  // Discard late clipboard feedback after a change or a visit to another icon.
  let revision = 0;
  let copyTimer: number | undefined;

  function clearConfirmation() {
    window.clearTimeout(copyTimer);
    copy.removeAttribute('data-copied');
    toast.dismiss('copy');
    exportError.textContent = '';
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
    revision++;
    const png = selected === 'png';
    const { svg, code: snippet } = iconCode(icon, style, settings, png ? 'svg' : selected);
    artwork = svg;
    preview.innerHTML = svg;
    // A filled Two-tone icon such as camera has no line width to edit.
    controls.setStrokeDisabled(!preview.querySelector('path[stroke]'));
    const scale = Math.min(0.86, 0.52 * Math.sqrt(settings.size / 24));
    preview.style.setProperty('--icon-scale', String(scale));
    preview.toggleAttribute('data-light', luminance(settings.color) > 0.35);
    const label = exportFormats[selected];
    copyLabel.textContent = png ? 'Copy as PNG' : `Copy ${label}`;
    pngButton.hidden = pngHint.hidden = !png;
    codeToggle.hidden = download.hidden = png;
    if (png) {
      code.open = false;
    } else {
      source.setAttribute('aria-label', `${label} code`);
      textarea.value = snippet;
      source.scrollTop = 0;
      download.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      download.download = icon + '-' + style + '.svg';
    }
    clearConfirmation();
  }

  styles.addEventListener('valuechange', (event) => {
    style = parseStyle(event.detail.value);
    render();
  });
  format.addEventListener('valuechange', (event) => {
    const value = event.detail.value;
    if (!value || !Object.hasOwn(exportFormats, value)) return;
    selected = value as keyof typeof exportFormats;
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

  async function copyCode(start: number) {
    const text = source.value;
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      if (start !== revision || !dialog.open) return false;
      const wasOpen = code.open;
      code.open = true;
      // Clipboard access may be unavailable in an offline file. Keep the text selected for manual copying.
      await new Promise(requestAnimationFrame);
      if (start !== revision || !dialog.open) return false;
      source.focus();
      source.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      if (copied) {
        code.open = wasOpen;
        copy.focus();
      }
      return copied;
    }
  }

  async function copyCurrent() {
    const start = revision;
    clearConfirmation();
    const png = selected === 'png';
    const copied = png
      ? await copyPng(artwork, settings.size).then(() => true, () => false)
      : await copyCode(start);
    if (start !== revision || !dialog.open) return;
    if (copied) {
      copy.setAttribute('data-copied', '');
      copyTimer = window.setTimeout(() => copy.removeAttribute('data-copied'), 2500);
      toast.success(`${exportFormats[selected]} copied.`, { id: 'copy', duration: 2500 });
    } else if (png) {
      showError('Couldn’t copy this image. Use Download PNG instead.');
    } else {
      toast.info('Use your device’s Copy command to copy the selected code.', {
        id: 'copy',
        duration: 8000,
      });
    }
  }

  function showError(message: string) {
    exportError.textContent = message;
    exportError.scrollIntoView({ block: 'nearest' });
  }

  async function downloadPng() {
    const start = revision;
    const filename = `${icon}-${style}-${settings.size}px.png`;
    exportError.textContent = '';
    try {
      const file = await renderPng(artwork, settings.size);
      downloadBlob(file, filename);
    } catch {
      if (start === revision && dialog.open) {
        showError('Couldn’t create the PNG. Try a smaller size or download SVG.');
      }
    }
  }

  required<UiButtonElement>('ui-button:has(> #downloadPng)', content).addEventListener(
    'action',
    (event) => event.detail.waitUntil(downloadPng()),
  );
  required<UiButtonElement>('ui-button:has(> #copy)', content).addEventListener(
    'action',
    (event) => event.detail.waitUntil(copyCurrent()),
  );

  // Read the current trigger on every open, including consecutive visits to the same icon.
  dialog.addEventListener('openchange', (event) => {
    if (event.target !== dialog) return;
    if (!event.detail.value) {
      revision++;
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
