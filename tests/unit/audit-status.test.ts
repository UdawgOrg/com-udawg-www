/** ==============================================================
 * 🧪 Audit disclosure tests
 * ---------------------------------------------------------------
 * Pins the UDAWG v2 "not externally audited yet" disclosure on the
 * home page and verifies no page or content file claims an audit.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { AUDIT_STATUS_URL, UDAWG_V2_AUDIT_NOTICE } from "../../src/lib/token";

const SRC_ROOT = path.resolve(import.meta.dirname, "../../src");

function collectSourceFiles(dir: string): string[] {
  const files: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...collectSourceFiles(full));
    } else if (/\.(ts|tsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

describe("UDAWG v2 audit disclosure", () => {
  it("exports the notice and contracts README Audit status link", () => {
    expect(UDAWG_V2_AUDIT_NOTICE).toBe("UDAWG v2 is not externally audited yet.");
    expect(AUDIT_STATUS_URL).toBe("https://github.com/UdawgOrg/com-udawg-contracts#audit-status");
  });

  it("renders the disclosure and link in the UDAWG v2 card on the home page", () => {
    const home = fs.readFileSync(path.join(SRC_ROOT, "app", "page.tsx"), "utf8");
    expect(home).toContain("UDAWG_V2_AUDIT_NOTICE");
    expect(home).toContain("AUDIT_STATUS_URL");
    expect(home).toContain("Audit status");
  });

  it("does not claim any contract is audited anywhere in src/", () => {
    const files = collectSourceFiles(SRC_ROOT);
    const offenders: string[] = [];
    for (const file of files) {
      const content = fs.readFileSync(file, "utf8");
      const scrubbed = content.replace(/not externally audited/gi, "");
      if (/\baudited\b/i.test(scrubbed)) {
        offenders.push(path.relative(SRC_ROOT, file));
      }
    }
    expect(offenders).toEqual([]);
  });
});
