/** ==============================================================
 * 🦶 Site footer
 * ---------------------------------------------------------------
 * The footer: tagline, project links and the copyright line.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { FOOTER_LINKS, SITE_TAGLINE } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { Art } from "./art";
import { SmartLink } from "./smart-link";

/**
 * The site footer shown on every page.
 *
 * @returns The footer element.
 */
export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <Art image={IMAGES.logo} className="footer-logo" />
        <strong>UpDawg</strong>
        <p>{SITE_TAGLINE}</p>
      </div>
      <ul>
        {FOOTER_LINKS.map((link) => (
          <li key={link.label}>
            <SmartLink href={link.href}>{link.label}</SmartLink>
          </li>
        ))}
      </ul>
      <p className="muted">Developed with 🐾 by the UpDawg Team · © 2022–2026 UpDawg Project</p>
    </footer>
  );
}
