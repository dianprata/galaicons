import type { UiDialogElement } from '@ui-sdk/web/dialog';

// Allow a little finger movement, but never treat a swipe back to the start as a tap.
const tapTolerance = 14;

export function bindDialogBackdrop(dialog: UiDialogElement) {
  const backdrop = dialog.querySelector('ui-dialog-backdrop');
  if (!backdrop) return;
  const popups = [...dialog.querySelectorAll('ui-select'), ...dialog.querySelectorAll('ui-popover')];
  let start: Touch | undefined;

  function stillTapping(touch: Touch) {
    return (
      start && touch.identifier === start.identifier &&
      Math.hypot(touch.clientX - start.clientX, touch.clientY - start.clientY) <= tapTolerance
    );
  }

  backdrop.addEventListener('touchstart', (event) => {
    start = event.touches.length === 1 && !event.defaultPrevented ? event.touches[0] : undefined;
  }, { passive: true });
  backdrop.addEventListener('touchmove', (event) => {
    if (event.touches.length !== 1 || !stillTapping(event.touches[0])) start = undefined;
  }, { passive: true });
  backdrop.addEventListener('touchcancel', () => { start = undefined; });

  // Some mobile browsers omit the click or give it no coordinates after touchend.
  // Consume it here so the same tap can't reach the layer underneath.
  backdrop.addEventListener('touchend', (event) => {
    const end = event.changedTouches[0];
    const tap = end && stillTapping(end);
    start = undefined;
    if (!event.cancelable || event.defaultPrevented || event.touches.length) return;
    event.preventDefault();
    if (!tap || !dialog.open || backdrop.hasAttribute('data-nested-open')) return;
    // Touch events retain their original target even when released over the panel.
    if (backdrop.ownerDocument.elementFromPoint(end.clientX, end.clientY) !== backdrop) return;

    const top = popups.find((popup) => popup.open) ?? dialog;
    top.api.close({ reason: 'outside-press' });
  }, { passive: false });
}
