import { describe, it, expect, afterEach } from "vitest";
import { TraceProvider, isExportEnabled } from "./provider.js";

const saved = { ...process.env };

afterEach(() => {
  process.env = { ...saved };
});

let serial = 0;

// Each call uses a new service name, so a new provider is created with the
// current environment.
const endSpanAndTimeFlush = async (): Promise<number> => {
  TraceProvider.get(`provider-test-${serial++}`).startSpan("span").end();

  const start = Date.now();

  await TraceProvider.flush();

  return Date.now() - start;
};

describe("isExportEnabled", () => {
  it("needs an OTLP endpoint and honours OTEL_SDK_DISABLED", () => {
    expect(isExportEnabled({})).toBe(false);
    expect(isExportEnabled({ OTEL_EXPORTER_OTLP_ENDPOINT: "" })).toBe(false);
    expect(isExportEnabled({ OTEL_EXPORTER_OTLP_ENDPOINT: "http://x" })).toBe(
      true,
    );
    expect(
      isExportEnabled({ OTEL_EXPORTER_OTLP_TRACES_ENDPOINT: "http://x" }),
    ).toBe(true);
    expect(
      isExportEnabled({
        OTEL_EXPORTER_OTLP_ENDPOINT: "http://x",
        OTEL_SDK_DISABLED: "true",
      }),
    ).toBe(false);
  });
});

describe("TraceProvider.flush", () => {
  it("returns at once when no endpoint is set", async () => {
    delete process.env.OTEL_EXPORTER_OTLP_ENDPOINT;
    delete process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT;

    expect(await endSpanAndTimeFlush()).toBeLessThan(500);
  });

  it("gives up after about 2 seconds when the endpoint is unreachable", async () => {
    // port 9 (discard) is closed on a normal host
    process.env.OTEL_EXPORTER_OTLP_ENDPOINT = "http://127.0.0.1:9";

    expect(await endSpanAndTimeFlush()).toBeLessThan(3000);
  }, 15_000);
});
