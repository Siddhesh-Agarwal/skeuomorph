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
- Primitives: Base UI (`@base-ui/react`), not Radix
- Styling: Tailwind CSS v4 + CSS variables
- Visual direction: realistic materials (metal, leather, glass)
- Material application: both modes, switchable
  - Single material for all roles (`data-material="metal|leather|glass"`)
  - Mixed (`data-material="mixed"`: controls=metal, containers=leather, overlays=glass)
  - Users can override role mappings in their own CSS
- Distribution: custom shadcn registry (`registry.json` + `shadcn build`)

## Architecture

Two token layers:

1. **Material tokens**: `--mat-metal-*`, `--mat-leather-*`, `--mat-glass-*`.
   Each defines: background, noise, highlight, shadow, edge, foreground.
2. **Role tokens**: `--surface-control`, `--surface-container`, `--surface-overlay`.
   Components reference ONLY role tokens, never material tokens.

Global rules:

- One light source: a single `--light-angle` variable drives all highlights and shadows.
- `backdrop-filter` only on overlays.
- Large surfaces (card, table, sidebar) use a flat variant of the material.
- Light and dark mode for every material.
- Honor `prefers-reduced-motion` and `prefers-contrast`.
- Adding a new material requires zero component changes.

## Milestone 0: Repo and tooling

- [ ] Monorepo or single repo structure decided and documented
- [ ] TypeScript, ESLint, Prettier, Tailwind v4 configured
- [ ] Demo/docs app scaffolded (Next.js or Vite)
- [ ] shadcn registry skeleton (`registry.json`) builds with zero components
- [ ] CI: lint, typecheck, build

**Exit:** `build` passes in CI; empty registry builds; demo app runs.

## Milestone 1: Token system and tooling

- [ ] Material tokens for metal, leather, glass (light + dark)
- [ ] Role tokens and `data-material` switching (single and mixed modes)
- [ ] `--light-angle` driven highlights and shadows
- [ ] SVG noise/texture utilities (no raster images)
- [ ] Flat variants for large surfaces
- [ ] Demo shell: material switcher (metal / leather / glass / mixed) and light/dark toggle
- [ ] Contrast checker script (WCAG AA) over material x theme x state; fails CI on violation
- [ ] Reduced-motion and high-contrast handling

**Exit:** a token-only test page renders all materials in both themes; contrast script runs in CI.
**Review gate:** show token definitions for one material before building the rest.

## Milestone 2: Core controls

button, input, textarea, label, checkbox, radio-group, switch, toggle, toggle-group

- [ ] All variants and sizes match shadcn (e.g. button: default, secondary, destructive, outline, ghost, link)
- [ ] States: hover, active (pressed), focus-visible, disabled, invalid
- [ ] Focus ring visible on every material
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

## Out of scope (for now)

- Additional materials beyond metal, leather, glass (add after Milestone 7)
- Raster texture packs
- Non-React frameworks
