/** ==============================================================
 * 🧪 TRON read tests
 * ---------------------------------------------------------------
 * Checks the uint256 parser and the TronGrid reader against a fake
 * fetch, including the rate-limit retry.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { describe, expect, it } from "vitest";
import { parseUint256Hex, readReserveSnapshot, readUint } from "../../src/lib/tron-read";

const word = (value: bigint) => value.toString(16).padStart(64, "0");

/**
 * A fake fetch that answers each selector from a table.
 *
 * @param table - Selector to value.
 * @param failures - Responses to fail with a rate-limit error first.
 * @returns The fake and the selectors it saw.
 */
function fakeFetch(table: Record<string, bigint>, failures = 0) {
  const seen: string[] = [];
  let left = failures;
  const answer = (init?: RequestInit): Response => {
    const body = JSON.parse(init?.body as string) as { function_selector: string };
    seen.push(body.function_selector);
    if (left > 0) {
      left -= 1;
      return new Response(JSON.stringify({ Error: "request credit rate exceeded" }), {
        status: 200,
      });
    }
    const value = table[body.function_selector];
    return new Response(
      JSON.stringify(value === undefined ? {} : { constant_result: [word(value)] }),
      {
        status: 200,
      },
    );
  };
  const fetcher = ((_url: string | URL | Request, init?: RequestInit) =>
    Promise.resolve(answer(init))) as typeof fetch;
  return { fetcher, seen };
}

describe("parseUint256Hex", () => {
  it("reads values past the safe integer range", () => {
    expect(parseUint256Hex(word(237_306_173_086_546_737_202_386_842n))).toBe(
      237_306_173_086_546_737_202_386_842n,
    );
    expect(parseUint256Hex("83ab70de2")).toBe(35_344_813_538n);
  });

  it("rejects anything that is not a hex word", () => {
    for (const bad of ["", "0x10", "zz", "1".repeat(65)]) {
      expect(() => parseUint256Hex(bad)).toThrow(RangeError);
    }
  });
});

describe("readUint", () => {
  it("retries a rate-limited call, then returns the value", async () => {
    const { fetcher, seen } = fakeFetch({ "reserve()": 7n }, 2);
    await expect(readUint("reserve()", fetcher, 1)).resolves.toBe(7n);
    expect(seen).toEqual(["reserve()", "reserve()", "reserve()"]);
  });

  it("gives up after four attempts", async () => {
    const { fetcher } = fakeFetch({}, 0);
    await expect(readUint("reserve()", fetcher, 1)).rejects.toThrow("reserve() failed");
  });
});

describe("readReserveSnapshot", () => {
  it("reads the five values one at a time", async () => {
    const { fetcher, seen } = fakeFetch({
      "reserve()": 35_344_813_538n,
      "totalSupply()": 237_306_173_086_546_737_202_386_842n,
      "hodlSupply()": 0n,
      "buyFees()": 50n,
      "sellFees()": 500n,
    });
    const snapshot = await readReserveSnapshot(fetcher, 0);
    expect(seen).toEqual(["reserve()", "totalSupply()", "hodlSupply()", "buyFees()", "sellFees()"]);
    expect(snapshot).toMatchObject({
      reserveSun: 35_344_813_538n,
      hodlSupplyBase: 0n,
      sellFeeBps: 500n,
    });
  });
});
