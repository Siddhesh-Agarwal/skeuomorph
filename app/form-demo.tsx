"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/registry/ui/button";
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from "@/registry/ui/combobox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSeparator,
  FieldSet,
  FieldTitle,
} from "@/registry/ui/field";
import { Input } from "@/registry/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from "@/registry/ui/input-group";
import { InputOTP, InputOTPGroup, InputOTPSeparator, InputOTPSlot } from "@/registry/ui/input-otp";
import { Progress, ProgressLabel, ProgressValue } from "@/registry/ui/progress";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/registry/ui/select";
import { Slider } from "@/registry/ui/slider";

const countries = [
  { value: "in", label: "India" },
  { value: "jp", label: "Japan" },
  { value: "pt", label: "Portugal" },
];

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
];

export function FormDemo() {
  const [volume, setVolume] = useState(62);

  return (
    <FieldSet className="max-w-md">
      <FieldLegend>Workshop order</FieldLegend>
      <FieldDescription>A form built from the selection and form primitives.</FieldDescription>

      <FieldGroup>
        <Field>
          <FieldLabel htmlFor="form-name">Name</FieldLabel>
          <Input id="form-name" placeholder="Ada Lovelace" />
          <FieldDescription>Embossed onto the order slip.</FieldDescription>
        </Field>

        <Field data-invalid="true">
          <FieldLabel htmlFor="form-email">Email</FieldLabel>
          <InputGroup>
            <InputGroupAddon>
              <InputGroupText>@</InputGroupText>
            </InputGroupAddon>
            <InputGroupInput
              id="form-email"
              aria-invalid="true"
              defaultValue="ada@"
              placeholder="you@example.com"
            />
            <InputGroupAddon align="inline-end">
              <InputGroupButton size="xs" variant="ghost">
                Verify
              </InputGroupButton>
            </InputGroupAddon>
          </InputGroup>
          <FieldError>Enter a complete email address.</FieldError>
        </Field>

        <Field>
          <FieldLabel>Country</FieldLabel>
          <Select items={countries} defaultValue="in">
            <SelectTrigger className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Ship to</SelectLabel>
                {countries.map((country) => (
                  <SelectItem key={country.value} value={country.value}>
                    {country.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>

        <Field>
          <FieldLabel htmlFor="form-framework">Framework</FieldLabel>
          <Combobox items={frameworks}>
            <ComboboxInput id="form-framework" placeholder="Search frameworks" showClear />
            <ComboboxContent>
              <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
              <ComboboxList>
                {(item: (typeof frameworks)[number]) => (
                  <ComboboxItem key={item.value} value={item}>
                    {item.label}
                  </ComboboxItem>
                )}
              </ComboboxList>
            </ComboboxContent>
          </Combobox>
        </Field>

        <FieldSeparator>or</FieldSeparator>

        <Field>
          <FieldTitle>One-time code</FieldTitle>
          <InputOTP maxLength={6}>
            <InputOTPGroup>
              <InputOTPSlot index={0} />
              <InputOTPSlot index={1} />
              <InputOTPSlot index={2} />
            </InputOTPGroup>
            <InputOTPSeparator />
            <InputOTPGroup>
              <InputOTPSlot index={3} />
              <InputOTPSlot index={4} />
              <InputOTPSlot index={5} />
            </InputOTPGroup>
          </InputOTP>
        </Field>

        <Field>
          <FieldLabel htmlFor="form-volume">Ink volume</FieldLabel>
          <Slider
            id="form-volume"
            value={volume}
            onValueChange={(next) => setVolume(Array.isArray(next) ? next[0] : next)}
          />
          <FieldContent>
            <FieldDescription>{volume}% coverage</FieldDescription>
          </FieldContent>
        </Field>

        <Field>
          <Progress value={volume}>
            <ProgressLabel>Dye applied</ProgressLabel>
            <ProgressValue />
          </Progress>
        </Field>
      </FieldGroup>

      <div className="flex gap-2">
        <Button type="submit">Place order</Button>
        <Button type="button" variant="outline" className="ml-auto">
          Save draft
        </Button>
      </div>
    </FieldSet>
  );
}

export function PopupDemo() {
  return (
    <div className={cn("flex flex-col gap-3")}>
      <Select items={countries} defaultValue="jp">
        <SelectTrigger className="w-56">
          <SelectValue />
        </SelectTrigger>
        <SelectContent alignItemWithTrigger={false}>
          <SelectGroup>
            <SelectLabel>Ship to</SelectLabel>
            {countries.map((country) => (
              <SelectItem key={country.value} value={country.value}>
                {country.label}
              </SelectItem>
            ))}
          </SelectGroup>
        </SelectContent>
      </Select>
    </div>
  );
}
