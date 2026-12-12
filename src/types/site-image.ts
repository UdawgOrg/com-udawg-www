/** ==============================================================
 * 🖼️ Site image
 * ---------------------------------------------------------------
 * One image from public/images with its size and alt text, so
 * next/image can reserve its space before it loads.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

/** An image served from `public/images/`. */
export interface SiteImage {
  /** Path from the site root, such as `/images/logo.png`. */
  readonly src: string;
  /** Width of the file in pixels. */
  readonly width: number;
  /** Height of the file in pixels. */
  readonly height: number;
  /** Alt text; empty for decorative art. */
  readonly alt: string;
}
