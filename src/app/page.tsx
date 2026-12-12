/** ==============================================================
 * 🏠 Home page
 * ---------------------------------------------------------------
 * udawg.com: what UpDawg is, the live Proof-of-Reserve, the UDAWG
 * v1 identity, the reserved UDAWG v2 slot, how to get started, the
 * team and the markets.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import Link from "next/link";
import { Art } from "@/components/art";
import { PorWidget } from "@/components/por-widget";
import { SmartLink } from "@/components/smart-link";
import { COMMUNITY, ROADMAP, TEAM, WALLET } from "@/lib/content";
import { IMAGES, TEAM_PORTRAITS } from "@/lib/images";
import { DAPP_URL, UDAWG_V1 } from "@/lib/token";

export default function Page() {
  return (
    <main>
      <section className="hero">
        <Art image={IMAGES.logoHero} className="hero-logo" preload />
        <h1>What&apos;s UpDawg?</h1>
        <p className="lead">A Decentralized Proof-of-Reserve TRC-20 token</p>
        <p>
          UpDawg is a decentralized finance protocol on the TRON blockchain. Every UDAWG is backed
          by TRX held in its own smart contract, and anyone can check the reserve at any time.
        </p>
        <div className="actions">
          <SmartLink href={DAPP_URL} className="button">
            🐾 Paw some UpDawg
          </SmartLink>
          <Link href="/how_to_buy/" className="button ghost">
            How to buy
          </Link>
        </div>
      </section>

      <PorWidget />

      <section className="cards" aria-label="Tokens">
        <article className="card">
          <h2>UDAWG v1</h2>
          <dl className="facts">
            <dt>Contract</dt>
            <dd>
              <a href={UDAWG_V1.tronscanCode} target="_blank" rel="noopener noreferrer">
                <code>{UDAWG_V1.address}</code>
              </a>
            </dd>
            <dt>Standard</dt>
            <dd>
              {UDAWG_V1.standard} on TRON, {UDAWG_V1.decimals} decimals
            </dd>
            <dt>Launched</dt>
            <dd>
              {UDAWG_V1.deployed}, trading since {UDAWG_V1.tradingOpened}
            </dd>
            <dt>Upgradeable</dt>
            <dd>No. The contract can never be changed, and nobody can withdraw its reserve.</dd>
          </dl>
        </article>
        <article className="card reserved">
          <h2>UDAWG v2</h2>
          <p>
            In design and not launched. There is no UDAWG v2 contract yet, so any token that calls
            itself UDAWG v2 is not ours. Its address will appear here, with verified source on
            Tronscan, only after launch.
          </p>
        </article>
      </section>

      <section>
        <h2>Get started</h2>
        <ol className="steps">
          <li>
            <strong>Download TronLink.</strong> Install the{" "}
            <SmartLink href={WALLET.tronLinkChrome}>Chrome extension</SmartLink> or the{" "}
            <SmartLink href={WALLET.tronLink}>mobile app</SmartLink>.
          </li>
          <li>
            <strong>Create a secure wallet.</strong> Follow the{" "}
            <SmartLink href={WALLET.createWallet}>TronLink guide</SmartLink> carefully and keep your
            recovery phrase offline.
          </li>
          <li>
            <Art image={IMAGES.trxIcon} className="step-icon" />
            <strong>Get TRX</strong> from <SmartLink href={UDAWG_V1.sunSwap}>SunSwap</SmartLink> or
            an exchange.
          </li>
          <li>
            <Art image={IMAGES.logo} className="step-icon" />
            <strong>Paw some UpDawg.</strong> Connect your wallet on the{" "}
            <SmartLink href={DAPP_URL}>dApp</SmartLink>.
          </li>
        </ol>
      </section>

      <section className="cards">
        <article className="card">
          <Art image={IMAGES.verify} />
          <h2>Don&apos;t trust, verify</h2>
          <p>
            Every transaction is recorded on TRON&apos;s public ledger. The reserve sits in the
            token contract itself, so the price is always the reserve divided by the supply, and it
            is checkable from anywhere.
          </p>
        </article>
        <article className="card">
          <Art image={IMAGES.launch} />
          <h2>No ICO, no pre-sale</h2>
          <p>
            UpDawg launched on October 1, 2022 without an ICO, pre-sale or pre-mined tokens. UDAWG
            trades against TRX on the dApp and on SunSwap.
          </p>
        </article>
        <article className="card">
          <Art image={IMAGES.bot} />
          <h2>uDawg_Bot</h2>
          <p>
            An interactive <SmartLink href={COMMUNITY.bot}>Telegram bot</SmartLink> that gamifies
            the community and rewards on-chain and off-chain activity.
          </p>
        </article>
        <article className="card">
          <Art image={IMAGES.contributors} />
          <h2>Community Contributors</h2>
          <p>
            A <SmartLink href={COMMUNITY.contributors}>monthly fund</SmartLink> for TRON enthusiasts
            who go above and beyond for the UpDawg ecosystem.
          </p>
        </article>
      </section>

      <section className="split">
        <Art image={IMAGES.roadmap} />
        <div>
          <h2>Roadmap</h2>
          <p>
            {ROADMAP.filter((item) => item.status === "done").length} milestones shipped since 2022.{" "}
            <Link href="/roadmap/">View the full roadmap</Link>.
          </p>
        </div>
      </section>

      <section>
        <h2>UpDawg Team</h2>
        <ul className="team">
          {TEAM.map((member) => {
            const portrait = TEAM_PORTRAITS[member.name];
            return (
              <li key={member.name}>
                {portrait !== undefined && <Art image={portrait} className="portrait" />}
                <strong>{member.name}</strong>
                <span className="muted">{member.role}</span>
                <span className="links">
                  {member.links.map((link) => (
                    <SmartLink key={link.href} href={link.href}>
                      {link.label}
                    </SmartLink>
                  ))}
                </span>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="cards" aria-label="Markets">
        <article className="card">
          <Art image={IMAGES.justMoneyDark} className="logo-mark only-light" />
          <Art image={IMAGES.justMoneyLight} className="logo-mark only-dark" />
          <h2>JustMoney Explorer</h2>
          <p>View UDAWG markets and token details.</p>
          <SmartLink href={UDAWG_V1.justMoney}>Open Explorer</SmartLink>
        </article>
        <article className="card">
          <Art image={IMAGES.sunSwapDark} className="logo-mark only-light" />
          <Art image={IMAGES.sunSwapLight} className="logo-mark only-dark" />
          <h2>SunSwap</h2>
          <p>Trade UDAWG with TRX and other supported pairs.</p>
          <SmartLink href={UDAWG_V1.sunSwap}>Open SunSwap</SmartLink>
        </article>
      </section>
    </main>
  );
}
