/** ==============================================================
 * 🧱 Root layout
 * ---------------------------------------------------------------
 * Wraps every page in the header and footer, sets the site-wide
 * metadata, and adds the cookieless analytics script only when the
 * build sets NEXT_PUBLIC_ANALYTICS=1 (D19).
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { SITE_TAGLINE, SITE_URL } from "@/lib/content";
import { AnalyticsScript } from "./analytics-script";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "UpDawg: A Decentralized Proof-of-Reserve Token", template: "UpDawg: %s" },
  description: `UpDawg (UDAWG) is a TRC-20 token on TRON. ${SITE_TAGLINE}`,
  openGraph: {
    type: "website",
    siteName: "UpDawg",
    url: SITE_URL,
    title: "UpDawg: A Decentralized Proof-of-Reserve Token",
    description: SITE_TAGLINE,
    images: [{ url: "/images/logo1.png", width: 500, height: 500, alt: "UpDawg" }],
  },
  icons: { icon: "/images/logo.png", apple: "/images/logo.png" },
  twitter: { card: "summary", site: "@udawgorg" },
  alternates: { canonical: "/" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        {children}
        <SiteFooter />
        <AnalyticsScript />
      </body>
    </html>
  );
}
