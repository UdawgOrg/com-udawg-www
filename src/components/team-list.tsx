/** ==============================================================
 * 👥 Team list
 * ---------------------------------------------------------------
 * Shared portrait grid for the UpDawg founders on both the home
 * page and the dedicated `/team/` route (WWW-02).
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { Art } from "@/components/art";
import { SmartLink } from "@/components/smart-link";
import { TEAM } from "@/lib/content";
import { TEAM_PORTRAITS } from "@/lib/images";

/**
 * Renders every member of {@link TEAM} with portrait and profile links.
 *
 * @returns The unordered team member list.
 */
export function TeamList() {
  return (
    <ul className="team">
      {TEAM.map((member) => {
        const portrait = TEAM_PORTRAITS[member.name];
        return (
          <li key={member.name}>
            {portrait !== undefined && <Art image={portrait} className="portrait" />}
            <strong>{member.name}</strong>
            <span className="muted">{member.role}</span>
            <span className="links">
              {member.links.map((link) => (
                <SmartLink key={link.href} href={link.href}>
                  {link.label}
                </SmartLink>
              ))}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
