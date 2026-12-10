// Run with `npm test` (Node's built-in runner; Node strips the TS types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { findTheme, themes } from "../src/themes/catalog.ts";
import { applyTheme, hexToRgb, windowBackgroundFor } from "../src/themes/applyTheme.ts";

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

test("glass theme is monochrome dark, translucent only on backdrop, with solid panels", () => {
  const glass = findTheme("glass");
  assert.equal(glass.id, "glass");
  assert.equal(glass.translucent, true);
  assert.deepEqual(windowBackgroundFor(glass), { r: 10, g: 10, b: 10, a: 0 });
  for (const [key, hex] of Object.entries(glass.palette)) {
    const [r, g, b] = hexToRgb(hex);
    assert.ok(r === g && g === b, `glass.${key} (${hex}) must be monochrome`);
  }

  const props = new Map<string, string>();
  const fakeDoc = {
    documentElement: {
      style: { setProperty: (k: string, v: string) => props.set(k, v), colorScheme: "" },
      dataset: {} as Record<string, string>,
    },
  };
  const prev = globalThis.document;
  (globalThis as unknown as { document: typeof fakeDoc }).document = fakeDoc;
  try {
    applyTheme(glass);
  } finally {
    (globalThis as unknown as { document: typeof prev }).document = prev;
  }
  assert.equal(props.get("--panel-alpha"), "1");
  assert.notEqual(props.get("--backdrop-alpha"), "1");
});

test("opaque themes keep full native window alpha", () => {
  const synthesis = findTheme("synthesis");
  assert.equal(synthesis.translucent, undefined);
  assert.deepEqual(windowBackgroundFor(synthesis), { r: 14, g: 14, b: 16, a: 255 });
});
