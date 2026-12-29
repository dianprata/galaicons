import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

export default defineConfig({
  site: 'https://galaicons.dev',
  output: 'static',
  // Accept /icons and /icons/ in development. Both use icons/index.html.
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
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
      name: 'preload-icon-data',
      hooks: {
        'astro:build:done'({ dir, pages }) {
          // Discover the hashed data module alongside the entry, without a second round trip.
          const icons = readdirSync(new URL('_astro/', dir)).find((name) =>
            /^icons\.[\w-]+\.js$/.test(name),
          );
          if (!icons) return;
          const preload = `<link rel="modulepreload" href="/_astro/${icons}">`;
          for (const { pathname } of pages) {
            // Astro emits the error document at the root even in directory mode.
            const page = new URL(pathname === '404/' ? '404.html' : pathname + 'index.html', dir);
            const html = readFileSync(page, 'utf8');
            if (!html.includes(preload)) {
              writeFileSync(page, html.replace('</head>', preload + '</head>'));
            }
          }
        },
      },
    },
  ],
  vite: {
    plugins: [tailwindcss()],
    build: {
      rolldownOptions: {
        output: {
          // Keep icon data cached across changes to the gallery controls.
          codeSplitting: {
            groups: [{ name: 'icons', test: /[\\/]src[\\/](sets[\\/]|draw\.mjs$)/ }],
          },
        },
      },
    },
  },
});
