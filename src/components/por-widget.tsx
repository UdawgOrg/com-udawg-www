/** ==============================================================
 * ⚖️ Proof-of-Reserve widget
 * ---------------------------------------------------------------
 * Reads the live UDAWG v1 reserve, supply, HODL pool and fees from
 * the contract in the browser, and shows the price per 10¹² UDAWG.
 * All maths is bigint (D14). It refreshes every minute and links to
 * Tronscan so anyone can check the same numbers.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

"use client";

import { useEffect, useState } from "react";
import { formatSun, formatUdawgBase } from "@/lib/amount";
import { formatFee, trxPerTrillionUdawg, udawgPerTrx } from "@/lib/por";
import { UDAWG_V1 } from "@/lib/token";
import { readReserveSnapshot } from "@/lib/tron-read";
import { TRON_NETWORK } from "@/lib/tron-network";
import type { ReserveSnapshot } from "@/types/reserve-snapshot";

/** How often the widget reads the contract again. */
const REFRESH_MS = 60_000;

/**
 * The live Proof-of-Reserve panel.
 *
 * @returns The widget.
 */
export function PorWidget() {
  const [snapshot, setSnapshot] = useState<ReserveSnapshot | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const next = await readReserveSnapshot();
        if (!active) return;
        setSnapshot(next);
        setFailed(false);
      } catch {
        if (active) setFailed(true);
      }
    };
    void load();
    const timer = setInterval(() => void load(), REFRESH_MS);
    return () => {
      active = false;
      clearInterval(timer);
    };
  }, []);

  return (
    <section className="por" aria-labelledby="por-title" aria-live="polite">
      <h2 id="por-title">Live Proof-of-Reserve</h2>
      <p className="muted">
        Read straight from the UDAWG v1 contract. Price = TRX in reserve ÷ total UDAWG supply.
      </p>
      {snapshot ? (
        <dl className="stats">
          <div>
            <dt>TRX in reserve</dt>
            <dd>{formatSun(snapshot.reserveSun, 2)} TRX</dd>
          </div>
          <div>
            <dt>Price per 10¹² UDAWG</dt>
            <dd>{trxPerTrillionUdawg(snapshot.reserveSun, snapshot.totalSupplyBase)} TRX</dd>
          </div>
          <div>
            <dt>UDAWG per 1 TRX</dt>
            <dd>
              {snapshot.reserveSun > 0n
                ? udawgPerTrx(snapshot.reserveSun, snapshot.totalSupplyBase)
                : "—"}
            </dd>
          </div>
          <div>
            <dt>Total supply</dt>
            <dd>{formatUdawgBase(snapshot.totalSupplyBase, 0)} UDAWG</dd>
          </div>
          <div>
            <dt>HODL pool</dt>
            <dd>{formatUdawgBase(snapshot.hodlSupplyBase, 0)} UDAWG</dd>
          </div>
          <div>
            <dt>Buy / sell fee</dt>
            <dd>
              {formatFee(snapshot.buyFeeBps)} / {formatFee(snapshot.sellFeeBps)}
            </dd>
          </div>
        </dl>
      ) : (
        <p>
          {failed
            ? "The TRON node did not answer. Trying again in a minute."
            : "Reading the contract…"}
        </p>
      )}
      <p className="muted small">
        {snapshot ? `Read at ${snapshot.readAt.toLocaleTimeString()}. ` : ""}
        {TRON_NETWORK.name === "mainnet" ? (
          <a href={UDAWG_V1.tronscan} target="_blank" rel="noopener noreferrer">
            Don&apos;t trust, verify on Tronscan
          </a>
        ) : TRON_NETWORK.explorer ? (
          <a
            href={`${TRON_NETWORK.explorer}/#/contract/${TRON_NETWORK.udawgV1Address}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            Test copy on {TRON_NETWORK.name}: verify on Tronscan
          </a>
        ) : (
          <>Local TRE node {TRON_NETWORK.fullHost}</>
        )}
        .
      </p>
    </section>
  );
}
