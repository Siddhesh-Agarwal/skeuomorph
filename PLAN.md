# PLAN.md: Skeuomorphic shadcn

A full 1:1 reskin of shadcn/ui's standard components with realistic materials
(brushed metal, leather, glass), built on Base UI, distributed as a shadcn registry.

## Working agreement (for the coding agent)

- Work on ONE milestone at a time. Do not start the next until the current one's exit criteria pass and I approve.
- At the start of each milestone, show the planned file changes, then wait for approval.
- Tick the checkboxes in this file as items are completed.
- Keep it simple and explicit. If a decision is ambiguous, ask instead of guessing.
- Never break shadcn API parity: same props, variants, slots, and file names as the shadcn component.
- Do not add raster image textures. Generate textures in code (SVG feTurbulence, layered gradients).

## Decisions (fixed)

- Scope: full 1:1 reskin of shadcn's standard component set
- Primitives: Base UI (`@base-ui/react`). Base UI is shadcn's own default base, so
  components come from `shadcn init --base base` rather than being ported from Radix.
- Parity target: shadcn's **Base UI** components, not the Radix-era ones. Base
  deviates: `render` instead of `asChild` (plus `nativeButton={false}` when the
  render target is not a button), `Select` requires `items`, `ToggleGroup` uses
  `multiple`, `Accordion` uses `multiple` with array defaults, `Slider` takes a
  scalar. Same filenames and `data-slot`s as upstream.
- Styling: Tailwind CSS v4 + CSS variables
- Tooling: pnpm, pinned in `packageManager`, plus Biome for lint and format. No
  ESLint and no Prettier anywhere.
- Layout: single repo, Next.js app at the root, installable sources in
  `registry/ui/`. Registry item paths cannot traverse up (`..`), so the component
  sources have to live under the registry root; the docs app imports the same
  files the registry ships.
- Visual direction: realistic materials (metal, leather, glass)
- Material application: both modes, switchable
  - Single material for all roles (`data-material="metal|leather|glass"`)
  - Mixed (`data-material="mixed"`: controls=metal, containers=leather, overlays=glass)
  - Users can override role mappings in their own CSS
- Distribution: custom shadcn registry (`registry.json` + `shadcn build`)
  - name `skeuomorph`, homepage `https://skeuomorph.siddhesh.cc`
  - install address `https://skeuomorph.siddhesh.cc/r/<item>.json`; the GitHub
    form (`Siddhesh-Agarwal/skeuomorph/<item>`) only becomes usable after the
    repo is public, so nothing depends on it
  - `public/r/` is generated and gitignored; it is published as `/r/`
- Hosting: Cloudflare Workers static assets serving a Next.js static export
  (`output: "export"`) from `out/`. No server script, no Pages project. The
  custom domain is declared in `wrangler.toml`, so a deploy attaches it. Gate is
  `pnpm verify` locally plus `wrangler deploy`; GitHub Actions stays as a second
  opinion for when the repo is pushed.

## Architecture

Repo layout:

```
app/                          docs + demo (Next 16 App Router)
registry/ui/<name>.tsx        installable components; the docs app imports these
registry/theme/skeuomorph.css material tokens, noise, @utility rules
registry/*/registry.json      per-group index, pulled in by include
registry.json                 name, homepage, include list
registry/upstream/            pristine upstream copies for the parity diff
public/r/                     shadcn build output (gitignored)
out/                          static export deployed to Cloudflare (gitignored)
wrangler.toml                 Cloudflare Worker config: static assets + custom domain
scripts/registry-lint.mjs     rejects items that build but ship nothing
scripts/contrast.mjs          WCAG gate over a token-pair manifest
```

Two token layers:

1. **Material tokens**: `--mat-<material>-bg`, `-bg-flat`, `-noise`, `-highlight`,
   `-shadow`, `-edge`, `-fg`, `-fg-muted`.
2. **Role tokens**: `--surface-control`, `--surface-container`, `--surface-overlay`,
   `--surface-inset`. Components reference ONLY role tokens, never material tokens.

Role tokens are mapped in four CSS blocks (`[data-material="metal"]`,
`"leather"`, `"glass"`, `"mixed"`). components use three Tailwind v4 `@utility`
classes — `surface-control`, `surface-container`, `surface-overlay` — so
component class strings stay short and the system lives in one file.

Global rules:

- One light source: a single `--light-angle` variable drives all highlights and shadows.
- `backdrop-filter` only on overlays.
- Large surfaces (card, table, sidebar) use a flat variant of the material.
- Light and dark mode for every material.
- Honor `prefers-reduced-motion` and `prefers-contrast`.
- Adding a new material requires zero component changes.

## Reskin method (Milestones 2–6)

Every component is upstream's file with class strings and `cva` variant values
changed, nothing else. Work in batches of 4–6 components, and for each batch:

1. Copy the pristine upstream file into `registry/upstream/` before touching it.
2. Restyle `registry/ui/<name>.tsx` against role tokens only.
3. Parity diff: anything changed outside class strings and variant values is a bug.
4. Contrast check on the batch's surfaces and states.
5. Install the batch into a throwaway shadcn project and diff the installed files.

## Milestone 0: Repo and tooling

- [x] Monorepo or single repo structure decided and documented — single repo,
  Next.js app at the root, sources in `registry/ui/`
  (`docs/superpowers/specs/2026-12-09-skeuomorph-design.md`)
