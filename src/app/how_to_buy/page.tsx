/** ==============================================================
 * 🛒 How to Buy page
 * ---------------------------------------------------------------
 * The four steps from no wallet to holding UDAWG (WWW-01). Kept
 * at /how_to_buy/ so links to the previous site still work.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import type { Metadata } from "next";
import { Art } from "@/components/art";
import { SmartLink } from "@/components/smart-link";
import { WALLET } from "@/lib/content";
import { IMAGES } from "@/lib/images";
import { DAPP_URL, UDAWG_V1 } from "@/lib/token";

export const metadata: Metadata = {
  title: "How to Buy",
  description: "Get a TronLink wallet, get TRX, and buy UDAWG on the UpDawg dApp or SunSwap.",
  alternates: { canonical: "/how_to_buy/" },
};

export default function HowToBuyPage() {
  return (
    <main className="page narrow">
      <h1>How to Buy UpDawg?</h1>
      <ol className="steps">
        <li>
          <h2>Download TronLink</h2>
          <p>
            Install the <SmartLink href={WALLET.tronLinkChrome}>Chrome extension</SmartLink> or
            download the <SmartLink href={WALLET.tronLink}>mobile app</SmartLink>.
          </p>
        </li>
        <li>
          <h2>Create a secure wallet</h2>
          <p>
            Read the <SmartLink href={WALLET.createWallet}>TronLink instructions</SmartLink>{" "}
            carefully. Write your recovery phrase down offline and never share it. UpDawg never asks
            for it.
          </p>
        </li>
        <li>
          <h2>
            <Art image={IMAGES.trxIcon} className="step-icon" /> Get TRX
          </h2>
          <p>
            Get TRX from <SmartLink href={UDAWG_V1.sunSwap}>SunSwap</SmartLink> or from an exchange
            such as Binance, then send it to your TronLink address.
          </p>
        </li>
        <li>
          <h2>
            <Art image={IMAGES.logo} className="step-icon" /> Paw some UpDawg
          </h2>
          <p>
            Connect your wallet on the <SmartLink href={DAPP_URL}>UpDawg dApp</SmartLink> to buy,
            sell, claim, donate or burn UDAWG. Every action is a transaction you sign in your own
            wallet.
          </p>
        </li>
      </ol>
      <p>
        You can also get UDAWG on <SmartLink href={UDAWG_V1.sunSwap}>SunSwap v2</SmartLink>. Always
        check that the token address is <code>{UDAWG_V1.address}</code>.
      </p>
    </main>
  );
}
