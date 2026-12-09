import { existsSync, statSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

const isRemote = (value) => /^[a-z]+:\/\//i.test(value);

const escapes = (base, target) => {
  const relative = path.relative(base, target);
  return relative.startsWith("..") || path.isAbsolute(relative);
};

/**
 * Reads a source registry and every registry it includes, and fails on the
 * mistakes `shadcn registry validate` accepts: items without files, files that
 * do not exist, duplicate item names, and anything reaching outside the root.
 */
export async function lintRegistry(registryPath) {
  const root = path.resolve(registryPath);
  const base = path.dirname(root);
  const problems = [];
  const names = new Map();
  const visited = new Set();
  let fileCount = 0;

  const load = async (file) => {
    const resolvedFile = path.resolve(file);
    if (visited.has(resolvedFile)) {
      problems.push(`Registry includes form a cycle at ${path.relative(base, resolvedFile)}`);
      return;
    }
    visited.add(resolvedFile);

    const registry = JSON.parse(await readFile(resolvedFile, "utf8"));
    const dir = path.dirname(resolvedFile);
    const label = path.relative(base, resolvedFile) || resolvedFile;

    for (const item of registry.items ?? []) {
      if (!item.name) {
        problems.push(`${label}: an item has no name`);
        continue;
      }
      if (names.has(item.name)) {
        problems.push(`duplicate item "${item.name}" in ${label}`);
        continue;
      }
      names.set(item.name, resolvedFile);

      if (!item.files?.length) {
        problems.push(`Item "${item.name}" has no files`);
        continue;
      }

      for (const entry of item.files) {
        if (!entry.path || isRemote(entry.path) || path.isAbsolute(entry.path)) {
          problems.push(`Item "${item.name}" has an absolute file path: ${entry.path}`);
          continue;
        }
        const resolved = path.resolve(dir, entry.path);
        fileCount += 1;
        if (escapes(base, resolved)) {
          problems.push(`Item "${item.name}" file escapes the registry root: ${entry.path}`);
        } else if (!existsSync(resolved)) {
          problems.push(`Item "${item.name}" points at a missing file: ${entry.path}`);
        } else if (!statSync(resolved).isFile()) {
          problems.push(
            `Item "${item.name}" points at something that is not a file: ${entry.path}`,
          );
        }
      }
    }

    for (const include of registry.include ?? []) {
      if (isRemote(include) || path.isAbsolute(include)) {
        problems.push(`Include must be a relative path: ${include}`);
        continue;
      }
      const resolved = path.resolve(dir, include);
      if (escapes(base, resolved)) {
        problems.push(`Include escapes the registry root: ${include}`);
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

const invokedDirectly =
  process.argv[1] !== undefined && import.meta.url === pathToFileURL(process.argv[1]).href;

if (invokedDirectly) {
  try {
    const result = await lintRegistry(process.argv[2] ?? "./registry.json");
    console.log(`Registry lint passed: ${result.itemCount} items, ${result.fileCount} files.`);
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
