import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import type * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "skeu-surface skeu-surface-inset relative flex h-8 w-full min-w-0 rounded-lg border border-transparent bg-[color:var(--surface-inset-bg)] bg-[image:var(--surface-image-inset)] px-2.5 py-1 text-base text-[color:var(--surface-inset-fg)] shadow-[var(--surface-shadow-inset)] transition-[background-image,box-shadow] duration-[var(--surface-transition-duration)] outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-[color:var(--surface-inset-fg)] placeholder:text-[color:var(--surface-inset-fg-muted)] focus-visible:ring-2 focus-visible:ring-[color:var(--surface-focus-ring)] disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:bg-[image:var(--surface-image-raised-invalid)] aria-invalid:text-[color:var(--surface-danger-fg)] aria-invalid:shadow-[var(--surface-shadow-raised-invalid)] md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
