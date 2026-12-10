"use client";

import { cn } from "cn";
import { OTPInput, OTPInputContext } from "input-otp";
import { MinusIcon } from "lucide-react";
import * as React from "react";

function InputOTP({
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
}) {
  return (
    <OTPInput
      data-slot="input-otp"
      containerClassName={cn("flex items-center has-disabled:opacity-50", containerClassName)}
      spellCheck={false}
      className={cn("disabled:cursor-not-allowed", className)}
      {...props}
    />
  );
}

function InputOTPGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-otp-group"
      className={cn(
        "skeu-surface skeu-surface-inset relative flex items-center rounded-lg bg-[color:var(--surface-inset-bg)] bg-[image:var(--surface-image-inset)] text-[color:var(--surface-inset-fg)] shadow-[var(--surface-shadow-inset)] has-aria-invalid:bg-[image:var(--surface-image-raised-invalid)] has-aria-invalid:shadow-[var(--surface-shadow-raised-invalid)]",
        className,
      )}
      {...props}
    />
  );
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number;
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(
        "relative flex size-8 items-center justify-center border-r border-[color:var(--surface-inset-edge)] text-sm transition-[box-shadow] outline-none first:rounded-l-lg last:rounded-r-lg last:border-r-0 data-[active=true]:z-10",
        className,
      )}
      {...props}
    >
      {char}
      {hasFakeCaret && (
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="skeu-caret h-4 w-px bg-[color:var(--surface-inset-fg)] duration-1000" />
        </div>
      )}
    </div>
  );
}

function InputOTPSeparator({ ...props }: React.ComponentProps<"div">) {
  return (
    // biome-ignore lint/a11y/useSemanticElements: upstream markup; a <hr> would not accept children
    <div
      data-slot="input-otp-separator"
      className="flex items-center text-[color:var(--surface-inset-fg-muted)] [&_svg:not([class*='size-'])]:size-4"
      role="separator"
      {...props}
    >
      <MinusIcon />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot };
