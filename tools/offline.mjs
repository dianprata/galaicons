// Bundle the gallery and individual icon pages for use without a server.
import { mkdirSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { posix as path } from 'node:path';
import { build } from 'rolldown';
import { fileURLToPath } from 'node:url';
import { names } from '../src/index.mjs';

const dist = new URL('../dist/', import.meta.url);
const out = new URL('../offline/', import.meta.url);
const gallery = ['index.html', 'catalog/index.html'];
const pages = new Set([...gallery, ...names.map((id) => 'icons/' + id + '/index.html')]);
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

// The two gallery pages stay self-contained. Share the detail assets rather
// than embedding the entire app and fonts in every icon page.
const scripts = new Map();
const shared = new Map();
function share(url, data) {
  const file = 'assets/detail-' + (shared.size + 1) + path.extname(url.pathname);
  shared.set(url.href, file);
  files.set(file, data);
  return file;
}

// Browsers can block module requests on file://. Inline modules are fine,
// but an external script must be a classic script with no imports or exports.
async function bundleScript(src, page, detail) {
  const entry = resource(src, page);
  if ((detail ? shared : scripts).has(entry.href)) return;
  const { output } = await build({
    input: fileURLToPath(entry),
    platform: 'browser',
    write: false,
    // A classic script needs Vite's URL fallback for the bundled sheet helper.
    transform: detail
      ? { define: { 'import.meta.resolve': 'undefined', 'import.meta.url': 'document.baseURI' } }
      : undefined,
    preserveEntrySignatures: detail ? false : undefined,
    output: { format: detail ? 'iife' : 'es', codeSplitting: false, minify: true },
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
  if (detail) share(entry, chunk.code);
  else scripts.set(entry.href, chunk.code);
}

function portable(html, page, detail) {
  const relative = (target) => path.relative(path.dirname(page), target);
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
      if (src && detail) {
        const file = shared.get(resource(src, page).href);
        return '<script defer src="' + relative(file) + '"></script>';
      }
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
        if (detail) {
          const file = shared.get(url.href) ?? share(url, stylesheet(readFileSync(url, 'utf8'), url));
          return '<link rel="stylesheet" href="' + relative(file) + '">';
        }
        return '<style>' + stylesheet(readFileSync(url, 'utf8'), url) + '</style>';
      }
    }
    return tag.replace(/\s(data-icon-base|(?:data-)?(?:href|url|src|action))=["'](\/[^"']*)["']/gi, (_, key, ref) => {
      if (key === 'data-icon-base') return ' data-offline data-icon-base="' + relative('icons') + '/"';
      const { pathname, search, hash } = resource(ref, page);
      // file:// does not resolve directory links to index.html.
      let target = pathname.slice(dist.pathname.length);
      if (!path.extname(target)) target = path.join(target, 'index.html');
      if (detail && types[path.extname(target)] && !files.has(target))
        files.set(target, readFileSync(new URL(target, dist)));
      const href =
        pages.has(target) || files.has(target)
          ? relative(target) + search + hash
          : embed(ref, page);
      return ' ' + key + '="' + href + '"';
    });
  });
}

function write(file, data) {
  const url = new URL(file, out);
  mkdirSync(new URL('.', url), { recursive: true });
  writeFileSync(url, data);
}

for (const file of readdirSync(dist, { recursive: true })) {
  const url = new URL(file, dist);
  if (/(?:OFL|LICEN[CS]E|COPYRIGHT)[^/]*$/i.test(file) && statSync(url).isFile())
    files.set(file, readFileSync(url));
}
for (const page of pages) {
  const detail = !gallery.includes(page);
  const html = readFileSync(new URL(page, dist), 'utf8');
  for (const [, src] of html.matchAll(/<script\b[^>]*?\ssrc=["']([^"']+)["']/gi)) {
    await bundleScript(src, page, detail);
  }
  write(page, portable(html, page, detail));
}
for (const [file, data] of files) write(file, data);
console.log('Offline gallery ready:', gallery.join(', '), 'and', names.length, 'icon pages');
