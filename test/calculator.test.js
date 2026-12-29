"use strict";
const { test } = require("node:test");
const assert = require("node:assert/strict");
const { calculateMarble, calculateBoq } = require("../popup.js");

test("marble: net and gross area with wastage", () => {
  const r = calculateMarble(10, 4, 10, 2.8, 1.8, 0);
  assert.equal(r.net, 40);
  assert.equal(r.gross, 44);
});

test("marble: slab count rounds up", () => {
  const r = calculateMarble(10, 4, 10, 2.8, 1.8, 0);
  // slab area 5.04 m², gross 44 m² -> ceil(8.73) = 9
  assert.equal(r.slabs, 9);
});

test("marble: cost only when rate given", () => {
  assert.equal(calculateMarble(10, 4, 10, 2.8, 1.8, 0).cost, 0);
  assert.equal(calculateMarble(10, 4, 10, 2.8, 1.8, 450).cost, 44 * 450);
});

test("marble: zero slab size yields zero slabs, no crash", () => {
  const r = calculateMarble(5, 2, 0, 0, 0, 0);
  assert.equal(r.slabs, 0);
  assert.equal(r.net, 10);
});

test("marble: square feet conversion", () => {
  const r = calculateMarble(1, 1, 0, 1, 1, 0);
  assert.ok(Math.abs(r.sqft - 10.7639) < 1e-9);
});

test("boq: quantity times unit rate", () => {
  assert.equal(calculateBoq(12.5, 320), 4000);
  assert.equal(calculateBoq(0, 320), 0);
});
