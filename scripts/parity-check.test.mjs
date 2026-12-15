import assert from "node:assert/strict";
import { test } from "node:test";
import { checkParity, mapModule } from "./parity-check.mjs";

const upstream = `
"use client"

import { Example as ExamplePrimitive } from "@base-ui/react/example"
import { cn } from "cn"

import { IconPlaceholder } from "@/app/(create)/components/icon-placeholder"

function Example({ className, ...props }: ExamplePrimitive.Props) {
  return (
    <ExamplePrimitive.Root
      data-slot="example"
      className={cn("peer flex size-4 border border-input", className)}
      {...props}
    >
      <ExamplePrimitive.Indicator data-slot="example-indicator">
        <IconPlaceholder lucide="CheckIcon" tabler="IconCheck" />
      </ExamplePrimitive.Indicator>
    </ExamplePrimitive.Root>
  )
}

export { Example }
`;

const restyled = `
"use client"

import { CheckIcon } from "lucide-react"
import { Example as ExamplePrimitive } from "@base-ui/react/example"
import { cn } from "cn"

function Example({ className, ...props }: ExamplePrimitive.Props) {
  return (
    <ExamplePrimitive.Root
      data-slot="example"
      className={cn("relative skeu-surface bg-[color:var(--surface-control-bg)]", className)}
      {...props}
    >
      <ExamplePrimitive.Indicator data-slot="example-indicator">
        <CheckIcon />
      </ExamplePrimitive.Indicator>
    </ExamplePrimitive.Root>
  )
}

export { Example }
`;

const cvaUpstream = `
import { cva } from "class-variance-authority"

const variants = cva("base classes", {
  variants: {
    variant: { default: "bg-primary", ghost: "hover:bg-muted" },
    size: { default: "h-8", sm: "h-7" },
  },
  defaultVariants: { variant: "default", size: "default" },
})
`;

const cvaRestyled = `
import { cva } from "class-variance-authority"

const variants = cva("leather classes", {
  variants: {
    variant: { default: "bg-[color:var(--surface-control-bg)]", ghost: "hover:underline" },
    size: { default: "h-8", sm: "h-7" },
  },
  defaultVariants: { variant: "default", size: "default" },
})
`;

test("identical files have parity", () => {
  assert.deepEqual(checkParity(upstream, upstream).problems, []);
});

test("class strings and cva values may change", () => {
  assert.deepEqual(checkParity(upstream, restyled).problems, []);
  assert.deepEqual(checkParity(cvaUpstream, cvaRestyled).problems, []);
});

test("a changed data-slot is a parity break", () => {
  const shipped = restyled.replace('data-slot="example-indicator"', 'data-slot="example-dot"');
  const { ok, problems } = checkParity(upstream, shipped);
  assert.equal(ok, false);
  assert.match(problems.join("\n"), /example-dot|example-indicator/);
});

test("a renamed prop is a parity break", () => {
  const shipped = restyled.replace("{ className, ...props }", "{ classNames, ...props }");
  const { ok, problems } = checkParity(upstream, shipped);
  assert.equal(ok, false);
  assert.match(problems.join("\n"), /classNames|className/);
});

test("an added element is a parity break", () => {
  const shipped = restyled.replace("<CheckIcon />", '<span data-slot="extra"><CheckIcon /></span>');
  const { ok, problems } = checkParity(upstream, shipped);
  assert.equal(ok, false);
  assert.ok(problems.length > 0);
});

test("a changed variant key is a parity break", () => {
  const shipped = cvaRestyled.replace("ghost: ", "quiet: ");
  assert.equal(checkParity(cvaUpstream, shipped).ok, false);
});

test("a changed default variant is a parity break", () => {
  const shipped = cvaRestyled.replace('size: "default"', 'size: "sm"');
  assert.equal(checkParity(cvaUpstream, shipped).ok, false);
});

test("an unrelated import change is a parity break", () => {
  const shipped = restyled.replace('"@base-ui/react/example"', '"@base-ui/react/other"');
  assert.equal(checkParity(upstream, shipped).ok, false);
});

test("a missing pristine upstream copy is reported by the CLI, not silently ignored", async () => {
  const { missingUpstream } = await import("./parity-check.mjs");
  const result = missingUpstream(["button"], ["input"]);
  assert.deepEqual(result, ["button"]);
});

const withDefaults = `
function Example({ className, variant = "default", size = "default", ...props }) {
  return <Root data-slot="example" style={{ "--gap": 2 }} {...props} />
}
export { Example }
`;

test("a changed default prop value is a parity break", () => {
  const shipped = withDefaults.replace('variant = "default"', 'variant = "outline"');
  assert.equal(checkParity(withDefaults, shipped).ok, false);
});

test("a changed object key is a parity break", () => {
  const shipped = withDefaults.replace('"--gap"', '"--spx"');
  assert.equal(checkParity(withDefaults, shipped).ok, false);
});

const multiIcon = restyled.replace(
  'import { CheckIcon } from "lucide-react"',
  'import { CheckIcon, XIcon } from "lucide-react"',
);

test("one component may import several icons where upstream had a placeholder", () => {
  assert.deepEqual(checkParity(upstream, multiIcon).problems, []);
});

const cnAttribute = `
function Example({ containerClassName, ...props }) {
  return <Root containerClassName={cn("one", containerClassName)} {...props} />
}
export { Example }
`;

test("a class string passed through cn may change", () => {
  const shipped = cnAttribute.replace('cn("one"', 'cn("two"');
  assert.deepEqual(checkParity(cnAttribute, shipped).problems, []);
});

test("a non-class argument inside cn still has to match", () => {
  const withOptions = `
function Example() {
  return <Root containerClassName={cn("one", { "data-x": true })} />
}
export { Example }
`;
  const shipped = withOptions.replace('"data-x"', '"data-y"');
  assert.equal(checkParity(withOptions, shipped).ok, false);
});

test("hook modules normalize to the skeuomorph hooks group", () => {
  assert.equal(mapModule("@/registry/base-nova/hooks/use-mobile"), "@/registry/hooks/use-mobile");
});
