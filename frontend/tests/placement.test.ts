// Run with `npm test` (Node's built-in runner; Node strips the TS types).
import { test } from "node:test";
import assert from "node:assert/strict";
import { placePopover } from "../src/components/tour/placement.ts";

const view = { width: 1000, height: 618 };
const pop = { width: 288, height: 160 };

test("goes below a short target when there is room", () => {
  const header = { top: 16, left: 240, width: 500, height: 56 };
  assert.deepEqual(placePopover(header, pop, view), { top: 84, left: 240 });
});

test("goes beside a full-height sidebar", () => {
  const left = { top: 16, left: 16, width: 208, height: 586 };
  assert.deepEqual(placePopover(left, pop, view), { top: 16, left: 236 });

  const right = { top: 16, left: 760, width: 224, height: 586 };
  assert.deepEqual(placePopover(right, pop, view), { top: 16, left: 460 });
});

test("centers over a target that leaves no room on any side", () => {
  const canvas = { top: 16, left: 100, width: 880, height: 586 };
  assert.deepEqual(placePopover(canvas, pop, view), { top: 229, left: 356 });
});

test("stays inside the viewport near an edge", () => {
  const corner = { top: 560, left: 950, width: 36, height: 36 };
  const p = placePopover(corner, pop, view);
  assert.ok(p.left + pop.width <= view.width - 12);
  assert.ok(p.top >= 12 && p.top + pop.height <= view.height - 12);
});

test("centers when there is no target", () => {
  assert.deepEqual(placePopover(null, pop, view), { top: 229, left: 356 });
});
