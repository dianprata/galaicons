import type { UiToggleElement } from '@ui-sdk/web/toggle';
import { toast } from '@ui-sdk/web/toast';
import { getIcon } from '../index.mjs';
import { catalogTypes, parseStyle, variants } from '../lib/catalog.mjs';
import iconLicense from '../../icons/LICENSE.txt?raw';
import { createIconZips } from '../lib/selection-zip.mjs';
import { defaults, sameSettings, type IconSettings } from '../lib/icon-settings.mjs';
import { action, required } from './dom';
import { library, onLibraryChange, save } from './library-store';
import { popMark } from './motion';

type Style = keyof typeof variants;

const { catalogZip, variantZip } = createIconZips(iconLicense);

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
  getStyle: () => keyof typeof catalogTypes,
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
  // Favorites and collections store icon names. A ZIP selection stores exact SVGs.
  const selection = new Set<ReturnType<typeof bindCard>>();
  const mode = document.querySelector<UiToggleElement>('#selectionMode');
  let selecting = false;
  let updateBar = () => {};
  const tiles = new Map<string, ReturnType<typeof bindCard>>();
  let shown: ReturnType<typeof bindCard>[] = [];
  function bindCard(card: HTMLElement) {
    const toggle = required<UiToggleElement>('ui-toggle', card);
    const preview = required('ui-dialog-trigger', card);
    const tool = required('button', toggle);
    const button = required('.tile', preview);
    const id = button.dataset.id!;
    const style = parseStyle(button.dataset.variant);
    const control = { id, card, toggle, preview, tool, button, selecting: false, style: style as Style };
    toggle.addEventListener('pressedchange', (event) => {
      const add = event.detail.value;
      if (add) popMark(tool, selecting);
      if (selecting) {
        if (add) selection.add(control);
        else selection.delete(control);
        updateBar();
      } else {
        save({ type: 'favorite', ids: [id], add });
      }
    });
    return control;
  }

  for (const card of gallery.querySelectorAll<HTMLElement>('.icon-card')) {
    const control = bindCard(card);
    tiles.set(control.style + '/' + control.id, control);
  }

  function tile(id: string, style: Style) {
    const control = tiles.get(style + '/' + id);
    if (!control) throw new Error(`Missing tile: ${style}/${id}`);
    return control.card;
  }

  function syncGrid() {
    // Keep Select all and ZIP order independent of the search ranking.
    shown = [...tiles.values()].filter(({ card }) => !card.hidden);
    refresh();
  }

  function refresh() {
    const favorites = new Set(library.favorites);
    const style = getStyle();
    for (const control of shown) {
      const { id, toggle, preview, tool, button } = control;
      // Only the featured grid reuses the same tile across styles.
      if (style !== 'all' && control.style !== style) {
        required('[data-icon]', button).innerHTML = getIcon(id, style);
        button.dataset.variant = style;
        button.setAttribute('aria-label', `Preview ${id} (${variants[style]})`);
        control.style = style;
      }
      if (control.selecting !== selecting) {
        preview.inert = selecting;
        tool.setAttribute(
          'aria-label',
          selecting ? `Select ${id} (${variants[control.style]})` : `Favorite ${id}`,
        );
        control.selecting = selecting;
      }
      const pressed = selecting ? selection.has(control) : favorites.has(id);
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

    function exit() {
      setMode(false);
      selectModeButton.focus();
    }
    action('#exitSelection', exit);
    action('#exitDesktop', exit);
    mode.addEventListener('pressedchange', (event) => setMode(event.detail.value));
    const all = action('#selectAll', () => {
      for (const control of shown) selection.add(control);
      refresh();
      if (all.disabled) required('#clearSelection').focus({ preventScroll: true });
    });
    const clear = action('#clearSelection', () => {
      selection.clear();
      refresh();
      (all.disabled ? selectModeButton : required('#selectAll')).focus({ preventScroll: true });
    });
    function selectedStyle() {
      const styles = new Set([...selection].map((control) => control.style));
      return styles.size > 1 ? 'mixed' : styles.values().next().value ?? getStyle();
    }
    const download = action('#exportSelection', () => {
      if (!selection.size) return;
      try {
        downloadZip(
          variantZip([...selection], getSettings()),
          `galaicons-${selectedStyle()}-${selection.size}.zip`,
        );
      } catch {
        toast.error('Could not export these icons. Try a smaller selection.');
      }
    });

    updateBar = () => {
      if (!selecting) return;
      count.textContent = `${selection.size.toLocaleString('en-US')} selected`;
      const type = selectedStyle();
      style.textContent =
        type === 'mixed' ? 'Mixed styles' : type === 'all' ? catalogTypes.all : `${variants[type]} SVG`;
      all.disabled = shown.every((control) => selection.has(control));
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
    tile,
    syncGrid,
    refresh,
    selected: () => [...new Set([...selection].map(({ id }) => id))],
    first: () =>
      gallery.querySelector<HTMLButtonElement>(
        '.icon-card:not([hidden]) ' + (selecting ? '.card-tool' : '.tile'),
      ),
  };
}
