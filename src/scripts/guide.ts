import '@ui-sdk/web/button';
import '@ui-sdk/web/field';
import '@ui-sdk/web/slider';
import '@ui-sdk/web/segmented-control';
import '@ui-sdk/web/tabs';
import type { UiTabsElement } from '@ui-sdk/web/tabs';
import type { UiButtonElement } from '@ui-sdk/web/button';
import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import type { UiSliderElement } from '@ui-sdk/web/slider';
import { parseStyle } from '../lib/styles.mjs';
import { formatCode } from '../lib/format-code.mjs';
import { getIcon } from './artwork.ts';
import { createCopyFeedback } from './copy-feedback';
import { required } from './dom.ts';
import { renderArtwork } from './motion';

function bindContents() {
  const nav = required('#guideContents');
  const toggle = required<HTMLButtonElement>('button', nav);
  const title = required('[data-current-topic]', nav);
  const topics = Array.from(nav.querySelectorAll('a'), (link) => ({
    link, section: required(link.hash),
  }));
  const close = () => toggle.setAttribute('aria-expanded', 'false');

  toggle.addEventListener('click', () => {
    toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
  });
  nav.addEventListener('click', (event) => {
    if (event.target instanceof Element && event.target.closest('a')) close();
  });
  nav.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      close();
      toggle.focus();
    }
  });
  function dismiss(event: Event) {
    if (event.target instanceof Node && !nav.contains(event.target)) close();
  }
  document.addEventListener('pointerdown', dismiss);
  document.addEventListener('focusin', dismiss);

  let frame = 0;
  let current: HTMLAnchorElement | undefined;
  function update() {
    frame = 0;
    const threshold = toggle.offsetHeight + 48;
    let active = topics[0].link;
    const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    for (const { link, section } of topics) {
      const top = section.getBoundingClientRect().top;
      if (top <= threshold) active = link;
      // The last few sections may share a scroll position on tall screens.
      if (bottom && top < window.innerHeight && top >= 0 && link.hash === location.hash) {
        active = link;
        break;
      }
      if (bottom) active = link;
    }
    if (current === active) return;
    current = active;
    for (const { link } of topics) link.removeAttribute('aria-current');
    active.setAttribute('aria-current', 'location');
    title.textContent = active.textContent.trim();
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  for (const event of ['scroll', 'resize', 'hashchange', 'pageshow']) window.addEventListener(event, schedule);
  update();
}

// Only insert text from the generator. Framework snippets must never become live markup.
function highlight(target: HTMLElement, code: string) {
  const parts = code.split(/("[^"]*"|'[^']*'|<\/?[\w-]+|\b(?:export|default|function|return|import|const|type)\b)/g);
  target.replaceChildren(...parts.map((part, i) => {
    if (i % 2 === 0) return part;
    const token = document.createElement('span');
    token.className = /^["']/.test(part) ? 'literal' : 'tag';
    token.textContent = part;
    return token;
  }));
}

export function bindGuide(root: HTMLElement) {
  bindContents();
  const style = required<UiSegmentedControlElement>('#guideStyle', root);
  const size = required<UiSliderElement>('#guideSize', root);
  const preview = required('#guideArtwork', root);
  const hex = required('#guideHex', root);
  const tabs = required<UiTabsElement>('#guideFormats', root);
  const copy = required<UiButtonElement>('ui-button:has(> #guideCopy)', root);
  const button = required('#guideCopy', copy);
  const manual = required('#guideManual', root);
  const feedback = createCopyFeedback(required('#guideStatus', root));
  let variant = parseStyle(style.value);
  let pixels = Number(size.value);
  let format = tabs.value ?? 'html';
  let revision = 0;

  function source() {
    return required('ui-tabs-panel[value="' + format + '"] [data-source]', tabs);
  }
  function render(switchStyle = false) {
    const color = required<HTMLInputElement>('input[name="guide-color"]:checked', root).value;
    const { svg, code } = formatCode('heart', getIcon('heart', variant, { color, size: pixels }), format);
    revision++;
    feedback.clear();
    manual.hidden = true;
    hex.textContent = color;
    renderArtwork(preview, svg, switchStyle);
    preview.setAttribute('aria-label', 'Heart, ' + variant + ', ' + pixels + ' px, ' + color);
    highlight(source(), code);
  }
  async function copyCode() {
    const snippet = source();
    const request = revision;
    try {
      await navigator.clipboard.writeText(snippet.textContent);
      if (request !== revision) return;
      manual.hidden = true;
      feedback.confirm(button, 'Code copied.');
    } catch {
      if (request !== revision) return;
      feedback.clear();
      manual.hidden = false;
      snippet.parentElement?.focus();
      const range = document.createRange();
      range.selectNodeContents(snippet);
      const selection = window.getSelection();
      selection?.removeAllRanges();
      selection?.addRange(range);
    }
  }
  copy.addEventListener('action', (event) => event.detail.waitUntil(copyCode()));
  root.addEventListener('change', (event) => {
    if (event.target instanceof HTMLInputElement && event.target.name === 'guide-color') render();
  });
  style.addEventListener('valuechange', (event) => {
    const next = parseStyle(event.detail.value);
    if (variant === next) return;
    variant = next;
    render(true);
  });
  size.addEventListener('valuechange', (event) => {
    pixels = Number(event.detail.value);
    render();
  });
  tabs.addEventListener('valuechange', (event) => {
    if (!event.detail.value) return;
    format = event.detail.value;
    render();
  });
  render();
}
