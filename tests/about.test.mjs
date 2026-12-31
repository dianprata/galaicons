import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { categories, getIcon, icons, styles } from '../src/index.mjs';
import { searchCatalog, searchSuggestions } from '../src/lib/catalog.mjs';

function radioChoices(html, name, values) {
  const inputs = [...html.matchAll(/<input\b[^>]*type="radio"[^>]*>/g)]
    .map(([tag]) => tag).filter((tag) => tag.includes(`name="${name}"`));
  assert.deepEqual(inputs.map((tag) => tag.match(/value="([^"]+)"/)?.[1]), values);
  assert.deepEqual(inputs.filter((tag) => /\schecked\b/.test(tag)), [inputs[0]]);
}

for (const root of ['dist', 'offline']) {
  const html = readFileSync(`${root}/about/index.html`, 'utf8');

  test(`About pairs the interactive mascot with an on-demand video in ${root}`, () => {
    const media = root === 'dist' ? '/media/' : '../media/';
    const banner = html.match(/<section\b[^>]*aria-labelledby="title"[\s\S]*?<\/section>/)?.[0];
    assert.ok(banner?.includes(`${(icons.length * styles.length).toLocaleString('en-US')} free SVG icons`));
    assert.match(banner, /class="mascot-eyes"/);
    assert.match(banner, /class="mascot-laugh"/);
    assert.match(banner, /<button\b[^>]*aria-label="Make the mascot laugh"/);
    const link = banner.match(/<a\b[^>]*id="watchVideo"[^>]*>[\s\S]*?<\/a>/)?.[0];
    assert.ok(link?.includes(`href="${media}galaicons.mp4"`));
    assert.ok(link.includes(`src="${media}galaicons-cover.webp"`));
    assert.match(link, /aria-controls="aboutVideo"/);
    const dialog = html.match(/<dialog\b[^>]*id="aboutVideo"[\s\S]*?<\/dialog>/)?.[0];
    assert.ok(dialog?.includes('aria-label="Close video"'));
    const video = dialog.match(/<video\b[^>]*>[\s\S]*?<\/video>/)?.[0];
    assert.ok(video?.includes(`poster="${media}galaicons-cover.webp"`));
    assert.match(video, /\scontrols\b/);
    assert.match(video, /\splaysinline\b/);
    assert.match(video, /preload="none"/);
    assert.doesNotMatch(video, /\s(?:src=|autoplay\b)|<source\b/);
    assert.doesNotMatch(html, /<link\b[^>]*galaicons\.mp4/);
  });

  test(`About describes the current collection and links bilingual examples to matching designs in ${root}`, () => {
    assert.ok(html.includes('<title>About · galaicons</title>'));
    assert.ok(html.includes(`${icons.length.toLocaleString('en-US')} icon designs`));
    const total = (icons.length * styles.length).toLocaleString('en-US');
    assert.ok(html.includes(`${total} SVGs across ${Object.keys(categories).length} categories`));

    const examples = html.match(/<nav\b[^>]*aria-label="Icon examples"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(examples);
    const links = [...examples.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)];
    assert.ok(links.length > 0);
    for (const [, href, content] of links) {
      const id = content.match(/data-icon="([^"]+)"/)?.[1];
      assert.ok(id && content.includes(getIcon(id)), href);
      assert.equal(href, root === 'dist' ? `/icons/${id}/` : `../icons/${id}/index.html`);
      const terms = [...content.matchAll(/<span\b[^>]*>([^<]+)<\/span>/g)].map(([, term]) => term.trim()).filter(Boolean);
      assert.equal(terms.length, 2, href);
      for (const term of terms) {
        assert.equal(searchCatalog(term).items[0]?.id, id, term);
        assert.equal(searchSuggestions(term).items[0]?.id, id, term);
      }
    }
  });

  test(`The Gala Smile highlights an actual curve on each linked outline in ${root}`, () => {
    const examples = ['chat', 'coffee', 'camera'];
    radioChoices(html, 'smile', examples);
    for (const name of examples) {
      const drawing = html.split(`data-smile="${name}"`)[1]?.split('</div>')[0] ?? '';
      const outline = getIcon(name, 'outline');
      assert.ok(drawing.includes(outline), name);
      const arc = drawing.match(/<path\b[^>]*\sd="M([^"]+Q[^"]+)"[^>]*pathLength="1"/i)?.[1];
      assert.ok(arc && outline.includes(arc), name + ' highlight still follows its original path');
      const link = root === 'dist' ? `/icons/${name}/` : `../icons/${name}/index.html`;
      assert.ok(html.includes(`href="${link}"`), link);
    }
  });

  test(`The 24 × 24 construction grid and style controls use the published camera SVGs in ${root}`, () => {
    radioChoices(html, 'camera-style', styles);
    assert.match(html, /<input\b[^>]*type="checkbox"[^>]*name="show-grid"[^>]*\schecked\b/);
    assert.match(html, /<svg\b[^>]*viewBox="0 0 24 24"[^>]*>\s*<defs[^>]*>\s*<pattern\b[^>]*width="1" height="1"/);
    for (const variant of styles) {
      const drawing = html.split(`data-camera="${variant}"`)[1]?.split('</div>')[0] ?? '';
      assert.ok(drawing.includes(getIcon('camera', variant)), variant);
    }
  });
}
