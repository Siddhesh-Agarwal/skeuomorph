import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";

const isRemote = (value) => /^[a-z]+:\/\//i.test(value);

/**
 * Reads a source registry and every registry it includes, and fails on the
 * mistakes `shadcn registry validate` accepts: items without files, files that
 * do not exist, and duplicate item names.
 */
export async function lintRegistry(registryPath) {
  const root = path.resolve(registryPath);
  const problems = [];
  const names = new Map();
  let fileCount = 0;

  const load = async (file) => {
    const contents = await readFile(file, "utf8");
    const registry = JSON.parse(contents);
    const dir = path.dirname(file);

    for (const item of registry.items ?? []) {
      if (!item.name) {
        problems.push(`${path.relative(process.cwd(), file)}: an item has no name`);
        continue;
      }
      if (names.has(item.name)) {
        problems.push(`duplicate item "${item.name}" in ${path.relative(process.cwd(), file)}`);
        continue;
      }
      names.set(item.name, file);

      if (!item.files?.length) {
        problems.push(`Item "${item.name}" has no files`);
        continue;
      }

      for (const entry of item.files) {
        const relative = path.normalize(entry.path ?? "");
        if (!entry.path || relative.startsWith("..")) {
          problems.push(`Item "${item.name}" has an invalid file path: ${entry.path}`);
          continue;
        }
        const resolved = path.resolve(dir, relative);
        fileCount += 1;
        if (!existsSync(resolved)) {
          problems.push(`Item "${item.name}" points at a missing file: ${entry.path}`);
        }
      }
    }

    for (const include of registry.include ?? []) {
      if (isRemote(include) || path.isAbsolute(include)) {
        problems.push(`Include must be a relative path: ${include}`);
        continue;
      }
      const resolved = path.resolve(dir, include);
      if (resolved.startsWith("..")) {
        problems.push(`Include must stay inside the registry: ${include}`);
        continue;
      }
      if (!existsSync(resolved)) {
        problems.push(`Include does not exist: ${include}`);
        continue;
      }
      await load(resolved);
    }
  };

  await load(root);

  if (problems.length > 0) {
    throw new Error(`Registry lint failed:\n  - ${problems.join("\n  - ")}`);
  }

  return { itemCount: names.size, fileCount };
}

const invokedDirectly = process.argv[1] && import.meta.url === `file://${process.argv[1]}`;

if (invokedDirectly) {
  try {
    const result = await lintRegistry(process.argv[2] ?? "./registry.json");
    console.log(`Registry lint passed: ${result.itemCount} items, ${result.fileCount} files.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
