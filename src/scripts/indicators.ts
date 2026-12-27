import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { canAnimate } from './motion';

// Each marker belongs to its active option, so resizing never needs a new measurement.
function bindMarker(group: HTMLElement, selector: string, attributeFilter: string[]) {
  let active = group.querySelector<HTMLElement>(selector);
  const observer = new MutationObserver(() => {
    const next = group.querySelector<HTMLElement>(selector);
    if (active === next) return;
    const previous = active;
    active = next;
    if (!previous || !next || !canAnimate()) return;

    const from = previous.getBoundingClientRect();
    const to = next.getBoundingClientRect();
    if (!from.width || !to.width) return;
    next.style.setProperty(
      '--marker-from',
      `translate(${from.left - to.left}px, ${from.top - to.top}px) scaleX(${from.width / to.width})`,
    );
    next.setAttribute('data-slide', '');
  });
  observer.observe(group, { subtree: true, attributeFilter });

  function clear(event: AnimationEvent) {
    if (event.animationName !== 'slide-marker' || !(event.target instanceof HTMLElement)) return;
    event.target.removeAttribute('data-slide');
    event.target.style.removeProperty('--marker-from');
  }
  group.addEventListener('animationend', clear);
  group.addEventListener('animationcancel', clear);
}

export function bindIndicators() {
  for (const group of document.querySelectorAll<UiSegmentedControlElement>(
    'ui-segmented-control',
  )) {
    const marker = group.querySelector('ui-segmented-control-indicator');
    if (!marker) continue;
    group.addEventListener('valuechange', (event) => {
      marker.toggleAttribute('data-slide', event.detail.reason === 'item-press' && canAnimate());
    });
    marker.addEventListener('transitionend', () => marker.removeAttribute('data-slide'));
  }

  const filters = document.querySelector<HTMLElement>('#filters');
  const tabs = document.querySelector<HTMLElement>('.library-tabs');
  if (filters) bindMarker(filters, 'ui-radio[data-checked]', ['data-checked']);
  if (tabs)
    bindMarker(tabs, '.library-link:is([aria-pressed="true"], [data-active])', [
      'aria-pressed',
      'data-active',
    ]);
}
