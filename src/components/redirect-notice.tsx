/** ==============================================================
 * ↪️ Redirect notice
 * ---------------------------------------------------------------
 * A static page that forwards an old udawg.com path to its new
 * home. React 19 hoists the meta refresh into <head>, and the
 * visible link covers browsers that ignore it.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** Props for {@link RedirectNotice}. */
export interface RedirectNoticeProps {
  /** Where the old path now lives. */
  readonly to: string;
  /** What moved, such as "The dApp". */
  readonly what: string;
}

/**
 * Forwards to a new URL and shows a link while it does.
 *
 * @param props - Target and description.
 * @returns The notice.
 */
export function RedirectNotice({ to, what }: RedirectNoticeProps) {
  return (
    <main className="page narrow">
      <meta httpEquiv="refresh" content={`0; url=${to}`} />
      <h1>{what} has moved</h1>
      <p>
        Taking you to <a href={to}>{to}</a>.
      </p>
    </main>
  );
}
