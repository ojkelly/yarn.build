import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import { SpanStatusCode } from "@opentelemetry/api";
import { TraceProvider } from "./provider.js";

describe("TraceProvider", () => {
  let server: Server;
  const bodies: string[] = [];
  const paths: string[] = [];
  const previousEndpoint = process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT;

  beforeAll(async () => {
    server = createServer((req, res) => {
      const chunks: Buffer[] = [];

      req.on("data", (chunk: Buffer) => chunks.push(chunk));
      req.on("end", () => {
        paths.push(req.url ?? "");
        bodies.push(Buffer.concat(chunks).toString("utf8"));
        res.writeHead(200, { "content-type": "application/json" });
        res.end("{}");
      });
    });
    await new Promise<void>((resolve) =>
      server.listen(0, "127.0.0.1", resolve),
    );

    const { port } = server.address() as AddressInfo;

    process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT = `http://127.0.0.1:${port}/v1/traces`;
  });

  afterAll(async () => {
    if (previousEndpoint === undefined) {
      delete process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT;
    } else {
      process.env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT = previousEndpoint;
    }
    await new Promise<void>((resolve) => server.close(() => resolve()));
  });

  it("builds a tracer, records a span and exports it on flush", async () => {
    const tracer = TraceProvider.get("provider-test", "1.2.3");
    const span = tracer.startSpan("provider-test-span");

    span.setStatus({ code: SpanStatusCode.OK });
    span.end();

    expect(bodies).toHaveLength(0);

    await TraceProvider.flush();

    expect(paths).toEqual(["/v1/traces"]);
    expect(bodies).toHaveLength(1);

    const body = bodies[0];

    expect(body).toContain("provider-test-span");
    expect(body).toContain("provider-test");
    expect(body).toContain("1.2.3");
  });
});
