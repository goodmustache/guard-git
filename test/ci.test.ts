// SPDX-License-Identifier: Apache-2.0
// The Bun version (GUARD-035).
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { root } from "./helpers/repo.ts";

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8")) as {
  packageManager: string;
  engines: Record<string, string>;
};

describe("CI [GUARD-035]", () => {
  it("[GUARD-035] package.json pins Bun 1.5.0 as packageManager and engines", () => {
    expect(pkg.packageManager).toBe("bun@1.5.0");
    expect(pkg.engines).toEqual({ bun: ">=1.5.0" });
  });
});
