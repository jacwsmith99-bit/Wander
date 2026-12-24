import { test } from "node:test";
import assert from "node:assert/strict";
import { route, Frame, dist, nearest } from "../src/geo.ts";
const edge = (a, b, layer = 0) => ({ a, b, layer, path: true });
test("project and recover a point across the antimeridian", () => {
  const frame = new Frame([-42, 179.999]),
    p = [-42.001, -179.999];
  assert.ok(dist(frame.local(p), [0, 0]) < 210);
  assert.ok(dist(p, frame.geo(frame.local(p))) < 1e-8);
});
test("split path crossings and snap endpoints to edges", () => {
  const net = [edge([0, 0], [100, 0]), edge([50, -20], [50, 50])];
  assert.deepEqual(route(net, [5, 3], [53, 40]), [
    [5, 0],
    [50, 0],
    [50, 40],
  ]);
});
test("do not cross an elevated roadway or jump a gap", () => {
  assert.throws(() =>
    route(
      [edge([0, 0], [100, 0]), edge([50, -20], [50, 50], 1)],
      [0, 0],
      [50, 50],
    ),
  );
  assert.throws(() =>
    route([edge([0, 0], [30, 0]), edge([32, 0], [50, 0])], [0, 0], [50, 0]),
  );
});
test("exclude distant paths", () => {
  assert.throws(() => route([edge([0, 0], [100, 0])], [0, 0], [99, 150]));
  assert.ok(!nearest([0, 0], []).edge);
});
test("traverse a single edge in reverse", () => {
  assert.deepEqual(
    route([edge([0, 0], [100, 0])], [92, 0], [14, 0]).map((p) =>
      Math.round(p[0]),
    ),
    [92, 14],
  );
});
