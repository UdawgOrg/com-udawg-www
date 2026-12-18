/** ==============================================================
 * ⛓️ TRON network
 * ---------------------------------------------------------------
 * One row of the network table in `src/lib/tron-network.ts`: the
 * full node, the UDAWG v1 address and the explorer to link to.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { TronNetworkName } from "./tron-network-name";

/** A TRON network and where to read and link UDAWG v1 on it. */
export interface TronNetwork {
  /** Network name. */
  readonly name: TronNetworkName;
  /** Full-node HTTP origin with no trailing slash. */
  readonly fullHost: string;
  /** UDAWG v1 base58 address on this network (empty on `local` until set). */
  readonly udawgV1Address: string;
  /** Tronscan origin for links (empty on `local`, which has no explorer). */
  readonly explorer: string;
}
