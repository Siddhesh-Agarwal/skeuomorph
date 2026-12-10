"use client";

import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { cn } from "cn";
import { CheckIcon } from "lucide-react";

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer relative flex size-4 shrink-0 items-center justify-center rounded-[4px] border border-transparent bg-[color:var(--surface-inset-bg)] bg-[image:var(--surface-image-inset)] text-[color:var(--surface-checked-fg)] shadow-[var(--surface-shadow-inset)] transition-[background-image,box-shadow] duration-[var(--surface-transition-duration)] outline-none group-has-disabled/field:opacity-50 group-has-[:focus-visible]/field-label:ring-0 after:absolute after:-inset-x-3 after:-inset-y-2 focus-visible:ring-2 focus-visible:ring-[color:var(--surface-focus-ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:bg-[image:var(--surface-image-raised-invalid)] aria-invalid:shadow-[var(--surface-shadow-raised-invalid)] data-checked:bg-[image:var(--surface-image-checked)] data-checked:shadow-[var(--surface-shadow-checked)]",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator
        data-slot="checkbox-indicator"
        className="grid place-content-center text-current transition-none [&>svg]:size-3.5"
      >
        <CheckIcon />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export { Checkbox };
