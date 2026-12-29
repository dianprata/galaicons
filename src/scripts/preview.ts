import '@ui-sdk/web/button';
import '@ui-sdk/web/field';
import '@ui-sdk/web/segmented-control';
import '@ui-sdk/web/input';
import '@ui-sdk/web/textarea';
import '@ui-sdk/web/select';
import '@ui-sdk/web/popover';
import '@ui-sdk/web/toggle';
import type { UiButtonElement } from '@ui-sdk/web/button';
import type { UiTextareaElement } from '@ui-sdk/web/textarea';
import type { UiToggleElement } from '@ui-sdk/web/toggle';
import { library, onLibraryChange, save } from './library-store';
import type { UiCollapsibleElement } from '@ui-sdk/web/collapsible';
import type { UiDialogElement } from '@ui-sdk/web/dialog';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { exportFormats, formats, formatCode } from '../lib/format-code.mjs';
import { getIcon } from './artwork.ts';
import { parseStyle } from '../lib/styles.mjs';
import {
  luminance,
  previewSettings,
  sameSettings,
  type IconSettings,
} from '../lib/icon-settings.mjs';
import { bindIconSettings } from './icon-settings';
import { bindExamples } from './icon-page';
import { createCopyFeedback } from './copy-feedback';
import { downloadBlob, required } from './dom.ts';
import { popMark, renderArtwork } from './motion';
import { copyPng, renderPng } from './png';

type Style = ReturnType<typeof parseStyle>;

