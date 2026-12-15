import assert from "node:assert/strict";
import { test } from "node:test";
import {
  composite,
  contrast,
  evaluate,
  grain,
  luminance,
  oklchToLinear,
  parseColor,
  parseCss,
} from "./contrast.mjs";

test("parseCss merges blocks that share a selector", () => {
  const blocks = parseCss(":root { --a: 1; } .dark { --b: 2; } :root { --c: 3; }");
  assert.equal(blocks.get(":root").get("--a"), "1");
  assert.equal(blocks.get(":root").get("--c"), "3");
  assert.equal(blocks.get(".dark").get("--b"), "2");
});

test("parseCss ignores @media blocks", () => {
  const blocks = parseCss(
    ":root { --x: 1; } @media (prefers-contrast: more) { :root { --x: 2; } .dark { --x: 4; } } .dark { --x: 3; }",
  );
  assert.equal(blocks.get(":root").get("--x"), "1");
  assert.equal(blocks.get(".dark").get("--x"), "3");
});

test("parseCss keeps semicolons inside url()", () => {
  const blocks = parseCss(':root { --noise: url("data:image/svg+xml;base64,abc"); --x: 1; }');
  assert.equal(blocks.get(":root").get("--noise"), 'url("data:image/svg+xml;base64,abc")');
  assert.equal(blocks.get(":root").get("--x"), "1");
});

test("oklch endpoints map to black and white", () => {
  const white = oklchToLinear(1, 0, 0);
  const black = oklchToLinear(0, 0, 0);
  assert.ok(Math.abs(luminance(white) - 1) < 1e-6);
  assert.ok(luminance(black) < 1e-6);
});

test("black on white is 21:1", () => {
  const ratio = contrast(oklchToLinear(0, 0, 0), oklchToLinear(1, 0, 0));
  assert.ok(Math.abs(ratio - 21) < 1e-6);
});

test("alpha compositing blends toward the backdrop", () => {
  const half = { rgb: [1, 0, 0], alpha: 0.5 };
  const blended = composite(half, [0, 0, 0]);
  assert.deepEqual(blended, [0.5, 0, 0]);
});

test("grain uses half the authored opacity", () => {
  const backdrop = [0.1, 0.1, 0.1];
  const shifted = grain(backdrop, 0.2);
  assert.ok(Math.abs(shifted[0] - (0.1 * 0.9 + 0.21 * 0.1)) < 1e-9);
});

test("parseColor reads alpha and percent lightness", () => {
  const color = parseColor("oklch(50% 0 0 / 25%)");
  assert.equal(color.alpha, 0.25);
  assert.ok(luminance(color.rgb) > 0 && luminance(color.rgb) < 1);
});

test("parseColor rejects values it cannot check", () => {
  assert.throws(() => parseColor("color-mix(in oklab, red, blue)"), /Unsupported color/);
});

test("a close pair fails AA", () => {
  const foreground = parseColor("oklch(0.7 0 0)");
  const background = parseColor("oklch(0.65 0 0)");
  assert.ok(contrast(foreground.rgb, background.rgb) < 4.5);
});

test("a non-finite ratio is a failure, not a pass", async () => {
  const { checkPair } = await import("./contrast.mjs");
  assert.throws(() => checkPair({ rgb: undefined }, [0.5, 0.5, 0.5], 4.5), /non-finite/);
});

test("the committed theme passes the gate", () => {
  const { checked, failures } = evaluate();
  assert.ok(checked >= 50);
  assert.deepEqual(failures, []);
});

test("danger and checked patches are part of the gate", () => {
  const { checked } = evaluate();
  // 46 role pairs + 4 danger pairs + 4 checked pairs (two themes each).
  assert.ok(checked >= 58);
});

test("navigation checked patches and container rim are covered", () => {
  const { checked, failures } = evaluate();
  assert.deepEqual(failures, []);
  // 46 role + 8 danger/checked + 10 navigation pairs per theme pair set; 78 -> 88.
  assert.ok(checked >= 88);
});
