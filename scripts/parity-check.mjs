/**
 * Parity gate: our components are upstream's files with class strings and
 * `cva` values swapped. Anything else that differs is a fork, not a reskin.
 *
 * The comparison tokenizes both files with a small lexer. Identifiers,
 * punctuation, module specifiers and `data-slot` values are compared verbatim;
 * class strings collapse to one token; the shadcn icon-library rewrite
 * (`IconPlaceholder` with library attributes -> one lucide icon) collapses to
 * `Icon`. `cva` variant keys survive because they are identifiers, and
 * `defaultVariants` values are compared separately.
 */

import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const UI = path.join(ROOT, "registry", "ui");
const UPSTREAM = path.join(ROOT, "registry", "upstream");
const CLASS = "<classes>";

export function mapModule(specifier) {
  if (specifier === "lucide-react" || specifier.includes("icon-placeholder")) return "icon";
  const ui = /^@\/registry\/[^/]+\/ui\/(.+)$/.exec(specifier);
  if (ui) return `@/registry/ui/${ui[1]}`;
  const hooks = /^@\/registry\/[^/]+\/hooks\/(.+)$/.exec(specifier);
  if (hooks) return `@/registry/hooks/${hooks[1]}`;
  if (/^@\/registry\/[^/]+\/lib\/utils$/.test(specifier)) return "cn";
  return specifier;
}

function preprocess(source) {
  return source
    .replace(/\bIconPlaceholder\b/g, "Icon")
    .replace(/\b[A-Z][A-Za-z0-9]*Icon\b/g, "Icon")
    .replace(/\s(?:lucide|tabler|hugeicons|phosphor|remixicon)="[^"]*"/g, "")
    .replace(/\s(?:lucide|tabler|hugeicons|phosphor|remixicon)=\{[^}]*\}/g, "");
}

function tokenize(source) {
  const tokens = [];
  let index = 0;
  const isWordStart = (char) => /[A-Za-z_$]/.test(char);
  const isWord = (char) => /[A-Za-z0-9_$-]/.test(char);

  while (index < source.length) {
    const char = source[index];
    if (char === "\n" || char === " " || char === "\t" || char === "\r") {
      index += 1;
      continue;
    }
    if (char === "/" && source[index + 1] === "/") {
      while (index < source.length && source[index] !== "\n") index += 1;
      continue;
    }
    if (char === "/" && source[index + 1] === "*") {
      index += 2;
      while (index < source.length && !(source[index] === "*" && source[index + 1] === "/")) {
        index += 1;
      }
      index += 2;
      continue;
    }
    if (char === '"' || char === "'" || char === "`") {
      const quote = char;
      let value = "";
      index += 1;
      while (index < source.length && source[index] !== quote) {
        if (source[index] === "\\") index += 1;
        value += source[index] ?? "";
        index += 1;
      }
      index += 1;
      tokens.push({ type: "string", value });
      continue;
    }
    if (isWordStart(char)) {
      let value = "";
      while (index < source.length && isWord(source[index])) {
        value += source[index];
        index += 1;
      }
      tokens.push({ type: "word", value });
      continue;
    }
    if (/[0-9]/.test(char)) {
      let value = "";
      while (index < source.length && /[0-9.]/.test(source[index])) {
        value += source[index];
        index += 1;
      }
      tokens.push({ type: "number", value });
      continue;
    }
    tokens.push({ type: "punct", value: char });
    index += 1;
  }

  return tokens;
}

const IMPORT_STATEMENT = /^import\s[\s\S]*?from\s+["'][^"']+["'];?$/gm;

function importTokens(statement) {
  const tokens = tokenize(statement);
  return tokens
    .map((token, index) => {
      if (token.type !== "string")
        return [";", ",", "type"].includes(token.value) ? "" : token.value;
      const previous = tokens[index - 1];
      const isModule =
        previous?.type === "word" && (previous.value === "from" || previous.value === "import");
      return isModule ? `module:${mapModule(token.value)}` : CLASS;
    })
    .filter(Boolean)
    .join(" ");
}

function collapseClassStrings(tokens) {
  const out = [];
  let index = 0;

  const matching = (openIndex) => {
    const open = tokens[openIndex].value;
    const close = open === "{" ? "}" : ")";
    let depth = 0;
    for (let cursor = openIndex; cursor < tokens.length; cursor++) {
      if (tokens[cursor].value === open) depth++;
      else if (tokens[cursor].value === close) {
        depth--;
        if (depth === 0) return cursor;
      }
    }
    return tokens.length - 1;
  };

  while (index < tokens.length) {
    const token = tokens[index];
    if (token.value === ";" || token.value === ",") {
      index += 1;
      continue;
    }

    if (token.type === "word" && token.value === "className" && tokens[index + 1]?.value === "=") {
      out.push("className", "=");
      const valueStart = index + 2;
      if (tokens[valueStart]?.type === "string") {
        out.push(CLASS);
        index = valueStart + 1;
        continue;
      }
      if (tokens[valueStart]?.value === "{") {
        out.push(CLASS);
        index = matching(valueStart) + 1;
        continue;
      }
    }

    // Every argument to `cn` is a class string; the object and identifier
    // arguments around it still compare verbatim.
    if (token.type === "word" && token.value === "cn" && tokens[index + 1]?.value === "(") {
      out.push("cn", "(");
      const end = matching(index + 1);
      for (let cursor = index + 2; cursor < end; cursor++) {
        const inner = tokens[cursor];
        if (inner.value === ";" || inner.value === ",") continue;
        // A string followed by a colon is an object key, not a class.
        if (inner.type === "string" && tokens[cursor + 1]?.value === ":") {
          out.push(`key:${inner.value}`);
          continue;
        }
        out.push(inner.type === "string" ? CLASS : inner.value);
      }
      out.push(")");
      index = end + 1;
      continue;
    }

    if (token.type === "word" && token.value === "cva" && tokens[index + 1]?.value === "(") {
      out.push("cva", "(");
      const end = matching(index + 1);
      let depth = 0;
      let keepAt = -1;
      let pendingDefaults = false;

      for (let cursor = index + 2; cursor < end; cursor++) {
        const inner = tokens[cursor];
        if (inner.type === "word" && inner.value === "defaultVariants") pendingDefaults = true;

        if (inner.value === "{") {
          if (pendingDefaults) {
            keepAt = depth;
            pendingDefaults = false;
          }
          depth++;
        } else if (inner.value === "}") {
          depth--;
          if (keepAt >= 0 && depth === keepAt) keepAt = -1;
        }

        if (inner.value === ";" || inner.value === ",") continue;
        if (inner.type === "string" && keepAt < 0) {
          out.push(tokens[cursor + 1]?.value === ":" ? `key:${inner.value}` : CLASS);
        } else out.push(inner.value);
      }

      out.push(")");
      index = end + 1;
      continue;
    }

    out.push(token.type === "string" ? `str:${token.value}` : token.value);
    index += 1;
  }

  return out;
}

