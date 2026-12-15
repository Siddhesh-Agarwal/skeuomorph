import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");

test("navigation menu paints the overlay surface on the popup, not the sliding content", () => {
  const source = read("registry/ui/navigation-menu.tsx");
  const popup = /<NavigationMenuPrimitive\.Popup className="([^"]+)"/.exec(source)?.[1] ?? "";
  const content =
    /function NavigationMenuContent[\s\S]*?className=\{cn\(\s*"([^"]+)"/.exec(source)?.[1] ?? "";
  for (const token of [
    "skeu-surface",
    "skeu-surface-overlay",
    "skeu-surface-compact",
    "bg-(--surface-overlay-bg)",
    "shadow-(--surface-shadow-overlay)",
    "p-0",
  ]) {
    assert.ok(popup.includes(token), `popup missing ${token}`);
  }
  assert.ok(!content.includes("skeu-surface"), "content draws a second surface");
  assert.ok(content.includes("p-3"), "content keeps p-3 clearance");
});

test("sidebar outline button variant uses the raised control surface", () => {
  const source = read("registry/ui/sidebar.tsx");
  const variant = /outline:\s*\n?\s*"([^"]+)"/.exec(source)?.[1] ?? "";
  assert.ok(variant.includes("skeu-surface-control"), variant);
  assert.ok(!variant.includes("skeu-surface-container"), variant);
  assert.ok(variant.includes("--surface-image-raised"), variant);
});

test("collapsed sidebar fits its icon button inside the padded seam", () => {
  const source = read("registry/ui/sidebar.tsx");
  const width = Number(/SIDEBAR_WIDTH_ICON = "(\d+(?:\.\d+)?)rem"/.exec(source)?.[1]) * 16;
  const button = /group-data-\[collapsible=icon\]:size-(\d+)!/.exec(source)?.[1];
  assert.ok(width >= 48);
  assert.equal(button, "6", "icon button is 24px, fitting 12px icon-mode padding on both sides");
});

test("active sidebar sub-row icons and menu actions keep cream ink on the checked patch", () => {
  const source = read("registry/ui/sidebar.tsx");
  const subButton = source.slice(source.indexOf("function SidebarMenuSubButton"));
  assert.ok(
    subButton.includes("data-active:[&>svg]:text-(--surface-checked-fg)"),
    "sub-button icon",
  );
  const actionBase =
    /function SidebarMenuAction[\s\S]*?className: cn\(\s*"([^"]+)"/.exec(source)?.[1] ?? "";
  assert.ok(
    actionBase.includes("peer-data-active/menu-button:text-(--surface-checked-fg)"),
    "menu action active peer ink",
  );
});

test("sidebar group label has a theme focus outline", () => {
  const css = read("registry/theme/skeuomorph.css");
  assert.ok(css.includes('[data-slot="sidebar-group-label"]:focus-visible'));
});

test("demo shell keeps sidebar footer in view and scrolls the inset", () => {
  const demo = read("app/navigation-demo.tsx");
  assert.ok(demo.includes('className="absolute h-full"'), "sidebar fills the provider height");
  assert.ok(/<SidebarInset[^>]*className="[^"]*overflow-y-auto/.test(demo), "inset scrolls");
});
