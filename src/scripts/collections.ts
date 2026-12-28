import type { UiButtonElement } from '@ui-sdk/web/button';
import type { UiInputElement } from '@ui-sdk/web/input';
import type { UiDialogElement } from '@ui-sdk/web/dialog';
import { required, action } from './dom';
import { library, onLibraryChange, save } from './library-store';

interface CatalogActions {
  selected(): string[];
  collectionId(): string | null;
  view(id: string | null): void;
}

export function bindCollections(catalog: CatalogActions | null, pageIcon?: string) {
  const dialog = required<UiDialogElement<string>>('#collections');
  const detail = pageIcon ? null : required<UiDialogElement<string>>('#detail');
  const title = required('#collectionsTitle');
  const content = required<HTMLElementTagNameMap['ui-dialog-content']>('ui-dialog-content', dialog);
  const picker = required('#collectionPicker');
  const note = required('#collectionNote');
  const list = required('#collectionList');
  const template = required<HTMLTemplateElement>('#collectionRow');
  const editor = required<HTMLFormElement>('#collectionEditor');
  const input = required<HTMLInputElement>('#collectionName');
  const field = required<UiInputElement>('ui-input', editor);
  const deletion = required('#deletePrompt');
  const error = required('#collectionError');
  let ids: string[] = [];
  let target: string | null = null;

  content.initialFocus = () => {
    if (!editor.hidden) return input;
    if (!deletion.hidden) return required('#cancelDelete');
    return list.querySelector('button') ?? required('#newCollection');
  };

  function panel(show: HTMLElement, heading: string) {
    title.textContent = heading;
    picker.hidden = show !== picker;
    editor.hidden = show !== editor;
    deletion.hidden = show !== deletion;
    error.textContent = '';
    input.removeAttribute('aria-invalid');
    content.scrollTop = 0;
  }

  function apply(change: () => void) {
    try {
      change();
      dialog.open = false;
    } catch (reason) {
      error.textContent = reason instanceof Error ? reason.message : 'Could not save. Try again.';
      if (!editor.hidden) {
        input.setAttribute('aria-invalid', 'true');
        input.focus();
      }
    }
  }

  function renderList() {
    const rows = library.collections.map(({ id, name, icons }) => {
      const fragment = template.content.cloneNode(true) as DocumentFragment;
      const button = required<UiButtonElement>('ui-button', fragment);
      const included = ids.length > 0 && ids.every((icon) => icons.includes(icon));
      const operation = ids.length ? (included ? 'Remove' : 'Add') : '';
      required('[data-title]', button).textContent = name;
      required('[data-total]', button).textContent =
        icons.length === 1 ? '1 icon' : `${icons.length.toLocaleString('en-US')} icons`;
      required('[data-operation]', button).textContent = operation;
      required('[data-icon="chevron-right"]', button).hidden = !!operation;
      required('button', button).setAttribute(
        'aria-label',
        operation ? (included ? `Remove from ${name}` : `Add to ${name}`) : `Open ${name}`,
      );
      button.addEventListener('action', () => {
        if (!ids.length) {
          dialog.open = false;
          catalog?.view(id);
          return;
        }
        apply(() =>
          save(
            { type: 'membership', id, ids, add: !included },
            included ? `Removed from “${name}”.` : `Added to “${name}”.`,
          ),
        );
      });
      return fragment;
    });
    list.replaceChildren(...rows);
  }

  function showPicker() {
    panel(picker, ids.length ? 'Save to collection' : 'Collections');
    const subject = ids.length === 1 ? `“${ids[0]}”` : `${ids.length.toLocaleString('en-US')} selected icons`;
    note.textContent = ids.length
      ? `Choose a collection for ${subject}.`
      : 'Collections are saved in this browser on this device.';
    renderList();
  }

  function showEditor(name = '') {
    panel(editor, target ? 'Rename collection' : 'New collection');
    field.value = name;
    required('#commitCollection').textContent = target
      ? 'Save'
      : ids.length
        ? 'Create & add'
        : 'Create';
    input.focus();
    input.select();
  }

  function cancel() {
    if (target) dialog.open = false;
    else {
      showPicker();
      required('#newCollection').focus();
    }
  }

  action('#newCollection', () => showEditor());
  action('#cancelEditor', cancel);
  action('#cancelDelete', cancel);
  action('#confirmDelete', () => {
    const id = target;
    if (!id) return;
    apply(() => save({ type: 'delete', id }, 'Collection deleted.'));
    if (!dialog.open) required('#openCollections').focus();
  });
  editor.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = input.value.trim();
    if (target) {
      const id = target;
      apply(() => save({ type: 'rename', id, name }, 'Collection renamed.'));
    } else {
      const id = Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-');
      apply(() =>
        save(
          { type: 'create', id, name, ids },
          ids.length ? `Added to “${name}”.` : `Created “${name}”.`,
        ),
      );
      if (!dialog.open && !ids.length) catalog?.view(id);
    }
  });
  input.addEventListener('input', () => {
    input.removeAttribute('aria-invalid');
    error.textContent = '';
  });
  onLibraryChange(() => {
    if (dialog.open && !picker.hidden) renderList();
  });
  dialog.addEventListener('openchange', (event) => {
    if (!event.detail.value) return;
    queueMicrotask(() => {
      if (!dialog.open) return;
      const mode = dialog.api.getPayload();
      const icon = pageIcon ?? detail?.api.getPayload();
      ids = mode === 'icon' && icon ? [icon] : mode === 'selection' && catalog ? catalog.selected() : [];
      target = null;
      if (mode === 'rename' || mode === 'delete') {
        const collection = library.collections.find(({ id }) => id === catalog?.collectionId());
        if (!collection) {
          dialog.open = false;
          return;
        }
        target = collection.id;
        if (mode === 'rename') showEditor(collection.name);
        else {
          panel(deletion, 'Delete collection?');
          required('#deleteName').textContent = collection.name;
        }
      } else showPicker();
    });
  });
}
