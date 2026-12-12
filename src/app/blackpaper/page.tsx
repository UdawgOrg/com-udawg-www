/** ==============================================================
 * 📄 Blackpaper page
 * ---------------------------------------------------------------
 * The UpDawg Blackpaper (WWW-02), carried over from the previous
 * udawg.com, with the fee schedule rendered from the same table
 * the Proof-of-Reserve maths uses.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { Metadata } from "next";
import { Art } from "@/components/art";
import { SmartLink } from "@/components/smart-link";
import { COMMUNITY } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { FEE_TIERS, formatFee, formatTrxBound } from "@/lib/por";
import { DAPP_URL, UDAWG_V1 } from "@/lib/token";

export const metadata: Metadata = {
  title: "Blackpaper",
  description:
    "The UpDawg Blackpaper: Proof-of-Reserve, dawgDEX, mint and burn, fees and HODLPool rewards.",
  alternates: { canonical: "/blackpaper/" },
};

export default function BlackpaperPage() {
  return (
    <main className="page prose">
      <Art image={IMAGES.logoHero} className="hero-logo" preload />
      <h1>Blackpaper</h1>
      <blockquote>
        “We shouldn’t delay forever until every possible feature is done. There’s always going to be
        one more thing to do.” — Satoshi Nakamoto
      </blockquote>

      <h2>Abstract</h2>
      <p>
        UpDawg is a decentralized, TRC-20 Proof-of-Reserve (TRC20-PoR) token on the TRON blockchain,
        designed for transparency, stability and community-driven growth. It runs on a flexi-supply
        model: UDAWG is minted and burned by user transactions on dawgDEX, UpDawg&apos;s built-in
        decentralized exchange. This blackpaper outlines the features, mechanisms and purpose of
        UpDawg: rewarding participation, promoting long-term holding, and full transparency through
        Proof-of-Reserve.
      </p>

      <h2>Introduction</h2>
      <p>
        UpDawg launched on October 1, 2022 on TRON. It uses the TRC-20 standard and TRON&apos;s
        speed and low fees to deliver a community-driven DeFi experience. Its Proof-of-Reserve
        mechanism backs every UDAWG with TRX in reserve, and its built-in DEX, dawgDEX, trades UDAWG
        against TRX.
      </p>

      <h2>Token overview</h2>
      <ul>
        <li>Name: {UDAWG_V1.name}</li>
        <li>Symbol: ${UDAWG_V1.symbol}</li>
        <li>Standard: {UDAWG_V1.standard}</li>
        <li>Blockchain: TRON Network</li>
        <li>
          Contract on Tronscan: <SmartLink href={UDAWG_V1.tronscan}>{UDAWG_V1.address}</SmartLink>
        </li>
      </ul>

      <h2>Key features</h2>
      <div className="cards">
        <article className="card">
          <Art image={IMAGES.trx} />
          <h3>Proof-of-Reserve</h3>
          <p>
            Every UDAWG is backed by TRX in reserve, aligning total supply with reserves for
            stability and trust.
          </p>
        </article>
        <article className="card">
          <Art image={IMAGES.logo} />
          <h3>dawgDEX</h3>
          <p>
            A built-in DEX for UDAWG⇄TRX swaps. Fees fund development, burn supply and reward
            holders.
          </p>
        </article>
        <article className="card">
          <Art image={IMAGES.mintBurn} />
          <h3>Mint &amp; burn</h3>
          <p>Buying mints, selling burns: a flexi-supply model that responds to market activity.</p>
        </article>
        <article className="card">
          <Art image={IMAGES.hodlPool} />
          <h3>HODLPool rewards</h3>
          <p>
            A share of fees accrues to holders, rewarding long-term participation without staking.
          </p>
        </article>
      </div>

      <h2>Proof-of-Reserve mechanism</h2>
      <p>
        The reserve is the TRX held by the UDAWG contract itself, so every token in circulation is
        backed by a tangible asset. The relationship between the UDAWG supply and the TRX reserve
        sets the price at any moment:
      </p>
      <p className="formula">Price of UDAWG = Total TRX in reserve ÷ Total UDAWG supply</p>

      <h2>Launchpad</h2>
      <p>
        The launchpad ran for a month from October 1, 2022. Users claimed free UDAWG through the{" "}
        <code>airDropClaim</code> method, and each claim minted 21 million UDAWG to the caller. No
        buys or sells were possible during this phase, so the price against TRX fell as tokens were
        minted. When the launchpad closed on October 31, 2022, the price at launch was 1 TRX =
        12,026,342,191,750,000 UDAWG, and dawgDEX opened for trading.
      </p>

      <h2>dawgDEX</h2>
      <p>
        dawgDEX buys and sells UDAWG for TRX. Its fees adjust to the TRX held in reserve; the
        contract recalculates the tier after every buy and sell.
      </p>
      <table>
        <caption>Fee schedule</caption>
        <thead>
          <tr>
            <th scope="col">TRX reserve</th>
            <th scope="col">Buy fee</th>
            <th scope="col">Sell fee</th>
          </tr>
        </thead>
        <tbody>
          {FEE_TIERS.map((tier) => (
            <tr key={tier.fromTrx.toString()}>
              <td>
                {tier.toTrx === null
                  ? `Reserve ≥ ${formatTrxBound(tier.fromTrx)}`
                  : `${formatTrxBound(tier.fromTrx)} ≤ Reserve < ${formatTrxBound(tier.toTrx)}`}
              </td>
              <td>{formatFee(tier.buyFeeBps)}</td>
              <td>{formatFee(tier.sellFeeBps)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flows">
        <figure>
          <Art image={IMAGES.buyFlow} />
          <figcaption>Buying UDAWG</figcaption>
        </figure>
        <figure>
          <Art image={IMAGES.sellFlow} />
          <figcaption>Selling UDAWG</figcaption>
        </figure>
      </div>

      <h2>Exchange tax distribution</h2>
      <ul>
        <li>
          <strong>Team sub-tax (60%)</strong> supports the project&apos;s ongoing growth and
          development on TRON.
        </li>
        <li>
          <strong>HODLPool sub-tax (20%)</strong> goes to holders who make a transaction or call
          Claim Reward.
        </li>
        <li>
          <strong>Burn sub-tax (20%)</strong> is never minted on a buy and is burned on a sell,
          which raises the price of UpDawg over time.
        </li>
      </ul>

      <h2>Tokenomics</h2>
      <p>
        <strong>Supply:</strong> UDAWG is minted when bought with TRX and burned when sold, so
        supply follows the market. <strong>Fees:</strong> both buys and sells pay a fee, and selling
        costs more, which rewards holding.
      </p>

      <h2>HODLPool</h2>
      <p>
        HODLPool lets holders earn a share of the exchange tax without staking. A claim pays{" "}
        <em>Reward + Bonus</em>, where Reward = (time since the last claim ÷ 24 hours) × (holder
        balance ÷ total supply) × current HODLPool, and the Bonus is 0.01% of the Reward, newly
        minted to the claimer.
      </p>

      <h2>Timepot</h2>
      <p>
        The contract calculates a holder&apos;s reward whenever their balance changes, on buy, sell,
        burn and transfer, so holders are rewarded without having to remember to claim.
      </p>

      <h2>Transparency</h2>
      <p>
        The contract is fully auditable on TRON, and the reserve can only leave through a sell.
        Nobody, including the team, can withdraw it.
      </p>

      <h2>Conclusion</h2>
      <p>
        UpDawg is not a standard TRC-20 token. It is a decentralized, transparent, community-driven
        token with a flexible supply backed by TRX, and its Proof-of-Reserve, dynamic fees, burns
        and HODLPool rewards create a sustainable ecosystem for TRON users.
      </p>
      <p>
        🐾 Get involved on the <SmartLink href={DAPP_URL}>dApp</SmartLink> and join the community on{" "}
        <SmartLink href={COMMUNITY.telegram}>Telegram</SmartLink>.
      </p>
      <blockquote>
        “If you don&apos;t believe me or don&apos;t get it, I don&apos;t have time to try to
        convince you, sorry.” — Satoshi Nakamoto
      </blockquote>
    </main>
  );
}
