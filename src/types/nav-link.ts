/** ==============================================================
 * 🔗 Nav link
 * ---------------------------------------------------------------
 * A labelled link used by the header, the footer and the sitemap.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** A labelled link. External links open in a new tab. */
export interface NavLink {
  /** Visible text. */
  readonly label: string;
  /** Site path (`/roadmap/`) or absolute URL. */
  readonly href: string;
}