// Biome sorts `export { ... }` specifiers; the set is the contract, not the order.
function sortExportSpecifiers(tokens) {
  const out = [];
  let index = 0;
  while (index < tokens.length) {
    if (tokens[index] === "export" && tokens[index + 1] === "{") {
      let end = index + 2;
      while (end < tokens.length && tokens[end] !== "}") end++;
      out.push("export", "{", ...tokens.slice(index + 2, end).sort(), "}");
      index = end + 1;
      continue;
    }
    out.push(tokens[index]);
    index += 1;
  }
  return out;
}

export function normalize(source) {
  const preprocessed = preprocess(source);
  const imports = [];
  const body = preprocessed.replace(IMPORT_STATEMENT, (statement) => {
    imports.push(importTokens(statement));
    return "";
  });
  const tokens = sortExportSpecifiers(collapseClassStrings(tokenize(body)));

  // Icon imports are library plumbing: one component may import three lucide
  // icons where upstream had one placeholder. The icon elements themselves
  // still compare as `Icon`.
  const compared = imports.filter((statement) => !statement.includes("module:icon"));
  compared.sort();
  return { imports: compared, body: tokens };
}

export function defaultVariants(source) {
  const match = /defaultVariants\s*:\s*\{([^}]*)\}/.exec(source);
  if (!match) return [];
  return match[1]
    .split(",")
    .map((entry) => entry.trim().replace(/\s+/g, ""))
    .filter(Boolean)
    .sort();
}

export function checkParity(upstreamSource, shippedSource) {
  const expected = normalize(upstreamSource);
  const actual = normalize(shippedSource);
  const problems = [];

  const compare = (label, left, right) => {
    const limit = Math.max(left.length, right.length);
    for (let index = 0; index < limit; index++) {
      if (left[index] === right[index]) continue;
      const context = left.slice(Math.max(0, index - 3), index).join(" ");
      problems.push(
        `${label} token ${index}: expected ${JSON.stringify(left[index])}, got ${JSON.stringify(
          right[index],
        )} after ${JSON.stringify(context)}`,
      );
      if (problems.length >= 5) return;
    }
  };

  compare("import", expected.imports, actual.imports);
  if (problems.length < 5) compare("body", expected.body, actual.body);

  const expectedDefaults = defaultVariants(upstreamSource);
  const actualDefaults = defaultVariants(shippedSource);
  if (expectedDefaults.join() !== actualDefaults.join()) {
    problems.push(
      `defaultVariants changed: expected ${JSON.stringify(expectedDefaults)}, got ${JSON.stringify(
        actualDefaults,
      )}`,
    );
  }

  return { ok: problems.length === 0, problems };
}

export function missingUpstream(shipped, upstream) {
  const present = new Set(upstream);
  return shipped.filter((name) => !present.has(name));
}

function run() {
  if (!existsSync(UI)) {
    console.log("Parity check skipped: no registry/ui directory.");
    return;
  }
  if (!existsSync(UPSTREAM)) {
    console.error("Parity check failed: registry/upstream is missing.");
    process.exitCode = 1;
    return;
  }

  const shipped = readdirSync(UI)
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => file.replace(/\.tsx$/, ""));
  const upstream = readdirSync(UPSTREAM)
    .filter((file) => file.endsWith(".tsx"))
    .map((file) => file.replace(/\.tsx$/, ""));

  const missing = missingUpstream(shipped, upstream);
  if (missing.length > 0) {
    console.error(`Parity check failed: no pristine upstream copy for ${missing.join(", ")}.`);
    process.exitCode = 1;
    return;
  }

  let failures = 0;
  for (const name of shipped) {
    const expected = readFileSync(path.join(UPSTREAM, `${name}.tsx`), "utf8");
    const actual = readFileSync(path.join(UI, `${name}.tsx`), "utf8");
    const { problems } = checkParity(expected, actual);
    if (problems.length === 0) continue;
    failures += 1;
    console.error(`\n${name}.tsx`);
    for (const problem of problems) console.error(`  ${problem}`);
  }

  if (failures > 0) {
    console.error(`\nParity check failed for ${failures} of ${shipped.length} components.`);
    process.exitCode = 1;
    return;
  }

  console.log(`Parity check passed: ${shipped.length} components match upstream.`);
}

const invokedDirectly = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];
if (invokedDirectly) run();