export function bindPreview(getSettings: () => IconSettings, page?: HTMLElement) {
  const dialog = page ? null : required<UiDialogElement<string>>('#detail');
  const content = page ?? required('ui-dialog-content', dialog!);
  const title = content.querySelector<HTMLElement>('#iconTitle');
  const details = content.querySelector<HTMLAnchorElement>('#viewDetails');
  const preview = required('#preview', content);
  const reset = required<UiButtonElement>('ui-button:has(> #resetIcon)', content);
  const styles = required<UiSegmentedControlElement>('#detailstyles', content);
  const format = required<UiSegmentedControlElement>('#format', content);
  const code = dialog ? required<UiCollapsibleElement>('#code', content) : null;
  const codeFormat = page ? required<UiSegmentedControlElement>('#codeFormat', page) : null;
  const copySnippet = page ? required('#copySnippet', page) : null;
  const textarea = required<UiTextareaElement>('ui-textarea', content);
  const source = required<HTMLTextAreaElement>('#source', textarea);
  const copy = required('#copy', content);
  const feedback = createCopyFeedback(required('#copyStatus', content));
  const manualCopy = required('#manualCopy', content);
  const copyLabel = required('[data-copy-label]', copy);
  const download = required<HTMLAnchorElement>('#download', content);
  const pngButton = required<HTMLButtonElement>('#downloadPng', content);
  const pngHint = required('#pngHint', content);
  const codeToggle = code ? required('ui-collapsible-trigger button', code) : null;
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
  let language: keyof typeof formats = 'svg';
  const examples = page && bindExamples(page, (size) => {
    settings = { ...settings, size };
    controls.set(settings, style === 'solid');
    render();
  });
  let artwork = '';
  // Discard late clipboard feedback after a change or a visit to another icon.
  let revision = 0;

  function clearConfirmation(keep?: HTMLElement) {
    feedback.clear(keep);
    manualCopy.textContent = '';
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

  function draw(svg: string, switchStyle: boolean) {
    artwork = svg;
    renderArtwork(preview, svg, switchStyle);
    const scale = Math.min(0.86, 0.52 * Math.sqrt(settings.size / 24));
    preview.style.setProperty('--icon-scale', String(scale));
    const light = luminance(settings.color) > 0.35;
    preview.toggleAttribute('data-light', light);
    examples?.(required<SVGSVGElement>('svg', preview), style, settings, light);
  }

  function render(switchStyle = false) {
    if (!icon) return;
    reset.disabled = style === initialStyle && sameSettings(settings, previewSettings(getSettings()));
    revision++;
    const png = selected === 'png';
    // On detail pages the file type and code language are independent.
    const output = page ? language : png ? 'svg' : selected;
    const { svg, code: snippet } = formatCode(icon, getIcon(icon, style, settings), output);
    if (svg !== artwork) draw(svg, switchStyle);
    // Reapply after a reset even when the same fill-only artwork is already on screen.
    controls.setStrokeDisabled(!preview.querySelector('svg:first-child path[stroke]'));
    if (details) {
      const file = details.hasAttribute('data-offline') ? 'index.html' : '';
      details.href = details.dataset.iconBase + icon + '/' + file;
      if (style !== 'outline') details.search = '?style=' + style;
    }
    const label = exportFormats[selected];
    copyLabel.textContent = png ? 'Copy as PNG' : `Copy ${label}`;
    pngButton.hidden = pngHint.hidden = !png;
    download.hidden = png;
    if (codeToggle) codeToggle.hidden = png;
    if (png && code) code.open = false;
    if (!png || page) {
      source.setAttribute('aria-label', `${exportFormats[output]} code`);
      textarea.value = snippet;
      source.scrollTop = 0;
    }
    if (!png) {
      download.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
      download.download = icon + '-' + style + '.svg';
    }
    clearConfirmation();
  }

  styles.addEventListener('valuechange', (event) => {
    style = parseStyle(event.detail.value);
    render(true);
  });
  format.addEventListener('valuechange', (event) => {
    const value = event.detail.value;
    if (!value || !Object.hasOwn(exportFormats, value)) return;
    selected = value as keyof typeof exportFormats;
    render();
  });
  codeFormat?.addEventListener('valuechange', (event) => {
    const value = event.detail.value;
    if (!value || !Object.hasOwn(formats, value)) return;
    language = value as keyof typeof formats;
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

  code?.addEventListener('openchangecomplete', () => {
    if (dialog?.open && code.open) source.scrollIntoView({ block: 'nearest' });
  });

  function current(start: number) {
    return start === revision && (dialog?.open ?? true);
  }

  async function copyCode(start: number, text: string, button: HTMLElement) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      if (!current(start)) return false;
      const wasOpen = code?.open;
      if (code) code.open = true;
      if (codeFormat && text !== source.value) {
        language = 'svg';
        codeFormat.value = language;
        textarea.value = text;
        source.setAttribute('aria-label', 'SVG code');
      }
      // Clipboard access may be unavailable in an offline file. Keep the text selected for manual copying.
      await new Promise(requestAnimationFrame);
      if (!current(start)) return false;
      source.focus();
      source.select();
      let copied = false;
      try {
        copied = document.execCommand('copy');
      } catch {
        copied = false;
      }
      if (copied) {
        if (code) code.open = Boolean(wasOpen);
        button.focus();
      }
      return copied;
    }
  }

  async function copyCurrent(snippet = false) {
    const start = ++revision;
    const output = snippet ? language : selected;
    const png = output === 'png';
    const button = snippet && copySnippet ? copySnippet : copy;
    clearConfirmation(button);
    const copied = png
      ? await copyPng(artwork, settings.size).then(() => true, () => false)
      : await copyCode(start, output === 'svg' ? artwork : source.value, button);
    if (!current(start)) return;
    if (copied) {
      feedback.confirm(button, `${exportFormats[output]} copied.`);
      return;
    }
    feedback.clear();
    if (png) {
      showError('Couldn’t copy this image. Use Download PNG instead.');
    } else {
      manualCopy.textContent = 'Use your device’s Copy command to copy the selected code.';
      manualCopy.scrollIntoView({ block: 'nearest' });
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
      if (current(start)) {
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

  if (!dialog) {
    required<UiButtonElement>('ui-button:has(> #copySnippet)', content).addEventListener(
      'action',
      (event) => event.detail.waitUntil(copyCurrent(true)),
    );
    icon = content.dataset.iconPage!;
    initialStyle = parseStyle(new URLSearchParams(location.search).get('style'));
    syncFavorite();
    restoreGlobal();
    return;
  }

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
      if (title) title.textContent = id;
      if (code) code.open = false;
      restoreGlobal();
      content.scrollTop = 0;
    });
  });
}
