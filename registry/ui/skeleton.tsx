import { cn } from "cn";

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn(
        "animate-pulse rounded-md bg-(--surface-inset-bg) shadow-(--surface-shadow-inset) motion-reduce:animate-none",
        className,
      )}
      {...props}
    />
  );
}

export { Skeleton };
