/** ==============================================================
 * 🖼️ Art
 * ---------------------------------------------------------------
 * Renders a SiteImage with next/image. Images load lazily unless
 * the page marks them as above the fold.
 *
 * ---------------------------------------------------------------
 * Copyright 2026 Astitv Singh <https://github.com/astitvsingh>.
 * Author: Astitv Singh <https://github.com/astitvsingh>
 * SPDX-License-Identifier: Apache-2.0
 * ============================================================== */

import Image from "next/image";
import type { SiteImage } from "@/types/site-image";

/** Props for {@link Art}. */
interface ArtProps {
  /** The image to show. */
  readonly image: SiteImage;
  /** Extra class names, such as `only-light`. */
  readonly className?: string;
  /** Load at once, for the image above the fold. */
  readonly preload?: boolean;
}

/**
 * Shows one site image at its own aspect ratio.
 *
 * @param props - The image, its classes and whether to preload it.
 * @returns The image element.
 */
export function Art({ image, className, preload = false }: ArtProps) {
  return (
    <Image
      src={image.src}
      width={image.width}
      height={image.height}
      alt={image.alt}
      className={className === undefined ? "art" : `art ${className}`}
      preload={preload}
    />
  );
}
