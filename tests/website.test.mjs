import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { runInNewContext } from 'node:vm';
import { getIcon, icons, styles } from '../src/index.mjs';
import { featured, ordered, variants } from '../src/lib/catalog.mjs';
import { initialDesigns } from '../src/lib/grid.mjs';
import { categoryPaths } from '../src/lib/site-pages.mjs';
import { assertGlobalSearch } from './global-search.mjs';

const repository = 'https://github.com/dianprata/galaicons';

for (const dir of ['dist', 'dist/icons', 'offline', 'offline/icons']) {
  const file = dir + '/index.html';
  const catalog = dir.endsWith('/icons');
  const offline = dir.startsWith('offline');
  const root = offline ? (catalog ? '../' : '') : '/';
  const total = (icons.length * styles.length).toLocaleString('en-US');
  const cards = (catalog ? ordered.slice(0, initialDesigns) : featured).flatMap(({ id }) =>
    (catalog ? styles : ['outline']).map((style) => ({ id, style })),
  );
  const source = readFileSync(file, 'utf8');
  const html = source.replace(/<(script|style)\b[^>]*>[\s\S]*?<\/\1>/gi, '');

  test('The navbar opens a separate global icon search in ' + file, () => {
    assertGlobalSearch(html, file);
  });

  test('Main navigation opens the galaicons repository in a separate tab in ' + file, () => {
    const [nav] = html.match(/<nav\b[^>]*aria-label="Main navigation"[^>]*>[\s\S]*?<\/nav>/);
    const links = [...nav.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)]
      .filter(([, href]) => href === repository);
    assert.equal(links.length, 1);
    const [[link]] = links;
    assert.match(link, /aria-label="GitHub[^"]*galaicons[^"]*"/);
    assert.match(link, /target="_blank"/);
    assert.match(link, /rel="[^"]*\bnoopener\b/);
    assert.match(link, /<svg\b[^>]*aria-hidden="true"/);
  });

  test('Home and catalog navigation in ' + file, () => {
    assert.doesNotMatch(html, /\shref="[^"]*\bkatalog(?:[/?#".])/i);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map(([, id]) => id);
    assert.equal(new Set(ids).size, ids.length, 'Element IDs must be unique');
    assert.ok(ids.includes('tiles') && ids.includes('mainstyles'));
    assert.equal(ids.includes('picks-title'), !catalog);
    for (const id of ['playground', 'categories', 'faq']) {
      assert.equal(ids.includes(id), !catalog, id);
    }
    assert.equal(/<html\b[^>]*\sdata-featured\b/.test(html), !catalog);
    for (const id of ['search', 'filters', 'mobilecategory', 'empty', 'reset']) {
      assert.equal(ids.includes(id), catalog, id);
    }
    const links = [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>[\s\S]*?<\/a>/g)];
    const href = (part) => links.find(([link]) => link.includes(part))?.[1];
    assert.equal(href('id="skip"'), catalog ? '#search' : '#main');
    assert.equal(href('id="brand"'), root + (offline ? 'index.html' : ''));
    assert.equal(href('id="all"'), root + 'galaicons-svg.zip');
    const library = offline ? 'icons/index.html' : '/icons/';
    assert.equal(href('id="how"'), root + 'guide/' + (offline ? 'index.html' : ''));
    assert.equal(href('id="catalogLink"'), offline && catalog ? 'index.html' : library);
    assert.ok(!ids.includes('guide'));
    if (catalog) {
      assert.doesNotMatch(html, /Browse icons|View all [\d,]+ icons/);
    } else {
      assert.equal(href('Browse icons'), library);
      assert.equal(href('data-catalog-count'), library);
      assert.ok(html.includes(`View all <span data-catalog-count>${total}</span> icons`));
      for (const path of ['katalog', 'katalog.html']) {
        assert.equal(existsSync(resolve(dir, path)), false, path);
      }
    }
  });

  test('The page has its own illustrated banner in ' + file, () => {
    const banner = html.match(/<section\b[^>]*aria-labelledby="title"[^>]*>[\s\S]*?<\/section>/)?.[0];
    assert.ok(banner);
    const classes = banner.match(/class="([^"]+)"/)[1].split(/\s+/);
    assert.ok(classes.includes(catalog ? 'intro' : 'hero'));
    assert.ok(!classes.includes(catalog ? 'hero' : 'intro'));
    assert.match(banner, /<svg\b[^>]*aria-hidden="true"/);
    assert.equal(/<a\b[^>]*\shref="#playground"/.test(banner), !catalog);
    if (catalog) {
      assert.ok(banner.includes(total + ' SVG icons'));
      assert.match(banner, /<h1\b[^>]*id="title"[^>]*>\s*Icon catalog\s*<\/h1>/);
      assert.doesNotMatch(banner, /<h1\b[^>]*\bsr-only\b/);
      assert.ok(banner.includes(`${icons.length.toLocaleString('en-US')} designs in ${styles.length} styles`));
      assert.ok(html.indexOf(banner) < html.indexOf('id="catalogControls"'));
    } else {
      const title = banner.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)[1];
      assert.equal(title.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim(), total + ' free icons.');
      const target = offline ? 'about/index.html#gala-smile' : '/about/#gala-smile';
      assert.ok(banner.includes(`href="${target}"`));
      assert.match(banner.replace(/<[^>]+>/g, ''), /\sThe Gala Smile\./);
      assert.match(readFileSync(dir + '/about/index.html', 'utf8'), /id="gala-smile"[^>]*>\s*<h2>The Gala Smile<\/h2>/);
    }
  });

  test('Mascot reactions stay separate from navigation and the search fallback in ' + file, () => {
    if (catalog) {
      const empty = html.match(/<div\b[^>]*id="empty"[\s\S]*?<h2\b/)?.[0];
      assert.ok(empty?.includes('group-data-searching/empty:block'), file);
      assert.ok(empty.includes('group-data-searching/empty:hidden') && empty.includes('data-icon="search"'), file);
    } else {
      const banner = html.match(/<section\b[^>]*aria-labelledby="title"[^>]*>[\s\S]*?<\/section>/)?.[0];
      assert.match(banner, /class="mascot-eyes"/);
      assert.match(banner, /class="mascot-laugh" opacity="0"/);
      assert.match(banner, /<\/svg>\s*<button\b[^>]*type="button"[^>]*aria-label="Make the mascot laugh"/);
    }
  });

  if (!catalog) {
    const section = (id) => {
      const match = html.match(new RegExp('<section\\b[^>]*\\sid="' + id + '"[^>]*>[\\s\\S]*?</section>'));
      assert.ok(match, id);
      return match[0];
    };
    const pageLink = (path) => (offline ? path.slice(1) + 'index.html' : path);

    test('The playground has independent Two-tone defaults and SVG export actions in ' + file, () => {
      const demo = section('playground');
      assert.match(demo, /<h2\b[^>]*>\s*Icon playground\s*<\/h2>/);
      for (const id of ['playArtwork', 'playName', 'playHex']) {
        assert.ok(demo.includes(' id="' + id + '"'), id);
      }
      const artwork = demo.match(/id="playArtwork"[^>]*>\s*(<svg\b[^>]*>[\s\S]*?<\/svg>)/)?.[1];
      assert.equal(artwork, getIcon('rocket', 'two-tone', { size: 128, color: '#7152DC' }));
      const style = demo.match(
        /<ui-segmented-control\s[^>]*id="playStyle"[^>]*>[\s\S]*?<\/ui-segmented-control>/,
      )?.[0];
      assert.match(style, /aria-label="Playground style"/);
      assert.match(style, /default-value="two-tone"/);
      assert.deepEqual([...style.matchAll(/data-style="([^"]+)"/g)].map((m) => m[1]), styles);
      const size = demo.match(/<ui-slider\s[^>]*id="playSize"[^>]*>/)?.[0];
      for (const attr of ['min="16"', 'max="160"', 'step="1"', 'default-value="128"']) {
        assert.ok(size?.includes(attr), 'playSize ' + attr);
      }
      for (const [name, initial] of [['play-icon', 'rocket'], ['play-color', '#7152DC']]) {
        const choices = [...demo.matchAll(/<input\b[^>]*>/g)]
          .map(([tag]) => tag)
          .filter((tag) => tag.includes('name="' + name + '"'));
        assert.equal(choices.length, 6, name);
        const value = (tag) => tag.match(/\svalue="([^"]+)"/)?.[1];
        assert.equal(new Set(choices.map(value)).size, choices.length, name);
        for (const choice of choices) {
          assert.match(choice, /type="radio"/);
          if (name === 'play-icon') assert.ok(icons.some(({ id }) => id === value(choice)), choice);
          else assert.match(value(choice), /^#[\da-f]{6}$/i);
        }
        assert.deepEqual(choices.filter((tag) => /\schecked\b/.test(tag)).map(value), [initial]);
      }
      assert.match(demo, /<ui-button\b[^>]*>\s*<button\b[^>]*id="playCopy"[^>]*>[\s\S]*?Copy SVG/);
      assert.match(demo, /<a\b(?=[^>]*\sid="playDownload")(?=[^>]*\sdownload\b)[^>]*>/);
      assert.match(demo, /<textarea\b[^>]*\sid="playSource"[^>]*>/);
    });

    test('Home links to every category exactly once in ' + file, () => {
      const directory = section('categories');
      const links = [...directory.matchAll(/<a\b[^>]*\shref="([^"]+)"[^>]*>/g)];
      assert.deepEqual(links.map(([, href]) => href).sort(), categoryPaths.map(pageLink).sort());
      assert.doesNotMatch(directory, /\sdata-catalog\b/);
      assert.match(directory, /<details\b[^>]*>\s*<summary\b/);
    });

    test('Four expandable answers link to the guide and license in ' + file, () => {
      const faq = section('faq');
      const questions = [...faq.matchAll(/<details\b[^>]*>([\s\S]*?)<\/details>/g)];
      assert.equal(questions.length, 4);
      for (const [, question] of questions) {
        assert.match(question, /<summary\b[^>]*>[\s\S]*?<\/summary>\s*\S/);
      }
      const links = [...faq.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map(([, href]) => href);
      for (const path of ['/guide/', '/license/']) {
        assert.ok(links.includes(pageLink(path)), path);
      }
    });
  }

  test('Only the home page marks featured cards in ' + file, () => {
    const picks = [...html.matchAll(
      /<div\b[^>]*\sdata-pick="(\d+)"[^>]*>\s*<ui-dialog-trigger\b[^>]*\spayload="([^"]+)"/g,
    )];
    assert.deepEqual(
      picks.map(([, rank, id]) => [Number(rank), id]),
      catalog ? [] : featured.map(({ id }, index) => [index + 1, id]),
    );
  });

  test('One icon button toggles dark mode without a menu in ' + file, () => {
    const [nav] = html.match(/<nav\b[^>]*aria-label="Main navigation"[^>]*>[\s\S]*?<\/nav>/);
    const [button] = nav.match(/<button\b[^>]*\sid="theme"[^>]*>[\s\S]*?<\/button>/);
    assert.match(button, /type="button"/);
    assert.match(button, /aria-label="Dark mode"/);
    assert.match(button, /aria-pressed="false"/);
    assert.deepEqual([...button.matchAll(/data-icon="([^"]+)"/g)].map(([, icon]) => icon), ['moon', 'sun']);
    // Tailwind selectors like [&>svg] contain a ">" inside quoted attributes.
    assert.equal(button.replace(/<(?:[^">]|"[^"]*")*>/g, '').trim(), '');
    assert.doesNotMatch(nav, /<ui-select\b|\bSystem\b|data-icon="chevron-down"/);
  });

  test('First paint respects saved modes and defaults to the device theme in ' + file, () => {
    const head = source.slice(0, source.indexOf('</head>'));
    assert.match(head, /<html[^>]+data-color-scheme="system"/);
    const boot = [...head.matchAll(/<script>([\s\S]*?)<\/script>/g)].find((match) =>
      match[1].includes('galaicons.theme'),
    );
    assert.ok(boot, 'Theme initialization must run before the page body');

    for (const saved of ['dark', 'light', 'system', null, 'unknown', 'blocked']) {
      const attrs = {};
      runInNewContext(boot[1], {
        document: { documentElement: { setAttribute: (key, value) => (attrs[key] = value) } },
        window: {},
        localStorage: {
          getItem(key) {
            if (saved === 'blocked') throw new Error('Storage unavailable');
            return key === 'galaicons.theme' ? saved : null;
          },
        },
      });
      const expected = saved === 'light' || saved === 'dark' ? saved : 'system';
      assert.equal(attrs['data-color-scheme'], expected);
    }
  });

  test('English controls and bilingual search guidance in ' + file, () => {
    assert.ok(/<html\s+lang="en"/.test(html));
    assert.ok(html.includes('aria-label="Main navigation"'));
    assert.ok(html.includes('aria-label="Close preview"'));
    assert.ok(html.includes('aria-label="SVG code"'));
    const [gallery] = html.match(/<main\b[\s\S]*?<\/main>/);
    assert.equal(gallery.includes('placeholder="Search in English or Indonesian"'), catalog);
    assert.equal(gallery.includes('No icons found'), catalog);
    assert.ok(
      !/\b(?:ikon|unduh|salin|panduan|pratinjau|ukuran|warna|ketebalan|opasitas|tutup|pencarian|kategori)\b/i.test(
        html,
      ),
    );
  });

  test('Static icon order and available variants in ' + file, () => {
    const tiles = [...html.matchAll(
      /\sdata-id="([^"]+)" data-variant="([^"]+)"[^>]*>\s*<span[^>]*>(<svg\b[\s\S]*?<\/svg>)/g,
    )];
    const keys = tiles.map(([, id, style]) => style + '/' + id);
    assert.deepEqual(keys, cards.map(({ id, style }) => style + '/' + id));
    assert.equal(new Set(keys).size, cards.length);
    for (const [tile, id, style, svg] of tiles) {
      assert.equal(svg, getIcon(id, style));
      assert.ok(tile.includes(`aria-label="Preview ${id} ${variants[style]}"`), id);
      if (catalog) assert.ok(html.includes(`>${id}<span class="type"> ${variants[style]}</span>`), id);
    }
    assert.equal(keys.length, catalog ? initialDesigns * styles.length : featured.length);
    assert.equal((html.match(/data-style="all"/g) || []).length, catalog ? 1 : 0);
    const main = html.match(
      /<ui-segmented-control\b[^>]*id="mainstyles"[^>]*>[\s\S]+?<\/ui-segmented-control>/,
    )[0];
    assert.ok(main.includes(`default-value="${catalog ? 'all' : 'outline'}"`));
    assert.deepEqual(
      [...main.matchAll(/data-style="([^"]+)"/g)].map((m) => m[1]),
      catalog ? ['all', ...styles] : styles,
    );
    if (catalog) {
      assert.ok(html.includes(`data-selected-count>(${total})</span>`));
      assert.ok(html.includes('data-option-count="mobilecategory-all"'));
      assert.match(main, /All types/);
    }
    assert.equal((html.match(/data-style="(outline|solid|two-tone)"/g) || []).length, catalog ? 6 : 9);
    assert.match(html, /id="detail"/);
    assert.match(html, /id="copy"/);
    assert.equal((html.match(/<ui-segmented-control\s/g) || []).length, catalog ? 6 : 4);
    assert.equal((html.match(/<ui-dialog\s/g) || []).length, 3);
    assert.equal((html.match(/<ui-dialog\s[^>]*>\s*<ui-dialog-backdrop\s[^>]*\bhidden\b/g) || []).length, 3);
    assert.match(html, /<ui-collapsible\s/);
    assert.equal(/<ui-radio-group\s/.test(html), catalog);
  });

  test('SDK triggers open exactly the displayed icons in ' + file, () => {
    const triggers = [
      ...html.matchAll(
        /<ui-dialog-trigger\b[^>]*for="detail"[^>]*payload="([^"]+)"[^>]*>\s*<button\b[^>]*data-id="([^"]+)"/g,
      ),
    ];
    assert.deepEqual(
      triggers.map(([, payload, id]) => [payload, id]),
      cards.map(({ id }) => [id, id]),
    );
  });

  test('Navigation and icon feedback are present in ' + file, () => {
    const header = html.match(/<header\b[^>]*data-astro-transition-scope="([^"]+)"/);
    assert.ok(header, 'The navigation remains separate from the moving content');
    const navRule = source.split(`[data-astro-transition-scope="${header[1]}"]`)[1]?.split('}')[0];
    assert.match(navRule, /view-transition-name:\s*gala-nav\b/);
    const segments = [
      ...html.matchAll(/<ui-segmented-control\s[^>]*>([\s\S]*?)<\/ui-segmented-control>/g),
    ];
    assert.equal(segments.length, catalog ? 6 : 4);
    for (const [, group] of segments) {
      assert.equal((group.match(/<ui-segmented-control-indicator\b/g) ?? []).length, 1);
    }
    const copy = html.match(/<button\b[^>]*\sid="copy"[^>]*>[\s\S]*?<\/button>/)?.[0];
    assert.match(copy, /data-icon="copy"/);
    assert.match(copy, /data-icon="check"/);
    assert.match(copy, /<span\b[^>]*\sdata-copy-label\b[^>]*>\s*Copy SVG\b/);
    assert.match(copy, /<span\b(?![^>]*data-icon=)[^>]*aria-hidden="true"[^>]*>[\s\S]*?\bCopied\s*<\/span>/);
    assert.doesNotMatch(copy, /data-copied/);
  });

  test('Shared controls use SDK components and native export links in ' + file, () => {
    const count = (tag) => (html.match(new RegExp('<' + tag + '(?=[\\s>])', 'g')) ?? []).length;
    for (const tag of ['ui-textarea', 'ui-toast-region', 'ui-toast']) {
      assert.equal(count(tag), 1, tag);
    }
    for (const tag of [
      'ui-collapsible',
      'ui-color-picker',
      'ui-color-picker-input',
    ]) {
      assert.equal(count(tag), 2, tag);
    }
    assert.equal(count('ui-popover'), catalog ? 3 : 2);
    for (const tag of [
      'ui-slider',
      'ui-slider-value',
      'ui-slider-control',
      'ui-slider-track',
      'ui-slider-indicator',
      'ui-slider-thumb',
    ]) {
      assert.equal(count(tag), catalog ? 4 : 5, tag);
    }
    assert.match(html, /<ui-slider [^>]*id="stroke"[^>]*default-value="1.8"/);
    assert.match(html, /<ui-slider [^>]*id="opacity"[^>]*default-value="100"/);
    const format = html.match(
      /<ui-segmented-control [^>]*id="format"[^>]*>([\s\S]*?)<\/ui-segmented-control>/,
    );
    assert.match(format[0], /aria-labelledby="formatLabel"/);
    assert.match(format[0], /default-value="svg"/);
    assert.deepEqual(
      [...format[1].matchAll(/<ui-segmented-control-item [^>]*value="([^"]+)"/g)].map((m) => m[1]),
      ['svg', 'png', 'jsx', 'vue', 'astro', 'html'],
    );
    assert.equal(count('ui-field'), count('ui-field-label'));
    assert.equal(count('ui-tooltip'), catalog ? 14 : 10);
    assert.equal(count('ui-preferences'), 1);
    assert.equal(count('ui-select'), catalog ? 3 : 2);
    assert.equal(count('select'), 0);
    assert.match(
      html,
      /<ui-button[^>]*>\s*<button[^>]*id="resetIcon"[^>]*aria-label="Reset icon settings"/,
    );
    assert.equal((html.match(/id="resetIcon"/g) ?? []).length, 1);
    assert.ok(/<ui-button[^>]*>\s*<button[^>]*id="copy"/.test(html));
    assert.ok(/<a [^>]*id="download"[^>]*\bdownload\b/.test(html));
    assert.ok(/<ui-textarea>\s*<textarea [^>]*\breadonly\b/.test(html));
    assert.equal(count('ui-input'), catalog ? 2 : 1);
    for (const tag of ['ui-input-group', 'ui-input-clear']) assert.equal(count(tag), catalog ? 1 : 0, tag);
    assert.equal(/<ui-button[^>]*>\s*<button[^>]*id="reset"/.test(html), catalog);
  });

  test('PNG uses the individual preview without changing the global size presets in ' + file, () => {
    const [preview] = html.match(/<ui-dialog id="detail">[\s\S]*?<\/ui-dialog>/);
    assert.match(preview, /<button\b[^>]*id="downloadPng"[^>]*hidden[^>]*>[\s\S]*?Download PNG\s*<\/button>/);
    assert.match(preview, /id="pngHint"[^>]*hidden/);
    assert.match(preview, /id="exportError"[^>]*role="status"/);
    const options = (id) => {
      const [, menu] = html.match(new RegExp('<ui-select [^>]*id="' + id + '"[^>]*>([\\s\\S]*?)</ui-select>'));
      return [...menu.matchAll(/<ui-select-item [^>]*value="(\d+)"/g)].map(([, size]) => Number(size));
    };
    const defaults = [16, 20, 24, 32, 48, 64, 96];
    assert.deepEqual(options('global-size'), defaults);
    assert.deepEqual(options('size'), [...defaults, 128, 256, 512, 1024]);
  });

  test('Global and individual icon controls have separate IDs in ' + file, () => {
    const panel = html.match(
      /<ui-collapsible\b[^>]*id="customizer"[^>]*>([\s\S]*?)<\/ui-collapsible>/,
    );
    assert.ok(panel);
    assert.match(
      panel[1],
      /<ui-collapsible-trigger\b[^>]*>\s*<button[^>]*aria-label="Customize all icons"/,
    );
    assert.match(panel[1], /<ui-collapsible-panel[^>]*keep-mounted[^>]*hidden/);
    assert.match(panel[1], /id="resetGlobal"/);
    // A gallery tile's data-id (e.g. "opacity") is not an HTML id.
    const controlIds = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    for (const id of ['size', 'color', 'stroke', 'opacity']) {
      assert.ok(panel[1].includes(' id="global-' + id + '"'));
      for (const prefix of ['', 'global-']) {
        assert.equal(controlIds.filter((value) => value === prefix + id).length, 1, prefix + id);
      }
    }
  });

  test('Navigation and content share a centered page width in ' + file, () => {
    const containers = [...html.matchAll(/<(header|main)\b[^>]*>\s*<div class="([^"]+)"/g)];
    assert.deepEqual(containers.map((match) => match[1]), ['header', 'main']);
    for (const [, tag, classes] of containers) {
      const tokens = classes.split(/\s+/);
      for (const token of ['w-full', 'mx-auto', 'max-w-page']) {
        assert.ok(tokens.includes(token), `${dir} ${tag} should use ${token}`);
      }
    }
  });

  test('Only the catalog has sticky controls and a sidebar in ' + file, () => {
    const start = html.indexOf('id="catalogControls"');
    const end = html.indexOf('id="selectionBar"');
    if (!catalog) {
      assert.equal(start, -1);
      assert.equal(end, -1);
      assert.doesNotMatch(html, /<aside\b/);
      return;
    }
    assert.ok(start >= 0 && end > start);
    const controls = html.slice(start, end);
    assert.match(html.slice(0, start), /<header\b[\s\S]*<h1\b/);
    for (const id of [
      'search',
      'mainstyles',
      'customize',
      'browse',
      'favorites',
      'openCollections',
      'viewOptions',
    ])
      assert.ok(controls.includes(`id="${id}"`), id);
    assert.match(
      html.slice(end),
      /<aside\b[\s\S]*id="filters"[\s\S]*<\/aside>\s*<section id="results"/,
    );
  });

  test('Only Icons provides view options and a quick copy button for each exact SVG in ' + file, () => {
    const labels = [...html.matchAll(/aria-label="Copy SVG for ([\w-]+) \(([^)]+)\)"/g)];
    const names = { outline: 'Outline', solid: 'Solid', 'two-tone': 'Two-tone' };
    assert.deepEqual(labels.map(([, id, label]) => [id, label]),
      catalog ? cards.map(({ id, style }) => [id, names[style]]) : []);
    for (const id of ['viewOptions', 'view-sort', 'view-layout', 'view-density', 'quickStatus',
      'quick-copy-icon', 'quick-check-icon', 'quickFallback', 'quickSource', 'quickCopyTip']) {
      assert.equal(html.includes(`id="${id}"`), catalog, id);
    }
    if (!catalog) return;
    assert.match(html, /<template id="tile-template">[\s\S]*?class="quick-copy"[\s\S]*?<\/template>/);
    assert.match(html, /<ui-tooltip id="quickCopyTip"[^>]*>\s*<ui-tooltip-content\b[^>]*>\s*Copy SVG\s*<\/ui-tooltip-content>/);
    const triggers = [...html.matchAll(/<ui-tooltip-trigger for="quickCopyTip">\s*<button\b[^>]*class="quick-copy"[^>]*>/g)];
    assert.equal(triggers.length, cards.length + 1, 'Initial cards and the lazy template share one tooltip');
    for (const [trigger] of triggers) assert.doesNotMatch(trigger, /\btitle=/);
    for (const code of ['copy', 'check']) {
      assert.equal(html.split(`<use href="#quick-${code}-icon"`).length - 1, cards.length + 1);
    }
    for (const [key, values] of [
      ['layout', ['grid', 'list']],
      ['density', ['compact', 'default', 'spacious']],
      ['sort', ['default', 'asc', 'desc']],
    ]) {
      const group = html.split(`id="view-${key}"`)[1].split('</ui-segmented-control>')[0];
      assert.ok(group.includes(`aria-labelledby="view-${key}-label"`));
      assert.ok(group.includes(`default-value="${key === 'layout' ? 'grid' : 'default'}"`));
      assert.deepEqual([...group.matchAll(/<ui-segmented-control-item\b[^>]* value="([^"]+)"/g)]
        .map(([, value]) => value), values);
    }
  });

  test('Library controls are available in ' + file, () => {
    for (const id of [
      'previewFavorite',
      'collections',
      'collectionName',
      'newCollection',
      'collectionError',
    ]) {
      assert.ok(html.includes(`id="${id}"`), id);
    }
    const labels = [...html.matchAll(/aria-label="Favorite ([a-z0-9-]+)"/g)].map((m) => m[1]);
    assert.deepEqual(
      labels,
      cards.map((item) => item.id),
    );
    for (const id of [
      'favorites',
      'openCollections',
      'selectionMode',
      'selectionBar',
      'selectAll',
      'saveSelection',
      'exportSelection',
    ]) {
      assert.equal(html.includes(`id="${id}"`), catalog, id);
    }
  });
}

function checkOfflinePage(page) {
  const html = readFileSync(page, 'utf8');
  assert.match(html, /id="resetIcon"/);
  assert.doesNotMatch(html, /<script[^>]+\bsrc=|<link[^>]+rel="stylesheet"/i);
  assert.match(html, /<script type="module">[\s\S]+<\/script>/);
  assert.doesNotMatch(html, /\bimport\s*\(|\bfrom\s*["'`][./]/);
  assert.match(html, /data:font\/woff2;base64,/);
  const links = [...html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)].map((m) => m[1]);
  // Only the repository link leaves the offline gallery. All other files must be local.
  assert.equal(links.filter((href) => href === repository).length, 1);
  for (const href of links.filter((x) => !x.startsWith('#'))) {
    if (href === repository) continue;
    assert.doesNotMatch(href, /^(\/|\w+:)/);
    assert.ok(statSync(resolve(dirname(page), href.split(/[?#]/)[0])).isFile());
  }
}

test('Both offline pages have portable links and embedded assets', () => {
  checkOfflinePage(resolve('offline', 'index.html'));
  checkOfflinePage(resolve('offline', 'icons', 'index.html'));
  assert.deepEqual(
    readFileSync('offline/galaicons-svg.zip'),
    readFileSync('dist/galaicons-svg.zip'),
  );
});

test('Only featured cards wait for visibility, and only if motion is available', () => {
  const html = readFileSync('dist/index.html', 'utf8');
  const reveal = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)]
    .find(([, code]) => code.includes('IntersectionObserver'))?.[1];
  assert.ok(reveal);
  for (const motion of [true, false]) {
    const observed = [];
    class Observer {
      observe(card) { observed.push(card); }
    }
    const cards = featured.map(() => ({
      setAttribute(key) { this[key] = true; },
    }));
    runInNewContext(reveal, {
      window: { IntersectionObserver: Observer },
      IntersectionObserver: Observer,
      document: {
        querySelectorAll(selector) {
          assert.match(selector, /\[data-pick\]/);
          return cards;
        },
      },
      matchMedia: (query) => ({ matches: query.includes('no-preference') === motion }),
    });
    assert.equal(observed.length, motion ? cards.length : 0);
    assert.ok(cards.every((card) => Boolean(card['data-waiting']) === motion));
  }
  runInNewContext(reveal, { window: {} });
});

test('Offline and hosted pages include the same component and stylesheet licenses', () => {
  for (const id of ['ui-sdk', 'tailwindcss']) {
    const path = 'licenses/LICENSE-' + id + '.txt';
    assert.deepEqual(readFileSync('offline/' + path), readFileSync('dist/' + path));
    assert.deepEqual(readFileSync('dist/' + path), readFileSync('public/' + path));
  }
});
