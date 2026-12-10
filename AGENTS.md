# AGENTS.md

Registry-first project: shadcn/ui components reskinned in leather on Base UI.
The deliverable is the registry at `https://skeuomorph.siddhesh.cc`;
the Next app in `app/` is docs and demo, not the product.

## Read before changing anything

- `PLAN.md` — milestones, decisions, risks. Work one milestone at a time, show the
  planned file changes first, wait for approval, tick the boxes as you go.
- `docs/superpowers/specs/2026-12-09-skeuomorph-design.md` — the design.
- `docs/superpowers/plans/` — the task list for the current milestone.
- An installed shadcn skill may be available under `.agents/skills/shadcn`; it is
  gitignored, so a fresh clone will not have it.

## Commands

- `pnpm verify` — the only gate: lint → typecheck → test → registry:check → build.
  Run it before claiming anything works.
- `pnpm test` — `node --test`, tests live beside the script as `*.test.mjs`.
  One file: `node --test scripts/registry-lint.test.mjs`.
- `pnpm format` — Biome, and it must keep `--write --unsafe`. Class sorting is an
  unsafe fix only; `pnpm lint` is read-only and will report unsorted classes.
- `pnpm contrast` — WCAG gate over every leather surface × theme × state.
  Grain is modelled at its mean alpha, not the extreme pixel; do not "tighten"
  it to the extreme or all visible texture fails.

Traps:

- `pnpm ci` is a pnpm builtin that does a frozen install. It does not run this
  repo's checks, and naming a script `ci` does not override it.
- `pnpm start` always fails: `next start does not work with "output: export"`.
  Preview with `pnpm dev`, or serve `out/`.
- pnpm ignores `engine-strict` in `.npmrc`. The Node guard only works because
  `pnpm-workspace.yaml` sets `engineStrict: true`.
- Biome skips markdown and `registry/upstream`; it learns the project's Tailwind
  utilities from `tailwind.stylesheet` → keep `app/globals.css` at that path.
- Generated and gitignored: `public/r/`, `out/`, `.next/`, `.superpowers/`.

## Registry invariants

- Files in `registry/ui/` are both the shipped components and what the docs app
  imports (`@/registry/ui`). Write them as they must look inside a consumer's
  project: `import { cn } from "cn"`, no app-only imports.
- A source registry lives at `registry.json` with grouped `registry/<group>/registry.json`
  files pulled in by `include`. Item file paths are relative to the declaring
  registry and may not traverse up with `..` — that is why components sit under
  `registry/` instead of `components/ui/`.
- Cross-item `registryDependencies` use the hosted address
  `https://skeuomorph.siddhesh.cc/r/<item>.json`. A bare name like `"button"` means
  the official shadcn item and would install upstream's version over ours.
- `shadcn registry validate` accepts an item with no `files` and `shadcn build`
  happily publishes that empty item. `scripts/registry-lint.mjs` is the guard —
  do not remove or bypass it, and cover new rules with tests there.
- `registry/ui/button.tsx` is an unregistered reference copy from `shadcn init`.
  It joins `registry.json` in Milestone 2, not before.
- `public/r/` is published as `/r/`; `https://skeuomorph.siddhesh.cc/r/registry.json`
  is the live index.

## Component rules

- Base UI, not Radix, and parity means shadcn's **Base UI** components: `render`
  instead of `asChild` (plus `nativeButton={false}` when the target is not a
  button), `Select` requires `items`, `ToggleGroup` uses `multiple`, `Accordion`
  uses `multiple` with array defaults, `Slider` takes a scalar.
- Restyling changes class strings and `cva` values only. Keep filenames, prop
  names, `data-slot`s and markup identical to upstream; stash the pristine file in
  `registry/upstream/` before editing it.
- Components reference role tokens (`--surface-<role>-bg`, `-fg`, `-fg-muted`,
  `-edge`, `-highlight`, `-shadow`, `-noise`) and never leather tokens
  (`--mat-leather-*`). The role layer is the component contract.
- Every surface string carries `relative skeu-surface skeu-surface-<role>`. The
  theme draws the stitched seam on `::before`; audit a component's upstream file
  for `before:` before restyling it.
- The stitch is a dashed border, not a gradient. Firefox drops `oklch`
  colors inside tiny gradient stops, which made the first strip version
  invisible; do not rebuild it from gradients.
- The theme ships as `registry/theme/skeuomorph.css` (a `registry:theme` file
  item), not `cssVars`: registry `css` is a flat selector map and cannot carry
  `@media` blocks, which the reduced-motion and high-contrast rules need.
- No raster textures. Noise is SVG `feTurbulence` in a data URI.

## Deploy and CI

- **Never deploy by hand.** Cloudflare is connected to the repo and publishes
  every push to `origin/main`. Do not run `wrangler deploy`, `pnpm deploy`, or
  `pnpm dlx wrangler ...`; a feature branch or PR does not deploy.
- Static export (`output: "export"`): no route handlers, server actions, ISR, or
  optimized `next/image`. Anything server-shaped breaks the deploy, not the build.
- The custom domain is declared in `wrangler.toml`.
- `.github/workflows/ci.yml` only runs on pushes to `main` and on pull requests.
  A push to a feature branch runs nothing.
