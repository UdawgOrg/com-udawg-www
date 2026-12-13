/** ==============================================================
 * 🧪 Navigation, team, and sitemap content tests
 * ---------------------------------------------------------------
 * Pins WWW-02 routes (`/blackpaper/`, `/roadmap/`, `/how_to_buy/`,
 * `/team/`) across navigation links and `sitemap.xml` paths.
 *
 * HOW TO RUN:
 *   npm run vitest:run
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { describe, expect, it } from "vitest";
import { NAV_LINKS, ROADMAP, SITEMAP_PATHS, TEAM } from "../../src/lib/content";

describe("WWW-02 routes and team content", () => {
  it("exposes /team/ alongside blackpaper, roadmap, and how_to_buy in nav and sitemap", () => {
    const navHrefs = NAV_LINKS.map((link) => link.href);
    expect(navHrefs).toContain("/blackpaper/");
    expect(navHrefs).toContain("/roadmap/");
    expect(navHrefs).toContain("/how_to_buy/");
    expect(navHrefs).toContain("/team/");

    expect(SITEMAP_PATHS).toContain("/");
    expect(SITEMAP_PATHS).toContain("/blackpaper/");
    expect(SITEMAP_PATHS).toContain("/roadmap/");
    expect(SITEMAP_PATHS).toContain("/how_to_buy/");
    expect(SITEMAP_PATHS).toContain("/team/");
  });

  it("defines non-empty roadmap milestones and founder profiles", () => {
    expect(ROADMAP.length).toBeGreaterThanOrEqual(4);
    expect(TEAM.map((member) => member.name)).toEqual(["Astitv Singh", "Yash Kaushik"]);
    for (const member of TEAM) {
      expect(member.links.length).toBeGreaterThan(0);
    }
  });
});
