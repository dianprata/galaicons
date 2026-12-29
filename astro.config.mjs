import { defineConfig } from 'astro/config';
import { categories, icons } from './src/index.mjs';
import tailwindcss from '@tailwindcss/vite';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';

// Use a fresh path once so browsers bypass any year-long 404s cached under /_astro/.
const assets = '_assets';

function writeCacheHeaders(dir) {
  // Cloudflare matches paths even on 404s. Detach the no-store fallback only
  // for files present in this deployment, so a missing chunk can be retried.
  const defaults = readFileSync(new URL('./public/_headers', import.meta.url), 'utf8');
  const rules = [defaults.trimEnd()];
  function addFiles(folder, pattern, policy) {
    const files = readdirSync(new URL(folder + '/', dir), { withFileTypes: true })
      .filter(file => file.isFile() && pattern.test(file.name))
      .map(file => file.name).sort();
    for (const name of files) {
      rules.push('/' + folder + '/' + name + '\n  ! Cache-Control\n  Cache-Control: ' + policy);
    }
  }
  addFiles(assets, /^[\w.-]+\.[\w-]{8}\.(js|css|svg)$/, 'public, max-age=31536000, immutable');
  addFiles('fonts', /^[\w-]+\.woff2$/, 'public, max-age=604800');
  const headers = rules.join('\n\n') + '\n';
  if (headers.match(/^\/\S+/gm).length > 100) throw new Error('Cloudflare allows at most 100 header rules');
  writeFileSync(new URL('_headers', dir), headers);
}

// Preload only static dependencies of the entry actually rendered by Astro.
// Dynamic imports (search artwork, ZIP export and sheets) stay on demand.
const imports = new Map();
const pageModules = {
  name: 'page-modules',
  enforce: 'post',
  configEnvironment(name) {
    // Portable pages already inline dynamic modules and cannot resolve hosted asset URLs.
    if (name === 'client') return { build: { modulePreload: { resolveDependencies: () => [] } } };
  },
  generateBundle(_, bundle) {
    for (const chunk of Object.values(bundle)) {
      if (chunk.type === 'chunk') imports.set(chunk.fileName, chunk.imports);
    }
  },
};

function preloadModules(html) {
  const modules = new Set();
  function visit(file) {
    if (modules.has(file)) return;
    modules.add(file);
    for (const dependency of imports.get(file) ?? []) visit(dependency);
  }
  for (const [, entry] of html.matchAll(/<script type="module" src="\/([^"]+)"/g)) visit(entry);
  const links = [...modules].map((file) => `<link rel="modulepreload" href="/${file}">`).join('');
  return links ? html.replace('</head>', links + '</head>') : html;
}

export default defineConfig({
  site: 'https://galaicons.dev',
  output: 'static',
  // Accept /icons and /icons/ in development. Both use icons/index.html.
  trailingSlash: 'ignore',
  build: { assets, format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  integrations: [
    {
      name: 'local-redirects',
      hooks: {
        'astro:server:setup'({ server }) {
          // Mirror Cloudflare's exact 301 rules in the dev server, including search parameters.
          const rules = readFileSync(new URL('./public/_redirects', import.meta.url), 'utf8');
          const redirects = new Map();
          for (const [, from, to] of rules.matchAll(/^(\/\S*)[ \t]+(\/\S*)[ \t]+301\r?$/gm)) {
            redirects.set(from, to);
          }
          server.middlewares.use((req, res, next) => {
            const [pathname] = req.url.split('?', 1);
            const to = redirects.get(pathname);
            if (!to) return next();
            res.writeHead(301, { Location: to + req.url.slice(pathname.length) });
            res.end();
          });
        },
      },
    },
    {
      name: 'preload-page-modules',
      hooks: {
        'astro:build:done'({ dir, pages }) {
          for (const { pathname } of pages) {
            if (pathname === '500/') continue;
            const page = new URL(pathname === '404/' ? '404.html' : pathname + 'index.html', dir);
            const html = readFileSync(page, 'utf8');
            const result = preloadModules(html);
            if (result !== html) writeFileSync(page, result);
          }
        },
      },
    },
    {
      name: 'cloudflare-asset-headers',
      hooks: {
        'astro:build:done'({ dir }) {
          writeCacheHeaders(dir);
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss(), pageModules],
    // Build this once from the same ordered source, without SVG paths or runtime requests.
    define: {
      __GALAICONS_SEARCH__: JSON.stringify({
        categories,
        items: icons.map(({ id, group, keywords }) => ({ id, group, keywords })),
      }),
    },
    build: {
      rolldownOptions: {
        output: {
          // Keep icon data cached across changes to the gallery controls.
          codeSplitting: {
            groups: [{ name: 'icons', test: /[\\/]src[\\/](sets[\\/](?!categories\.mjs$)|draw\.mjs$)/ }],
          },
        },
      },
    },
  },
});
