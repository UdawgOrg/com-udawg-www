/** ==============================================================
 * 👥 Team member
 * ---------------------------------------------------------------
 * One person in the team section.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** One member of the UpDawg team. */
export interface TeamMember {
  /** Full name. */
  readonly name: string;
  /** Role shown under the name. */
  readonly role: string;
  /** Profile links, label to URL. */
  readonly links: readonly { readonly label: string; readonly href: string }[];
}
