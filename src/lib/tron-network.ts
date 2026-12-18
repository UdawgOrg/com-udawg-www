/** ==============================================================
 * ⛓️ TRON network for this build (D25)
 * ---------------------------------------------------------------
 * `NEXT_PUBLIC_TRON_NETWORK` picks the network the site reads and
 * links to: `mainnet` in production, `shasta` on the dev site and
 * `local` (the private TRE node `com-udawg-tre`) on a laptop. The
 * value is inlined at build time. A blank or unknown value fails
 * the build instead of falling back to mainnet. The table matches
 * `TRON_NETWORKS` in `@udawgorg/core`.
 *
 * HOW TO RUN:
 *   import { TRON_NETWORK } from "./tron-network";
 *   TRON_NETWORK.fullHost;
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { TronNetwork } from "../types/tron-network";
import type { TronNetworkName } from "../types/tron-network-name";

/** The fixed rows. `local` takes its UDAWG v1 address from the environment. */
export const TRON_NETWORKS: Readonly<Record<TronNetworkName, TronNetwork>> = {
  mainnet: {
    name: "mainnet",
    fullHost: "https://api.trongrid.io",
    udawgV1Address: "TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k",
    explorer: "https://tronscan.org",
  },
  shasta: {
    name: "shasta",
    fullHost: "https://api.shasta.trongrid.io",
    udawgV1Address: "TBLUAJ22D6TagPUXjqi5UmqEYx9RdfkiAX",
    explorer: "https://shasta.tronscan.org",
  },
  local: {
    name: "local",
    fullHost: "http://localhost:8090",
    udawgV1Address: "",
    explorer: "",
  },
};

/**
 * Resolves the network from build-time values.
 *
 * @param name - `NEXT_PUBLIC_TRON_NETWORK`.
 * @param fullHost - `NEXT_PUBLIC_TRONGRID_URL`, which overrides the node when set.
 * @param localAddress - `NEXT_PUBLIC_UDAWG_V1_ADDRESS`, used only on `local`.
 * @returns The network.
 * @throws When the name is blank or not `mainnet`, `shasta` or `local`.
 * @example
 * ```ts
 * resolveTronNetwork("shasta").udawgV1Address; // "TBLUAJ22..."
 * ```
 */
export function resolveTronNetwork(
  name: string | undefined,
  fullHost?: string,
  localAddress?: string,
): TronNetwork {
  const key = (name ?? "").trim().toLowerCase();
  if (key !== "mainnet" && key !== "shasta" && key !== "local") {
    throw new Error(
      `NEXT_PUBLIC_TRON_NETWORK must be mainnet, shasta or local; got "${name ?? ""}"`,
    );
  }
  const base = TRON_NETWORKS[key];
  return {
    ...base,
    fullHost: fullHost?.trim() || base.fullHost,
    udawgV1Address: key === "local" ? (localAddress?.trim() ?? "") : base.udawgV1Address,
  };
}

/** The network of this build. Next.js inlines these three values. */
export const TRON_NETWORK: TronNetwork = resolveTronNetwork(
  process.env.NEXT_PUBLIC_TRON_NETWORK,
  process.env.NEXT_PUBLIC_TRONGRID_URL,
  process.env.NEXT_PUBLIC_UDAWG_V1_ADDRESS,
);
