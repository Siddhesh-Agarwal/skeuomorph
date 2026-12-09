"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { surface } from "@/registry/lib/surface";

const materials = ["metal", "leather", "glass", "mixed"] as const;
const themes = ["light", "dark"] as const;

type Material = (typeof materials)[number];
type Theme = (typeof themes)[number];

const materialKey = "skeuomorph:material";
const themeKey = "skeuomorph:theme";

export function MaterialSwitcher() {
  const [material, setMaterial] = useState<Material>("metal");
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const root = document.documentElement;
    const storedMaterial = root.getAttribute("data-material");
    if (materials.includes(storedMaterial as Material)) {
      setMaterial(storedMaterial as Material);
    }
    setTheme(root.classList.contains("dark") ? "dark" : "light");
  }, []);

  const chooseMaterial = (next: Material) => {
    setMaterial(next);
    document.documentElement.setAttribute("data-material", next);
    localStorage.setItem(materialKey, next);
  };

  const chooseTheme = (next: Theme) => {
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    document.documentElement.style.colorScheme = next;
    localStorage.setItem(themeKey, next);
  };

  return (
    <div className={cn(surface.container, "flex flex-wrap items-center gap-4 px-3 py-2")}>
      <fieldset className="flex flex-wrap items-center gap-1">
        <legend className="sr-only">Material</legend>
        <span aria-hidden="true" className="mr-1 text-xs tracking-wider uppercase opacity-70">
          Material
        </span>
        {materials.map((name) => (
          <button
            aria-pressed={material === name}
            className={cn(
              surface.control,
              "rounded-md px-3 py-1 text-sm capitalize",
              material === name && "ring-2 ring-[color:var(--surface-focus-ring)]",
            )}
            key={name}
            onClick={() => chooseMaterial(name)}
            type="button"
          >
            {name}
          </button>
        ))}
      </fieldset>

      <fieldset className="flex items-center gap-1">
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
    </div>
  );
}
