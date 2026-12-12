/** ==============================================================
 * 🖼️ Images
 * ---------------------------------------------------------------
 * The original udawg.com art, copied from UdawgDAO/udawg
 * (public/images). Sizes are the files' own pixel sizes.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { SiteImage } from "@/types/site-image";

/**
 * Builds a {@link SiteImage} for a file in `public/images/`.
 *
 * @param file - File name inside `public/images/`.
 * @param width - Width in pixels.
 * @param height - Height in pixels.
 * @param alt - Alt text.
 * @returns The image record.
 */
function image(file: string, width: number, height: number, alt: string): SiteImage {
  return { src: `/images/${file}`, width, height, alt };
}

/** Every image the site shows, by where it is used. */
export const IMAGES = {
  logo: image("logo.png", 500, 500, "UpDawg logo"),
  logoHero: image("logo1.png", 500, 500, "UpDawg"),
  mascot: image("dawg.png", 408, 612, "UpDawg mascot"),
  verify: image("dawgpaper.png", 408, 612, "A dawg reading the ledger"),
  trx: image("trx.png", 304, 304, "TRX token"),
  trxIcon: image("trxlogo.png", 64, 64, "TRX"),
  launch: image("spacedawg.png", 500, 500, "A dawg launching into space"),
  bot: image("udawgbot.png", 500, 500, "uDawg_Bot"),
  contributors: image("dawgshake.png", 408, 612, "Dawgs shaking hands"),
  roadmap: image("cycledawg.png", 408, 612, "A dawg on a bike"),
  mintBurn: image("dogburncoins.png", 452, 500, "Mint and burn"),
  hodlPool: image("pool1.png", 812, 888, "HODL pool rewards"),
  buyFlow: image("buyFlow.png", 720, 405, "How a buy flows through the contract"),
  sellFlow: image("sellFlow.png", 720, 405, "How a sell flows through the contract"),
  justMoneyDark: image("jm-explorer-dark.png", 462, 129, "JustMoney Explorer"),
  justMoneyLight: image("jm-explorer-white.png", 462, 129, "JustMoney Explorer"),
  sunSwapDark: image("SUNLogo-dark.png", 596, 147, "SunSwap"),
  sunSwapLight: image("SUNLogo-white.png", 151, 45, "SunSwap"),
} as const satisfies Record<string, SiteImage>;

/** Team portraits by member name. */
export const TEAM_PORTRAITS: Readonly<Record<string, SiteImage>> = {
  "Astitv Singh": image("dawgAsti2.png", 337, 417, "Astitv Singh"),
  "Yash Kaushik": image("dawgYash2.png", 357, 424, "Yash Kaushik"),
};
