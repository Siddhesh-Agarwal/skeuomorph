# Skeuomorph — design

Registry-first shadcn component set reskinned in metal, leather and glass,
built on Base UI, distributed via a shadcn registry at
`https://skeuomorph.siddhesh.cc`.

## Intent

Ship shadcn's Base UI component set with realistic materials while keeping the
component API, file names, slots and variants identical to upstream. A
consumer runs `pnpm dlx shadcn@latest add
https://skeuomorph.siddhesh.cc/r/button.json` and gets a drop-in replacement
they cannot distinguish by API from shadcn's own.

The product is the registry, not an npm package. There is no monorepo and no
published UI library.

## Goals

- Every component in shadcn's standard set, on Base UI, restyled.
- One material for everything, or mixed (controls=metal, containers=leather,
  overlays=glass), switchable at runtime with `data-material`.
- Light and dark for every material.
- Adding a fourth material touches no component file.
- Contrast and keyboard behaviour provably unchanged by the reskin.

## Non-goals

- Materials beyond metal, leather, glass before Milestone 7.
- Raster image textures.
- Frameworks other than React.
- New component APIs. If upstream markup cannot be styled into shape, add a
  token rather than fork the markup.

## Decisions

| Decision | Choice | Why |
| --- | --- | --- |
| Primitives | Base UI (`@base-ui/react`) | It is shadcn's own default base; `shadcn init --base base` scaffolds it, so we inherit parity instead of porting Radix |
| Parity target | shadcn's **Base UI** docs | Base deviates from Radix-era docs: `render` not `asChild`, `Select` needs `items`, `ToggleGroup` uses `multiple`, `Accordion` uses `multiple` + array defaults, `Slider` takes a scalar |
| Styling | Tailwind v4 + CSS variables | shadcn default; v4 `@utility` lets us name surfaces |
| Layout | Next.js app at repo root, sources in `registry/ui/` | Registry item paths cannot traverse up (`..`), so components must live under the registry root; the docs app imports the same files the registry ships |
| Package manager | pnpm, pinned in `packageManager` | Requested |
| Lint + format | Biome only | Requested; replaces ESLint + Prettier |
| Addresses | `https://skeuomorph.siddhesh.cc/r/<item>.json` for cross-item deps | Bare names always mean official shadcn; namespaces force consumer setup. The hosted URL needs no repo visibility or owner decision, at the cost of depending on the deploy |
| Hosting | Cloudflare Workers static assets on a Next.js static export (`out/`) | Docs and registry JSON are both static; Cloudflare folded Pages into Workers, and the Worker is connected to the repo, so `main` deploys automatically |
| Build output | `public/r/` → `out/r/`, both gitignored | Artifacts, not source |

## Token architecture

Three layers. Components reference only role tokens.

**Material tokens** (`--mat-<material>-*`): `bg`, `bg-flat`, `bg-overlay`,
`noise`, `highlight`, `shadow`, `edge`, `fg`, `fg-muted`, `filter`, `focus`.
`filter` is `none` for metal and leather, `blur(12px) saturate(160%)` for glass.

**Active material** (`--mat-*`): one alias layer remapped by
`[data-material="leather"]` and `[data-material="glass"]`; `:root` defaults to
metal. A single material maps every role to itself.

**Role tokens** (`--surface-<role>-*`): `control`, `container`, `overlay` and
`inset`, each with `bg`, `fg`, `fg-muted`, `edge`, `highlight`, `shadow`,
`noise` and `filter`; plus `--surface-focus-ring`.

`:root` maps roles to the active material aliases. `mixed` overrides the role
tokens directly: control→metal, container→leather, overlay→glass, inset→metal.
A theme swap only changes `--mat-<material>-*` values; it never touches roles.
Adding a material is one material block plus one alias block, with no component
change.

Recipes (`--surface-image-raised|flat|overlay|inset`,
`--surface-shadow-raised|flat|overlay|inset`) are declared once and read role
tokens. State variants (`--surface-image-raised-hover|pressed|invalid`,
`--surface-shadow-raised-pressed|invalid`) layer theme-level tints
(`--surface-state-*`) over the material gradient, so states work on every
material.

