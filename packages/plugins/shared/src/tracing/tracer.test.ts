import { describe, it, expect } from "vitest";
import type { Tracer as OTELTracer } from "@opentelemetry/api";
import { Tracer } from "./tracer.js";

// Records the order of span events so a test can tell whether the span
// ended before or after the callback settled.
const fakeTracer = () => {
  const events: string[] = [];
  const span = {
    end: () => events.push("end"),
    recordException: () => events.push("recordException"),
    setStatus: () => events.push("setStatus"),
    spanContext: () => ({ traceId: "", spanId: "", traceFlags: 0 }),
  };
  const tracer = Tracer.getInstance("tracer-test");

  tracer._tracer = { startSpan: () => span } as unknown as OTELTracer;

  return { tracer, events };
};

describe("Tracer.startSpan", () => {
  it("ends the span after a promise from a plain function settles", async () => {
    const { tracer, events } = fakeTracer();

    await tracer.startSpan({ name: "plain" }, () =>
      new Promise((resolve) => setTimeout(resolve, 5)).then(() =>
        events.push("settled"),
      ),
    );

    expect(events).toStrictEqual(["settled", "end"]);
  });

  it("records a rejection from a plain function returning a promise", async () => {
    const { tracer, events } = fakeTracer();

    await expect(
      tracer.startSpan({ name: "plain" }, () =>
        Promise.reject(new Error("boom")),
      ),
    ).rejects.toThrow("boom");

    expect(events).toStrictEqual(["recordException", "setStatus", "end"]);
  });

  it("resolves undefined when exceptions are suppressed", async () => {
    const { tracer, events } = fakeTracer();

    await expect(
      tracer.startSpan({ name: "suppressed", supressExceptions: true }, () => {
        throw new Error("boom");
      }),
    ).resolves.toBeUndefined();

    expect(events).toStrictEqual(["recordException", "setStatus", "end"]);
  });
});
