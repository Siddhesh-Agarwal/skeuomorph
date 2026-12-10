import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-transparent bg-clip-padding text-sm font-medium whitespace-nowrap transition-[background-image,box-shadow,transform,filter] duration-[var(--surface-transition-duration)] ease-[var(--surface-transition-easing)] outline-none select-none focus-visible:ring-2 focus-visible:ring-[color:var(--surface-focus-ring)] active:translate-y-px disabled:pointer-events-none disabled:opacity-50 aria-invalid:bg-[image:var(--surface-image-raised-invalid)] aria-invalid:text-[color:var(--surface-danger-fg)] aria-invalid:shadow-[var(--surface-shadow-raised-invalid)] [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "skeu-surface skeu-surface-control relative bg-[color:var(--surface-control-bg)] bg-[image:var(--surface-image-raised)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-raised)] hover:bg-[image:var(--surface-image-raised-hover)] active:bg-[image:var(--surface-image-raised-pressed)] active:shadow-[var(--surface-shadow-raised-pressed)]",
        outline:
          "skeu-surface skeu-surface-control relative bg-[color:var(--surface-control-bg)] bg-[image:var(--surface-image-flat)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-flat)] hover:bg-[image:var(--surface-image-raised-hover)] active:bg-[image:var(--surface-image-raised-pressed)] active:shadow-[var(--surface-shadow-raised-pressed)]",
        secondary:
          "skeu-surface skeu-surface-control relative bg-[color:var(--surface-container-bg)] bg-[image:var(--surface-image-flat)] text-[color:var(--surface-container-fg)] shadow-[var(--surface-shadow-flat)] hover:bg-[image:var(--surface-image-flat-hover)] active:bg-[image:var(--surface-image-raised-pressed)] active:shadow-[var(--surface-shadow-raised-pressed)]",
        ghost:
          "text-[color:var(--surface-control-fg)] hover:bg-[color:var(--surface-state-hover)] hover:text-[color:var(--surface-control-fg)] active:translate-y-0",
        destructive:
          "skeu-surface skeu-surface-control relative bg-[color:var(--surface-control-bg)] bg-[image:var(--surface-image-raised-invalid)] text-[color:var(--surface-danger-fg)] shadow-[var(--surface-shadow-raised-invalid)] hover:brightness-105 active:shadow-[var(--surface-shadow-raised-pressed)] active:brightness-100",
        link: "text-[color:var(--surface-control-fg)] underline-offset-4 hover:underline active:translate-y-0",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] in-data-[slot=button-group]:rounded-lg has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-9 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] in-data-[slot=button-group]:rounded-lg [&_svg:not([class*='size-'])]:size-3",
        "icon-sm":
          "size-7 rounded-[min(var(--radius-md),12px)] in-data-[slot=button-group]:rounded-lg",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  );
}

export { Button, buttonVariants };
