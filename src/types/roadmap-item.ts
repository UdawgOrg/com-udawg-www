/** ==============================================================
 * 🗺️ Roadmap item
 * ---------------------------------------------------------------
 * One milestone on the roadmap page.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** One roadmap milestone. */
export interface RoadmapItem {
  /** Short title. */
  readonly title: string;
  /** One or two sentences on what it was or will be. */
  readonly detail: string;
  /** `done` for shipped milestones, `next` for planned ones. */
  readonly status: "done" | "next";
}
