import { test } from "node:test";
import assert from "node:assert/strict";
import { sample, renderer } from "../src/components/field.js";
import { studies } from "../src/data/studies.js";
import { featuredProject, projects } from "../src/data/projects.js";

test("every project offers a distinct set of complete illustrative examples", () => {
  for (const { number } of [featuredProject, ...projects]) {
    const { summary, problem, choice, choices } = studies[number];
    for (const s of [summary, problem, choice]) assert.ok(s.length > 45);
    assert.ok(choices.length >= 3);
    assert.equal(new Set(choices.map(([label]) => label)).size, choices.length);
    for (const entry of choices) {
      assert.equal(entry.length, 3);
      assert.ok(entry.every(Boolean));
    }
  }
});
test("all three point clouds have finite coordinates and draw in both palettes", () => {
  for (const mode of [0, 1, 2]) {
    const cloud = sample(mode, 100, 36);
    assert.equal(cloud.length, 14400);
    assert.ok(cloud.every(Number.isFinite));
    for (const dark of [true, false]) {
      const ctx = {
        createImageData: () => ({ data: new Uint8ClampedArray(128 * 128 * 4) }),
        putImageData: ({ data }) =>
          assert.ok(data.filter((v, i) => i % 4 === 3 && v > 0).length > 1000),
      };
      renderer({ width: 128, getContext: () => ctx }, dark)(
        cloud,
        0.2,
        -0.3,
        0.1,
      );
    }
  }
});
