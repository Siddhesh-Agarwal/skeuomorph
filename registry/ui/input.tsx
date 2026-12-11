import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";
import type * as React from "react";

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "skeu-surface skeu-surface-inset relative flex h-8 w-full min-w-0 rounded-lg border border-transparent bg-(--surface-inset-bg) bg-(image:--surface-image-inset) px-3.5 py-1.5 text-base text-(--surface-inset-fg) shadow-(--surface-shadow-inset) transition-[background-image,box-shadow] duration-(--surface-transition-duration) outline-none file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-(--surface-inset-fg) placeholder:text-(--surface-inset-fg-muted) disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:bg-(image:--surface-image-raised-invalid) aria-invalid:shadow-(--surface-shadow-raised-invalid) md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Input };
