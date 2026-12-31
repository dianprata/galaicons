import { required } from './dom';
import { canAnimate } from './motion';

// The flower and its hit area share a center in both illustrations.
export function bindMascotEyes(area: HTMLElement) {
  const flower = required<HTMLButtonElement>('.mascot', area);
  const eyes = required<SVGGElement>('.mascot-eyes', area);
  flower.hidden = false;
  area.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !canAnimate()) return;
    const bounds = flower.getBoundingClientRect();
    const x = event.clientX - (bounds.left + bounds.width / 2);
    const y = event.clientY - (bounds.top + bounds.height * 0.43);
    const scale = Math.max(60, Math.hypot(x, y));
    eyes.style.setProperty('--look-x', (4 * x) / scale + 'px');
    eyes.style.setProperty('--look-y', (3 * y) / scale + 'px');
  });
  area.addEventListener('pointerleave', () => {
    eyes.style.removeProperty('--look-x');
    eyes.style.removeProperty('--look-y');
  });
  return flower;
}

export function bindHeroMascot(hero: HTMLElement) {
  const art = required('.illustration', hero);
  const flower = bindMascotEyes(hero);
  let restore: number | undefined;
  flower.addEventListener('click', () => {
    window.clearTimeout(restore);
    art.dataset.laugh = canAnimate() ? 'bounce' : 'still';
    restore = window.setTimeout(() => { delete art.dataset.laugh; }, 1100);
  });
}
