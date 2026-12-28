const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export function canAnimate() {
  return !reduced.matches && !root.hasAttribute('data-keyboard');
}

export function bindMotion() {
  const pointer = () => root.removeAttribute('data-keyboard');
  document.addEventListener('keydown', () => {
    if (root.hasAttribute('data-keyboard')) return;
    root.setAttribute('data-keyboard', '');
    document.addEventListener('pointermove', pointer, { once: true, capture: true });
  }, true);
  document.addEventListener('pointerdown', pointer, true);
  window.addEventListener('pageswap', ({ viewTransition }) => {
    if (!viewTransition || canAnimate()) return;
    // Keyboard navigation (including Enter on a search result) skips the animation.
    // Skipping before the animation starts rejects ready, even on a successful visit.
    viewTransition.ready.catch((error) => {
      if (error?.name !== 'AbortError') throw error;
    });
    viewTransition.skipTransition();
  });
}

// Only animate the control that was pressed. Restoring favorites, filtering and
// selecting all must not animate hundreds of tiles at once.
export function popMark(control: HTMLElement, selection = false) {
  if (!canAnimate()) return;
  const mark = control.querySelector<HTMLElement>(selection ? '.check' : '[data-icon="heart"]');
  if (!mark?.animate) return;
  const styles = getComputedStyle(root);
  // CSS minification can turn 250ms into .25s. Web Animations always takes ms.
  const time = styles.getPropertyValue(selection ? '--motion-fast' : '--motion-smooth').trim();
  const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
  if (!Number.isFinite(duration) || duration <= 0) return;
  mark.animate(
    [{ scale: '0.82' }, { scale: selection ? '1.12' : '1.24', offset: 0.45 }, { scale: '1' }],
    { duration, easing: 'ease-out' },
  );
}
