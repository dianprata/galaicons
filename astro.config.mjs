import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

export default defineConfig({
  site: 'https://galaicons.dev',
  output: 'static',
  // Accept /catalog as well as /catalog/ in development. Both use catalog/index.html.
  trailingSlash: 'ignore',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  integrations: [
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
            const page = new URL(pathname + 'index.html', dir);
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
