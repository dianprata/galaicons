import type { UiSegmentedControlElement } from '@ui-sdk/web/segmented-control';
import { toast } from '@ui-sdk/web/toast';
import iconLicense from '../../icons/LICENSE.txt?raw';
import { getIcon } from '../index.mjs';
import { parseCatalogType, parseStyle, variants } from '../lib/catalog.mjs';
import { createIconZips } from '../lib/selection-zip.mjs';
import { createCopyFeedback } from './copy-feedback';
import { action, downloadBlob, required } from './dom';
import { savedSettings } from './icon-page';

const { variantZip } = createIconZips(iconLicense);

export function bindCategory(root: HTMLElement) {
  const filter = required<UiSegmentedControlElement>('#categoryStyles', root);
  const count = required('#categoryCount', root);
  const grid = required('#categoryGrid', root);
  const feedback = createCopyFeedback(required('#categoryCopyStatus', root));
  const fallback = required('#categoryCode', root);
  const source = required<HTMLTextAreaElement>('#categorySource', fallback);
  const links = root.querySelectorAll<HTMLAnchorElement>('#categoryGrid a, a[rel="prev"], a[rel="next"]');
  const entries = [...grid.querySelectorAll<HTMLElement>('[data-category-style]')].map((cell) => {
    const tile = required('.tile', cell);
    const id = tile.dataset.id!;
    const style = parseStyle(tile.dataset.variant);
    const copy = required<HTMLButtonElement>('[data-copy-svg]', cell);
    copy.addEventListener('click', () => copySvg(copy, id, style));
    return { cell, id, style };
  });
  let type = parseCatalogType(new URLSearchParams(location.search).get('style'));
  let visible = entries;
  let revision = 0;

  function resetCopy(keep?: HTMLElement) {
    revision++;
    fallback.hidden = true;
    feedback.clear(keep);
  }

  // The count, visible cells and ZIP always come from the same set of variants.
  function update() {
    resetCopy();
    visible = entries.filter(({ cell, style }) => {
      cell.hidden = type !== 'all' && style !== type;
      return !cell.hidden;
    });
    grid.toggleAttribute('data-single', type !== 'all');
    count.textContent = visible.length + ' SVGs';
    for (const link of links) link.search = type === 'all' ? '' : '?style=' + type;
  }

  async function copySvg(button: HTMLButtonElement, id: string, style: keyof typeof variants) {
    resetCopy(button);
    const request = revision;
    const svg = getIcon(id, style, savedSettings());
    try {
      await navigator.clipboard.writeText(svg);
      if (request === revision) {
        feedback.confirm(button, `${id} (${variants[style]}) SVG copied.`);
      }
    } catch {
      // Keep a single selectable copy next to the icon when clipboard access is blocked.
      if (request !== revision) return;
      feedback.clear();
      button.closest('li')!.append(fallback);
      source.value = svg;
      fallback.hidden = false;
      source.focus();
      source.select();
    }
  }

  filter.value = type;
  update();
  filter.addEventListener('valuechange', (event) => {
    type = parseCatalogType(event.detail.value);
    update();
  });
  action('#categoryDownload', () => {
    try {
      const archive = variantZip(visible, savedSettings());
      downloadBlob(
        new Blob([archive], { type: 'application/zip' }),
        `galaicons-${root.dataset.categoryPage}-${type}.zip`,
      );
    } catch {
      toast.error('Could not export this category. Please try again.');
    }
  });
}
