/** ==============================================================
 * 🧪 TRON network tests
 * ---------------------------------------------------------------
 * Pins the D25 table and the refusal of a blank or unknown
 * NEXT_PUBLIC_TRON_NETWORK.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { describe, expect, it } from "vitest";
import { TRON_NETWORK, resolveTronNetwork } from "../../src/lib/tron-network";

describe("resolveTronNetwork", () => {
  it("maps each network to its node and UDAWG v1 address", () => {
    expect(resolveTronNetwork("mainnet").udawgV1Address).toBe("TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k");
    expect(resolveTronNetwork(" Shasta ").fullHost).toBe("https://api.shasta.trongrid.io");
    expect(resolveTronNetwork("shasta").udawgV1Address).toBe("TBLUAJ22D6TagPUXjqi5UmqEYx9RdfkiAX");
    expect(resolveTronNetwork("local").fullHost).toBe("http://localhost:8090");
  });

  it("takes the node override, and the address only on local", () => {
    expect(resolveTronNetwork("mainnet", "https://node.example").fullHost).toBe(
      "https://node.example",
    );
    expect(resolveTronNetwork("mainnet", undefined, "TX").udawgV1Address).toBe(
      "TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k",
    );
    expect(resolveTronNetwork("local", "", "TLocal").udawgV1Address).toBe("TLocal");
  });

  it("refuses a blank or unknown network instead of guessing mainnet", () => {
    expect(() => resolveTronNetwork(undefined)).toThrow(/mainnet, shasta or local/);
    expect(() => resolveTronNetwork("nile")).toThrow(/got "nile"/);
  });

  it("builds the tests against mainnet", () => {
    expect(TRON_NETWORK.name).toBe("mainnet");
  });
});
