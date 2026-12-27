import { toast } from '@ui-sdk/web/toast';
import { parseLibrary, updateLibrary, STORAGE_KEY, type LibraryAction } from '../lib/library.mjs';

const listeners = new Set<() => void>();
let temporary = false;
export let library = parseLibrary(null);

function read() {
  if (!temporary) {
    try {
      return parseLibrary(localStorage.getItem(STORAGE_KEY));
    } catch {
      temporary = true;
    }
  }
  return library;
}

export function onLibraryChange(refresh: () => void) {
  listeners.add(refresh);
}

function reload() {
  library = read();
  for (const refresh of listeners) refresh();
}

export function save(action: LibraryAction, message?: string) {
  // Merge changes from other tabs before modifying a single collection or favorite.
  library = updateLibrary(read(), action);
  if (!temporary) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(library));
    } catch {
      temporary = true;
    }
  }
  if (temporary) {
    toast.info('Changes only last on this page. Allow site storage or free up space to save them.', {
      id: 'storage',
      duration: 8000,
    });
  } else if (message) {
    toast.success(message, { id: 'library', duration: 3000 });
  }
  for (const refresh of listeners) refresh();
}

library = read();
window.addEventListener('storage', (event) => {
  if (!temporary && (event.key === STORAGE_KEY || event.key === null)) reload();
});
window.addEventListener('pageshow', (event) => {
  if (event.persisted && !temporary) reload();
});
