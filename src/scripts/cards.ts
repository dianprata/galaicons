import type { UiToggleElement } from '@ui-sdk/web/toggle';
import { toast } from '@ui-sdk/web/toast';
import { getIcon } from '../index.mjs';
import { ordered, variants } from '../lib/catalog.mjs';
import iconLicense from '../../icons/LICENSE.txt?raw';
import { createIconZips } from '../lib/selection-zip.mjs';
import { defaults, sameSettings, type IconSettings } from '../lib/icon-settings.mjs';
import { action, required } from './dom';
import { library, onLibraryChange, save } from './library-store';
import { popMark } from './motion';

type Style = keyof typeof variants;

const { catalogZip, selectionZip } = createIconZips(iconLicense);

function downloadZip(archive: ArrayBuffer, filename: string) {
  const file = new Blob([archive], { type: 'application/zip' });
  const link = document.createElement('a');
  link.download = filename;
  link.href = URL.createObjectURL(file);
  document.body.append(link);
  link.click();
  link.remove();
  // Allow downloads to start before releasing the temporary URL.
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}

export function bindCards(
  tiles: Map<string, HTMLElement>,
  getStyle: () => Style,
  getSettings: () => IconSettings,
) {
  // Keep the static download for the original collection and for browsers without JavaScript.
  required('#all').addEventListener('click', (event) => {
    const settings = getSettings();
    if (sameSettings(settings, defaults)) return;
    event.preventDefault();
    try {
      downloadZip(catalogZip(settings), 'galaicons-custom.zip');
    } catch {
      toast.error('Could not export all icons. Try a smaller selection.');
    }
  });
  const gallery = required('#tiles');
  const selection = new Set<string>();
  const mode = document.querySelector<UiToggleElement>('#selectionMode');
  let selecting = false;
  let updateBar = () => {};
  let endSelection = () => {};
  // Cards in the inert template do not have SDK properties until their first mount.
  const bound = new Map<string, ReturnType<typeof bindCard>>();
  let shown: ReturnType<typeof bindCard>[] = [];
  function bindCard(id: string, card: HTMLElement) {
    const toggle = required<UiToggleElement>('ui-toggle', card);
    const preview = required('ui-dialog-trigger', card);
    const tool = required('button', toggle);
    const button = required('.tile', preview);
    toggle.addEventListener('pressedchange', (event) => {
      const add = event.detail.value;
      if (add) popMark(tool, selecting);
      if (selecting) {
        if (add) selection.add(id);
        else selection.delete(id);
        updateBar();
      } else {
        save({ type: 'favorite', ids: [id], add });
      }
    });
    return { id, toggle, preview, tool, button, selecting: false, style: 'outline' as Style };
  }

  function syncGrid() {
    shown = [];
    // Keep Select all and ZIP order independent of the search ranking.
    for (const { id } of ordered) {
      const card = tiles.get(id);
      if (card?.parentElement !== gallery || card.hidden) continue;
      let control = bound.get(id);
      if (!control) {
        control = bindCard(id, card);
        bound.set(id, control);
      }
      shown.push(control);
    }
    refresh();
  }

  function refresh() {
    const current = selecting ? selection : new Set(library.favorites);
    const style = getStyle();
    for (const control of shown) {
      const { id, toggle, preview, tool, button } = control;
      if (control.style !== style) {
        required('[data-icon]', button).innerHTML = getIcon(id, style);
        button.setAttribute('aria-label', `Preview ${id} (${variants[style]})`);
        control.style = style;
      }
      if (control.selecting !== selecting) {
        preview.inert = selecting;
        tool.setAttribute('aria-label', selecting ? `Select ${id}` : `Favorite ${id}`);
        control.selecting = selecting;
      }
      const pressed = current.has(id);
      if (toggle.pressed !== pressed) toggle.pressed = pressed;
    }
    updateBar();
  }
  onLibraryChange(refresh);

  if (mode) {
    const bar = required('#selectionBar');
    const count = required('#selectionCount');
    const style = required('#selectionStyle');
    const add = required<HTMLButtonElement>('#saveSelection');
    const selectModeButton = required('button', mode);

    function measureBar() {
      if (!selecting) return;
      document.documentElement.style.setProperty('--selection-space', `${bar.offsetHeight + 32}px`);
    }

    function setMode(active: boolean) {
      selecting = active;
      mode!.pressed = active;
      if (!active) selection.clear();
      bar.hidden = !active;
      gallery.toggleAttribute('data-selecting', active);
      document.documentElement.toggleAttribute('data-selection', active);
      required('#selectLabel').textContent = active ? 'Done' : 'Select';
      refresh();
      measureBar();
    }

    endSelection = () => {
      if (selecting) setMode(false);
    };
    function exit() {
      endSelection();
      selectModeButton.focus();
    }
    action('#exitSelection', exit);
    action('#exitDesktop', exit);
    mode.addEventListener('pressedchange', (event) => setMode(event.detail.value));
    const all = action('#selectAll', () => {
      for (const { id } of shown) selection.add(id);
      refresh();
      if (all.disabled) required('#clearSelection').focus({ preventScroll: true });
    });
    const clear = action('#clearSelection', () => {
      selection.clear();
      refresh();
      (all.disabled ? selectModeButton : required('#selectAll')).focus({ preventScroll: true });
    });
    const download = action('#exportSelection', () => {
      if (!selection.size) return;
      try {
        const style = getStyle();
        downloadZip(
          selectionZip([...selection], style, getSettings()),
          `galaicons-${style}-${selection.size}.zip`,
        );
      } catch {
        toast.error('Could not export these icons. Try a smaller selection.');
      }
    });

    updateBar = () => {
      if (!selecting) return;
      count.textContent = `${selection.size.toLocaleString('en-US')} selected`;
      style.textContent = `${variants[getStyle()]} SVG`;
      all.disabled = shown.every(({ id }) => selection.has(id));
      clear.disabled = download.disabled = add.disabled = selection.size === 0;
      required('#selectAll').setAttribute(
        'aria-label',
        `Select all ${shown.length.toLocaleString('en-US')} visible icons`,
      );
    };
    // Reserving space can resize the sticky controls, which have their own observer.
    new ResizeObserver(() => requestAnimationFrame(measureBar)).observe(bar);
    document.addEventListener('keydown', (event) => {
      if (!selecting || event.key !== 'Escape' || event.defaultPrevented || event.isComposing)
        return;
      if (
        document.querySelector(
          'ui-dialog-content:not([hidden]),ui-select-content:not([hidden]),ui-popover-content:not([hidden])',
        )
      )
        return;
      if (event.target instanceof HTMLInputElement && event.target.value) return;
      event.preventDefault();
      exit();
    });
  }
  return {
    syncGrid,
    refresh,
    endSelection,
    selected: () => [...selection],
    first: () =>
      gallery.querySelector<HTMLButtonElement>(
        '.icon-card:not([hidden]) ' + (selecting ? '.card-tool' : '.tile'),
      ),
  };
}
