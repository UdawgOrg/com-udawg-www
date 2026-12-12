/** ==============================================================
 * 💸 Fee tier
 * ---------------------------------------------------------------
 * One row of the UDAWG v1 reserve-based fee schedule
 * (manuals/TOKEN-AND-CONTRACTS.md §1.4).
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** One reserve tier of the UDAWG v1 fee schedule. */
export interface FeeTier {
  /** Lowest reserve of the tier, in whole TRX (inclusive). */
  readonly fromTrx: bigint;
  /** Reserve where the next tier starts, in whole TRX (exclusive); null for the top tier. */
  readonly toTrx: bigint | null;
  /** Buy fee in 1/10,000. */
  readonly buyFeeBps: bigint;
  /** Sell fee in 1/10,000. */
  readonly sellFeeBps: bigint;
}
