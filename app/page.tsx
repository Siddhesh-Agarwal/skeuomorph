import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";
import { surface } from "@/registry/lib/surface";
import { Button } from "@/registry/ui/button";
import { Checkbox } from "@/registry/ui/checkbox";
import { Input } from "@/registry/ui/input";
import { Label as FieldLabel } from "@/registry/ui/label";
import { RadioGroup, RadioGroupItem } from "@/registry/ui/radio-group";
import { Switch } from "@/registry/ui/switch";
import { Textarea } from "@/registry/ui/textarea";
import { Toggle } from "@/registry/ui/toggle";
import { ToggleGroup, ToggleGroupItem } from "@/registry/ui/toggle-group";
import { FormDemo, PopupDemo } from "./form-demo";
import { NavigationDemo } from "./navigation-demo";
import { OverlayDemo } from "./overlay-demo";
import { ThemeToggle } from "./theme-toggle";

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
  {
    name: "Focus",
    className: "outline-2 outline-offset-2 outline-[color:var(--surface-focus-ring)]",
  },
  { name: "Disabled", style: { opacity: "var(--surface-state-disabled-opacity)" } },
  {
    name: "Invalid",
    style: {
      backgroundImage: "var(--surface-image-raised-invalid)",
      boxShadow: "var(--surface-shadow-raised-invalid)",
    },
  },
];

const sizes = [
  { name: "xs", className: "h-6 px-2 text-xs" },
  { name: "sm", className: "h-8 px-3 text-sm" },
  { name: "md", className: "h-9 px-4 text-sm" },
  { name: "lg", className: "h-11 px-5" },
  { name: "pill", className: "h-8 rounded-full px-4 text-sm" },
];

function Label({ children }: { children: ReactNode }) {
  return <span className="text-xs tracking-wider uppercase opacity-70">{children}</span>;
}

