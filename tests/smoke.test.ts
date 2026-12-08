import { describe, expect, it } from "vitest";

import { add } from "../src/cli.js";

describe("math", () => {
  it("adds two numbers", () => {
    expect(1 + 1).toBe(2);
  });
});

describe("math", () => {
  it("adds two numbers", () => {
    expect(add(1, 1)).toBe(2);
  });
});
