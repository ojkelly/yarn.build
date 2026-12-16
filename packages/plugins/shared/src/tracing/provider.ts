import { BatchSpanProcessor, TracerProvider } from "@opentelemetry/sdk-trace";
import { resourceFromAttributes } from "@opentelemetry/resources";
import {
  ATTR_SERVICE_NAME,
  ATTR_SERVICE_VERSION,
} from "@opentelemetry/semantic-conventions";
import { OTLPTraceExporter } from "@opentelemetry/exporter-trace-otlp-http";
import type { Tracer, Attributes } from "@opentelemetry/api";

// Spans are exported only when the user names an OTLP endpoint, as the readme
// describes. Without one, spans still exist in process and trace context is
// still passed to child processes, but nothing is sent.
export const isExportEnabled = (
  env: Record<string, string | undefined> = process.env,
): boolean =>
  env.OTEL_SDK_DISABLED?.trim().toLowerCase() !== "true" &&
  Boolean(
    env.OTEL_EXPORTER_OTLP_ENDPOINT || env.OTEL_EXPORTER_OTLP_TRACES_ENDPOINT,
  );

// The longest an exit waits for spans to be exported.
const FLUSH_TIMEOUT_MS = 2000;

export class TraceProvider {
  private static haveRegisterdExitHandler = false;

  // Each package will have it's own provider, so that we can have different
  // resource associated with it. The command itself may produice telemetry,
  // and even if it doesnt the span represents work done by the command, not
  // by yarn.build. So we setup a map of providers, to ensure we can shutdown
  // and flush the traces on exit.
  private static providers: Map<string, TracerProvider> = new Map();

  // Shut down every provider, exporting any spans not yet sent. Export
  // errors are ignored, and the wait is capped so an unreachable collector
  // cannot hold the exit.
  public static async flush(timeoutMs = FLUSH_TIMEOUT_MS): Promise<void> {
    await Promise.race([
      Promise.all(
        Array.from(TraceProvider.providers.values()).map((provider) =>
          provider.shutdown().catch(() => undefined),
        ),
      ),
      new Promise((resolve) => setTimeout(resolve, timeoutMs).unref()),
    ]);
  }

  public static get(name: string, version?: string): Tracer {
    if (!this.haveRegisterdExitHandler) {
      TraceProvider.registerExitHandler();
    }

    return this.getTraceProvider(name, version).getTracer(name, version);
  }

  private static registerExitHandler() {
    if (TraceProvider.haveRegisterdExitHandler) {
      return;
    }

    async function exitHandler(evtOrExitCodeOrError: number | string | Error) {
      if (evtOrExitCodeOrError instanceof Error) {
        console.error(evtOrExitCodeOrError);
      }
      try {
        await TraceProvider.flush();
      } finally {
        process.exit(isNaN(+evtOrExitCodeOrError) ? 1 : +evtOrExitCodeOrError);
      }
    }

    // Flush traces on exit. SIGINT and SIGTERM are handled by the run
    // supervisor, which stops child processes and then calls flush().
    ["beforeExit", "uncaughtException"].forEach((evt) =>
      process.on(evt, exitHandler),
    );

    TraceProvider.haveRegisterdExitHandler = true;
  }

  private static getTraceProvider(
    name: string,
    version?: string,
  ): TracerProvider {
    const serviceName = `${name}${version ? `@${version}` : ""}`;

    let provider = TraceProvider.providers.get(serviceName);

    if (provider) {
      return provider;
    }

    const resourceOpts: Attributes = {
      [ATTR_SERVICE_NAME]: name,
    };

    if (version) {
      resourceOpts[ATTR_SERVICE_VERSION] = version;
    }

    provider = new TracerProvider({
      resource: resourceFromAttributes(resourceOpts),
      spanProcessors: isExportEnabled()
        ? [new BatchSpanProcessor({ exporter: new OTLPTraceExporter() })]
        : [],
    });

    TraceProvider.providers.set(serviceName, provider);

    return provider;
  }
}
