/** ==============================================================
 * ⚙️ Next.js config
 * ---------------------------------------------------------------
 * Static export only (D12): `next build` writes out/, which the
 * assets image copies into the read-only NGINX volume. No server,
 * no API routes, no image optimizer.
 *
 * `loadEnv()` runs first, so `.envs/` values (NEXT_PUBLIC_*) are
 * in `process.env` before Next.js inlines them into the bundle.
 * Values already set (shell, Docker build args) win.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { NextConfig } from "next";
import { loadEnv } from "./.devenv/lib/load-env.mjs";

loadEnv();

const config: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};

export default config;
