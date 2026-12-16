<!--
 Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 SPDX-License-Identifier: Apache-2.0
-->

# 🐶 UpDawg Website (`com-udawg-www`)

This repo is `udawg.com`, the UpDawg landing site. I built it from [`com-udawg-tpl-nextjs`](https://github.com/UdawgOrg/com-udawg-tpl-nextjs), so it is a Next.js 16 static export (`output: "export"`, D12) with no server code and no API routes. It carries over the previous site's content and art (from `UdawgDAO/udawg`, `public/images/`) and adds a live Proof-of-Reserve that anyone can check against the contract. The design lives in `com-udawg-infra` (`manuals/PLAN.md` WWW-01 to WWW-03).

## 📑 Table of Contents

- [🐶 UpDawg Website (`com-udawg-www`)](#-updawg-website-com-udawg-www)
  - [📑 Table of Contents](#-table-of-contents)
  - [🧭 1. Pages](#-1-pages)
  - [⚖️ 2. Live Proof-of-Reserve](#️-2-live-proof-of-reserve)
  - [🪙 3. UDAWG v1 and the v2 Slot](#-3-udawg-v1-and-the-v2-slot)
  - [📈 4. Analytics](#-4-analytics)
  - [🧪 5. Scripts](#-5-scripts)
  - [🌿 6. Git Flow](#-6-git-flow)
  - [🐳 7. Release and Image](#-7-release-and-image)
  - [📁 8. Layout](#-8-layout)

## 🧭 1. Pages

| Path                          | What it shows                                                                                         |
| :---------------------------- | :---------------------------------------------------------------------------------------------------- |
| `/`                           | What UpDawg is, the live Proof-of-Reserve, UDAWG v1 facts, the v2 slot, Get started, team and markets |
| `/blackpaper/`                | The Blackpaper (WWW-02), with the fee table rendered from the same data as the maths                  |
| `/roadmap/`                   | Every milestone since 2022, then what comes next                                                      |
| `/how_to_buy/`                | TronLink, wallet, TRX, then the dApp or SunSwap                                                       |
| `/dapp/`, `/dex/`, `/chat/`   | Forward the previous site's links to `https://dapp.udawg.com/`                                        |
| `/sitemap.xml`, `/robots.txt` | Generated at build time from `src/lib/content.ts`                                                     |

The old paths keep their names, so links to the previous site still land on the right page.

## ⚖️ 2. Live Proof-of-Reserve

`src/components/por-widget.tsx` reads `reserve()`, `totalSupply()`, `hodlSupply()`, `buyFees()` and `sellFees()` from UDAWG v1 in the visitor's browser, with no wallet and no key, through TronGrid's `/wallet/triggerconstantcontract` (`src/lib/tron-read.ts`). The calls run one at a time and retry, because the public endpoint rate-limits bursts. It refreshes every minute.

Every amount stays `bigint` (D14). `src/lib/por.ts` divides with long division, so nothing passes through a JavaScript `number`:

- Price per 10¹² UDAWG = reserve (sun) × 10¹² ÷ totalSupply (base units). Both tokens have 6 decimals, so sun ÷ base units is already TRX per UDAWG (`manuals/TOKEN-AND-CONTRACTS.md` §1.3 and §2).
- UDAWG per 1 TRX = totalSupply ÷ reserve.
- The fee tier comes from the reserve (§1.4); the widget shows the contract's own `buyFees()` and `sellFees()`.

The `udawg.com` CSP in `com-udawg-infra/nginx/conf.d/sites.conf` must allow `https://api.trongrid.io` in `connect-src`. `NEXT_PUBLIC_TRONGRID_URL` points the reader at another full node. Reading in the browser is the permanent approach for these public numbers: our servers carry none of that traffic, and anyone can check the figures without trusting us. TronGrid limits each visitor's IP, not ours. `com-udawg-api` serves only what needs history or indexing, such as reserve charts over time.

## 🪙 3. UDAWG v1 and the v2 Slot

`src/lib/token.ts` holds the immutable UDAWG v1 facts: `TFLBD1LgA9aqeJqiiUnHAd9q3CUpqvop3k`, TRC-20, 6 decimals, launched 2022-10-01. UDAWG v2 is pending (D17), so the home page keeps a slot that says it is not launched and names no address. It gets one only after launch.

## 📈 4. Analytics

`src/app/analytics-script.tsx` adds the cookieless `https://udawg.com/analytics/script.js` with `defer` only when the build sets `NEXT_PUBLIC_ANALYTICS=1` (WWW-03, D19). `release.yml` builds the image with `npm run docker:assets:build -- --analytics`, so production has it and local builds do not. The admin globe page from the template is removed.

## 🧪 5. Scripts

Every command runs through `npm run` or a `.devenv` script.

### 🔐 Environment and Local Run

`npm run setup`, then `npm run dev`. Setup runs `env:init`, which creates the real env files in `.envs/` from the committed `.envs/*.sample` files. `next.config.ts` and `nextjs:dev` load them with Node's built-in `process.loadEnvFile`, and a value already set in the shell wins. In development the site calls the local api on `http://localhost:4001` and auth on `http://localhost:4000`, and the dev server listens on `PORT` (3001, the www port in D23). Every variable is documented in `.envs/.env.sample`, and `com-udawg-infra/manuals/LOCAL-DEV-GUIDE.md` §3 describes the layout.

Every `NEXT_PUBLIC_*` value is public by design: Next.js inlines it into the browser bundle at build time, so none of them may ever hold a secret.

| Script                                     | What it does                                                                                                      |
| :----------------------------------------- | :---------------------------------------------------------------------------------------------------------------- |
| `npm run nextjs:dev`                       | Dev server with hot reload on `PORT` from `.envs/` (3001), or `-- --port 3005` to move it.                        |
| `npm run nextjs:build`                     | Static export into `out/`. Fails if `out/index.html` is missing.                                                  |
| `npm run nextjs:start`                     | Serves `out/` on `http://localhost:3001` the way NGINX does, prefetch files included.                             |
| `npm run nextjs:typegen`                   | Writes the route, page and layout types into `.next/types` without a full build.                                  |
| `npm run nextjs:info`                      | Prints the system and Next.js versions a Next.js bug report asks for.                                             |
| `npm run dev` / `build` / `start` / `lint` | The `create-next-app` names for `nextjs:dev`, `nextjs:build`, `nextjs:start`, `eslint:lint`.                      |
| `npm run check`                            | `tsc:typecheck`, `prettier:check`, `eslint:lint`, `layout:check`, `env:check`, `vitest:run`, then `nextjs:build`. |
| `npm run env:init`                         | Creates the missing real `.envs/` files from their samples. Never overwrites a file.                              |
| `npm run env:check`                        | Checks the `.envs/` samples (documented, no secrets, gitignored) and any real files.                              |
| `npm run npm:deps:add -- <spec>`           | Adds or upgrades a dependency and its lockfile entry (`-- --save-dev <spec>` for tooling).                        |
| `npm run npm:deps:outdated`                | Lists dependencies that are behind; `-- --strict` fails when any are.                                             |
| `npm run npm:deps:update`                  | Moves dependencies to the newest version in their major.                                                          |
| `npm run npm:deps:remove -- <name>`        | Removes a dependency and its lockfile entry.                                                                      |
| `npm run docker:assets:build`              | Builds the `assets` image as `<package name>:local` (`-- --analytics`, `-- --tag <ref>`).                         |
| `npm run docker:assets:verify`             | Copies `/out` out of the image and checks `index.html`, `404.html`, `_next/`, `sitemap.xml`, `robots.txt`.        |
| `npm run docker:assets:push -- --tag <r>`  | Pushes the image to its registry, and `:latest` with `--latest`. Log in first.                                    |
| `npm run git:develop:publish`              | First push of `develop` to `origin` on a new repo. Skips when it already exists.                                  |
| `npm run gh:project:status -- <n> <col>`   | Moves issue `<n>` to a column on the UpDawg Platform board. `gf:*:start` does this by itself.                     |
| `npm run gh:pr:checks -- <n> --watch`      | Waits for a pull request's checks and fails if one fails.                                                         |
| `npm run gh:pr:edit` / `gh:comment:create` | Edits a pull request (title, body, assignee) or posts a comment.                                                  |
| `npm run gh:run:watch -- <workflow> <ref>` | Waits for the newest run of a workflow on a branch or tag and fails if it fails.                                  |
| `npm run gf:release:backmerge`             | After a release, PR from `main` into `develop`, checks, merge commit (`-- --no-merge` to stop).                   |
| `npm run clean:out` / `npm run clean:next` | Removes `out/` or `.next/`.                                                                                       |

## 🌿 6. Git Flow

`main` holds released versions and `develop` holds the next one. Work starts from an issue, runs on a `feature/<issue>-<slug>` branch, and lands in `develop` through a pull request merged with a merge commit. A release branch bumps the version with Changesets, merges into `main`, and is tagged `v<version>`.

```mermaid
%%{init: {"theme": "base", "themeVariables": {"git0": "#2563eb", "git1": "#16a34a", "git2": "#ea580c", "git3": "#9333ea", "gitBranchLabel0": "#ffffff", "gitBranchLabel1": "#ffffff", "gitBranchLabel2": "#ffffff", "gitBranchLabel3": "#ffffff"}}}%%
gitGraph
    commit id: "Initial commit"
    branch develop
    checkout develop
    branch feature/5-docs
    checkout feature/5-docs
    commit id: "feat: ..."
    checkout develop
    merge feature/5-docs id: "Merge PR"
    branch release/0.1.0
    checkout release/0.1.0
    commit id: "changeset:version"
    checkout main
    merge release/0.1.0 tag: "v0.1.0"
    checkout develop
    merge main id: "gf:release:backmerge"
```

```bash
npm run gf:feature:start -- <issue>-<slug>             # branch off develop, card to In Progress
npm run changeset:add                                  # skip only for docs and chores
npm run check                                          # the same gate as CI
npm run gf:feature:publish -- --body-file .git/pr-body.md
npm run gf:feature:finish -- --allow-unapproved --pr <n> --merge
npm run gf:release:start -- <x.y.z>                    # then npm run changeset:version
npm run gf:release:publish
npm run gf:release:finish -- --allow-unapproved --pr <n> --merge
npm run git:tag:version -- --push                      # on main: starts release.yml
npm run gh:run:watch -- release.yml v<x.y.z>
npm run gf:release:backmerge                           # PR main → develop, merge commit
```

`gf:release:finish` merges the release into `main` and deletes the release branch, but does not touch `develop`. `gf:release:backmerge` opens a pull request from `main` into `develop` (or reuses the open one), waits for its checks, and merges it with a merge commit, so `develop` carries the version and the CHANGELOG entry. Pull request checks use `npm run gh:pr:checks -- <n> --watch`, and `gh:pr:edit` and `gh:comment:create` change a PR or post a comment without a raw `gh` command.

Publishing takes the PR title and assignees from the linked issue when the body has no `#` heading.

## 🐳 7. Release and Image

`ci.yml` runs `npm run check` on every pull request and on pushes to `main` and `develop`. A `v*` tag runs `release.yml`: `npm run check`, `docker:assets:build -- --analytics`, `docker:assets:verify`, and `docker:assets:push` to `ghcr.io/udawgorg/com-udawg-www:<tag>` and `:latest`, then the GitHub Release. The image is `FROM scratch` with only `/out`, which NGINX serves from a read-only volume on `com-udawg-edge-vps-1`.

## 📁 8. Layout

```text
src/
├── app/
│   ├── layout.tsx              # header, footer, metadata, AnalyticsScript
│   ├── page.tsx                # home
│   ├── blackpaper/ roadmap/ how_to_buy/
│   ├── dapp/ dex/ chat/        # forwards to dapp.udawg.com
│   ├── sitemap.ts · robots.ts  # force-static
│   ├── analytics-script.tsx    # NEXT_PUBLIC_ANALYTICS=1 only
│   └── globals.css             # light and dark from the system setting
├── components/                 # site header and footer, PoR widget, smart link, redirect notice
├── lib/
│   ├── por.ts                  # bigint price, ratio and fee helpers
│   ├── tron-read.ts            # TronGrid view calls, uint256 parsing
│   ├── token.ts                # UDAWG v1 facts and links
│   ├── content.ts              # nav, links, roadmap, team, sitemap paths
│   ├── amount.ts               # bigint format for sun and UDAWG base units
│   └── api.ts · api-error.ts   # apiFetch for api.udawg.com (credentials: "include")
└── types/                      # one interface per file
tests/unit/                     # vitest for src/lib
```
