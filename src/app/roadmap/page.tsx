/** ==============================================================
 * 🗺️ Roadmap page
 * ---------------------------------------------------------------
 * Every UpDawg milestone since 2022, then what comes next (WWW-02).
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { Metadata } from "next";
import { ROADMAP } from "@/lib/content";

export const metadata: Metadata = {
  title: "Roadmap",
  description: "UpDawg milestones since 2022 and what comes next.",
  alternates: { canonical: "/roadmap/" },
};

export default function RoadmapPage() {
  return (
    <main className="page narrow">
      <h1>Roadmap</h1>
      <p>
        We keep refining what exists from community feedback, and we build what comes next in tune
        with how people actually use TRON.
      </p>
      <ol className="roadmap">
        {ROADMAP.map((item) => (
          <li key={item.title} className={item.status}>
            <h2>
              {item.title}{" "}
              <span className="badge">{item.status === "done" ? "Shipped" : "Next"}</span>
            </h2>
            <p>{item.detail}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}
