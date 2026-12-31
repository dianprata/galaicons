# galaicons

[v0.18.0](CHANGELOG.md) · 2,000 icons · 33 categories · 6,000 SVGs

<img src="src/assets/hero.svg" width="176" align="right" alt="">

Every galaicons design comes in **Outline**, **Solid**, and **Two-tone**. Search in English or Indonesian, then adjust the size and color in your browser. Download an SVG or transparent PNG, or copy code for React, Vue, Astro, or HTML.

[Browse icons](https://galaicons.dev/icons/) · [Guide](https://galaicons.dev/guide/) · [Changelog](https://galaicons.dev/changelog/) · [License](https://galaicons.dev/license/) · [About](https://galaicons.dev/about/)

[Quick start](#quick-start) · [Use an icon](#use-an-icon) · [Gallery](#gallery) · [Versioning](#versioning) · [Add icons](#add-icons) · [Licenses](#licenses)

You can use the icons in personal and commercial products without visible credit. The [icon license](icons/LICENSE.txt) prohibits selling them as an icon pack.

## Quick start

Use Node.js 22.23.4 or later and npm 9.6.5 or later. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Open the URL Astro prints. The home page at `/` features 16 designs. Go to `/icons/` for the full collection or `/icons/#search` to focus the search field.

**Just need the SVGs?** Get the [complete ZIP](galaicons-svg.zip) or pick a file from [Outline](icons/outline/), [Solid](icons/solid/), or [Two-tone](icons/two-tone/). You can use the files without running Astro.

### Build and preview

```sh
npm run verify
npm run preview
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Regenerates the SVGs and starts Astro in development mode. |
| `npm run build:icons` | Regenerates all three icon folders and the SVG archive. Run this after editing artwork while the dev server is running. |
| `npm run check` | Checks the version records and runs Astro diagnostics. |
| `npm run build` | Generates the icons, static site, and offline gallery. |
| `npm test` | Tests the library, search, exports, and generated pages. Build first so the tests read current files. |
| `npm run verify` | Runs the checks, build, and tests in that order. |
| `npm run preview` | Serves the current static build locally. |

### Build outputs

- **Static site** · Serve the contents of `dist/` at the domain root. The host only needs to serve files.
- **Offline gallery** · Open `offline/index.html` or `offline/icons/index.html` directly in a browser. Keep the entire `offline/` folder together so the icon, category, and reference pages, downloads, and licenses work without a server.
- **SVG archive** · `galaicons-svg.zip` contains the SVG files grouped by style and the icon license. The gallery is distributed separately.

### Production deployment

Cloudflare Workers Builds watches the `main` branch of [dianprata/galaicons](https://github.com/dianprata/galaicons). Each push runs `npm run verify`. If the checks pass, `npx wrangler deploy` publishes only `dist/` to [galaicons.dev](https://galaicons.dev/) using [wrangler.jsonc](wrangler.jsonc). Other branches do not trigger deployments.

## Use an icon

### SVG file

Copy [chat-pin.svg](icons/outline/chat-pin.svg) to your site's assets folder. Use an empty `alt` when the adjacent text already names the action.

```html
<button type="button">
  <img src="/assets/chat-pin.svg" width="24" height="24" alt="">
  Pin message
</button>
```

For an icon-only button, give the button an accessible name. Inline SVGs can inherit text color through `currentColor`. For an external image, pick a specific color before downloading.

### JavaScript

Import the local ES module from a file in the project root. `getIcon()` returns an SVG string. Use `names` and `styles` to discover valid inputs.

```js
import { getIcon, names, styles } from './src/index.mjs';

const svg = getIcon('chat-pin', 'two-tone', {
  size: 32,
  color: '#00734f',
  strokeWidth: 2.1,
  opacity: 0.8,
});

console.log(names.length, styles, svg);
```

| Argument | Default | Accepted values |
| --- | --- | --- |
| `id` | Required | An exact icon ID such as `chat-pin` or `map-layers` |
| `style` | `'outline'` | `'outline'`, `'solid'`, `'two-tone'` |
| `options.size` | `24` | Integer from 1 through 4,096 px |
| `options.color` | `'currentColor'` | `currentColor`, `#RGB`, or `#RRGGBB` |
| `options.strokeWidth` | `1.8` | 0.5 to 3 on the 24 × 24 grid. Applies to lines in Outline and Two-tone. Filled shapes are unaffected. |
| `options.opacity` | `1` | 0 to 1 for the entire icon, preserving Two-tone shading |

Unknown IDs, unsupported styles, and out-of-range option values throw a `RangeError`.

## Gallery

### Browse by category or design

The catalog opens in **All types**, with all three styles of each design side by side. Choose a single style to show one result per design. If you choose a style under **Featured icons** on the home page, **Browse icons** and **View all** open the catalog in that style.

Use **Playground** on the home page to try six icons in different styles, colors and sizes. Copy or download the resulting SVG without changing your catalog settings.

Open the category list in the [catalog](https://galaicons.dev/icons/) banner. For example, [Security](https://galaicons.dev/categories/security/) groups `passkey`, `security-key`, `two-factor`, and `recovery-codes` together. Choose a design to compare styles and see related icons.

From the catalog grid, open a preview and choose **View details**. The [icon page](https://galaicons.dev/icons/camera/) opens in a new tab so your search and preview settings stay in place. **Copy link** shares the public URL of the design, even from the offline gallery. Choose a style on the detail page to customize it.

### Smart Search

Search ranks exact names and their variants first. You can use English or Indonesian, mix languages (`pengguna invite` for `user-plus`), or make a typo (`camra` for `camera`).

| English search | Indonesian search | Icon ID | SVG files |
| --- | --- | --- | --- |
| Pin message | Sematkan pesan | `chat-pin` | [Outline](icons/outline/chat-pin.svg) · [Solid](icons/solid/chat-pin.svg) · [Two-tone](icons/two-tone/chat-pin.svg) |
| AI agent | Agen AI | `ai-agent` | [Outline](icons/outline/ai-agent.svg) · [Solid](icons/solid/ai-agent.svg) · [Two-tone](icons/two-tone/ai-agent.svg) |
| Map layers | Lapisan peta | `map-layers` | [Outline](icons/outline/map-layers.svg) · [Solid](icons/solid/map-layers.svg) · [Two-tone](icons/two-tone/map-layers.svg) |
| Gamepad | Stik gim | `gamepad` | [Outline](icons/outline/gamepad.svg) · [Solid](icons/solid/gamepad.svg) · [Two-tone](icons/two-tone/gamepad.svg) |

The search dialog previews each design in all three styles. In the catalog, search covers every category, even from Favorites or a collection. Your style stays active. Clear the query to return to the previous filter. Cards load as you scroll, and **Select all** includes every matching result.

| Shortcut | Action |
| --- | --- |
| `⌘ K` on macOS or `Ctrl K` on Windows and Linux | Open icon search from any page, just like the magnifying glass in the header. |
| `↑` or `↓` in the search dialog | Highlight a design. Press `Enter` to open its page or choose **View all results** to search the catalog. |
| `Enter` in the catalog search field | Open the first result or toggle it in selection mode. |
| `Esc` | Close search, close the active preview, or exit selection mode. |

The site follows your device’s theme until you choose one. Use the moon or sun in the header to switch between dark and light mode. The browser remembers your choice. Exported files keep the chosen icon colors. Motion follows the device's reduced-motion setting. Search, keyboard navigation, and slider changes take effect immediately.

### Customize and export

Open **Guide** in the header for export instructions and examples for React, Vue, and Astro.

**Customize** sets defaults for the grid, favorites, collections, new previews, and ZIP exports. The size presets are 16, 20, 24, 32, 48, 64, and 96 px. The grid scales previews to fit. Exports use the selected size.

- **Auto** follows the interface color in the grid, preserves `currentColor` in ZIPs, and starts individual previews at `#172B26`.
- **Reset** in the global panel restores 24 px, Auto, a 1.8 stroke width, and 100% opacity. The current style stays selected.
- **Reset** inside a preview restores the global settings and the style you opened. The chosen format stays selected. Opening a different icon starts fresh.

| To get | Choose |
| --- | --- |
| Code for one icon | Pick SVG, JSX (React), Vue, Astro, or HTML, then use the matching copy button. Use **Show code** for manual copying if clipboard access is blocked. |
| One customized SVG | **Download SVG** in the preview with any code format selected. |
| A transparent PNG | Choose **PNG** and select a size from 16 to 1024 px. Use **Copy as PNG** to paste the image into another app or **Download PNG** to save it. |
| A set in one or more styles | **Select** → pick icons → **Export ZIP**. Current global settings apply. Mixed selections use one folder per style. |
| All three styles | **Download all**. Reset global settings first for the original collection. |

### Favorites and collections

Favorites and collections keep all three styles of each design. Use the heart on a card or preview to save a favorite. Use the folder button in a preview to add or remove an icon. Open **Collections** to browse, rename, or delete a collection. Deleting one leaves favorites and other collections intact.

Selections persist across searches and filters, including picks outside the current results. **Select all** adds all matching icons. **Save to collection** stores the selection. **Clear** empties it and **Done** exits selection mode. To export just one collection, clear the selection, open the collection, and choose **Select all** → **Export ZIP**.

The browser stores favorites, collections, theme, and global settings locally. No account is required. Clearing site data removes saved preferences. If storage is blocked, changes may last only for the current page. Browsers can isolate files opened from disk. Use the same local server address to keep access to your saved library.

## Versioning

The gallery and icon library share one [semantic version](package.json). Read it with `npm pkg get version`. See [CHANGELOG.md](CHANGELOG.md) for the release history.

**Each local commit with changes advances the version once.** During beta, `0.1.0-beta.2` becomes `0.1.0-beta.3`. After beta, the default is a patch release. Pushing the same commit again keeps its version.

1. Add release notes under **Unreleased** in the changelog. Include migration instructions for breaking changes.
2. Stage your changes with `git add`, then run `git commit` without file paths. The [commit hook](tools/commit-version.mjs) includes the version, lockfile, README summary and dated changelog entry in that commit.
3. Run `npm run verify` and push the commit. Cloudflare deploys the version recorded on `main`.

`npm ci` enables [Git hooks](.githooks/) in a local clone unless you already have custom hooks. Run `npm run prepare` to enable them in an existing checkout. To keep custom hooks, call `.githooks/pre-commit` from your own pre-commit and pre-merge-commit scripts. GitHub web edits and clones without the hooks skip the automatic increment.

For a specific release, run one command below **before** committing. Stage `package.json`, `package-lock.json`, `README.md` and `CHANGELOG.md` together. The hook validates the new version and keeps it. If any of those files have unstaged changes, the hook stops so you can stage or stash them.

| Command | Use it for | Example |
| --- | --- | --- |
| `npm run version:beta` | Continue the current beta series | `0.1.0-beta.1` → `0.1.0-beta.2` |
| `npm run version:patch` | Finish a beta series | `0.1.0-beta.2` → `0.1.0` |
| `npm run version:patch` | Fix a released version | `0.1.0` → `0.1.1` |
| `npm run version:minor` | Add icons or compatible features after beta | `0.1.0` → `0.2.0` |
| `npm run version:major` | Declare the first stable API or introduce a later breaking change | `0.2.0` → `1.0.0` |

The version commands update the same four files without creating commits or tags.

The next build embeds the version in the `galaicons-version` meta tag on every hosted and offline page. Click the version badge in the header to see the changelog. It reads dated releases from [CHANGELOG.md](CHANGELOG.md) and omits **Unreleased** notes.

## Add icons

1. Add a record in [src/sets/](src/sets/). Use a unique lowercase ID starting with a letter. Digits and hyphens are allowed after the first letter. Include English and Indonesian keywords.
2. Draw on a 24 × 24 grid with about two units of padding. [The drawing helpers](src/draw.mjs) accept SVG path data. Outline uses round joins and caps, Solid uses filled paths with even-odd cutouts, and [Two-tone](src/sets/two-tone/) pairs a 40% secondary layer with full-strength details. Assign strokes and fills to each layer separately. Use rounded 1.8 strokes for lines and leave filled shapes free of extra borders.
3. Import any new artwork set in [src/index.mjs](src/index.mjs). Place each ID once in [the category list](src/sets/categories.mjs), next to its family. Start with the base icon and keep opposite actions together. For a new category, choose a label and an icon from that category.
4. Update the total in [the icon tests](tests/icons.test.mjs) and cover new search terms in [the search tests](tests/catalog.test.mjs). The site calculates design, category, and SVG counts from the catalog. The version command updates the README summary and the new changelog entry.
5. If the dev server is running, restart it with `npm run dev` after adding designs or changing keywords. The header search index loads at startup. Check both English and Indonesian results.
6. Run `npm run verify` and inspect the icon in all three styles, both themes, and a downloaded SVG.

## Project map

Astro generates static HTML for the home page, catalog, every category and icon, and the four reference pages. Tailwind CSS 4 supplies the design tokens and utilities. UI SDK Web Components from Vercel Labs handle interactive controls without a React runtime.

| Path | Responsibility |
| --- | --- |
| [src/pages/](src/pages/) and [Layout.astro](src/layouts/Layout.astro) | Routes, shared navigation, page metadata, and initial theme |
| [src/components/](src/components/) | UI components, site sections, and catalog controls |
| [src/styles/](src/styles/) | Tokens in `theme.css`, base styles in `global.css`, shared controls in `components.css`, and transitions in `motion.css`, `overlays.css`, and `indicators.css` |
| [src/assets/](src/assets/) | Logo and illustrations |
| [site-pages.mjs](src/lib/site-pages.mjs) | Shared page list for the sitemap and offline build |
| [src/lib/](src/lib/) | Search, related icons, favorites, collections, settings, release notes, code generation, and ZIP exports |
| [src/scripts/](src/scripts/) | UI SDK registration, keyboard input, preview controls, PNG rendering, and clipboard actions |
| [tools/](tools/) | SVG generation, archive creation, offline bundling, and version updates |

Primary buttons use `bg-action`, `hover:bg-action-hover`, and `text-paper`. Change the shared tokens in `theme.css` for site-wide changes or `.action-primary` in `components.css` for buttons alone.

Keep `@ui-sdk/web` and `@ui-sdk/core` on matching versions. After an upgrade, run `npm run verify` and check keyboard navigation, dialog dismissal, and offline downloads in a browser.

## Licenses

**Icons** · The [galaicons Icon License](icons/LICENSE.txt) covers the artwork in [src/sets/](src/sets/), SVGs, and copied code snippets. You can customize the icons and use them in personal projects, paid apps, templates, and client work without visible credit. You cannot sell access to an icon collection or resell the icons as a pack, even after modification. If you share a free icon pack, include the license. Every ZIP export includes it as `LICENSE.txt`.

**Code and documentation** · The [MIT License](LICENSE) covers the gallery, rendering code, tools, and documentation. The separate icon terms still apply to artwork embedded in the code.

### Third-party licenses

- [Figtree](public/fonts/figtree-OFL.txt) and [Bricolage Grotesque](public/fonts/bricolage-OFL.txt) use the SIL Open Font License 1.1.
- [UI SDK](public/licenses/LICENSE-ui-sdk.txt) uses Apache 2.0. [Tailwind CSS](public/licenses/LICENSE-tailwindcss.txt) uses MIT.
