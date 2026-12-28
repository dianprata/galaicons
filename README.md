# galaicons

[v0.4.0](CHANGELOG.md) · 1,000 icons · 33 categories · 3,000 SVGs

<img src="src/assets/hero.svg" width="176" align="right" alt="">

Every icon comes in **Outline**, **Solid**, and **Two-tone**. Find one by name in English or Indonesian, customize it in the browser, and copy the code or download the SVG.

[Quick start](#quick-start) · [Use an icon](#use-an-icon) · [Gallery](#gallery) · [Versioning](#versioning) · [Add icons](#add-icons) · [Licenses](#licenses)

You can use the icons in commercial products. You cannot sell them as an icon pack.

## Quick start

Use Node.js 22.23.4 or later and npm 9.6.5 or later. Run these commands from the project root.

```sh
npm ci
npm run dev
```

Open the URL Astro prints. The home page is at `/` and the full icon catalog is at `/catalog/`. Use `/catalog/#search` to focus the search field.

**Have the SVG files already?** Pick a file from [outline](icons/outline/), [solid](icons/solid/), or [two-tone](icons/two-tone/). You can use it directly without running Astro.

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
- **Offline gallery** · Open `offline/index.html` or `offline/catalog/index.html` directly in a browser. Keep the entire `offline/` folder together for navigation, downloads, and license files.
- **SVG archive** · `galaicons-svg.zip` contains the SVG files grouped by style and the icon license. The gallery is distributed separately.

### Production deployment

Cloudflare Workers Builds watches the `main` branch of [dianprata/galaicons](https://github.com/dianprata/galaicons). Each push runs `npm run verify`. If the checks pass, `npx wrangler deploy` publishes only `dist/` to [galaicons.dev](https://galaicons.dev/) using [wrangler.jsonc](wrangler.jsonc). Other branches do not trigger deployments.

## Use an icon

### SVG file

Copy [download.svg](icons/outline/download.svg) to your site's assets folder. Use an empty `alt` when the adjacent text already names the action.

```html
<button type="button">
  <img src="/assets/download.svg" width="24" height="24" alt="">
  Download
</button>
```

For an icon-only button, give the button an accessible name. Inline SVGs can inherit text color through `currentColor`. For an external image, pick a specific color before downloading.

### JavaScript

Import the local ES module from a file in the project root. `getIcon()` returns an SVG string. Use `names` and `styles` to discover valid inputs.

```js
import { getIcon, names, styles } from './src/index.mjs';

const svg = getIcon('heart', 'two-tone', {
  size: 32,
  color: '#00734f',
  strokeWidth: 2.1,
  opacity: 0.8,
});

console.log(names.length, styles, svg);
```

| Argument | Default | Accepted values |
| --- | --- | --- |
| `id` | Required | An exact icon ID such as `heart` or `user-plus` |
| `style` | `'outline'` | `'outline'`, `'solid'`, `'two-tone'` |
| `options.size` | `24` | Integer from 1 through 4,096 px |
| `options.color` | `'currentColor'` | `currentColor`, `#RGB`, or `#RRGGBB` |
| `options.strokeWidth` | `1.8` | 0.5 to 3 on the 24 × 24 grid. Solid has no stroke. |
| `options.opacity` | `1` | 0 to 1 for the entire icon, preserving Two-tone shading |

Unknown IDs, unsupported styles, and out-of-range option values throw a `RangeError`.

## Gallery

### Find an icon

The catalog opens in **All types** with 3,000 SVGs. Each of the 1,000 designs appears in Outline, Solid, and Two-tone, side by side. Choose a single style to show one result per design. If you choose a style on the home page, **Browse icons** and **View all** open the catalog in that style.

**All icons** groups icons by category and places each base icon before its variants. For example, **Photography** starts with `camera`, `camera-plus`, `camera-flash`, and `camera-timer`.

Select a category to narrow the results. Search covers all categories, even from Favorites or a collection. Clear the search to return to your previous view. Search ranks exact names and their variants first. Try `home` or `rumah`, `coffee` or `kopi`, or mix languages with `pengguna invite` to find `user-plus`. Your chosen style stays active.

| Shortcut | Action |
| --- | --- |
| `⌘ K` on macOS or `Ctrl K` on Windows | Focus catalog search from either page and select any existing query. |
| `Enter` in search | Open the first result or toggle it in selection mode. |
| `Esc` | Close the active preview or exit selection mode. |

Choose **Light**, **Dark**, or **System** in the header. The theme affects the interface. Exported files keep the chosen icon colors. Motion follows the device's reduced-motion setting. Search, keyboard navigation, and slider changes take effect immediately.

### Customize and export

**Customize** sets defaults for the grid, favorites, collections, new previews, and ZIP exports. The size presets are 16, 20, 24, 32, 48, 64, and 96 px. The grid scales previews to fit. Exports use the selected size.

- **Auto** follows the interface color in the grid, preserves `currentColor` in ZIPs, and starts individual previews at `#172B26`.
- **Reset** in the global panel restores 24 px, Auto, a 1.8 stroke width, and 100% opacity. The current style stays selected.
- **Reset** inside a preview restores the global settings and the style you opened. The chosen format stays selected. Opening a different icon starts fresh.

| To get | Choose |
| --- | --- |
| Code for one icon | Pick SVG, JSX, Vue, Astro, or HTML, then **Copy**. Use **Show code** for manual copying if clipboard access is blocked. |
| One customized SVG | **Download SVG** in the preview with any code format selected. |
| A transparent PNG | Choose **PNG** and set **Size**. A single preview also offers 128, 256, 512, and 1024 px. Use **Copy as PNG** to paste the image into another app or **Download PNG** to save it if clipboard access is blocked. |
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

The next build embeds the version in the `galaicons-version` meta tag on every hosted and offline page. You can check it in the page source without opening the project files.

## Add icons

1. Add a record in [src/sets/](src/sets/). Use a unique lowercase ID starting with a letter. Digits and hyphens are allowed after the first letter. Include English and Indonesian keywords.
2. Draw on a 24 × 24 grid with about two units of padding. [The drawing helpers](src/draw.mjs) accept SVG path data. Outline uses round joins and caps, Solid uses filled paths with even-odd cutouts, and Two-tone adds a 22% fill beneath the outline.
3. Import any new artwork set in [src/index.mjs](src/index.mjs). Place each ID once in [the category list](src/sets/categories.mjs), next to its family. Start with the base icon and keep opposite actions together. For a new category, choose a label and an icon from that category.
4. Update the total in [the icon tests](tests/icons.test.mjs) and cover any new category in [the search tests](tests/catalog.test.mjs). Category counts are calculated automatically. Run `npm run verify` and inspect the icon in all three styles, both themes, and a downloaded SVG.

## Project map

Astro renders the home page and catalog as static HTML. Tailwind CSS 4 supplies the design tokens and utilities. UI SDK Web Components from Vercel Labs handle interactive controls without a React runtime.

| Path | Responsibility |
| --- | --- |
| [src/pages/](src/pages/) and [Layout.astro](src/layouts/Layout.astro) | Routes, shared navigation, page metadata, and initial theme |
| [src/components/](src/components/) | UI components, site sections, and catalog controls |
| [src/styles/](src/styles/) | Tokens in `theme.css`, base styles in `global.css`, shared controls in `components.css`, and transitions in `motion.css`, `overlays.css`, and `indicators.css` |
| [src/assets/](src/assets/) | Logo and illustrations |
| [src/lib/](src/lib/) | Search, favorites, collections, settings, code generation, and ZIP exports |
| [src/scripts/](src/scripts/) | UI SDK registration, keyboard input, previews, and browser interactions |
| [tools/](tools/) | SVG generation, archive creation, offline bundling, and version updates |

Primary buttons use `bg-action`, `hover:bg-action-hover`, and `text-paper`. Change the shared tokens in `theme.css` for site-wide changes or `.action-primary` in `components.css` for buttons alone.

Keep `@ui-sdk/web` and `@ui-sdk/core` on matching versions. After an upgrade, run `npm run verify` and check keyboard navigation, dialog dismissal, and offline downloads in a browser.

## Licenses

**Icons** · The [galaicons Icon License](icons/LICENSE.txt) covers the artwork in [src/sets/](src/sets/), SVGs, and copied code snippets. You can customize the icons and use them in personal projects, paid apps, templates, and client work without visible credit. You cannot sell access to an icon collection or resell the icons as a pack, even after modification. If you share a free icon pack, include the license. Every ZIP export includes it as `LICENSE.txt`.

**Code and documentation** · The [MIT License](LICENSE) covers the gallery, rendering code, tools, and documentation. The separate icon terms still apply to artwork embedded in the code.

### Third-party licenses

- [Figtree](public/fonts/figtree-OFL.txt) and [Bricolage Grotesque](public/fonts/bricolage-OFL.txt) use the SIL Open Font License 1.1.
- [UI SDK](public/licenses/LICENSE-ui-sdk.txt) uses Apache 2.0. [Tailwind CSS](public/licenses/LICENSE-tailwindcss.txt) uses MIT.
