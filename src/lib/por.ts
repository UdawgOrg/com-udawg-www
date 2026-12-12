/** ==============================================================
 * ⚖️ Proof-of-Reserve maths
 * ---------------------------------------------------------------
 * Price, ratio and fee helpers for UDAWG v1, all in bigint (D14).
 * Price = reserve ÷ totalSupply. TRX and UDAWG both have 6
 * decimals, so sun ÷ UDAWG base units is already TRX per UDAWG.
 * One UDAWG is worth about 1.5 × 10⁻¹⁶ TRX, so prices are shown
 * per 10¹² UDAWG (TOKEN-AND-CONTRACTS.md §2, rule 4).
 *
 * HOW TO RUN:
 *   import { trxPerTrillionUdawg } from "@/lib/por";
 *   trxPerTrillionUdawg(35_345_000_000n, 237_306_173_086_546_737_202_386_842n);
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { FeeTier } from "../types/fee-tier";

/** 10¹²: the "per trillion UDAWG" display unit. */
export const TRILLION = 10n ** 12n;

/** Sun per TRX. */
const SUN_PER_TRX = 10n ** 6n;

/** The UDAWG v1 fee schedule by reserve tier (TOKEN-AND-CONTRACTS.md §1.4). */
export const FEE_TIERS: readonly FeeTier[] = [
  { fromTrx: 0n, toTrx: 1n, buyFeeBps: 100n, sellFeeBps: 1000n },
  { fromTrx: 1n, toTrx: 10n, buyFeeBps: 90n, sellFeeBps: 900n },
  { fromTrx: 10n, toTrx: 100n, buyFeeBps: 80n, sellFeeBps: 800n },
  { fromTrx: 100n, toTrx: 1_000n, buyFeeBps: 70n, sellFeeBps: 700n },
  { fromTrx: 1_000n, toTrx: 10_000n, buyFeeBps: 60n, sellFeeBps: 600n },
  { fromTrx: 10_000n, toTrx: 100_000n, buyFeeBps: 50n, sellFeeBps: 500n },
  { fromTrx: 100_000n, toTrx: 1_000_000n, buyFeeBps: 40n, sellFeeBps: 400n },
  { fromTrx: 1_000_000n, toTrx: 10_000_000n, buyFeeBps: 30n, sellFeeBps: 300n },
  { fromTrx: 10_000_000n, toTrx: 100_000_000n, buyFeeBps: 20n, sellFeeBps: 200n },
  { fromTrx: 100_000_000n, toTrx: 1_000_000_000n, buyFeeBps: 10n, sellFeeBps: 100n },
  { fromTrx: 1_000_000_000n, toTrx: null, buyFeeBps: 9n, sellFeeBps: 90n },
];

/**
 * Adds thousands separators to a string of digits.
 *
 * @param digits - Non-negative whole number as digits.
 * @returns Grouped text, such as `6,710,000`.
 */
function group(digits: string): string {
  return digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

/**
 * Divides two bigints into a decimal string without losing precision.
 * Trailing zeros of the fraction are dropped; the result is rounded down.
 *
 * @param numerator - Dividend, zero or more.
 * @param denominator - Divisor, above zero.
 * @param fractionDigits - Digits to keep after the point.
 * @returns Grouped decimal text, such as `0.000148939`.
 */
export function formatRatio(
  numerator: bigint,
  denominator: bigint,
  fractionDigits: number,
): string {
  if (denominator <= 0n) throw new RangeError("denominator must be above zero");
  if (numerator < 0n) throw new RangeError("numerator must not be negative");
  if (!Number.isInteger(fractionDigits) || fractionDigits < 0) {
    throw new RangeError(`fractionDigits must be a whole number, got ${String(fractionDigits)}`);
  }
  const scale = 10n ** BigInt(fractionDigits);
  const scaled = (numerator * scale) / denominator;
  const whole = group((scaled / scale).toString());
  const fraction = (scaled % scale).toString().padStart(fractionDigits, "0").replace(/0+$/, "");
  return fraction ? `${whole}.${fraction}` : whole;
}

/**
 * TRX per 10¹² UDAWG: reserve ÷ totalSupply × 10¹².
 *
 * @param reserveSun - Contract reserve in sun.
 * @param totalSupplyBase - Total supply in UDAWG base units.
 * @returns Decimal text with up to 12 fraction digits.
 */
export function trxPerTrillionUdawg(reserveSun: bigint, totalSupplyBase: bigint): string {
  return formatRatio(reserveSun * TRILLION, totalSupplyBase, 12);
}

/**
 * Whole UDAWG one TRX of reserve backs: totalSupply ÷ reserve.
 *
 * @param reserveSun - Contract reserve in sun, above zero.
 * @param totalSupplyBase - Total supply in UDAWG base units.
 * @returns Grouped whole number of UDAWG.
 */
export function udawgPerTrx(reserveSun: bigint, totalSupplyBase: bigint): string {
  return formatRatio(totalSupplyBase, reserveSun, 0);
}

/**
 * The fee tier the contract applies at a reserve.
 *
 * @param reserveSun - Contract reserve in sun.
 * @returns The matching tier.
 */
export function feeTierFor(reserveSun: bigint): FeeTier {
  if (reserveSun < 0n) throw new RangeError("reserve must not be negative");
  const trx = reserveSun / SUN_PER_TRX;
  const tier = FEE_TIERS.find(
    (row) => trx >= row.fromTrx && (row.toTrx === null || trx < row.toTrx),
  );
  if (!tier) throw new RangeError("no fee tier for this reserve");
  return tier;
}

/**
 * Formats a fee in 1/10,000 as a percentage.
 *
 * @param bps - Fee in basis points, such as `50n`.
 * @returns Text such as `0.50%`.
 */
export function formatFee(bps: bigint): string {
  if (bps < 0n) throw new RangeError("fee must not be negative");
  const fraction = (bps % 100n).toString().padStart(2, "0");
  return `${(bps / 100n).toString()}.${fraction}%`;
}

/**
 * Formats a tier bound in whole TRX the way the fee table does (`1k`, `10M`, `1B`).
 *
 * @param trx - Whole TRX.
 * @returns Short text.
 */
export function formatTrxBound(trx: bigint): string {
  if (trx >= 1_000_000_000n) return `${(trx / 1_000_000_000n).toString()}B`;
  if (trx >= 1_000_000n) return `${(trx / 1_000_000n).toString()}M`;
  if (trx >= 1_000n) return `${(trx / 1_000n).toString()}k`;
  return trx.toString();
}