- [x] TypeScript, Biome, Tailwind v4 configured (no ESLint, no Prettier)
- [x] Demo/docs app scaffolded — Next.js 16 App Router on Base UI (`base-nova` preset)
- [x] shadcn registry skeleton (`registry.json`) builds with zero components —
  verified, `shadcn build` emits `public/r/registry.json` for an empty registry
- [x] CI: lint, typecheck, tests, registry validation, build — `pnpm verify`
  runs the whole chain, GitHub Actions mirrors it
- [x] Cloudflare serves the static export — `wrangler deploy` uploads `out/` to
  the Workers static-assets deployment; `https://skeuomorph.siddhesh.cc/r/registry.json`
  answers 200, `/` answers 200, unknown paths answer 404

**Exit:** `pnpm verify` green; the deploy is live and serves `/r/registry.json`;
demo app runs.

## Milestone 1: Token system and tooling

- [x] Material tokens for metal, leather, glass (light + dark)
- [x] Role tokens and `data-material` switching (single and mixed modes)
- [x] `--light-angle` driven highlights and shadows
- [x] SVG noise/texture utilities (no raster images)
- [x] Flat variants for large surfaces
- [x] Demo shell: material switcher (metal / leather / glass / mixed) and light/dark toggle
- [x] Contrast checker script (WCAG AA) over material x theme x state; fails CI on violation
- [x] Reduced-motion and high-contrast handling

**Exit:** a token-only test page renders all materials in both themes; contrast script runs in CI.
**Review gate:** show token definitions for one material before building the rest.

## Milestone 2: Core controls

button, input, textarea, label, checkbox, radio-group, switch, toggle, toggle-group

- [ ] All variants and sizes match shadcn (e.g. button: default, secondary, destructive, outline, ghost, link)
- [ ] States: hover, active (pressed), focus-visible, disabled, invalid
- [ ] Focus ring visible on every material
- [ ] Parity diff harness (`scripts/parity-check.mjs`) fails CI on any change that is not a class string, a `cva` value or an icon import
- [ ] Registry entries install into a fresh shadcn project

**Exit:** all components pass contrast checks and keyboard tests; install verified.

## Milestone 3: Selection and form

select, combobox, slider, progress, field/form, input-otp, number input (if in shadcn set)

- [ ] Popup surfaces use `--surface-overlay`
- [ ] Slider thumb/track and progress fill look physical (inset track, raised thumb)
- [ ] Form validation states styled

**Exit:** a demo form using all of the above works with keyboard and screen reader.

## Milestone 4: Overlays and menus

dialog, alert-dialog, sheet, drawer, popover, tooltip, hover-card, dropdown-menu, context-menu, menubar

- [ ] Glass material on overlays with `backdrop-filter`; fallback for browsers without support
- [ ] Focus trapping and escape behavior unchanged from Base UI
- [ ] Performance check: no dropped frames opening a dialog on a mid-range device

**Exit:** overlay demo page passes contrast and a11y checks in all materials.

## Milestone 5: Navigation and containers

tabs, accordion, collapsible, card, separator, scroll-area, navigation-menu, breadcrumb, pagination, sidebar, resizable

- [ ] Containers use `--surface-container` (leather in mixed mode)
- [ ] Flat variants on large surfaces (card, sidebar)
- [ ] Tabs and navigation states look physical but stay readable

**Exit:** an app-shell demo (sidebar + tabs + cards) runs smoothly with no layout shifts.

## Milestone 6: Data display and feedback

table, badge, avatar, alert, skeleton, toast/sonner, calendar, date-picker, chart, carousel, command, aspect-ratio, kbd, spinner, empty, item

- [ ] Use Base UI where it has an equivalent; otherwise follow shadcn's own library choice
- [ ] Table and list rendering stays fast with 1,000+ rows (flat variant)
- [ ] Chart colors work on every material and theme

**Exit:** dashboard demo renders all components; performance budget met.

## Milestone 7: Registry, docs, release

- [ ] Every component installs via `npx shadcn add <registry-url>/<name>` into a fresh project
- [ ] Registry dependencies and CSS variables auto-installed
- [ ] Docs site: install, theming, adding a material, overriding role mappings
- [ ] Live preview page per component, per material
- [ ] Accessibility audit (axe + manual keyboard and screen-reader pass)
- [ ] Versioning, changelog, license, README
- [ ] Public release

**Exit:** a clean install of any component works in a new project; docs complete.

## Risks

- **Contrast:** realistic textures hurt text legibility. Mitigate with the CI contrast checker from Milestone 1.
- **Performance:** layered shadows and filters are expensive. Use flat variants on large surfaces and limit `backdrop-filter` to overlays.
- **Scope:** about 50 components x 3 materials x 2 themes. Ship milestones incrementally; do not skip the review gates.
- **Base UI gaps:** not every shadcn component has a Base UI primitive. Decide per component in the milestone that includes it.
- **Upstream drift:** Base UI is shadcn's default base now, so its components change under us. Pin the CLI version and re-diff every component on upgrade.
- **Registry addresses:** cross-component dependencies use the hosted URL, so a
  broken deploy breaks installs. Deploy the empty registry before Milestone 2 so
  every install test runs against a real URL, and add versioned paths
  (`/r/v1/…`) if that ever feels fragile.
- **Silent empty items:** `shadcn registry validate` accepts an item with no files. `scripts/registry-lint.mjs` closes that gap; keep it in CI.

## Out of scope (for now)

- Additional materials beyond metal, leather, glass (add after Milestone 7)
- Raster texture packs
- Non-React frameworks
