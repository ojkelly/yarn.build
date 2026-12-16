import { test, expect } from "vitest";
import { lipsum, expected } from "./index.js";

test("lipsum matches expected", () => {
  expect(lipsum).toBe(expected);
});
