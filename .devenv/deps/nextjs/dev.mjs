#!/usr/bin/env node

/** ==============================================================
 * 🧪 Next.js dev
 * ---------------------------------------------------------------
 * Starts the Next.js dev server with hot reload. Loads `.envs/`
 * first (`loadEnv`), and passes `--port $PORT` when `PORT` is set
 * (3001 in `.envs/.env.development.local`) and no `--port` was
 * forwarded. Extra flags (for example `--port 3005`) go after `--`.
 *
 * HOW TO RUN:
 *   npm run nextjs:dev
 *   npm run nextjs:dev -- --port 3005
 *   node .devenv/deps/nextjs/dev.mjs
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/**
 * npm script `nextjs:dev` — local dev server.
 *
 * @module nextjs-dev
 */

import { loadEnv } from "../../lib/load-env.mjs";
import { forwardedArgs, runTool } from "../../lib/tool-lib.mjs";

loadEnv();

const args = forwardedArgs();
const port = process.env.PORT?.trim();
const hasPort = args.some((arg) => arg === "--port" || arg === "-p" || arg.startsWith("--port="));
if (port && !hasPort) {
  args.push("--port", port);
}

process.exitCode = runTool({
  label: "nextjs:dev",
  bin: "next",
  args: ["dev"].concat(args),
});
