#!/usr/bin/env node

/** ==============================================================
 * 🔒 Close a GitHub issue
 * ---------------------------------------------------------------
 * Closes an open issue in the current repository via `gh issue close`,
 * with optional `--reason` (`completed` or `not planned`) and
 * `--comment-file <path>`.
 *
 * HOW TO RUN:
 *   npm run gh:issue:close -- 22
 *   npm run gh:issue:close -- 22 --reason completed --comment-file .git/close-22.md
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import {
  boxBanner,
  boxDone,
  forwardedArgs,
  logError,
  logGo,
  logOk,
  repoRoot,
} from "../../../lib/tool-lib.mjs";

boxBanner("🔒 issue close");
const args = forwardedArgs();
const number = Number.parseInt(args[0] ?? "", 10);
const reasonAt = args.indexOf("--reason");
const reason = reasonAt === -1 ? "completed" : args[reasonAt + 1];
const commentAt = args.indexOf("--comment-file");
const commentFile = commentAt === -1 ? undefined : args[commentAt + 1];

if (!Number.isInteger(number) || !reason || !["completed", "not planned"].includes(reason)) {
  logError(
    "Usage: npm run gh:issue:close -- <number> [--reason completed|not planned] [--comment-file <path>]",
  );
  process.exit(1);
}

const ghArgs = ["issue", "close", String(number), "--reason", reason];
if (commentFile) {
  const comment = readFileSync(commentFile, "utf8").trim();
  if (comment) {
    ghArgs.push("--comment", comment);
  }
}

logGo(`Closing #${number} (${reason})`);
const result = spawnSync("gh", ghArgs, { cwd: repoRoot, encoding: "utf8" });
if (result.status !== 0) {
  logError(String(result.stderr || result.stdout).trim() || `Could not close #${number}.`);
  process.exit(1);
}
logOk(`Closed #${number}`);
boxDone("issue close");
