import type { UiToggleElement } from '@ui-sdk/web/toggle';
import type { UiTooltipElement } from '@ui-sdk/web/tooltip';
import { toast } from '@ui-sdk/web/toast';
import { getIcon } from '../index.mjs';
import { catalogTypes, variants } from '../lib/catalog.mjs';
import iconLicense from '../../icons/LICENSE.txt?raw';
import { createIconZips } from '../lib/selection-zip.mjs';
import { defaults, sameSettings, type IconSettings } from '../lib/icon-settings.mjs';
import { action, downloadBlob, required } from './dom';
import { library, onLibraryChange, save } from './library-store';
import { createGrid, type Tile } from './grid';
import { popMark } from './motion';
import { bindQuickCopy } from './quick-copy';

type Style = keyof typeof variants;

const { catalogZip, variantZip } = createIconZips(iconLicense);

function downloadZip(archive: ArrayBuffer, filename: string) {
  downloadBlob(new Blob([archive], { type: 'application/zip' }), filename);
}

export function bindDownloadAll(getSettings: () => IconSettings) {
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
}

export function bindCards(
  getStyle: () => keyof typeof catalogTypes,
  getSettings: () => IconSettings,
) {
  const gallery = required('#tiles');
  // Favorites and collections store icon names. A ZIP selection stores exact SVGs.
  const selection = new Set<Tile>();
  const mode = document.querySelector<UiToggleElement>('#selectionMode');
  const clearCopy = mode ? bindQuickCopy(gallery, getSettings) : () => {};
  let selecting = false;
  let updateBar = () => {};
  const controls: ReturnType<typeof bindCard>[] = [];
  let favorites = new Set(library.favorites);

  const favoriteTip = required<UiTooltipElement<string>>('#cardFavoriteTip');
  const favoriteLabel = required('ui-tooltip-content', favoriteTip);
  function updateFavoriteTip(id: string | undefined) {
    if (id) favoriteLabel.textContent = favorites.has(id) ? 'Remove from favorites' : 'Add to favorites';
  }
  favoriteTip.addEventListener('payloadchange', (event) => updateFavoriteTip(event.detail.value));

  function bindCard(tile: Tile) {
    const { id, card } = tile;
    const toggle = required<UiToggleElement>('ui-toggle', card);
    const preview = required('ui-dialog-trigger', card);
    const tool = required('button', toggle);
    const button = required('.tile', preview);
    toggle.addEventListener('pressedchange', (event) => {
      const add = event.detail.value;
      if (add) popMark(tool, selecting);
      if (selecting) {
        if (add) selection.add(tile);
        else selection.delete(tile);
        updateBar();
      } else {
        save({ type: 'favorite', ids: [id], add });
      }
    });
    return { tile, toggle, preview, tool, button, selecting: false };
  }

  function syncControl(control: ReturnType<typeof bindCard>) {
    const { tile, toggle, preview, tool, button } = control;
    const { id } = tile;
    // Only the featured grid reuses the same tile across styles.
    const style = getStyle();
    if (!mode && style !== 'all' && tile.style !== style) {
      required('[data-icon]', button).innerHTML = getIcon(id, style);
      button.dataset.variant = style;
      button.setAttribute('aria-label', `Preview ${id} (${variants[style]})`);
      tile.style = style;
    }
    if (control.selecting !== selecting) {
      preview.inert = selecting;
      tool.setAttribute(
        'aria-label',
        selecting ? `Select ${id} (${variants[tile.style]})` : `Favorite ${id}`,
      );
      control.selecting = selecting;
    }
    const pressed = selecting ? selection.has(tile) : favorites.has(id);
    if (toggle.pressed !== pressed) toggle.pressed = pressed;
  }

  const { tiles, mount } = createGrid(gallery, (tile) => {
    const control = bindCard(tile);
    controls.push(control);
    syncControl(control);
  });

  function tile(id: string, style: Style) {
    const match = tiles.get(style + '/' + id);
    if (!match) throw new Error(`Missing tile: ${style}/${id}`);
    return match.card;
  }

  function syncGrid(matches: HTMLElement[]) {
    // Enable the first results immediately, including Enter before the next paint.
    for (const card of matches.slice(0, 18)) mount(card);
    updateBar();
  }

  function refresh() {
    favorites = new Set(library.favorites);
    updateFavoriteTip(favoriteTip.api.getPayload());
    for (const control of controls) syncControl(control);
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
      clearCopy();
      selecting = active;
      favoriteTip.disabled = active;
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
      // Preserve catalog order independently of search rank and scroll history.
      for (const tile of tiles.values()) if (!tile.card.hidden) selection.add(tile);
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
      const shown = [...tiles.values()].filter(({ card }) => !card.hidden);
      all.disabled = shown.every((tile) => selection.has(tile));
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
    clearCopy,
    mount,
    refresh,
    selected: () => [...new Set([...selection].map(({ id }) => id))],
    first: () =>
      gallery.querySelector<HTMLButtonElement>(
        '.icon-card:not([hidden]) ' + (selecting ? '.card-tool' : '.tile'),
      ),
  };
}
