"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { surface } from "@/registry/lib/surface";

const themes = ["light", "dark"] as const;
const themeKey = "skeuomorph:theme";

type Theme = (typeof themes)[number];

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  const chooseTheme = (next: Theme) => {
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    localStorage.setItem(themeKey, next);
  };

  return (
    <fieldset
      className={cn(
        surface.container,
        "flex w-fit shrink-0 flex-wrap items-center gap-1 px-3 py-2",
      )}
    >
      <legend className="sr-only">Theme</legend>
      <span aria-hidden="true" className="mr-1 text-xs tracking-wider uppercase opacity-70">
        Theme
      </span>
      {themes.map((name) => (
        <button
          aria-pressed={theme === name}
          className={cn(
            surface.control,
            "rounded-md px-3 py-1 text-sm capitalize",
            theme === name && "ring-2 ring-[color:var(--surface-focus-ring)]",
          )}
          key={name}
          onClick={() => chooseTheme(name)}
          type="button"
        >
          {name}
        </button>
      ))}
    </fieldset>
  );
}
