/** ==============================================================
 * ↪️ /dapp/ forward
 * ---------------------------------------------------------------
 * Keeps the previous udawg.com/dapp link working by forwarding it
 * to the dApp.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { Metadata } from "next";
import { RedirectNotice } from "@/components/redirect-notice";
import { DAPP_URL } from "@/lib/token";

export const metadata: Metadata = { title: "The dApp has moved", robots: { index: false } };

export default function Forward() {
  return <RedirectNotice to={DAPP_URL} what="The dApp" />;
}
