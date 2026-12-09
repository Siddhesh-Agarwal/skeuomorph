/**
 * The only place a component is allowed to decide what a surface looks like.
 *
 * These strings reference role tokens (`--surface-*`) exclusively, so a
 * component never learns which material is active. Shipped to consumers as a
 * registry lib item.
 */
const raised =
  "bg-[color:var(--surface-control)] bg-[image:var(--surface-image-raised)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-raised)]";
const flat =
  "bg-[color:var(--surface-container)] bg-[image:var(--surface-image-flat)] text-[color:var(--surface-container-fg)] shadow-[var(--surface-shadow-flat)]";
const glassy =
  "bg-[color:var(--surface-overlay)] bg-[image:var(--surface-image-raised)] text-[color:var(--surface-overlay-fg)] shadow-[var(--surface-shadow-raised)]";
const inset =
  "bg-[color:var(--surface-inset)] bg-[image:var(--surface-image-inset)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-inset)]";

export const surface = {
  control: raised,
  container: flat,
  overlay: glassy,
  inset,
  muted: "text-[color:var(--surface-container-fg-muted)]",
} as const;
