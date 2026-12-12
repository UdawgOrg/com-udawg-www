/** ==============================================================
 * 🧪 Proof-of-Reserve maths tests
 * ---------------------------------------------------------------
 * Pins the bigint price, ratio and fee helpers against a real
 * UDAWG v1 read (reserve 35,344.813538 TRX).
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
import {
  FEE_TIERS,
  feeTierFor,
  formatFee,
  formatRatio,
  formatTrxBound,
  trxPerTrillionUdawg,
  udawgPerTrx,
} from "../../src/lib/por";

const RESERVE_SUN = 35_344_813_538n;
const SUPPLY_BASE = 237_306_173_086_546_737_202_386_842n;

describe("formatRatio", () => {
  it("divides without losing precision and trims trailing zeros", () => {
    expect(formatRatio(1n, 3n, 6)).toBe("0.333333");
    expect(formatRatio(10n, 4n, 4)).toBe("2.5");
    expect(formatRatio(12_345_678n, 1n, 0)).toBe("12,345,678");
  });

  it("rejects a zero divisor, a negative dividend and bad digit counts", () => {
    expect(() => formatRatio(1n, 0n, 2)).toThrow(RangeError);
    expect(() => formatRatio(-1n, 1n, 2)).toThrow(RangeError);
    expect(() => formatRatio(1n, 1n, 1.5)).toThrow(RangeError);
  });
});

describe("price helpers", () => {
  it("prices UDAWG per trillion from the live reserve and supply", () => {
    expect(trxPerTrillionUdawg(RESERVE_SUN, SUPPLY_BASE)).toBe("0.00014894182");
    expect(udawgPerTrx(RESERVE_SUN, SUPPLY_BASE)).toBe("6,714,030,980,285,510");
  });
});

describe("fee tiers", () => {
  it("finds the tier the contract applies", () => {
    expect(feeTierFor(RESERVE_SUN)).toMatchObject({ buyFeeBps: 50n, sellFeeBps: 500n });
    expect(feeTierFor(0n)).toMatchObject({ buyFeeBps: 100n, sellFeeBps: 1000n });
    expect(feeTierFor(999_999n)).toMatchObject({ buyFeeBps: 100n });
    expect(feeTierFor(1_000_000n)).toMatchObject({ buyFeeBps: 90n });
    expect(feeTierFor(5_000_000_000n * 1_000_000n)).toMatchObject({ buyFeeBps: 9n, toTrx: null });
    expect(() => feeTierFor(-1n)).toThrow(RangeError);
  });

  it("covers every reserve with no gaps", () => {
    for (let i = 1; i < FEE_TIERS.length; i += 1) {
      expect(FEE_TIERS[i]?.fromTrx).toBe(FEE_TIERS[i - 1]?.toTrx);
    }
  });

  it("formats fees and bounds the way the fee table does", () => {
    expect(formatFee(50n)).toBe("0.50%");
    expect(formatFee(9n)).toBe("0.09%");
    expect(formatFee(1000n)).toBe("10.00%");
    expect(() => formatFee(-1n)).toThrow(RangeError);
    expect([0n, 10n, 1_000n, 10_000_000n, 1_000_000_000n].map(formatTrxBound)).toEqual([
      "0",
      "10",
      "1k",
      "10M",
      "1B",
    ]);
  });
});