export default function Home() {
  return (
    <main className="mx-auto flex max-w-5xl flex-col gap-16 px-6 py-16">
      <header className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
        <div className="flex max-w-2xl flex-col gap-2">
          <h1 className="text-4xl font-semibold tracking-tight">Skeuomorph</h1>
          <p className="text-lg">
            A leather-only token system. Every surface below is painted from role tokens, so
            switching the theme changes nothing about the markup.
          </p>
        </div>
        <ThemeToggle />
      </header>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Surface roles</h2>
          <p className="text-sm opacity-70">
            Four roles cover every component. Text colors and the stitched seam belong to the role,
            not the component.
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
            State tints are theme-level, so they sit over the leather. Disabled controls are exempt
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
          <h2 className="text-sm font-medium tracking-wider uppercase">Scale</h2>
          <p className="text-sm opacity-70">
            The stitch sits 2px inside controls, 3px inside wells and 8px inside panels, so it
            clears the text at every size.
          </p>
        </div>
        <div className="flex flex-wrap items-end gap-3">
          {sizes.map((size) => (
            <div
              className={cn(surface.control, "flex items-center rounded-md", size.className)}
              key={size.name}
            >
              {size.name}
            </div>
          ))}
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Buttons</h2>
          <p className="text-sm opacity-70">
            Every variant is the same leather, cut differently: raised, flat, engraved or bare.
          </p>
        </div>
        <div className={cn(surface.container, "flex flex-col gap-4 rounded-xl p-6")}>
          <div className="flex flex-wrap items-center gap-3">
            <Button>Default</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="destructive">Destructive</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="link">Link</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button>Default</Button>
            <Button size="lg">Large</Button>
            <Button size="icon" aria-label="Icon button">
              +
            </Button>
            <Button disabled>Disabled</Button>
            <Button variant="destructive" aria-invalid>
              Invalid
            </Button>
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Fields and toggles</h2>
          <p className="text-sm opacity-70">
            Inputs sit in a stitched well. Checked controls are stamped with the same dark leather,
            so the state reads without color alone.
          </p>
        </div>
        <div className={cn(surface.container, "grid gap-6 rounded-xl p-6 sm:grid-cols-2")}>
          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="demo-name">Name</FieldLabel>
            <Input id="demo-name" placeholder="Ada Lovelace" />
          </div>
          <div className="flex flex-col gap-2">
            <FieldLabel htmlFor="demo-invalid">Email</FieldLabel>
            <Input id="demo-invalid" aria-invalid defaultValue="not-an-email" />
          </div>
          <div className="flex flex-col gap-2 sm:col-span-2">
            <FieldLabel htmlFor="demo-notes">Notes</FieldLabel>
            <Textarea id="demo-notes" placeholder="A leather-bound ledger" />
          </div>
          <div className="flex flex-col gap-3">
            <FieldLabel htmlFor="demo-check">
              <Checkbox id="demo-check" defaultChecked />
              Checkbox
            </FieldLabel>
            <FieldLabel htmlFor="demo-switch">
              <Switch id="demo-switch" defaultChecked />
              Switch
            </FieldLabel>
            <div className="flex items-center gap-2">
              <Toggle aria-label="Toggle bold">B</Toggle>
              <Toggle variant="outline" aria-label="Toggle outline">
                O
              </Toggle>
              <ToggleGroup defaultValue={["left"]} aria-label="Alignment">
                <ToggleGroupItem value="left">Left</ToggleGroupItem>
                <ToggleGroupItem value="center">Center</ToggleGroupItem>
                <ToggleGroupItem value="right">Right</ToggleGroupItem>
              </ToggleGroup>
            </div>
          </div>
          <RadioGroup defaultValue="standard" aria-label="Shipping">
            <FieldLabel htmlFor="ship-standard">
              <RadioGroupItem id="ship-standard" value="standard" />
              Standard
            </FieldLabel>
            <FieldLabel htmlFor="ship-express">
              <RadioGroupItem id="ship-express" value="express" />
              Express
            </FieldLabel>
            <FieldLabel htmlFor="ship-disabled">
              <RadioGroupItem id="ship-disabled" value="disabled" disabled />
              Unavailable
            </FieldLabel>
          </RadioGroup>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Selection and form</h2>
          <p className="text-sm opacity-70">
            Slider and progress ride in an inset groove, filled with stamped leather. The invalid
            field carries a rim; its copy stays ink.
          </p>
        </div>
        <div className={cn(surface.container, "rounded-xl p-6")}>
          <FormDemo />
        </div>
        <div className={cn(surface.container, "rounded-xl p-6")}>
          <div className="flex flex-col gap-3">
            <p className="max-w-xl text-sm opacity-70">
              Select and combobox popups paint the overlay role: deeper leather, a 32px shadow and a
              4px seam.
            </p>
            <PopupDemo />
          </div>
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">Overlays and menus</h2>
          <p className="text-sm opacity-70">
            Popups sit on deeper leather with a leather-tinted scrim and no blur. Modal panels keep
            the 8px seam; menus and compact popups tighten it to 4px. Destructive rows are stamped
            in oxblood, not red ink.
          </p>
        </div>
        <div className={cn(surface.container, "rounded-xl p-6")}>
          <OverlayDemo />
        </div>
      </section>

      <section className="flex flex-col gap-4">
        <div className="flex flex-col gap-1">
          <h2 className="text-sm font-medium tracking-wider uppercase">
            Navigation and containers
          </h2>
          <p className="text-sm opacity-70">
            Flat containers hold the app shell, while active tabs and sidebar rows are stamped with
            the checked patch and cream thread.
          </p>
        </div>
        <NavigationDemo />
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
                Deeper leather and a 32px shadow, for dialogs and popovers.
              </p>
            </div>
            <div className={cn(surface.control, "rounded-lg p-4")}>
              <p className="font-medium">Control</p>
              <p className={surface.controlMuted}>
                Raised, with a lit top edge, a 1px rim and a stitched seam.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
