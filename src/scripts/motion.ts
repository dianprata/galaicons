const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)');

export function canAnimate() {
  return !reduced.matches && !root.hasAttribute('data-keyboard');
}

function motionDuration(token: string) {
  // CSS minification can turn 250ms into .25s. Web Animations always takes ms.
  const time = getComputedStyle(root).getPropertyValue(token).trim();
  const duration = parseFloat(time) * (time.endsWith('ms') ? 1 : 1000);
  return Number.isFinite(duration) && duration > 0 ? duration : 0;
}

const faded = { opacity: '0', transform: 'scale(.96)', filter: 'blur(1.5px)' };

// Keep the current SVG first and unmodified for the editor and its size samples.
export function renderArtwork(target: HTMLElement, svg: string, switchStyle: boolean) {
  const duration = switchStyle && canAnimate() ? motionDuration('--motion-normal') : 0;
  if (!duration || !target.firstElementChild?.animate) {
    target.innerHTML = svg;
    return;
  }

  // On rapid switches retarget all three styles from their current visibility.
  // Fresh nodes keep the previous fade's cleanup from removing a reused layer.
  const layers = Array.from(target.children, (node) => {
    const { opacity, transform, filter } = getComputedStyle(node);
    return { drawing: node.cloneNode(true) as SVGSVGElement, frame: { opacity, transform, filter } };
  });
  target.innerHTML = svg;
  const current = target.firstElementChild;
  const timing = { duration, easing: 'ease' };
  let start = faded;
  for (const { drawing, frame } of layers) {
    drawing.removeAttribute('aria-hidden');
    if (drawing.isEqualNode(current)) {
      start = frame;
      continue;
    }
    drawing.setAttribute('aria-hidden', 'true');
    target.append(drawing);
    const exit = drawing.animate([frame, faded], { ...timing, fill: 'forwards' });
    exit.onfinish = exit.oncancel = () => drawing.remove();
  }
  // The implicit end frame preserves the opacity chosen by the user.
  current.animate([{ ...start, offset: 0 }], timing);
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
  const duration = motionDuration(selection ? '--motion-fast' : '--motion-smooth');
  if (!duration) return;
  mark.animate(
    [{ scale: '0.82' }, { scale: selection ? '1.12' : '1.24', offset: 0.45 }, { scale: '1' }],
    { duration, easing: 'ease-out' },
  );
}
