/** ==============================================================
 * 🧭 Site header
 * ---------------------------------------------------------------
 * The top bar: logo, main navigation and community links.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import Link from "next/link";
import { COMMUNITY, NAV_LINKS } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { Art } from "./art";
import { SmartLink } from "./smart-link";

/**
 * The site header shown on every page.
 *
 * @returns The header element.
 */
export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand" aria-label="UpDawg home">
        <Art image={{ ...IMAGES.logo, alt: "" }} className="brand-logo" preload />{" "}
        <span>UpDawg</span>
      </Link>
      <nav aria-label="Main">
        <ul>
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <SmartLink href={link.href}>{link.label}</SmartLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="social">
        <SmartLink href={COMMUNITY.x}>X</SmartLink>
        <SmartLink href={COMMUNITY.telegram}>Telegram</SmartLink>
      </div>
    </header>
  );
}
