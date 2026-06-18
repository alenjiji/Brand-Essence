import * as React from "react";

export interface EyebrowProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Show the short orange tick rule before the label. Default true. */
  tick?: boolean;
  /** Colour tone — `default` on light, `onInk` on dark sections. */
  tone?: "default" | "onInk";
}

/**
 * Mono, tracked eyebrow label with an orange tick — for section openers and credits.
 *
 * @startingPoint section="Core" subtitle="Mono eyebrow label with orange tick" viewport="700x80"
 */
export function Eyebrow(props: EyebrowProps): JSX.Element;
