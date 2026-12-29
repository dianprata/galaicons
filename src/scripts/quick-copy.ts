import { getIcon } from './artwork.ts';
import { parseStyle, variants } from '../lib/styles.mjs';
import { sameSettings, type IconSettings } from '../lib/icon-settings.mjs';
import { createCopyFeedback } from './copy-feedback.ts';
import { required } from './dom.ts';

export function bindQuickCopy(gallery: HTMLElement, getSettings: () => IconSettings) {
  const feedback = createCopyFeedback(required('#quickStatus'));
  const fallback = required<HTMLDialogElement>('#quickFallback');
  const source = required<HTMLTextAreaElement>('#quickSource', fallback);
  let revision = 0;

  // Keep page shortcuts from opening another dialog over the selected SVG.
  fallback.addEventListener('keydown', (event) => event.stopPropagation());

  // One listener covers server-rendered cards and cards mounted while scrolling.
  gallery.addEventListener('click', async (event) => {
    if (!(event.target instanceof Element) || gallery.hasAttribute('data-selecting')) return;
    const button = event.target.closest<HTMLButtonElement>('.quick-copy');
    const card = button?.closest<HTMLElement>('.icon-card');
    if (!button || !card || card.hidden) return;
    const { id, variant } = required('.tile', card).dataset;
    if (!id) return;
    const style = parseStyle(variant);
    const settings = getSettings();
    const svg = getIcon(id, style, settings);
    const request = ++revision;
    feedback.clear(button);
    let copied = false;
    try {
      await navigator.clipboard.writeText(svg);
      copied = true;
    } catch {
      // Offline files and browsers without clipboard access can still copy manually.
    }

    if (request !== revision) return;
    if (card.hidden || !card.isConnected || button.isConnected === false || !sameSettings(settings, getSettings())) {
      feedback.clear();
      return;
    }
    if (copied) {
      feedback.confirm(button, `${id} (${variants[style]}) SVG copied.`);
      return;
    }
    feedback.clear();
    if (document.querySelector('ui-dialog-content:not([hidden])')) return;
    source.value = svg;
    fallback.showModal();
    source.focus();
    source.select();
  });

  return function clearCopy() {
    revision++;
    feedback.clear();
    if (fallback.open) fallback.close();
  };
}
