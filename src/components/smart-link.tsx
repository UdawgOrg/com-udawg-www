/** ==============================================================
 * 🔗 Smart link
 * ---------------------------------------------------------------
 * Renders a site path with next/link and an absolute URL as an
 * external link that opens in a new tab with rel=noopener.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import Link from "next/link";
import type { ReactNode } from "react";

/** Props for {@link SmartLink}. */
export interface SmartLinkProps {
  /** Site path or absolute URL. */
  readonly href: string;
  /** Link content. */
  readonly children: ReactNode;
  /** Optional class name. */
  readonly className?: string;
}

/**
 * A link that picks next/link for site paths and a new tab for other sites.
 *
 * @param props - Link target and content.
 * @returns The link element.
 */
export function SmartLink({ href, children, className }: SmartLinkProps) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}
