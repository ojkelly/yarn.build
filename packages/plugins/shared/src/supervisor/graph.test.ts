import { describe, it, expect } from "vitest";
import { Graph, CyclicDependencyError } from "./graph.js";
import { context } from "@opentelemetry/api";

describe("Simple dependency graph", () => {
  it("resolves the graph correctly", async () => {
    const graph = new Graph();

    const A = graph.addNode("A");
    const B = graph.addNode("B");
    const C = graph.addNode("C");
    const D = graph.addNode("D");
    const E = graph.addNode("E");

    A.addDependency(B);
    A.addDependency(D);
    B.addDependency(C);
    B.addDependency(E);
    C.addDependency(D);
    C.addDependency(E);

    // D and E are reached through more than one path (a diamond), which must
    // not be reported as a cycle.
    expect(() => graph.checkCyclical(A)).not.toThrow();
    expect(Object.keys(graph.nodes).sort()).toStrictEqual([
      "A",
      "B",
      "C",
      "D",
      "E",
    ]);
    expect(Object.keys(A.dependencies).sort()).toStrictEqual(["B", "D"]);
    expect(Object.keys(D.dependents).sort()).toStrictEqual(["A", "C"]);
  });

  it("can detect cyclic dependencies", async () => {
    const graph = new Graph();

    const A = graph.addNode("A");
    const B = graph.addNode("B");
    const C = graph.addNode("C");
    const D = graph.addNode("D");
    const E = graph.addNode("E");

    A.addDependency(B);
    A.addDependency(D);
    B.addDependency(C);
    B.addDependency(E);
    C.addDependency(D);
    C.addDependency(E);

    // Circular
    D.addDependency(B);

    expect.assertions(2);

    try {
      graph.checkCyclical(A);
    } catch (err) {
      if (err instanceof CyclicDependencyError) {
        expect(err.node).toMatch("D");
        expect(err.dep).toMatch("B");
      }
    }
  });

  it("can find the optimal resolution path for a single target", async () => {
    const runOrder: string[] = [];

    const graph = new Graph();

    const A = graph.addNode("A").addRunCallback(async () => {
      runOrder.push("A");

      return true;
    });
    const B = graph.addNode("B").addRunCallback(async () => {
      runOrder.push("B");

      return true;
    });
    const C = graph.addNode("C").addRunCallback(async () => {
      runOrder.push("C");

      return true;
    });
    const D = graph.addNode("D").addRunCallback(async () => {
      runOrder.push("D");

      return true;
    });
    const E = graph.addNode("E").addRunCallback(async () => {
      runOrder.push("E");

      return true;
    });

    A.addDependency(B);
    A.addDependency(D);
    B.addDependency(C);
    B.addDependency(E);
    C.addDependency(D);
    C.addDependency(E);

    await graph.run(context.active(), [A]);

    expect(runOrder).toStrictEqual(["D", "E", "C", "B", "A"]);
  });

  it("can find the optimal resolution path for multiple root nodes", async () => {
    const runOrder: string[] = [];

    const graph = new Graph();

    const nodes = [
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
    ].map((id) =>
      graph.addNode(id).addRunCallback(async () => {
        runOrder.push(id);

        return true;
      }),
    );

    const [
      A,
      B,
      C,
      D,
      E,
      F,
      G,
      H,
      I,
      J,
      K,
      L,
      M,
      N,
      O,
      P,
      Q,
      R,
      S,
      T,
      U,
      V,
      W,
      X,
      Y,
      Z,
    ] = nodes;

    // root A
    A.addDependency(B);
    A.addDependency(D);
    B.addDependency(C);
    B.addDependency(E);
    C.addDependency(D);
    C.addDependency(E);

    // root F
    F.addDependency(G);
    F.addDependency(I);
    G.addDependency(H);
    G.addDependency(I);

    // root J
    J.addDependency(K);
    J.addDependency(M);
    K.addDependency(L);
    K.addDependency(M);

    // root N
    N.addDependency(O);
    N.addDependency(Q);
    O.addDependency(P);
    O.addDependency(Q);

    // root R
    R.addDependency(S);
    R.addDependency(U);
    S.addDependency(T);
    S.addDependency(U);
    U.addDependency(V);
    U.addDependency(X);
    V.addDependency(W);
    V.addDependency(Y);
    W.addDependency(X);
    W.addDependency(Y);
    W.addDependency(Z);

    await graph.run(context.active(), [A, F, J, N, R]);

    // every node runs exactly once
    expect([...runOrder].sort()).toStrictEqual(nodes.map((n) => n.id).sort());

    // every dependency runs before each of its dependants
    for (const node of nodes) {
      for (const dep of Object.values(node.dependencies)) {
        expect(
          runOrder.indexOf(dep.id),
          `${dep.id} should run before ${node.id}`,
        ).toBeLessThan(runOrder.indexOf(node.id));
      }
    }
  });

  // "services/db" is a dependency, so it is queued before the others
  const pathOrderGraph = (started: string[] = []) => {
    const graph = new Graph();
    const add = (id: string) =>
      graph.addNode(id).addRunCallback(async () => {
        started.push(id);

        return true;
      });
    const app = add("apps/web");
    const db = add("services/db");

    app.addDependency(db);

    return { graph, entrypoints: [app, add("infra/b"), add("infra/a"), db] };
  };

  it("lists the packages of each dry-run level in path order", async () => {
    const { graph, entrypoints } = pathOrderGraph();
    const levels: string[][] = [];

    graph.dryRunCallback = (node, level) => {
      (levels[level] ??= []).push(node.id);
    };
    await graph.run(context.active(), entrypoints, true);

    expect(levels).toStrictEqual([
      ["infra/a", "infra/b", "services/db"],
      ["apps/web"],
    ]);
  });

  it("starts the packages that are ready at once in path order", async () => {
    const started: string[] = [];
    const { graph, entrypoints } = pathOrderGraph(started);

    await graph.run(context.active(), entrypoints);

    expect(started).toStrictEqual([
      "infra/a",
      "infra/b",
      "services/db",
      "apps/web",
    ]);
  });

  it("does not hang when a failing dependency cancels its dependents", async () => {
    const graph = new Graph();

    const A = graph.addNode("A").addRunCallback(async () => true);
    const B = graph.addNode("B").addRunCallback(async () => true);
    const C = graph
      .addNode("C")
      .addRunCallback(async (_ctx, cancelDependentJobs: () => void) => {
        cancelDependentJobs();

        return false;
      });

    A.addDependency(B);
    B.addDependency(C);

    const runLog = await Promise.race([
      graph.run(context.active(), [A]),
      new Promise<"timeout">((resolve) =>
        setTimeout(() => resolve("timeout"), 2000),
      ),
    ]);

    expect(runLog).not.toBe("timeout");
    expect(runLog).toMatchObject({
      A: { done: true, success: false },
      B: { done: true, success: false },
      C: { done: true, success: false },
    });
  });

  it("marks a node with a rejecting callback as failed and cancels its dependants", async () => {
    const graph = new Graph();
    const error = new Error("boom");

    const A = graph.addNode("A").addRunCallback(async () => true);
    const B = graph.addNode("B").addRunCallback(async () => {
      throw error;
    });

    A.addDependency(B);

    const runLog = await Promise.race([
      graph.run(context.active(), [A]),
      new Promise<"timeout">((resolve) =>
        setTimeout(() => resolve("timeout"), 2000),
      ),
    ]);

    expect(runLog).not.toBe("timeout");
    expect(runLog).toMatchObject({
      A: { done: true, success: false },
      B: { done: true, success: false, error },
    });
    expect(A.cancelled).toBe(true);
  });
});
