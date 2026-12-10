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
      className={cn(surface.container, "flex w-fit shrink-0 items-center gap-3 rounded-lg p-3")}
    >
      <legend className="sr-only">Theme</legend>
      <span aria-hidden="true" className="text-xs tracking-wider uppercase opacity-70">
        Theme
      </span>
      <div className="flex items-center gap-1">
        {themes.map((name) => (
          <button
            aria-pressed={theme === name}
            className={cn(
              "rounded-md px-3 py-1 text-sm capitalize transition-colors focus-visible:ring-2 focus-visible:ring-[color:var(--surface-focus-ring)]",
              theme === name
                ? "bg-[color:var(--surface-control-bg)] text-[color:var(--surface-control-fg)] shadow-[var(--surface-shadow-raised)]"
                : "text-[color:var(--surface-container-fg-muted)] hover:bg-[color:var(--surface-state-hover)] hover:text-[color:var(--surface-container-fg)]",
            )}
            key={name}
            onClick={() => chooseTheme(name)}
            type="button"
          >
            {name}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
