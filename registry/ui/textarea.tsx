import { cn } from "cn";
import type * as React from "react";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        "skeu-surface skeu-surface-inset relative flex field-sizing-content min-h-16 w-full rounded-lg border border-transparent bg-[color:var(--surface-inset-bg)] bg-[image:var(--surface-image-inset)] px-2.5 py-2 text-base text-[color:var(--surface-inset-fg)] shadow-[var(--surface-shadow-inset)] transition-[background-image,box-shadow] duration-[var(--surface-transition-duration)] outline-none placeholder:text-[color:var(--surface-inset-fg-muted)] focus-visible:ring-2 focus-visible:ring-[color:var(--surface-focus-ring)] disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:bg-[image:var(--surface-image-raised-invalid)] aria-invalid:text-[color:var(--surface-danger-fg)] aria-invalid:shadow-[var(--surface-shadow-raised-invalid)] md:text-sm",
        className,
      )}
      {...props}
    />
  );
}

export { Textarea };
