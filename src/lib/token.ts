/** ==============================================================
 * 🐶 UDAWG v1 token facts
 * ---------------------------------------------------------------
 * The immutable identity of UDAWG v1 on TRON mainnet and the
 * public links that verify it (manuals/TOKEN-AND-CONTRACTS.md §1.1).
 * UDAWG v2 is deferred (D17): this file names no v2 address.
 *
 * HOW TO RUN:
 *   import { UDAWG_V1 } from "@/lib/token";
 *   UDAWG_V1.address; // "TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k"
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** UDAWG v1, live on TRON mainnet since 2022-10-01. It can never be upgraded. */
export const UDAWG_V1 = {
  name: "UpDawg",
  symbol: "UDAWG",
  standard: "TRC-20",
  address: "TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k",
  decimals: 6,
  deployed: "2022-10-01",
  tradingOpened: "2022-10-31",
  tronscan: "https://tronscan.org/#/token20/TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k",
  tronscanCode: "https://tronscan.org/#/token20/TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k/code",
  justMoney: "https://explorer.just.money/token/TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k?t=markets",
  sunSwap: "https://sunswap.com/#/v2",
  source: "https://github.com/UdawgDAO/UpDawg-Smart-Contract",
} as const;

/** Where people trade and manage UDAWG with their own wallet. */
export const DAPP_URL = "https://dapp.udawg.com/";

/** Contracts README section tracking external audit status. */
export const AUDIT_STATUS_URL = "https://github.com/UdawgOrg/com-udawg-contracts#audit-status";

/**
 * Plain disclosure kept for when UDAWG v2 is deployed. No page renders it while
 * UDAWG v2 is deferred (D17).
 */
export const UDAWG_V2_AUDIT_NOTICE = "UDAWG v2 is not externally audited yet.";
