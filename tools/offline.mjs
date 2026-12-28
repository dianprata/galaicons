// Bundle the home page and catalog for use without a server. Run after "astro build".
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { posix as path } from 'node:path';
import { build } from 'rolldown';
import { fileURLToPath } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
const out = new URL('../offline/', import.meta.url);
const pages = ['index.html', 'catalog/index.html'];
const archive = 'galaicons-svg.zip';
const files = new Map([[archive, readFileSync(new URL(archive, dist))]]);
const types = {
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.jpg': 'image/jpeg',
};

// Resolve references against the original HTML/CSS/JS file, never the working directory.
function resource(ref, from) {
  if (ref.startsWith('//')) throw new Error('Non-local resource: ' + ref);
  const url = ref.startsWith('/') ? new URL('.' + ref, dist) : new URL(ref, new URL(from, dist));
  if (!url.href.startsWith(dist.href)) throw new Error('Non-local resource: ' + ref);
  return url;
}
function embed(ref, from) {
  if (/^(data:|#)/.test(ref)) return ref;
  const url = resource(ref, from);
  const type = types[path.extname(url.pathname)];
  if (!type) throw new Error('Unsupported asset: ' + ref);
  return 'data:' + type + ';base64,' + readFileSync(url, 'base64') + url.hash;
}
function stylesheet(css, from) {
  if (/@import\b/i.test(css)) throw new Error('Expected bundled styles: ' + from);
  return css.replace(/url\(\s*(["']?)([^"')]+?)\1\s*\)/gi, (match, _, ref) =>
    /^(data:|#)/.test(ref) ? match : 'url("' + embed(ref, from) + '")',
  );
}

// Browsers can block module requests on file://. Bundle lazy and shared chunks
// together, including cycles between the UI SDK entry and its dialog helpers.
const scripts = new Map();
async function bundleScript(src, page) {
  const entry = resource(src, page);
  if (scripts.has(entry.href)) return;
  const { output } = await build({
    input: fileURLToPath(entry),
    platform: 'browser',
    write: false,
    output: { format: 'es', codeSplitting: false, minify: true },
  });
  const [chunk] = output;
  if (
    output.length !== 1 ||
    chunk.type !== 'chunk' ||
    chunk.imports.length ||
    chunk.dynamicImports.length
  ) {
    throw new Error('Expected a self-contained script for ' + src);
  }
  scripts.set(entry.href, chunk.code);
}

function portable(html, page) {
  if (page === 'catalog/index.html') {
    // file:// may block external SVG references. Inline the sprite once in
    // noscript, then resolve its uses locally instead of embedding it per tile.
    const sprite = readFileSync(new URL('catalog/sprite.svg', dist), 'utf8');
    html = html
      .replace(/<noscript\b[^>]*\bdata-static-tiles\b[^>]*>/, (tag) => tag + sprite)
      .replaceAll('href="/catalog/sprite.svg#', 'href="#');
  }
  const tags = /<script\b([^>]*)>([\s\S]*?)<\/script>|<style\b[^>]*>([\s\S]*?)<\/style>|<[a-z][^>]*>/gi;
  return html.replace(tags, (tag, attrs, js, css) => {
    if (attrs !== undefined) {
      const src = attrs.match(/\ssrc=["']([^"']+)["']/i)?.[1];
      const script = src ? scripts.get(resource(src, page).href) : js;
      if (script === undefined) throw new Error('Missing embedded script: ' + src);
      const body = script.replace(/<\/script/gi, '<\\/script');
      return '<script' + attrs.replace(/\ssrc=["'][^"']+["']/i, '') + '>' + body + '</script>';
    }
    if (css !== undefined) return '<style>' + stylesheet(css, page) + '</style>';
    if (/^<link\b/i.test(tag)) {
      if (/\brel=["'](?:preload|modulepreload|prefetch)["']/i.test(tag)) return '';
      if (/\brel=["']stylesheet["']/i.test(tag)) {
        const url = resource(tag.match(/\bhref=["']([^"']+)["']/i)[1], page);
        return '<style>' + stylesheet(readFileSync(url, 'utf8'), url) + '</style>';
      }
    }
    return tag.replace(/\s((?:data-)?(?:href|url|src|action))=["'](\/[^"']*)["']/gi, (_, key, ref) => {
      const { pathname, search, hash } = resource(ref, page);
      // file:// does not resolve directory links to index.html.
      let target = pathname.slice(dist.pathname.length);
      if (!path.extname(target)) target = path.join(target, 'index.html');
      const href =
        pages.includes(target) || files.has(target)
          ? path.relative(path.dirname(page), target) + search + hash
          : embed(ref, page);
      return ' ' + key + '="' + href + '"';
    });
  });
}

for (const file of readdirSync(dist, { recursive: true })) {
  const url = new URL(file, dist);
  if (/(?:OFL|LICEN[CS]E|COPYRIGHT)[^/]*$/i.test(file) && statSync(url).isFile())
    files.set(file, readFileSync(url));
}
for (const page of pages) {
  const html = readFileSync(new URL(page, dist), 'utf8');
  for (const [, src] of html.matchAll(/<script\b[^>]*?\ssrc=["']([^"']+)["']/gi)) {
    await bundleScript(src, page);
  }
  files.set(page, portable(html, page));
}
for (const [file, data] of files) {
  const url = new URL(file, out);
  mkdirSync(new URL('.', url), { recursive: true });
  writeFileSync(url, data);
}
console.log('Offline gallery ready:', pages.map((page) => 'offline/' + page).join(', '));
