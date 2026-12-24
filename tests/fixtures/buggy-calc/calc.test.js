import test from "node:test";
import assert from "node:assert/strict";
import { add, multiply, subtract } from "./calc.js";

test("add returns the sum", () => {
  assert.equal(add(2, 2), 4);
});

test("subtract returns the difference", () => {
  assert.equal(subtract(5, 3), 2);
});

test("multiply returns the product", () => {
  assert.equal(multiply(3, 4), 12);
});
