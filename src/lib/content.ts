/** ==============================================================
 * 📝 Site content
 * ---------------------------------------------------------------
 * Navigation, community links, the roadmap and the team, carried
 * over from the previous udawg.com and kept in one place so the
 * header, footer, pages and sitemap agree.
 *
 * HOW TO RUN:
 *   import { NAV_LINKS, ROADMAP } from "@/lib/content";
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { NavLink } from "../types/nav-link";
import type { RoadmapItem } from "../types/roadmap-item";
import type { TeamMember } from "../types/team-member";
import { DAPP_URL, UDAWG_V1 } from "./token";

/** The public origin of this site. */
export const SITE_URL = "https://udawg.com";

/** One-line description used in metadata and the footer. */
export const SITE_TAGLINE = "A Decentralized Proof-of-Reserve token backed by TRX.";

/** Header navigation. */
export const NAV_LINKS: readonly NavLink[] = [
  { label: "Blackpaper", href: "/blackpaper/" },
  { label: "Roadmap", href: "/roadmap/" },
  { label: "How To Buy", href: "/how_to_buy/" },
  { label: "Team", href: "/team/" },
  { label: "dApp", href: DAPP_URL },
];

/** Community and project links. */
export const COMMUNITY = {
  x: "https://x.com/udawgorg",
  telegram: "https://t.me/udawgorg",
  bot: "https://t.me/uDawg_bot",
  contributors: "https://forum.trondao.org/t/updawg-community-contributor-fund/24346",
} as const;

/** Footer links. */
export const FOOTER_LINKS: readonly NavLink[] = [
  { label: "UpDawg contract", href: UDAWG_V1.tronscan },
  ...NAV_LINKS,
  { label: "uDawgBot", href: COMMUNITY.bot },
  { label: "Community Contributors", href: COMMUNITY.contributors },
  { label: "Smart contract source", href: UDAWG_V1.source },
];

/** Wallet setup links used by How to Buy. */
export const WALLET = {
  tronLink: "https://www.tronlink.org/",
  tronLinkChrome:
    "https://chrome.google.com/webstore/detail/tronlink/ibnejdfjmmkpcnlpebklmnkoeoihofec",
  createWallet:
    "https://tronlinkorg.zendesk.com/hc/en-us/articles/5012004270361-How-to-Create-an-Account-in-TronLink-Extension-",
} as const;

/** Roadmap milestones, oldest first. */
export const ROADMAP: readonly RoadmapItem[] = [
  {
    title: "Pre Development",
    detail: "Develop the smart contract, and prepare the Blackpaper, roadmap and basic website.",
    status: "done",
  },
  {
    title: "Private TestNet",
    detail: "Deploy the smart contract on TestNet for private testing, website live.",
    status: "done",
  },
  {
    title: "Launchpad",
    detail: "Smart contract deployed on mainnet, airdrop goes live for the launchpad.",
    status: "done",
  },
  {
    title: "DEX Live",
    detail: "The UpDawg DEX goes live, enabling exchange of UDAWG.",
    status: "done",
  },
  {
    title: "Increase Reserve & Burn",
    detail:
      "Increase the smart contract TRX reserve and burn UDAWG tokens from the uDawgDAO reserve.",
    status: "done",
  },
  {
    title: "Development & Deployment of Bark",
    detail: "UpDawg's feature enabling anonymous public chat on the TRON network.",
    status: "done",
  },
  {
    title: "HackaTRON S4",
    detail: "The UpDawg Team won the community prize in the DeFi track of TRON Hackathon Season 4.",
    status: "done",
  },
  {
    title: "UpDawg on SunSwap",
    detail: "uDawgDAO's UDAWG/TRX liquidity pool on SunSwap.",
    status: "done",
  },
  {
    title: "uDawgBot",
    detail:
      "A TRON companion delivering updates, notifications and read methods directly to Telegram chats.",
    status: "done",
  },
  {
    title: "Community Contributors Fund",
    detail:
      "Rewarding top TRON enthusiasts every 30 days, fuelled by 5% of the dawgDEX exchange tax.",
    status: "done",
  },
  {
    title: "UpDawg on JustMoney Swap",
    detail: "Listing of uDawgDAO's UDAWG/TRX liquidity pool on JustMoney Swap.",
    status: "done",
  },
  {
    title: "HackaTRON S6",
    detail:
      "The UpDawg Team won the community prize in the Web3 track of TRON Hackathon Season 6 with uDawgBot.",
    status: "done",
  },
  {
    title: "uDawgBot Games",
    detail: "Engaging bot games that enhance community interaction.",
    status: "done",
  },
  {
    title: "HackaTRON S7",
    detail:
      "The UpDawg Team won the community prize in the Builders track of TRON Hackathon Season 7 with uDawg_bot.",
    status: "done",
  },
  {
    title: "New udawg.com",
    detail: "This site: a static rebuild with a live, verifiable Proof-of-Reserve.",
    status: "done",
  },
  {
    title: "UpDawg platform",
    detail:
      "A non-custodial dApp with TronLink sign-in, Sign in with Udawg, and the imported bot balances.",
    status: "next",
  },
  {
    title: "UDAWG v2",
    detail:
      "Planned for later and deferred for launch. No v2 contract exists; this site will name its address only after launch.",
    status: "next",
  },
];

/** The UpDawg team. */
export const TEAM: readonly TeamMember[] = [
  {
    name: "Astitv Singh",
    role: "Founder",
    links: [
      { label: "X", href: "https://x.com/astitvs" },
      { label: "TRON Forum", href: "https://forum.trondao.org/u/astitv" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/astitv-singh/" },
    ],
  },
  {
    name: "Yash Kaushik",
    role: "Co-Founder",
    links: [
      { label: "X", href: "https://x.com/yashqn" },
      { label: "TRON Forum", href: "https://forum.trondao.org/u/aimace" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/kaushikyash17/" },
    ],
  },
];

/** Pages listed in `sitemap.xml`. */
export const SITEMAP_PATHS: readonly string[] = [
  "/",
  "/blackpaper/",
  "/roadmap/",
  "/how_to_buy/",
  "/team/",
];
