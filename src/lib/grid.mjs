/**
 * Hide filtered cards without disconnecting their SDK controls. Keep DOM order
 * aligned with search rank so Tab and Enter follow the visible results.
 * @param {HTMLElement} gallery
 * @param {Element[]} visible
 * @param {HTMLElement[]} matches
 * @param {'featured' | 'ranked' | 'catalog'} order
 */
export function arrangeCards(gallery, visible, matches, order) {
  const featured = order === 'featured';
  const restore = order === 'catalog';
  /** @type {Set<Element>} */
  const keep = new Set(matches);
  if (featured) {
    // The landing page uses nth-child and only mounts the featured cards.
    for (const card of Array.from(gallery.children)) if (!keep.has(card)) card.remove();
  } else {
    for (const card of visible) if (!keep.has(card)) card.setAttribute('hidden', '');
  }
  for (const card of matches) if (card.hidden) card.hidden = false;

  // Search promotes a few hits to the front. Restore from the end on clear
  // so moving one hit back doesn't reconnect every card that followed it.
  let cursor = restore ? gallery.lastElementChild : gallery.firstElementChild;
  const sibling = restore ? 'previousElementSibling' : 'nextElementSibling';
  for (let i = 0; i < matches.length; i++) {
    const index = restore ? matches.length - 1 - i : i;
    const card = matches[index];
    while (cursor?.hasAttribute('hidden')) cursor = cursor[sibling];
    if (card === cursor) cursor = card[sibling];
    else gallery.insertBefore(card, restore ? (matches[index + 1] ?? null) : cursor);
  }
}
