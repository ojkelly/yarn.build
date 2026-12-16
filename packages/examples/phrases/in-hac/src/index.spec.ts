import { test, expect } from "vitest";
import phrase from "./index.js";

test("phrase matches expected", () => {
  expect(phrase).toBe(
    "In hac habitasse platea consectetur. Maecenas et blandit nisl elit.",
  );
});
