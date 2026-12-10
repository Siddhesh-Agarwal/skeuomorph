"use client";

import { Toggle as TogglePrimitive } from "@base-ui/react/toggle";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const toggleVariants = cva(
  "group/toggle relative inline-flex items-center justify-center gap-1 rounded-lg text-sm font-medium whitespace-nowrap transition-[background-image,box-shadow,color] duration-[var(--surface-transition-duration)] outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--surface-focus-ring)] disabled:pointer-events-none disabled:opacity-50 aria-pressed:bg-[image:var(--surface-image-checked)] aria-pressed:text-[color:var(--surface-checked-fg)] aria-pressed:shadow-[var(--surface-shadow-checked)] aria-pressed:[--skeu-stitch-color:var(--surface-checked-stitch)] data-[state=on]:bg-[image:var(--surface-image-checked)] data-[state=on]:text-[color:var(--surface-checked-fg)] data-[state=on]:shadow-[var(--surface-shadow-checked)] data-[state=on]:[--skeu-stitch-color:var(--surface-checked-stitch)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "hover:bg-[color:var(--surface-state-hover)] hover:text-[color:var(--surface-control-fg)]",
        outline:
          "skeu-surface skeu-surface-control bg-[color:var(--surface-control-bg)] bg-[image:var(--surface-image-flat)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-flat)] hover:bg-[image:var(--surface-image-raised-hover)]",
      },
      size: {
        default:
          "h-8 min-w-8 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        sm: "h-7 min-w-7 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 min-w-9 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Toggle({
  className,
  variant = "default",
  size = "default",
  ...props
}: TogglePrimitive.Props & VariantProps<typeof toggleVariants>) {
  return (
    <TogglePrimitive
      data-slot="toggle"
      className={cn(toggleVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Toggle, toggleVariants };
