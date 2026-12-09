import assert from "node:assert/strict";
import { mkdir, mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { test } from "node:test";
import { lintRegistry } from "./registry-lint.mjs";

async function project(files) {
  const root = await mkdtemp(path.join(tmpdir(), "skeuomorph-registry-"));
  for (const [name, contents] of Object.entries(files)) {
    const full = path.join(root, name);
    await mkdir(path.dirname(full), { recursive: true });
    await writeFile(full, contents);
  }
  return root;
}

const registry = (items) =>
  JSON.stringify({ name: "test", homepage: "https://test.dev", items }, null, 2);

test("accepts a registry whose items have real files", async () => {
  const root = await project({
    "registry.json": registry([
      { name: "button", type: "registry:ui", files: [{ path: "ui/button.tsx" }] },
    ]),
    "ui/button.tsx": "export const Button = 1;\n",
  });

  const result = await lintRegistry(path.join(root, "registry.json"));

  assert.equal(result.itemCount, 1);
  assert.equal(result.fileCount, 1);
});

test("rejects an item with no files", async () => {
  const root = await project({
    "registry.json": registry([{ name: "oops", type: "registry:ui" }]),
  });

  await assert.rejects(lintRegistry(path.join(root, "registry.json")), /"oops" has no files/);
});

test("rejects a file path that does not exist", async () => {
  const root = await project({
    "registry.json": registry([
      { name: "button", type: "registry:ui", files: [{ path: "ui/missing.tsx" }] },
    ]),
  });

  await assert.rejects(lintRegistry(path.join(root, "registry.json")), /ui\/missing\.tsx/);
});

test("rejects duplicate item names across included registries", async () => {
  const root = await project({
    "registry.json": JSON.stringify({
      name: "test",
      homepage: "https://test.dev",
      include: ["ui/registry.json"],
      items: [{ name: "button", type: "registry:ui", files: [{ path: "ui/button.tsx" }] }],
    }),
    "ui/registry.json": JSON.stringify({
      items: [{ name: "button", type: "registry:ui", files: [{ path: "button.tsx" }] }],
    }),
    "ui/button.tsx": "export const Button = 1;\n",
  });

  await assert.rejects(lintRegistry(path.join(root, "registry.json")), /duplicate item "button"/);
});

test("follows include files relative to the declaring registry", async () => {
  const root = await project({
    "registry.json": JSON.stringify({
      name: "test",
      homepage: "https://test.dev",
      include: ["theme/registry.json"],
    }),
    "theme/registry.json": JSON.stringify({
      items: [{ name: "theme", type: "registry:theme", files: [{ path: "theme.css" }] }],
    }),
    "theme/theme.css": ":root {}\n",
  });

  const result = await lintRegistry(path.join(root, "registry.json"));

  assert.equal(result.itemCount, 1);
  assert.equal(result.fileCount, 1);
});

test("rejects an absolute file path", async () => {
  const root = await project({
    "registry.json": registry([
      { name: "button", type: "registry:ui", files: [{ path: "/etc/hostname" }] },
    ]),
  });

  await assert.rejects(lintRegistry(path.join(root, "registry.json")), /absolute/i);
});

test("rejects a directory used as a file", async () => {
  const root = await project({
    "registry.json": registry([{ name: "button", type: "registry:ui", files: [{ path: "ui" }] }]),
    "ui/keep.txt": "x\n",
  });

  await assert.rejects(lintRegistry(path.join(root, "registry.json")), /not a file/i);
});

test("rejects an include that escapes the registry root", async () => {
  const base = await mkdtemp(path.join(tmpdir(), "skeuomorph-escape-"));
  await mkdir(path.join(base, "inside"), { recursive: true });
  await writeFile(path.join(base, "outside.json"), JSON.stringify({ items: [] }));
  const registryPath = path.join(base, "inside", "registry.json");
  await writeFile(
    registryPath,
    JSON.stringify({ name: "test", homepage: "https://test.dev", include: ["../outside.json"] }),
  );

  await assert.rejects(lintRegistry(registryPath), /escapes the registry root/);
});

test("rejects a self-including registry instead of recursing forever", async () => {
  const root = await project({
    "registry.json": JSON.stringify({
      name: "test",
      homepage: "https://test.dev",
      include: ["registry.json"],
    }),
  });

  await assert.rejects(lintRegistry(path.join(root, "registry.json")), /cycle/);
});
