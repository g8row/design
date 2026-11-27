# g8row design system

The visual language of [g8row.xyz](https://github.com/g8row/g8row.xyz) and [PocketDeck](https://github.com/g8row/pocketdeck),
written down so every personal project can start from it: tokens, components, decor, patterns, a reference page and
three templates. Plain CSS plus optional JS, no framework, no node.

```
tokens/tokens.json    the source of truth: every colour, size, radius, duration
css/                  fonts, tokens (generated), base, components, decor, shapes (generated), patterns
js/g8row.js           optional behaviours (theme, pointer light, ascii, dialogs, copy, toast, clock)
icons/icons.svg       the icon sprite, 24px, 1.75 stroke
fonts/                geist + geist mono, latin + cyrillic subsets (SIL OFL 1.1)
tools/build.py        tokens -> css + pocketjs, bundle to dist/, contrast checks
dist/                 what projects use: g8row.css, g8row.min.css, g8row.tokens(.dark).css, g8row.js, icons.svg, icons.js, fonts/, tokens.json
pocketjs/g8row.ts     the same tokens for PocketJS (hex constants + class literals)
docs/index.html       the living reference: every token and part, live, with copyable markup
templates/            site.html (project / personal page), app.html (tool shell), deck.html (fixed panel)
```

## Quick start

```sh
python tools/build.py                         # after any edit to tokens/ css/ js/ icons/
python -m http.server 8765                    # then open http://localhost:8765/docs/
```

Serve over http rather than opening the file: Chrome refuses `@font-face` from `file://`. Icons still work there,
because `icons.js` inlines the sprite.

A project can get it three ways. `dist/` is committed, so all three need no build step:

```sh
# 1. from the CDN (pin a tag)
https://cdn.jsdelivr.net/gh/g8row/design@v1.2.0/dist/g8row.min.css
https://cdn.jsdelivr.net/gh/g8row/design@v1.2.0/dist/g8row.js
https://cdn.jsdelivr.net/gh/g8row/design@v1.2.0/dist/icons.js

# 2. as a submodule, then link g8row/dist/g8row.min.css
git submodule add https://github.com/g8row/design g8row

# 3. copy dist/ into the project as g8row/
```

With a local copy:

```html
<html data-theme="dark" data-accent="blue">
<head>
  <script>try{var t=localStorage.getItem("g8row-theme"),a=localStorage.getItem("g8row-accent");if(t)document.documentElement.dataset.theme=t;if(a)document.documentElement.dataset.accent=a}catch(e){}</script>
  <link rel="stylesheet" href="g8row/g8row.min.css">
  <script src="g8row/icons.js" defer></script>   <!-- optional: lets <use href="#i-play"> work anywhere -->
  <script src="g8row/g8row.js" defer></script>   <!-- optional: behaviours -->
</head>
<body class="g-canvas">
  <div class="g-page"> … </div>
</body>
```

**Tokens only.** A site with its own CSS can take just the foundations: `dist/g8row.tokens.css` (fonts + every
token, both themes, all accents; 2.5 KB gzip) or `dist/g8row.tokens.dark.css` (fonts + dark theme + dark accent
tones; 1.7 KB gzip). Map your own variables onto them (`--bg: var(--g-bg)`) and the site follows the system.
Font URLs are relative (`fonts/…`), so put the file next to a `fonts/` folder holding `dist/fonts/`.

**Cyrillic.** Geist and Geist Mono ship Latin and Cyrillic subsets with `unicode-range`, so the Cyrillic files are
only downloaded by pages that contain Cyrillic text.

The one-line inline script restores a visitor's saved theme before first paint. Leave it out if the page never
changes theme.

## What makes a design system

| layer | here |
|---|---|
| **principles**: the rules that settle arguments | below, and section 00 of the docs |
| **tokens**: named values, raw then semantic | `tokens/tokens.json` → `--g-*` |
| **foundations**: colour, type, space, radius, elevation, motion, icons, layout, a11y | docs section 01 |
| **components**: parts with variants, states and usage notes | `css/components.css`, docs section 02 |
| **decor**: the signature layer | `css/decor.css`, `css/shapes.css`, docs section 03 |
| **patterns**: whole compositions | `css/patterns.css`, `templates/`, docs section 04 |
| **distribution + versioning**: how a project gets it, how it changes | `dist/`, semver in `tokens.json` → `meta.version` |

## Principles

1. **Greys plus one accent.** Near-black greys carry everything. The accent marks what is live, chosen or
   happening now, and nothing else. Status colours (ok, warn, bad) are separate and never change with the accent.
2. **Press round, read framed.** Anything you can tap is a pill, a circle or a rounded tile. Anything you only read
   sits in a 1px terminal frame with its label cut into the border.
3. **Structure is drawn.** 1px rules, dashed rails, square marks where lines meet, a dotted ground. The layout shows
   its grid instead of hiding it.
4. **Mono for machines.** Labels, numbers, paths and metadata are Geist Mono; prose and titles are Geist. No bold:
   hierarchy comes from size and colour, with weights 300 to 500.
5. **Lowercase voice.** Titles, buttons and copy are lowercase and plain ("reboot", not "Confirm"). The uppercase
   mono eyebrow is the only place anything shouts.
6. **Light, not effects.** Glows, sheens and a pointer light; no blur, no WebGL. Motion is transform and opacity
   only, decor runs at 15 fps, pauses off-screen and stands still under `prefers-reduced-motion`.

## Tokens

Edit `tokens/tokens.json`, run the build. Everything is a custom property with the `--g-` prefix.

| group | tokens | notes |
|---|---|---|
| surfaces | `ground` `bg` `container` `container-hi` | canvas → page → card → chip/input/tile |
| lines | `line` `line-2` `line-3` `edge` | rules, frames/marks, **control borders (≥ 3:1)**, hairline for fill-only objects (light theme) |
| text | `mute` `soft` `fg` `hi` | meta, secondary, body, display. All ≥ 4.5:1 on every surface |
| accent | `accent` `on-accent` `accent-dim` `accent-tint` `accent-line` `accent-glow` `accent-hover` | set by `data-accent` |
| status | `ok` `warn` `bad` (+ `on-` `-dim` `-tint` `-line`), `rec` | emerald, amber, rose in both themes |
| palette | `c-blue` … `c-zinc` | every accent toned for the theme, for charts and tags |
| ascii / decor | `deco` `deco-2` `dot` `ascii-dim` `ascii-mid` `ascii-hi` `sheen` `spot` | decoration only, exempt from the floor; light tones are tuned to match dark's contrast (e.g. deco-2 1.7:1, ascii-mid 3.8:1) |
| elevation | `lift` `drop` `inset-hi` | cards, sheets / dragging, app cards |
| type | `sans` `mono`, `fs-2xs` … `fs-display`, `lh-*`, `tr-*`, `fw-*` | 11 sizes; display, 3xl, 2xl and 4xl are fluid |
| space | `sp-px` `sp-0-5` `sp-1` … `sp-24`, `sp-pad` `sp-section` `sp-gutter` | 4px scale, tailwind names (`sp-1-5` = 6px) |
| radius | `r-mark` 2, `r-xs` 4, `r-sm` 6, `r-md` 10, `r-lg` 14, `r-xl` 18, `r-2xl` 24, `r-3xl` 28, `r-pill` | |
| motion | `dur-fast` 120, `dur-base` 200, `dur-slow` 350, `dur-blink` 1.4s, `ease` `ease-out` `spring` | spring for things you touch |
| layout | `max` 1280, `max-app` 1100, `prose` 60ch, `target` 44px, `z-*` | breakpoints: 560 / 860 / 1100 (in media queries) |

**Theming.** `data-theme="dark|light|auto"` and `data-accent="blue|violet|emerald|amber|rose|latte|zinc"` go on
`<html>` or on any element. Dark is the default. A scoped accent (`<button class="g-tile" data-accent="emerald">`)
retones just that subtree, which is how tiles, swatches and confirm sheets get their colour. To nest a second
theme inside a page, put the accent on the same element as `data-theme`.

**Contrast.** The build checks 112 pairs: every text token on every surface, every accent on bg, container-hi and
its own tint, on-accent on accent, status colours, and `line-3` for control borders. It fails if any pair falls
under 4.5:1 for text or 3:1 for controls and focus. The tightest pair right now is mute on container-hi at 4.85.

## Components

A block class, dash modifiers on the same element, and `aria-*` for state wherever an attribute exists.

| part | class | modifiers | state |
|---|---|---|---|
| button | `.g-btn` | `-fill` `-tonal` `-soft` `-ghost` `-danger` · `-sm` `-lg` `-icon` `-block` | `aria-pressed` `aria-busy` `disabled` |
| chip | `.g-chip` | `-outline` `-accent` `-solid` `-live` `-ok` `-warn` `-bad` `-lg` | `aria-pressed` `aria-current` |
| dot | `.g-dot` | `-on` `-ok` `-warn` `-bad` `-rec` `-round` `-pulse` | |
| segmented | `.g-seg` (radios) | `-accent` `-sm` | `:checked` |
| nav / tabs | `.g-nav` (`--n` columns) | `-center` `-sticky` | `aria-current` `aria-selected` `.is-alert` |
| card | `.g-card` | `-flat` `-sm` `-flush` | pointer light via `--mx` `--my` |
| frame | `.g-frame` + `.g-frame-head` | `-accent` `-dashed` `-quiet` | set `--g-frame-bg` to the surface behind |
| cells | `.g-cells` | `-open` `-bare` · `--cols` `--cols-lg` `--cols-md` `--cols-sm` | |
| stat | `.g-stat` `.g-stat-value` `.g-stat-sub` `.g-trend` | `-accent` `-sm` | |
| meter | `.g-meter` (`--v` 0..1) | `-ok` `-warn` `-bad` `-mute` `-dim` `-thin` `-round` | use `role="meter"` |
| level | `.g-level` + `.g-level-bar` | | |
| bars | `.g-bars` > `i` (`--v`) + `.g-axis` | | `.is-now` |
| rank | `.g-rank` > `li` (`--v`) | | first item or `.is-hi` |
| spec | `.g-spec` (dl) | `-plain` | |
| table | `.g-table-wrap` > `.g-table` | cells: `-mono` `-num` | |
| timeline | `.g-timeline` | | `.is-now` |
| form | `.g-form` `.g-field` `.g-label` `.g-hint` `.g-input` | `.g-form.-two`, `.g-input.-mono` | `aria-invalid` `disabled` |
| check / radio | `.g-check` | | `:checked` `:disabled` |
| switch | `.g-switch` (`role="switch"`) | | `:checked` |
| slider | `.g-range` | | `--v` kept in sync by g8row.js |
| swatches | `.g-swatches` > `.g-swatch[data-accent]` | `-lg` | `:checked` morphs square → circle |
| sheet | `.g-sheet` (dialog or div) + `-icon` `-body` `-actions` | `-bottom` | tone with `data-accent` |
| toast | `g8row.toast(msg, tone)` | tone `ok` `warn` `bad` | |
| tooltip | `data-g-tip="…"` | | hover, focus |
| console | `.g-console` (`b` prompt, `i` command, `s` ok, `u` bad) | | |
| steps | `.g-steps` | | `.is-done` `.is-on` |
| list | `.g-list` + `-grip` `-name` `-desc` | `-rules` | `.is-on` `.is-off` `.is-drag` |
| tile | `.g-tile` + `-label` `-sub` `-chip` | `-circle` `-pill` `-square` `-stadium` `-arch` `-down` | `aria-pressed` `.is-on` |
| empty, skeleton, icon | `.g-empty` `.g-skeleton` `.g-icon` (`--s`) | | |

Utilities: `.g-row` (`-between` `-end`), `.g-stack`, `.g-grid` (`--g-min` `--g-gap`), `.g-eyebrow`, `.g-sub`,
`.g-mono`, `.g-num`, `.g-lead`, `.g-display`, `.g-h1`–`.g-h5`, colour helpers (`.g-mute` `.g-soft` `.g-accent`
`.g-ok` …), `.g-sr`, `.g-skip`.

## Decor

| piece | markup | notes |
|---|---|---|
| dotted ground | `body.g-canvas` or `.g-dotted` | `g-canvas` also sets the side gutter |
| rails | `.g-page` | dashed side borders, max 1280 (`-app` 1100, `-prose` 860) |
| marks | `.g-mark` on a section, `.g-marker` (`--x` `--y`) anywhere | squares where rules meet |
| glow | `.g-glow` | accent light, background layers (combines with marks) |
| pointer light | `.g-card` or `.g-lit` | needs g8row.js, hover devices only |
| ridge field | `<div class="g-ridges" data-g-ridges>` | `data-cols` `data-rows` `data-layers` `data-speed` |
| trace | `<div class="g-trace" data-g-trace data-level=".6">` | or `el.g8rowLevel = () => n` |
| glyph | `<div class="g-glyph -r" data-g-glyph="clover">` inside `.g-deco` | clover, biscuit, flower, burst, scallop |
| shapes | `.g-shape.-biscuit` … `-squircle` `-circle` | clip-path, works on `img` |
| morph | `.g-morph` > 3–4 `<i>` | `-biscuit` `-hover` `-spin` `-busy` `-breathe` `-mute` |
| wave | `.g-wave` (`--v`) | `-still` when paused |

Decor is `aria-hidden` and never the only place information lives.

**Never put "cookie" in a class or id.** Content blockers (uBlock Origin, Helium's built-in filters, EasyList
Cookie) hide elements like `.x.-cookie` or `#s-cookie` as cookie banners. Material 3's "cookie" shape is called
`biscuit` here; `-cookie` still works as a deprecated alias but will be removed in 2.0.

## Patterns and templates

- **site** (`templates/site.html`): hero with the name as the biggest thing on the page, facts strip, section
  heads that alternate sides over a glyph, feature cards, spec + console, status table, timeline, footer word.
- **app** (`templates/app.html`): sticky nav, app head with status and one primary action, a reorderable list, a
  flat card form, framed tablet stats, a confirm sheet, toasts.
- **deck** (`templates/deck.html`): a fixed 1024×600 panel with rail, nav strip and a page of tiles, scaled to fit.

## PocketJS

PocketJS has no CSS variables, so the build writes `pocketjs/g8row.ts` with `G` (dark), `G_LIGHT`, `ACCENTS`,
`ACCENTS_LIGHT`, `TILE_HEX`, `RADIUS`, `SPACE` and `T`. The class literals in `T` match the current
`apps/desk/theme.ts`, plus `frame`, `frameOn` and `mark`. To adopt it, copy the file into the deck app and
re-export from `theme.ts`:

```ts
export { T, G, ACCENTS, TILE_HEX, DEFAULT_ACCENT, ON_ACCENT } from "./g8row.ts";
```

Note: `zinc` is now `#a1a1aa` in dark (it was `#8a8a8a`, the same as `mute`), so a zinc tile reads as a colour
rather than as disabled text.

## Extending

- **Use tokens only.** No hex in component CSS. If you need a value that doesn't exist, add it to `tokens.json`.
- **Round or framed?** Decide first. Pressable parts get `--g-r-pill`, `r-2xl` or 50%; readable ones get a 1px frame
  or cells.
- **Give it every state:** hover, `:focus-visible` (the accent ring), active (scale or a shape morph), disabled
  (opacity .4 to .45), plus selected or busy where they apply.
- **Check light mode and a phone width.** If the part is a fill with no border, give it `--g-edge`.
- **Name it** `.g-thing`, parts `.g-thing-part`, modifiers `.-mod`, state `aria-*` or `.is-*`.
- **Run the build.** It regenerates everything and refuses to pass a contrast failure.

## Budget

| | target | now |
|---|---|---|
| css (min + gzip) | < 20 KB | 14.9 KB (tokens only: 2.5 KB, dark only: 1.7 KB) |
| js (optional, gzip) | < 8 KB | 5.0 KB |
| fonts | 2 families | 58 KB latin + 28 KB cyrillic, loaded per page as needed |
| required javascript | 0 | 0 |

## Versioning

`meta.version` in `tokens.json` follows semver and is printed in the bundle header. A major bump means a renamed or
removed token or class; a minor bump adds parts; a patch changes values. Each release is a git tag (`v1.0.0`), which
is what the CDN URLs and submodules pin to.

## License

MIT, see [LICENSE](LICENSE). Geist and Geist Mono are SIL OFL 1.1 ([fonts/OFL.txt](fonts/OFL.txt)).
