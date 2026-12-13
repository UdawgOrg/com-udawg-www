/** ==============================================================
 * 🧪 Cookieless analytics script gating tests
 * ---------------------------------------------------------------
 * Pins the D19 / WWW-03 contract: `AnalyticsScript` emits the
 * deferred `https://udawg.com/analytics/script.js` tag only when
 * `NEXT_PUBLIC_ANALYTICS=1`, and emits nothing when unset.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";

const ORIGINAL_FLAG = process.env.NEXT_PUBLIC_ANALYTICS;

afterEach(() => {
  vi.resetModules();
  if (ORIGINAL_FLAG === undefined) {
    delete process.env.NEXT_PUBLIC_ANALYTICS;
  } else {
    process.env.NEXT_PUBLIC_ANALYTICS = ORIGINAL_FLAG;
  }
});

describe("AnalyticsScript", () => {
  it("renders nothing when NEXT_PUBLIC_ANALYTICS is unset", async () => {
    delete process.env.NEXT_PUBLIC_ANALYTICS;
    vi.resetModules();
    const { AnalyticsScript } = await import("../../src/app/analytics-script");

    expect(AnalyticsScript()).toBeNull();
  });

  it("renders nothing when NEXT_PUBLIC_ANALYTICS is not 1", async () => {
    process.env.NEXT_PUBLIC_ANALYTICS = "0";
    vi.resetModules();
    const { AnalyticsScript } = await import("../../src/app/analytics-script");

    expect(AnalyticsScript()).toBeNull();
  });

  it("renders the deferred cookieless tracker script when NEXT_PUBLIC_ANALYTICS=1", async () => {
    process.env.NEXT_PUBLIC_ANALYTICS = "1";
    vi.resetModules();
    const { AnalyticsScript } = await import("../../src/app/analytics-script");
    const html = renderToStaticMarkup(AnalyticsScript());

    expect(html).toContain('src="https://udawg.com/analytics/script.js"');
    expect(html).toContain("defer");
  });
});
