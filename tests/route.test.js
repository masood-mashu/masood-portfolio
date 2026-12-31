import { test } from "node:test";
import assert from "node:assert/strict";
import { createRoute } from "../src/route.js";
import { flightElements } from "../src/flight.js";
import { canvasQuality } from "../src/components/field.js";

const sections = { top: 0, about: 800, work: 4700, process: 5800, toolkit: 9200, contact: 10100 };
const profile = { sections, width: 1440, height: 800, end: 10900, arcTop: 120,
  arcHeight: 150, travel: 2600, footerY: 430 };

for (const width of [320, 375, 390, 430, 768, 1024, 1440, 1920]) {
  test("continuous flight including short biography at " + width, () => {
    for (const height of [560, 844, 1080, 1600]) {
      const route = createRoute({ ...profile, width, height, sections: { ...sections, work: 1800 } });
      assert.ok(route);
      for (let y = -30; y <= profile.end + 30; y += 17) {
        const [x, v] = route(y);
        assert.ok(x >= 22 && x <= width - 22 && Number.isFinite(v));
      }
      for (const edge of [5800, 8400]) {
        const [x, y] = route(edge - .001);
        const [u, v] = route(edge + .001);
        assert.ok(Math.hypot(x - u, y - v) < .1);
      }
      assert.deepEqual(route(-50), route(0));
      assert.deepEqual(route(12000), route(profile.end));
    }
  });
}
test("the plane tracks the SVG at the midpoint and lands by the footer", () => {
  const route = createRoute(profile);
  assert.deepEqual(route(7100), [720, 135]);
  assert.equal(route(profile.end)[1], 396);
  assert.ok(createRoute({ ...profile, end: 9800 }));
});
test("invalid geometry and missing DOM hooks degrade to a static page", () => {
  assert.equal(flightElements(null), null);
  assert.equal(flightElements({ querySelector: () => null, querySelectorAll: () => [] }), null);
  for (const patch of [{ end: 1 }, { width: NaN }, { travel: 0 }, { arcHeight: 0 },
    { sections: {} }, { sections: { ...sections, process: 30 } }]) {
    assert.equal(createRoute({ ...profile, ...patch }), null);
  }
});
test("canvas resizes in buckets, caps density and adapts to sustained slow draws", () => {
  assert.deepEqual(canvasQuality(355, 2), canvasQuality(356, 2));
  assert.equal(canvasQuality(420, 3).size, 800);
  assert.equal(canvasQuality(420, 3, true).size, 416);
  assert.ok(canvasQuality(320, 1).rows < canvasQuality(420, 2).rows);
});
