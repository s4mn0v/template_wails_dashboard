// Run with `npm test` (Node's built-in runner; Node strips the TS types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { findTheme, themes } from "../src/themes/catalog.ts";
import { hexToRgb, windowBackgroundFor } from "../src/themes/applyTheme.ts";

const THEME_ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const HEX_COLOR_PATTERN = /^#[0-9a-f]{6}$/i;

test("all catalog themes use valid kebab-case IDs and 6-digit hex colors", () => {
  for (const theme of themes) {
    assert.ok(theme.id.length > 0 && theme.id.length <= 32, `invalid length: ${theme.id}`);
    assert.match(theme.id, THEME_ID_PATTERN, `invalid id: ${theme.id}`);
    for (const [key, value] of Object.entries(theme.palette)) {
      assert.match(value, HEX_COLOR_PATTERN, `${theme.id}.${key} invalid hex: ${value}`);
    }
  }
});

test("glass theme resolves as translucent with transparent native window alpha", () => {
  const glass = findTheme("glass");
  assert.equal(glass.id, "glass");
  assert.equal(glass.translucent, true);
  assert.deepEqual(hexToRgb(glass.palette.lowest), [11, 15, 23]);
  assert.deepEqual(windowBackgroundFor(glass), { r: 11, g: 15, b: 23, a: 0 });
});

test("opaque themes keep full native window alpha", () => {
  const synthesis = findTheme("synthesis");
  assert.equal(synthesis.translucent, undefined);
  assert.deepEqual(windowBackgroundFor(synthesis), { r: 14, g: 14, b: 16, a: 255 });
});
