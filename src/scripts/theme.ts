import { theme } from '../lib/theme';
import { required } from './dom';
import { canAnimate } from './motion';

export function bindTheme() {
  const host = required<HTMLElementTagNameMap['ui-preferences']>('ui-preferences');
  const select = required<HTMLElementTagNameMap['ui-select']>('#theme');
  const meta = required<HTMLMetaElement>('meta[name="theme-color"]');
  host.preferences = [theme];

  function sync() {
    const { value } = theme.get();
    if (select.value !== value) select.value = value;
    meta.content = getComputedStyle(document.documentElement).getPropertyValue('--color-paper').trim();
  }
  theme.subscribe(sync);
  sync();
  select.addEventListener('valuechange', (event) => {
    const choice = event.detail.value;
    if (choice !== 'light' && choice !== 'dark' && choice !== 'system') return;
    if (!canAnimate() || !document.startViewTransition) {
      theme.set(choice);
      return;
    }
    // Crossfade a single snapshot instead of repainting every SVG on every frame.
    const root = document.documentElement;
    root.dataset.themeChange = '';
    const change = document.startViewTransition(() => { theme.set(choice); });
    change.finished.finally(() => root.removeAttribute('data-theme-change'));
  });
}