Surface class strings live in `registry/lib/surface.ts` and reference only role
tokens; they ship as a `registry:lib` item. Components never name a material
token.

`--light-angle` is a single variable driving gradient direction everywhere.
Flat variants (`bg-flat`) are mandatory on large surfaces: card, table,
sidebar, sheet, dialog body. Glass surfaces get `backdrop-filter` through
`--surface-*-filter`; metal and leather set it to `none`.

`prefers-reduced-motion` sets `--surface-transition-duration: 0ms`.
`prefers-contrast: more` drops grain and blur, makes glass opaque, neutralises
text to near-black/near-white and strengthens rims and focus rings.

## Theme distribution (verified)

Tested against shadcn CLI 4.24.1 in a throwaway Vite project:

- `cssVars` survives and the CLI generates `--color-<key>: var(--<key>)` for
  every key. Useful only if components use `bg-surface-*`; ours use
  `bg-[color:var(--surface-*)]`, so generated color utilities are not required.
- `css` with plain selector keys survives (`:root`, `[data-material="x"]`).
- `css` with `@utility` survives.
- `css` with an `@theme inline` block fails: a `--` declaration loses its colon
  and PostCSS dies with `Unknown word var`.
- `css` is a flat `selector → declarations` record, so it cannot express
  `@media` blocks. Reduced-motion and high-contrast overrides have no lossless
  representation there.

Decision: the theme ships as one `registry:file` (type `registry:theme`, target
`styles/skeuomorph.css`) containing the whole token layer. Consumers add one
`@import` to their global stylesheet. One source of truth, and the media
queries travel with it; `cssVars`/`css` would force a second, partial copy. The
demo imports the same file, so what is reviewed is exactly what ships.

## Registry mechanics

```
app/                          docs + demo (Next 16 App Router)
registry/ui/<name>.tsx        installable components; docs imports these
registry/theme/skeuomorph.css material + role tokens, recipes, preferences
registry/lib/surface.ts       the surface class strings components compose with
registry/*/registry.json      per-group index, pulled in by include
registry.json                 name: skeuomorph, homepage: site
public/r/                     shadcn build output
out/                          static export deployed to Cloudflare Workers
wrangler.toml                 Cloudflare Worker config: static assets + custom domain
scripts/contrast.mjs          WCAG gate over a token-pair manifest
```

- Theme item: type `registry:theme`, one file targeting
  `styles/skeuomorph.css`. Every component item depends on it via
  `https://skeuomorph.siddhesh.cc/r/theme.json`.
- Component items: type `registry:ui`, one file each, depending on the theme
  item and on peer components via the hosted `/r/<item>.json` address.
- Verified: `shadcn build` succeeds with the theme item, and a local install
  lands `styles/skeuomorph.css` in the consumer project.
- CI gates: `biome check`, `tsc --noEmit`, `node --test`, `shadcn registry
  validate` plus `scripts/registry-lint.mjs`, the contrast gate, `next build`,
  and a parity diff of every component against its pristine upstream copy. One
  command runs them all: `pnpm verify`. GitHub Actions mirrors it; the deploy
  gate is `pnpm verify` then a push to `main` — Cloudflare builds and publishes
  it, never a manual `wrangler deploy`.

## Parity enforcement

`registry/upstream/` holds a pristine copy of each upstream Base UI component
as fetched from shadcn (not part of the registry build). CI compares our file
to the upstream copy and fails on any change that is not a class string, a
`cva` variant value, or an import of our theme utilities. This is what makes
"restyle, never fork" mechanical instead of a promise.

## Milestones

0. Repo + tooling: Next app, pnpm, Biome, empty registry that builds, CI.
1. Tokens: materials, role switching, `--light-angle`, noise utilities, flat
   variants, material switcher, contrast script, reduced-motion/contrast.
2. Core controls (9), restyled in batches with parity diff and install test.
3. Selection + form.
4. Overlays and menus (glass + `backdrop-filter` fallback).
5. Navigation and containers (flat variants on large surfaces).
6. Data display and feedback.
7. Registry hardening, docs site, a11y audit, release.

Each milestone ends with its PLAN.md exit criteria met and the user's
approval before the next begins.
