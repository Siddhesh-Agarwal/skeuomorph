"use client";

import { Separator as SeparatorPrimitive } from "@base-ui/react/separator";
import { cn } from "cn";

function Separator({ className, orientation = "horizontal", ...props }: SeparatorPrimitive.Props) {
  return (
    <SeparatorPrimitive
      data-slot="separator"
      orientation={orientation}
      className={cn(
        "shrink-0 bg-[color:var(--surface-container-edge)] shadow-[0_1px_0_var(--surface-container-highlight)] data-horizontal:h-px data-horizontal:w-full data-vertical:w-px data-vertical:self-stretch data-vertical:shadow-[1px_0_0_var(--surface-container-highlight)]",
        className,
      )}
      {...props}
    />
  );
}

export { Separator };
