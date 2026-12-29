import type { UiButtonElement } from '@ui-sdk/web/button';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import type { UiSliderElement } from '@ui-sdk/web/slider';
import { toast } from '@ui-sdk/web/toast';
import { getIcon } from '../index.mjs';
import { parseStyle } from '../lib/catalog.mjs';
import { required } from './dom';
import { canAnimate, renderArtwork } from './motion';

function bindMascot() {
  const hero = required('.hero');
  const art = required('.illustration', hero);
  const flower = required<HTMLButtonElement>('.mascot', art);
  const eyes = required<SVGGElement>('.mascot-eyes', art);
  let restore: number | undefined;
  flower.hidden = false;
  flower.addEventListener('click', () => {
    window.clearTimeout(restore);
    art.dataset.laugh = canAnimate() ? 'bounce' : 'still';
    restore = window.setTimeout(() => { delete art.dataset.laugh; }, 1100);
  });

  hero.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !canAnimate()) return;
    const bounds = flower.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height * 0.43);
    const scale = Math.max(60, Math.hypot(x, y));
    eyes.style.setProperty('--look-x', (4 * x) / scale + 'px');
    eyes.style.setProperty('--look-y', (3 * y) / scale + 'px');
  });
  hero.addEventListener('pointerleave', () => {
    eyes.style.removeProperty('--look-x');
    eyes.style.removeProperty('--look-y');
  });
}

// Keep playground choices separate from saved gallery settings.
export function bindHome(root: HTMLElement) {
  bindMascot();
  const style = required<UiSegmentedControlElement>('#playStyle', root);
  const size = required<UiSliderElement>('#playSize', root);
  const preview = required('#playArtwork', root);
  const name = required('#playName', root);
  const colorLabel = required('#playHex', root);
  const download = required<HTMLAnchorElement>('#playDownload', root);
  const copy = required<UiButtonElement>('ui-button:has(> #playCopy)', root);
  const manual = required<HTMLTextAreaElement>('#playSource', root);
  const picked = (group: string) =>
    required<HTMLInputElement>('input[name="' + group + '"]:checked', root).value;
  // SDK change events arrive before the corresponding element property updates.
  let variant = parseStyle(style.value);
  let pixels = Number(size.value);
  let svg = '';

  function render(change?: 'icon' | 'style') {
    const icon = picked('play-icon');
    const color = picked('play-color');
    const next = getIcon(icon, variant, { size: pixels, color });
    if (next === svg) return;
    svg = next;
    manual.hidden = true;
    name.textContent = icon;
    colorLabel.textContent = color;
    root.style.setProperty('--play-ink', color);
    renderArtwork(preview, svg, change === 'style');
    preview.setAttribute('aria-label', icon + ', ' + variant + ', ' + pixels + ' px, ' + color);
    download.href = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    download.download = icon + '-' + variant + '.svg';
    if (change === 'icon' && canAnimate()) {
      preview.animate(
        [{ transform: 'rotate(-6deg) scale(.84)' }, { transform: 'none' }],
        { duration: 250, easing: 'cubic-bezier(.2,.95,.35,1.3)' },
      );
    }
  }

  async function copySvg() {
    const current = svg;
    try {
      await navigator.clipboard.writeText(current);
      if (svg !== current) return;
      manual.hidden = true;
      toast.success('SVG copied.', { id: 'play-copy', duration: 2200 });
    } catch {
      if (svg !== current) return;
      manual.value = current;
      manual.hidden = false;
      manual.focus();
      manual.select();
      toast.info('Copy the selected SVG code.', { id: 'play-copy', duration: 5000 });
    }
  }

  copy.addEventListener('action', (event) => event.detail.waitUntil(copySvg()));
  root.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.type === 'radio')
      render(event.target.name === 'play-icon' ? 'icon' : undefined);
  });
  style.addEventListener('valuechange', (event) => {
    variant = parseStyle(event.detail.value);
    render('style');
  });
  size.addEventListener('valuechange', (event) => {
    pixels = Number(event.detail.value);
    render();
  });
  render();
}
