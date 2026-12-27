import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';

export default defineConfig({
  site: 'https://galaicons.dev',
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'never' },
  devToolbar: { enabled: false },
  integrations: [
    {
      name: 'preload-icon-data',
      hooks: {
        'astro:build:done'({ dir }) {
          // Discover the hashed data module alongside the entry, without a second round trip.
          const icons = readdirSync(new URL('_astro/', dir)).find((name) =>
            /^icons\.[\w-]+\.js$/.test(name),
          );
          if (!icons) return;
          const page = new URL('index.html', dir);
          const preload = `<link rel="modulepreload" href="/_astro/${icons}">`;
          writeFileSync(page, readFileSync(page, 'utf8').replace('</head>', preload + '</head>'));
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
