/** ==============================================================
 * 📡 TRON read
 * ---------------------------------------------------------------
 * Reads UDAWG v1 view methods from a TRON full node in the browser
 * (`/wallet/triggerconstantcontract`), with no wallet and no key.
 * Results are uint256 hex, parsed straight to bigint (D14). Calls
 * run one at a time and retry, because the public TronGrid endpoint
 * rate-limits bursts. The node and the contract come from
 * `NEXT_PUBLIC_TRON_NETWORK` (D25), so the dev site reads Shasta. Once com-udawg-api serves the reserve, the
 * widget switches to it and this stays as the fallback.
 *
 * HOW TO RUN:
 *   import { readReserveSnapshot } from "@/lib/tron-read";
 *   const snapshot = await readReserveSnapshot();
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { ReserveSnapshot } from "../types/reserve-snapshot";
import { TRON_NETWORK } from "./tron-network";

/** The full node the browser reads from (NEXT_PUBLIC_TRON_NETWORK, D25). */
export const TRONGRID_URL = TRON_NETWORK.fullHost;

/** Attempts per view call before the read fails. */
const ATTEMPTS = 4;

/**
 * Waits for a number of milliseconds.
 *
 * @param ms - Delay.
 * @returns A promise that resolves after the delay.
 */
function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Parses one uint256 result word.
 *
 * @param hex - 1 to 64 hex digits, no `0x`.
 * @returns The value as bigint.
 */
export function parseUint256Hex(hex: string): bigint {
  if (!/^[0-9a-f]{1,64}$/i.test(hex))
    throw new RangeError(`not a uint256 word: ${JSON.stringify(hex)}`);
  return BigInt(`0x${hex}`);
}

/**
 * Calls one view method of UDAWG v1 that returns a uint256.
 *
 * @param selector - Function signature, such as `reserve()`.
 * @param fetcher - `fetch`, replaceable in tests.
 * @param pauseMs - Base delay between retries.
 * @returns The returned value.
 */
export async function readUint(
  selector: string,
  fetcher: typeof fetch = fetch,
  pauseMs = 1200,
): Promise<bigint> {
  let last = "no response";
  for (let attempt = 1; attempt <= ATTEMPTS; attempt += 1) {
    try {
      const response = await fetcher(`${TRONGRID_URL}/wallet/triggerconstantcontract`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          owner_address: TRON_NETWORK.udawgV1Address,
          contract_address: TRON_NETWORK.udawgV1Address,
          function_selector: selector,
          visible: true,
        }),
      });
      const body = (await response.json()) as { constant_result?: string[]; Error?: string };
      const word = body.constant_result?.[0];
      if (response.ok && word) return parseUint256Hex(word);
      last = body.Error ?? `HTTP ${String(response.status)}`;
    } catch (error) {
      last = error instanceof Error ? error.message : String(error);
    }
    if (attempt < ATTEMPTS) await wait(pauseMs * attempt);
  }
  throw new Error(`${selector} failed: ${last}`);
}

/**
 * Reads everything the Proof-of-Reserve widget shows, one call at a time.
 *
 * @param fetcher - `fetch`, replaceable in tests.
 * @param pauseMs - Delay between calls and base retry delay.
 * @returns The snapshot.
 */
export async function readReserveSnapshot(
  fetcher: typeof fetch = fetch,
  pauseMs = 400,
): Promise<ReserveSnapshot> {
  const values: bigint[] = [];
  for (const selector of [
    "reserve()",
    "totalSupply()",
    "hodlSupply()",
    "buyFees()",
    "sellFees()",
  ]) {
    if (values.length > 0) await wait(pauseMs);
    values.push(await readUint(selector, fetcher, pauseMs * 3));
  }
  const [reserveSun, totalSupplyBase, hodlSupplyBase, buyFeeBps, sellFeeBps] = values as [
    bigint,
    bigint,
    bigint,
    bigint,
    bigint,
  ];
  return { reserveSun, totalSupplyBase, hodlSupplyBase, buyFeeBps, sellFeeBps, readAt: new Date() };
}
