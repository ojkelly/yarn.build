import { describe, it, expect } from "vitest";
import { createRequire } from "module";

const { PACKAGES, modulesFor, pauseFor } = createRequire(import.meta.url)(
  "./demo-monorepo.js",
);

describe("modulesFor", () => {
  it("gives each package a fixed module count from its name", () => {
    expect(modulesFor("types")).toBe(51);
    expect(modulesFor("web")).toBe(29);
  });

  it("spreads the counts of the packages after the tiny layer across 6 to 54", () => {
    const counts = PACKAGES.slice(40).map(([name]) => modulesFor(name));

    expect([Math.min(...counts), Math.max(...counts)]).toStrictEqual([6, 54]);
  });
});

describe("pauseFor", () => {
  it("gives each package a fixed pause from its name", () => {
    expect(pauseFor("types")).toBe(0.6);
    expect(pauseFor("orders-api")).toBe(0.3);
    expect(pauseFor("constants")).toBe(0.78);
  });

  it("gives the packages after the tiny layer every tenth of a second from 0 to 0.8", () => {
    const pauses = new Set(PACKAGES.slice(40).map(([name]) => pauseFor(name)));

    expect([...pauses].sort((a, b) => a - b)).toStrictEqual([
      0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8,
    ]);
  });

  it("gives the 40 tiny packages 0.1 to 0.9s, mostly different", () => {
    const pauses = PACKAGES.slice(0, 40).map(([name]) => pauseFor(name));

    expect([Math.min(...pauses), Math.max(...pauses)]).toStrictEqual([
      0.1, 0.9,
    ]);
    expect(new Set(pauses).size).toBe(19);
  });
});

describe("demo monorepo PACKAGES", () => {
  it("has 138 uniquely named packages", () => {
    const names = PACKAGES.map(([name]) => name);

    expect(names).toHaveLength(138);
    expect(new Set(names).size).toBe(138);
  });

  it("gives the first layer no dependencies and later packages up to three from the layer before", () => {
    expect(PACKAGES[0]).toStrictEqual(["constants", []]);
    expect(PACKAGES[40]).toStrictEqual([
      "types",
      ["constants", "slugify", "once"],
    ]);
    expect(PACKAGES[47]).toStrictEqual(["dates", ["types", "env", "utils"]]);
    // offsets 0 and 11 pick the same package in the six-wide layer
    expect(PACKAGES[73]).toStrictEqual(["users-model", ["payments", "jobs"]]);
    expect(PACKAGES[137]).toStrictEqual([
      "admin",
      ["notifications-api", "shipping-api", "orders-api"],
    ]);
  });

  it("lists every dependency above the package that needs it", () => {
    const misplaced = PACKAGES.flatMap(([name, dependencies], index) => {
      const earlier = new Set(PACKAGES.slice(0, index).map(([n]) => n));

      return dependencies
        .filter((dep) => !earlier.has(dep))
        .map((dep) => `${name} -> ${dep}`);
    });

    expect(misplaced).toStrictEqual([]);
  });
});
