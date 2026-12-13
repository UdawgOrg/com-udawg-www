/** ==============================================================
 * 👥 Team page
 * ---------------------------------------------------------------
 * Dedicated static route introducing the UpDawg founders (WWW-02).
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { Metadata } from "next";
import { TeamList } from "@/components/team-list";

export const metadata: Metadata = {
  title: "Team",
  description: "The founders building UpDawg on TRON.",
  alternates: { canonical: "/team/" },
};

export default function TeamPage() {
  return (
    <main className="page narrow">
      <h1>UpDawg Team</h1>
      <p>
        UpDawg has been built since 2022 as an open, verifiable TRON ecosystem with immutable
        contracts and public tooling.
      </p>
      <TeamList />
    </main>
  );
}
