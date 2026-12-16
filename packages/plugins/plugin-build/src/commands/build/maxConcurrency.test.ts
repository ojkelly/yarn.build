import { describe, it, expect } from "vitest";
import { UsageError } from "clipanion";
import { resolveMaxConcurrency } from "./index.js";

describe("resolveMaxConcurrency", () => {
  it("uses the fallback when the option is omitted", () => {
    expect(resolveMaxConcurrency(undefined, 8)).toBe(8);
  });

  it.each(["1", "4", "16"])("accepts the positive integer %s", (value) => {
    expect(resolveMaxConcurrency(value, 8)).toBe(Number(value));
  });

  it.each(["0", "-1", "foo", "2.5", "4abc", ""])(
    "rejects %j with a usage error",
    (value) => {
      expect(() => resolveMaxConcurrency(value, 8)).toThrow(UsageError);
      expect(() => resolveMaxConcurrency(value, 8)).toThrow(
        /--max-concurrency/,
      );
    },
  );
});
