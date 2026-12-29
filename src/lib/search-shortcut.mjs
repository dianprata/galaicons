/** @param {string} platform */
export function searchShortcut(platform) {
  const apple = /Mac|iPhone|iPad|iPod/i.test(platform);
  return {
    label: apple ? '⌘ K' : 'Ctrl + K',
    aria: apple ? 'Meta+K' : 'Control+K',
    /** @param {KeyboardEvent} event */
    matches(event) {
      return (
        event.key.toLowerCase() === 'k' &&
        !event.shiftKey &&
        !event.altKey &&
        event.metaKey === apple &&
        event.ctrlKey !== apple
      );
    },
  };
}

/**
 * Only suggest plausible icon names from broken detail links.
 * @param {string} pathname
 */
export function missingIconQuery(pathname) {
  const slug = /^\/icons\/([a-z0-9]+(?:-[a-z0-9]+)*)(?:\/(?:index\.html)?)?$/i.exec(pathname)?.[1];
  return slug && slug.length <= 64 ? slug : '';
}
