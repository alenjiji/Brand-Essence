import * as React from "react";

export interface SpotImageProps extends React.HTMLAttributes<HTMLElement> {
  /** Source photo — must already be B&W with exactly one element in #D74D28. Omit for an editorial placeholder. */
  src?: string;
  /** Alt text (also used as the placeholder label). */
  alt?: string;
  /** CSS aspect-ratio for the frame. Default "4 / 5". */
  ratio?: string;
  /** Corner radius. Default var(--radius-md). */
  radius?: string;
  /** Mono caption / credit shown beneath the frame. */
  credit?: string;
  /** Run the Essence reveal on scroll-into-view. Default true. Reduced-motion shows revealed. */
  reveal?: boolean;
  /** Placeholder accent position. Default "corner". */
  accent?: "corner" | "center" | "side";
}

/**
 * The Brand Essence photography treatment: B&W image whose single orange
 * element floods in on first reveal. Placeholder mode when no src.
 *
 * @startingPoint section="Brand" subtitle="Spot-colour photo with Essence reveal" viewport="480x640"
 */
export function SpotImage(props: SpotImageProps): JSX.Element;
