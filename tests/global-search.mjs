import assert from 'node:assert/strict';

// Use the pages already read by the gallery, category and icon tests.
export function assertGlobalSearch(html, file) {
  const nav = html.match(/<nav\b[^>]*aria-label="Main navigation"[^>]*>[\s\S]*?<\/nav>/)?.[0];
  const trigger = nav?.match(/<ui-dialog-trigger\s[^>]*for="globalSearch"[^>]*>[\s\S]*?<\/ui-dialog-trigger>/)?.[0];
  assert.ok(trigger?.includes('data-icon="search"'), file);
  const button = trigger.match(/<button\b[^>]*\sid="openSearch"[^>]*>/)?.[0];
  assert.ok(button?.includes('aria-label="Search icons"'), file);
  assert.ok(button.includes('aria-labelledby="openSearch searchShortcut"'), file);
  assert.match(trigger, /<kbd\b[^>]*id="searchShortcut"/, file);

  const dialogs = html.match(/<ui-dialog\s[^>]*\bid="globalSearch"[^>]*>[\s\S]*?<\/ui-dialog>/g);
  assert.equal(dialogs?.length, 1, file);
  const [dialog] = dialogs;
  assert.match(dialog, /<ui-dialog-backdrop\s[^>]*\bhidden\b/, file);
  const query = dialog.match(/<input\b[^>]*\sid="globalQuery"[^>]*>/)?.[0];
  assert.ok(query?.includes('role="combobox"') && query.includes('aria-controls="globalResults"'), file);
  const list = dialog.match(/<[^>]*\sid="globalResults"[^>]*>/)?.[0];
  assert.ok(list?.includes('role="listbox"'), file);
  assert.match(dialog, /id="searchEmpty"[^>]*\bhidden\b[^>]*>\s*<svg\b[^>]*aria-hidden="true"/, file);
  const base = list.match(/\sdata-icon-base="([^"]+)"/)?.[1];
  const link = dialog.match(/<a\b[^>]*\sid="searchCatalog"[^>]*>/)?.[0];
  const catalog = link?.match(/\shref="([^"]+)"/)?.[1];
  const offline = file.startsWith('offline/');
  assert.equal(list.includes('data-offline'), offline, file);
  if (offline) {
    const root = new URL('../offline/', import.meta.url);
    const page = new URL('../' + file, import.meta.url);
    assert.equal(new URL(base, page).href, new URL('icons/', root).href, file);
    assert.equal(new URL(catalog, page).href, new URL('icons/index.html', root).href, file);
  } else {
    assert.equal(base, '/icons/', file);
    assert.equal(catalog, '/icons/', file);
  }
}
