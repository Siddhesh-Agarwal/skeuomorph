/**
 * The only place a component is allowed to decide what a surface looks like.
 *
 * These strings reference role tokens (`--surface-<role>-<property>`) exclusively. The
 * `skeu-surface-<role>` marker is what the theme uses to place the stitched
 * inlay, so every surface string must carry it. Shipped to consumers as a
 * registry lib item.
 */
const raised =
  "relative skeu-surface skeu-surface-control bg-[color:var(--surface-control-bg)] bg-[image:var(--surface-image-raised)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-raised)]";
const flat =
  "relative skeu-surface skeu-surface-container bg-[color:var(--surface-container-bg)] bg-[image:var(--surface-image-flat)] text-[color:var(--surface-container-fg)] shadow-[var(--surface-shadow-flat)]";
const overlay =
  "relative skeu-surface skeu-surface-overlay bg-[color:var(--surface-overlay-bg)] bg-[image:var(--surface-image-overlay)] text-[color:var(--surface-overlay-fg)] shadow-[var(--surface-shadow-overlay)]";
const inset =
  "relative skeu-surface skeu-surface-inset bg-[color:var(--surface-inset-bg)] bg-[image:var(--surface-image-inset)] text-[color:var(--surface-inset-fg)] shadow-[var(--surface-shadow-inset)]";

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
