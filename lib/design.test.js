import test from "node:test";
import assert from "node:assert/strict";
import { clamp, coveredArea, describeDesign, limits } from "./design.js";

test("clamp keeps numbers inside the limits", () => {
  assert.equal(clamp("500", limits.quantity), 200);
  assert.equal(clamp("-3", limits.quantity), 1);
  assert.equal(clamp("12", limits.quantity), 12);
});

test("clamp turns blank input into the minimum", () => {
  assert.equal(clamp("", limits.quantity), 1);
});

test("describeDesign names the material that matches the type", () => {
  const base = { colorName: "Black", width: 16, reach: 7, quantity: 2 };
  assert.equal(
    describeDesign({ ...base, type: "Flat" }),
    "2 x flat canopy, 16 ft wide, 7 ft out from the wall, black aluminum",
  );
  assert.match(describeDesign({ ...base, type: "Fabric" }), /black fabric$/);
});

test("coveredArea counts every canopy", () => {
  assert.equal(coveredArea({ width: 10, reach: 5, quantity: 3 }), 150);
});
