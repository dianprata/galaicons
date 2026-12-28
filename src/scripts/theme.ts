import { theme } from '../lib/theme';
import { required } from './dom';

export function bindTheme() {
  const host = required<HTMLElementTagNameMap['ui-preferences']>('ui-preferences');
  const button = required<HTMLButtonElement>('#theme');
  const meta = required<HTMLMetaElement>('meta[name="theme-color"]');
  host.preferences = [theme];

  function sync() {
    button.setAttribute('aria-pressed', String(theme.get().resolved === 'dark'));
    meta.content = getComputedStyle(document.documentElement).getPropertyValue('--color-paper').trim();
  }
  theme.subscribe(sync);
  sync();

  button.addEventListener('click', () => {
    // Flip the visible scheme even when the saved preference is still "system".
    const root = document.documentElement;
    root.dataset.themeChange = '';
    theme.set(theme.get().resolved === 'dark' ? 'light' : 'dark');
    root.removeAttribute('data-theme-change');
  });
}
