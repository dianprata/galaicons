// Keep the visual check and the screen reader announcement in sync.
export function createCopyFeedback(status: HTMLElement) {
  let active: HTMLElement | undefined;
  let timer: number | undefined;

  function clear(keep?: HTMLElement) {
    if (!active) return;
    window.clearTimeout(timer);
    // A repeat click extends the same confirmation without flashing the old label.
    if (active === keep) return;
    active.removeAttribute('data-copied');
    active = undefined;
    status.textContent = '';
  }

  function confirm(button: HTMLElement, message: string) {
    clear(button);
    active = button;
    button.setAttribute('data-copied', '');
    status.textContent = message;
    timer = window.setTimeout(clear, 2500);
  }

  return { clear, confirm };
}
