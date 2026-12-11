import { cn } from "cn";
import type * as React from "react";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "skeu-surface skeu-surface-inset relative flex field-sizing-content min-h-16 w-full rounded-lg border border-transparent bg-(--surface-inset-bg) bg-(image:--surface-image-inset) px-3.5 py-2.5 text-base text-(--surface-inset-fg) shadow-(--surface-shadow-inset) transition-[background-image,box-shadow] duration-(--surface-transition-duration) outline-none placeholder:text-(--surface-inset-fg-muted) disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:bg-(image:--surface-image-raised-invalid) aria-invalid:shadow-(--surface-shadow-raised-invalid) md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
