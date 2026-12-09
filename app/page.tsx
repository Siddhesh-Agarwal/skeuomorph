import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { surface } from "@/registry/lib/surface";
import { MaterialSwitcher } from "./material-switcher";

const roles = [
  {
    name: "Control",
    usage: "Buttons, inputs, toggles",
    className: surface.control,
    muted: surface.controlMuted,
  },
  {
    name: "Container",
    usage: "Cards, panels, sidebars",
    className: surface.container,
    muted: surface.containerMuted,
  },
  {
    name: "Overlay",
    usage: "Dialogs, popovers, menus",
    className: surface.overlay,
    muted: surface.overlayMuted,
  },
  {
    name: "Inset",
    usage: "Tracks, wells, filled slots",
    className: surface.inset,
    muted: surface.insetMuted,
  },
];

const states: { name: string; className?: string; style?: CSSProperties }[] = [
  { name: "Rest" },
  { name: "Hover", style: { backgroundImage: "var(--surface-image-raised-hover)" } },
  {
    name: "Pressed",
    style: {
      backgroundImage: "var(--surface-image-raised-pressed)",
      boxShadow: "var(--surface-shadow-raised-pressed)",
    },
  },
  { name: "Focus", className: "ring-2 ring-[color:var(--surface-focus-ring)]" },
  { name: "Disabled", style: { opacity: "var(--surface-state-disabled-opacity)" } },
  {
    name: "Invalid",
    style: {
      backgroundImage: "var(--surface-image-raised-invalid)",
      boxShadow: "var(--surface-shadow-raised-invalid)",
    },
  },
];

function Label({ children }: { children: ReactNode }) {
  return <span className="text-xs tracking-wider uppercase opacity-70">{children}</span>;
}

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16">
      <header className="flex flex-col gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-4xl font-semibold tracking-tight">Skeuomorph</h1>
          <p className="max-w-2xl text-lg">
            Token-only test page. Every surface below is painted from role tokens, so switching the
            material or theme changes nothing about the markup.
          </p>
        </div>
        <MaterialSwitcher />
      </header>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Surface roles</h2>
          <p className="text-sm opacity-70">
            Four roles cover every component. Text colors are part of the role, not the component.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {roles.map((role) => (
            <div
              className={cn(role.className, "flex flex-col gap-1 rounded-lg p-5")}
              key={role.name}
            >
              <Label>{role.name}</Label>
              <p className="font-medium">The quick brown fox</p>
              <p className={role.muted}>Jumps over the lazy dog</p>
              <p className="mt-2 text-sm opacity-70">{role.usage}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Control states</h2>
          <p className="text-sm opacity-70">
            State tints are theme-level, so they sit over any material. Disabled controls are exempt
            from WCAG text contrast and are shown at half opacity.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {states.map((state) => (
            <div className="flex flex-col gap-2" key={state.name}>
              <div
                className={cn(
                  surface.control,
                  "flex items-center justify-center rounded-md px-4 py-3 text-sm",
                  state.className,
                )}
                style={state.style}
              >
                {state.name}
              </div>
              <span className="text-xs opacity-70">{state.name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Large surfaces</h2>
          <p className="text-sm opacity-70">
            Flat variants carry large areas; the inset well sits inside a container without adding
            another border color.
          </p>
        </div>
        <div className={cn(surface.container, "flex flex-col gap-6 rounded-xl p-6")}>
          <div className="flex flex-col gap-1">
            <p className="text-lg font-medium">Container</p>
            <p className={surface.muted}>
              Cards and panels use the flat recipe: noise plus a single top highlight.
            </p>
          </div>
          <div className={cn(surface.inset, "rounded-lg px-4 py-6")}>
            <p className={surface.insetMuted}>Inset well for tracks and filled slots.</p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className={cn(surface.overlay, "rounded-lg p-4")}>
              <p className="font-medium">Overlay</p>
              <p className={surface.overlayMuted}>
                Glass in mixed mode, blurred over what is behind it.
              </p>
            </div>
            <div className={cn(surface.control, "rounded-lg p-4")}>
              <p className="font-medium">Control</p>
              <p className={surface.controlMuted}>Raised, with a lit top edge and a 1px rim.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
