/**
 * WCAG contrast gate for the material tokens.
 *
 * Reads the theme CSS, resolves every role for every material and theme, and
 * checks the foreground/background pairs a component can produce. Runs in
 * `pnpm verify`, so a token that drops below AA fails the build.
 *
 * Text is checked at 4.5:1 and non-text (edges, focus rings) at 3:1.
 *
 * Textured surfaces are checked with the noise composited over the base color.
 * The grain is neutral and its mean alpha is half the authored opacity
 * (feTurbulence averages ~0.5 alpha), so the mean shift is what a reader
 * actually sees. Using the extreme pixel would forbid any visible texture.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const TEXT = 4.5;
const NON_TEXT = 3;

const MATERIALS = ["leather"];
const THEMES = ["light", "dark"];
const ROLES = ["control", "container", "overlay", "inset"];
const STATES = [
  { name: "rest", tint: null },
  { name: "hover", tint: "hover" },
  { name: "pressed", tint: "pressed" },
  { name: "invalid", tint: "invalid", edge: "invalid" },
];

// Which material each role uses. Leather is currently the only one.
const ROLE_MATERIAL = {
  leather: { control: "leather", container: "leather", overlay: "leather", inset: "leather" },
};

const ROLE_TOKEN = {
  control: "bg",
  container: "bgFlat",
  overlay: "bgOverlay",
  inset: "bgFlat",
};

// Overlays sit deeper than the other roles and carry their own darker edge, so
// the 3:1 rim gate still passes once the leather is darkened.
const ROLE_EDGE = {
  control: "edge",
  container: "edge",
  overlay: "edgeOverlay",
  inset: "edge",
};

// ---------------------------------------------------------------------------
// CSS parsing
// ---------------------------------------------------------------------------

export function parseCss(source) {
  const css = stripAtRuleBlocks(source.replace(/\/\*[\s\S]*?\*\//g, ""), "@media");
  const blocks = new Map();
  const pattern = /([^{}]+)\{([^{}]*)\}/g;
  let match = pattern.exec(css);
  while (match) {
    const selector = match[1].trim();
    if (!selector.startsWith("@")) {
      const declarations = parseDeclarations(match[2]);
      if (declarations.size > 0) {
        const existing = blocks.get(selector);
        if (existing) {
          for (const [property, value] of declarations) existing.set(property, value);
        } else {
          blocks.set(selector, declarations);
        }
      }
    }
    match = pattern.exec(css);
  }
  return blocks;
}

function stripAtRuleBlocks(css, atRule) {
  let output = "";
  let index = 0;
  while (index < css.length) {
    const start = css.indexOf(atRule, index);
    if (start === -1) {
      output += css.slice(index);
      break;
    }
    output += css.slice(index, start);
    let brace = css.indexOf("{", start);
    let depth = 0;
    for (; brace < css.length; brace++) {
      if (css[brace] === "{") depth++;
      else if (css[brace] === "}") {
        depth--;
        if (depth === 0) {
          brace++;
          break;
        }
      }
    }
    index = brace;
  }
  return output;
}

function parseDeclarations(body) {
  const declarations = new Map();
  for (const piece of splitTopLevel(body)) {
    const index = piece.indexOf(":");
    if (index === -1) continue;
    const property = piece.slice(0, index).trim();
    const value = piece.slice(index + 1).trim();
    if (property.startsWith("--")) declarations.set(property, value);
  }
  return declarations;
}

function splitTopLevel(body) {
  const pieces = [];
  let depth = 0;
  let quote = null;
  let start = 0;
  for (let i = 0; i < body.length; i++) {
    const char = body[i];
    if (quote) {
      if (char === quote && body[i - 1] !== "\\") quote = null;
      continue;
    }
    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "(") {
      depth++;
    } else if (char === ")") {
      depth--;
    } else if (char === ";" && depth === 0) {
      pieces.push(body.slice(start, i));
      start = i + 1;
    }
  }
  pieces.push(body.slice(start));
  return pieces.map((piece) => piece.trim()).filter(Boolean);
}

// ---------------------------------------------------------------------------
// Color
// ---------------------------------------------------------------------------

export function parseColor(value) {
  const match = /^oklch\(\s*([\d.]+%?)\s+([\d.]+)\s+([\d.]+)\s*(?:\/\s*([\d.]+%?)\s*)?\)$/.exec(
    value.trim(),
  );
  if (!match) throw new Error(`Unsupported color: ${value}`);
  const lightness = match[1].endsWith("%") ? Number.parseFloat(match[1]) / 100 : Number(match[1]);
  const chroma = Number(match[2]);
  const hue = Number(match[3]);
  const alpha = match[4]
    ? match[4].endsWith("%")
      ? Number.parseFloat(match[4]) / 100
      : Number(match[4])
    : 1;
  return { rgb: oklchToLinear(lightness, chroma, hue), alpha };
}

export function oklchToLinear(L, C, H) {
  const radians = (H * Math.PI) / 180;
  const a = C * Math.cos(radians);
  const b = C * Math.sin(radians);
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((channel) => Math.min(1, Math.max(0, channel)));
}

export function luminance(rgb) {
  return 0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2];
}

export function contrast(foreground, background) {
  const [light, dark] = [luminance(foreground), luminance(background)].sort((x, y) => y - x);
  return (light + 0.05) / (dark + 0.05);
}

export function checkPair(foreground, background, _minimum) {
  const ratio = contrast(foreground, background);
  if (!Number.isFinite(ratio)) {
    throw new Error("non-finite contrast ratio: check the foreground and background inputs");
  }
  return ratio;
}

export function composite(color, backdrop) {
  return color.rgb.map(
    (channel, index) => channel * color.alpha + backdrop[index] * (1 - color.alpha),
  );
}

const GRAIN = 0.21; // linear luminance of a mid-gray grain

export function grain(backdrop, opacity) {
  const alpha = opacity * 0.5;
  return backdrop.map((channel) => channel * (1 - alpha) + GRAIN * alpha);
}

// ---------------------------------------------------------------------------
// Tokens
// ---------------------------------------------------------------------------

function readTokens() {
  const themeCss = readFileSync(
    fileURLToPath(new URL("../registry/theme/skeuomorph.css", import.meta.url)),
    "utf8",
  );
  const globalsCss = readFileSync(
    fileURLToPath(new URL("../app/globals.css", import.meta.url)),
    "utf8",
  );
  const theme = parseCss(themeCss);
  const globals = parseCss(globalsCss);

  const light = new Map([...(globals.get(":root") ?? []), ...(theme.get(":root") ?? [])]);
  const dark = new Map([...(globals.get(".dark") ?? []), ...(theme.get(".dark") ?? [])]);

  return { light, dark };
}

function camel(name) {
  return name.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

function materialTokens(vars, material) {
  const tokens = {};
  const prefix = `--mat-${material}-`;
  for (const [property, value] of vars) {
    if (property.startsWith(prefix)) tokens[camel(property.slice(prefix.length))] = value;
  }
  for (const key of [
    "bg",
    "bgFlat",
    "bgOverlay",
    "fg",
    "fgMuted",
    "edge",
    "edgeOverlay",
    "focus",
    "noise",
  ]) {
    if (!tokens[key]) throw new Error(`Missing --mat-${material}-${key} in the theme CSS`);
  }
  return tokens;
}

function noiseOpacity(noiseValue) {
  const match = /opacity='([\d.]+)'/.exec(noiseValue);
  if (!match) throw new Error("Noise image has no opacity");
  return Number(match[1]);
}

function required(vars, property) {
  const value = vars.get(property);
  if (!value) throw new Error(`Missing ${property}`);
  return value;
}

// ---------------------------------------------------------------------------
// Evaluation
// ---------------------------------------------------------------------------

export function evaluate(tokens = readTokens()) {
  const failures = [];
  let checked = 0;

  const check = (label, foreground, background, minimum) => {
    checked++;
    const ratio = checkPair(foreground, background, minimum);
    if (ratio + 1e-9 < minimum) {
      failures.push({ label, ratio, minimum });
    }
  };

  for (const theme of THEMES) {
    const vars = theme === "light" ? tokens.light : tokens.dark;
    const page = parseColor(required(vars, "--background"));
    const pageRgb = composite(page, [0, 0, 0]);

    const state = {
      hover: parseColor(required(vars, "--surface-state-hover")),
      pressed: parseColor(required(vars, "--surface-state-pressed")),
      invalid: parseColor(required(vars, "--surface-state-invalid")),
      invalidEdge: parseColor(required(vars, "--surface-state-invalid-edge")),
      checked: parseColor(required(vars, "--surface-state-checked")),
    };
    const destructive = parseColor(required(vars, "--surface-state-destructive"));
    const destructiveEdge = parseColor(required(vars, "--surface-destructive-edge"));
    const checkedFg = parseColor(required(vars, "--surface-checked-fg"));
    const checkedStitch = parseColor(required(vars, "--surface-checked-stitch"));

    const mats = Object.fromEntries(
      MATERIALS.map((material) => [material, materialTokens(vars, material)]),
    );

    for (const material of MATERIALS) {
      const roleMaterial = ROLE_MATERIAL[material];
      const role = {};

      for (const name of ROLES) {
        const tokensForRole = mats[roleMaterial[name]];
        const background = composite(parseColor(tokensForRole[ROLE_TOKEN[name]]), pageRgb);
        const noisy = grain(background, noiseOpacity(tokensForRole.noise));
        role[name] = {
          material: roleMaterial[name],
          background: noisy,
          fg: composite(parseColor(tokensForRole.fg), noisy),
          muted: composite(parseColor(tokensForRole.fgMuted), noisy),
          edge: composite(parseColor(tokensForRole[ROLE_EDGE[name]]), noisy),
          focus: parseColor(tokensForRole.focus),
        };
      }

      for (const surface of ROLES) {
        const roleState = role[surface];

        if (surface === "control") {
          for (const stateName of STATES) {
            const tint = stateName.tint ? state[stateName.tint] : null;
            const background = tint ? composite(tint, roleState.background) : roleState.background;
            const edgeColor =
              stateName.edge === "invalid"
                ? state.invalidEdge
                : parseColor(mats[roleState.material][ROLE_EDGE[surface]]);
            const label = `${material}/${theme}/${surface}/${stateName.name}`;

            check(`${label} fg`, roleState.fg, background, TEXT);
            check(`${label} muted`, roleState.muted, background, TEXT);
            check(`${label} edge`, composite(edgeColor, background), background, NON_TEXT);
          }
        } else {
          const label = `${material}/${theme}/${surface}/rest`;
          check(`${label} fg`, roleState.fg, roleState.background, TEXT);
          check(`${label} muted`, roleState.muted, roleState.background, TEXT);
          check(`${label} edge`, roleState.edge, roleState.background, NON_TEXT);
        }
      }

      const rest = role.control.background;
      const oxblood = composite(destructive, rest);
      check(`${material}/${theme}/destructive/fg`, checkedFg.rgb, oxblood, TEXT);
      check(`${material}/${theme}/destructive/stitch`, checkedStitch.rgb, oxblood, NON_TEXT);
      check(`${material}/${theme}/destructive/rim`, destructiveEdge.rgb, oxblood, NON_TEXT);

      // Destructive menu rows stamp the same oxblood patch onto the overlay.
      const oxbloodOverlay = composite(destructive, role.overlay.background);
      check(`${material}/${theme}/destructive-overlay/fg`, checkedFg.rgb, oxbloodOverlay, TEXT);
      check(
        `${material}/${theme}/destructive-overlay/stitch`,
        checkedStitch.rgb,
        oxbloodOverlay,
        NON_TEXT,
      );
      check(
        `${material}/${theme}/destructive-overlay/rim`,
        destructiveEdge.rgb,
        oxbloodOverlay,
        NON_TEXT,
      );

      const well = role.inset.background;
      const wellInvalid = composite(state.invalid, well);
      check(`${material}/${theme}/invalid/inset-fg`, role.inset.fg, wellInvalid, TEXT);

      const checked = composite(state.checked, rest);
      check(`${material}/${theme}/checked/fg`, checkedFg.rgb, checked, TEXT);
      check(`${material}/${theme}/checked/stitch`, checkedStitch.rgb, checked, NON_TEXT);

      // Active tabs and active sidebar rows stamp the checked patch onto a
      // trough or a container, not just the base control leather.
      for (const [suffix, backdrop] of [
        ["container", role.container.background],
        ["inset", role.inset.background],
      ]) {
        const checkedOnSurface = composite(state.checked, backdrop);
        check(`${material}/${theme}/checked-${suffix}/fg`, checkedFg.rgb, checkedOnSurface, TEXT);
        check(
          `${material}/${theme}/checked-${suffix}/stitch`,
          checkedStitch.rgb,
          checkedOnSurface,
          NON_TEXT,
        );
      }

      // Tooltips are checked patches floating over the overlay or the page.
      for (const [suffix, backdrop] of [
        ["overlay", role.overlay.background],
        ["page", pageRgb],
      ]) {
        const checkedOnBackdrop = composite(state.checked, backdrop);
        check(`${material}/${theme}/checked-${suffix}/fg`, checkedFg.rgb, checkedOnBackdrop, TEXT);
        check(
          `${material}/${theme}/checked-${suffix}/stitch`,
          checkedStitch.rgb,
          checkedOnBackdrop,
          NON_TEXT,
        );
      }

      // Slider and progress: a raised fill rides inside the inset groove, so
      // the rim is what separates the two, not the fill colour.
      check(
        `${material}/${theme}/fill/groove-rim`,
        role.control.edge,
        role.inset.background,
        NON_TEXT,
      );

      // Popup rows highlight with the hover tint over the overlay surface.
      const highlighted = composite(state.hover, role.overlay.background);
      check(`${material}/${theme}/popup/highlight-fg`, role.overlay.fg, highlighted, TEXT);

      // Flat containers and the sidebar sit on the page canvas; their rim must
      // separate from it.
      check(
        `${material}/${theme}/container-on-page/edge`,
        role.container.edge,
        pageRgb,
        NON_TEXT,
      );

      // Error copy is normal ink on the page, not coloured type.
      check(`${material}/${theme}/error/page-fg`, role.container.fg, pageRgb, TEXT);

      const focus = composite(role.control.focus, pageRgb);
      check(`${material}/${theme}/focus/page`, focus, pageRgb, NON_TEXT);
      check(`${material}/${theme}/focus/control`, focus, role.control.background, NON_TEXT);
    }
  }

  return { checked, failures };
}

// ---------------------------------------------------------------------------
// CLI
// ---------------------------------------------------------------------------

const isMain = process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1];

if (isMain) {
  const { checked, failures } = evaluate();
  if (failures.length > 0) {
    for (const failure of failures) {
      console.error(`FAIL ${failure.label}: ${failure.ratio.toFixed(2)}:1 < ${failure.minimum}:1`);
    }
    console.error(`\n${failures.length} of ${checked} pairs below AA.`);
    process.exit(1);
  }
  console.log(`Contrast gate passed: ${checked} pairs at or above AA.`);
}
