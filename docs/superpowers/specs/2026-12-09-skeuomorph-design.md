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
| Hosting | Cloudflare Workers static assets on a Next.js static export (`out/`) | Docs and registry JSON are both static; Cloudflare folded Pages into Workers, so a Worker with `[assets]` and no script is the supported path |
| Build output | `public/r/` → `out/r/`, both gitignored | Artifacts, not source |

## Token architecture

Two layers. Components reference only role tokens.

**Material tokens** (`--mat-<material>-*`): `bg`, `bg-flat`, `noise`,
`highlight`, `shadow`, `edge`, `fg`, `fg-muted`.

**Role tokens** (`--surface-*`): `control`, `container`, `overlay`, `inset`.
Four CSS blocks map materials onto roles:

```css
[data-material="metal"] { --surface-control: …; --surface-container: …; /* etc */ }
[data-material="leather"] { … }
[data-material="glass"] { … }
[data-material="mixed"] { … }
```

A single material maps all roles to itself; containers get `bg-flat`.
`mixed` maps control→metal, container→leather, overlay→glass. Users override
role mappings in their own CSS; adding a material is one token block plus one
role block, with no component change.

Components use three Tailwind v4 `@utility` classes — `surface-control`,
`surface-container`, `surface-overlay` — plus `data-[pressed]:surface-inset`.
The utility definitions live in the theme CSS registry item. This keeps
component class strings short and leaves one file to edit for the system.

`--light-angle` is a single variable driving gradient direction everywhere.
Shadow offsets use `calc(cos(var(--light-angle)) * Npx)` with a static
fallback for engines without CSS trig.

Flat variants (`bg-flat`) are mandatory on large surfaces: card, table,
sidebar, sheet, dialog body. `backdrop-filter` appears only on overlays.

## Theme distribution (verified)

Tested against shadcn CLI 4.24.1 in a throwaway Vite project before committing to
a mechanism:

- `cssVars` survives the install, and the CLI **generates** the Tailwind mapping
  itself: every key gets `--color-<key>: var(--<key>)` in `@theme inline`. So a
  token named `surface-control` automatically yields `bg-surface-control`,
  `text-surface-control` and `border-surface-control` for consumers.
- `css` with plain selector keys survives (`.mat-raised`, `[data-material="x"]`).
- `css` with `@utility` survives.
- `css` with an `@theme inline` block **fails**: a declaration whose property
  starts with `--` is serialised without its colon, so PostCSS dies on
  `Unknown word var`. Never ship `@theme inline` inside a registry item's `css`.

Consequences for this design:

- Role tokens must all appear in `cssVars` (even when their value is a `var()`
  reference) so the CLI generates their color utilities.
- Composite surface strings live in `registry/lib/surface.ts`, shipped as a
  `registry:lib` item, instead of in CSS. That removes the need to serialise a
  stylesheet into JSON.
- `css` is only used for `[data-material]` role remaps, which is the shape the
  serialiser handles correctly.
- The CLI also emits `--color-light-angle: var(--light-angle)`, a harmless
  by-product of treating every `cssVars` key as a colour.

## Registry mechanics

```
app/                          docs + demo (Next 16 App Router)
registry/ui/<name>.tsx        installable components; docs imports these
registry/theme/skeuomorph.css material + role tokens and surface recipes
registry/lib/surface.ts       the surface class strings components compose with
registry/*/registry.json      per-group index, pulled in by include
registry.json                 name: skeuomorph, homepage: site
public/r/                     shadcn build output
out/                          static export deployed to Cloudflare Workers
wrangler.toml                 Cloudflare Worker config: static assets + custom domain
scripts/contrast.mjs          WCAG gate over a token-pair manifest
```

- Theme item: type `registry:theme`, carrying `cssVars` (light + dark) and
  `css` (the `@utility` rules and noise data URIs). Every component item
  depends on it.
- Component items: type `registry:ui`, one file each, depending on the theme
  item and on peer components via the hosted `/r/<item>.json` address.
- Verified: `shadcn build` succeeds with zero items, and `include`,
  `cssVars` and object-form `css` all survive the build.
- CI gates: `biome check`, `tsc --noEmit`, `node --test`, `shadcn registry
  validate` plus `scripts/registry-lint.mjs`, `next build`, and a parity diff of
  every component against its pristine upstream copy. One command runs them all:
  `pnpm verify`. GitHub Actions mirrors it; the real deploy gate is `pnpm verify`
  then `wrangler pages deploy out`.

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
