import type { UiButtonElement } from '@ui-sdk/web/button';
import { createCopyFeedback } from './copy-feedback';
import { defaults, readSettings, SETTINGS_KEY, type IconSettings } from '../lib/icon-settings.mjs';
import { getIcon } from '../index.mjs';
import { variants } from '../lib/catalog.mjs';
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
  const target = required('#copyLink', button);
  const feedback = createCopyFeedback(required('#linkStatus'));
  const link = required<HTMLLinkElement>('link[rel="canonical"]').href;
  const fallback = required('#linkFallback');
  const input = required<HTMLInputElement>('#iconUrl', fallback);

  async function copyLink() {
    feedback.clear(target);
    try {
      await navigator.clipboard.writeText(link);
    } catch {
      // A blocked clipboard or an offline file should still offer the public URL.
      feedback.clear();
      fallback.hidden = false;
      input.value = link;
      input.focus();
      input.select();
      return;
    }
    fallback.hidden = true;
    feedback.confirm(target, 'Link copied.');
  }

  button.addEventListener('action', (event) => event.detail.waitUntil(copyLink()));
}

export function bindExamples(root: HTMLElement, selectSize: (size: number) => void) {
  const preview = required('#preview', root);
  const background = required('#background', root);
  const sizes = required('#sizes', root);
  const contexts = required('#contexts', root);
  const toggle = required<HTMLButtonElement>('[data-context="button"] button', contexts);
  const cardStyle = required('[data-card-style]', contexts);
  const cardColor = required('[data-card-color]', contexts);
  const cardSize = required('[data-card-size]', contexts);
  const buttons = sizes.querySelectorAll<HTMLButtonElement>('[data-size]');
  const samples = root.querySelectorAll<HTMLElement>('[data-sample]');
  const suggestions = root.querySelectorAll<HTMLAnchorElement>('[data-suggestion]');
  let lastStyle = 'outline';
  let manualBackground = false;

  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-pressed', String(toggle.getAttribute('aria-pressed') !== 'true'));
  });
  for (const button of buttons) {
    button.addEventListener('click', () => selectSize(Number(button.dataset.size)));
  }
  background.addEventListener('change', (event) => {
    if (!(event.target instanceof HTMLInputElement)) return;
    manualBackground = true;
    preview.dataset.canvas = event.target.value;
  });

  return (drawing: SVGSVGElement, style: keyof typeof variants, settings: IconSettings, light: boolean) => {
    // The canvas is a viewing aid. Its background never enters the exported artwork.
    if (!manualBackground) {
      const mode = light ? 'dark' : 'light';
      required<HTMLInputElement>('input[value="' + mode + '"]', background).checked = true;
      preview.dataset.canvas = mode;
    }
    sizes.toggleAttribute('data-light', light);
    contexts.toggleAttribute('data-light', light);
    cardStyle.textContent = variants[style];
    cardColor.textContent = settings.color.toUpperCase();
    cardSize.textContent = settings.size + ' px';
    // Keep example UI controls usable even when exporting a 1024 px image.
    contexts.style.setProperty('--sample-size', Math.min(settings.size, 32) + 'px');
    for (const sample of samples) sample.replaceChildren(drawing.cloneNode(true));
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(Number(button.dataset.size) === settings.size));
    }
    if (style === lastStyle) return;
    lastStyle = style;
    for (const link of suggestions) {
      required('[data-icon]', link).innerHTML = getIcon(link.dataset.suggestion!, style);
      link.search = style === 'outline' ? '' : '?style=' + style;
    }
  };
}
