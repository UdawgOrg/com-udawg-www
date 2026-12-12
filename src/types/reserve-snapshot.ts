/** ==============================================================
 * 📸 Reserve snapshot
 * ---------------------------------------------------------------
 * One read of the UDAWG v1 contract state the Proof-of-Reserve
 * widget shows. Every amount is a bigint of base units (D14):
 * sun for TRX, UDAWG base units for the token.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** The UDAWG v1 values the Proof-of-Reserve widget reads from the contract. */
export interface ReserveSnapshot {
  /** TRX held by the contract (`reserve()`), in sun. */
  readonly reserveSun: bigint;
  /** `totalSupply()`, in UDAWG base units. It includes the HODL pool. */
  readonly totalSupplyBase: bigint;
  /** `hodlSupply()`, the HODL reward pool, in UDAWG base units. */
  readonly hodlSupplyBase: bigint;
  /** `buyFees()`, in 1/10,000 (basis points). */
  readonly buyFeeBps: bigint;
  /** `sellFees()`, in 1/10,000 (basis points). */
  readonly sellFeeBps: bigint;
  /** When the read finished. */
  readonly readAt: Date;
}
