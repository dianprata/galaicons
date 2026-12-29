import type { UiDialogElement } from '@ui-sdk/web/dialog';
import { required } from './dom';

// On short screens the banner and keyboard can push every result below the fold.
export function revealSearchResults() {
  const viewport = window.visualViewport;
  const bottom = viewport ? viewport.offsetTop + viewport.height : window.innerHeight;
  const first = document.querySelector('#tiles .icon-card:not([hidden])') ?? required('#empty');
  if (first.getBoundingClientRect().bottom <= bottom) return;
  const controls = required('#catalogControls');
  const desktop = controls.offsetHeight > 0;
  const bar = desktop ? controls : required('.toolbar');
  const nav = desktop ? required('header').offsetHeight : 0;
  window.scrollBy(0, bar.getBoundingClientRect().top - nav);
}

export function bindGalleryNavigation(search: HTMLInputElement | null) {
  function focusResults(field: HTMLInputElement) {
    requestAnimationFrame(() => {
      window.scrollTo(0, 0);
      field.focus({ preventScroll: true });
      field.select();
      field.scrollIntoView({ block: 'nearest' });
      revealSearchResults();
    });
  }

  // Reuse this catalog so clearing the query restores the current filters and saved list.
  if (search) {
    const link = required<HTMLAnchorElement>('#searchCatalog');
    const dialog = required<UiDialogElement>('#globalSearch');
    link.addEventListener('click', (event) => {
      if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
      const query = new URL(link.href).searchParams.get('q');
      if (!query) return;
      event.preventDefault();
      dialog.api.close();
      if (search.value !== query) {
        search.value = query;
        search.dispatchEvent(new Event('input', { bubbles: true }));
      }
      focusResults(search);
    });
  }

  // Bookmarks from the single-page gallery should skip the old address on Back.
  function followSearchHash() {
    if (location.hash !== '#search' && location.hash !== '#cari') return;
    if (!search) {
      location.replace(required<HTMLAnchorElement>('#catalogLink').href + '#search');
      return;
    }
    // Let the browser finish its fragment jump and the sticky toolbar settle first.
    focusResults(search);
  }
  window.addEventListener('hashchange', followSearchHash);
  followSearchHash();
}
