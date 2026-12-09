/**
 * The only place a component is allowed to decide what a surface looks like.
 *
 * These strings reference role tokens (`--surface-*`) exclusively, so a
 * component never learns which material is active. Shipped to consumers as a
 * registry lib item.
 */
const raised =
  "bg-[color:var(--surface-control-bg)] bg-[image:var(--surface-image-raised)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-raised)] [backdrop-filter:var(--surface-control-filter)] [-webkit-backdrop-filter:var(--surface-control-filter)]";
const flat =
  "bg-[color:var(--surface-container-bg)] bg-[image:var(--surface-image-flat)] text-[color:var(--surface-container-fg)] shadow-[var(--surface-shadow-flat)] [backdrop-filter:var(--surface-container-filter)] [-webkit-backdrop-filter:var(--surface-container-filter)]";
const overlay =
  "bg-[color:var(--surface-overlay-bg)] bg-[image:var(--surface-image-overlay)] text-[color:var(--surface-overlay-fg)] shadow-[var(--surface-shadow-overlay)] [backdrop-filter:var(--surface-overlay-filter)] [-webkit-backdrop-filter:var(--surface-overlay-filter)]";
const inset =
  "bg-[color:var(--surface-inset-bg)] bg-[image:var(--surface-image-inset)] text-[color:var(--surface-inset-fg)] shadow-[var(--surface-shadow-inset)] [backdrop-filter:var(--surface-inset-filter)] [-webkit-backdrop-filter:var(--surface-inset-filter)]";

const controlMuted = "text-[color:var(--surface-control-fg-muted)]";
const containerMuted = "text-[color:var(--surface-container-fg-muted)]";
const overlayMuted = "text-[color:var(--surface-overlay-fg-muted)]";
const insetMuted = "text-[color:var(--surface-inset-fg-muted)]";

export const surface = {
  control: raised,
  container: flat,
  overlay,
  inset,
  muted: containerMuted,
  controlMuted,
  containerMuted,
  overlayMuted,
  insetMuted,
} as const;
