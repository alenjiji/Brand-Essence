import * as React from "react";

export interface LogoProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Colour treatment. `ink` on light, `paper` on dark, `mono` inherits currentColor. */
  variant?: "ink" | "paper" | "mono";
  /** Font size in px; the circular mark and gap scale from this. Default 24. */
  size?: number;
  /** Show the circular brand mark. Default true. */
  showMark?: boolean;
  /** Bold word of the wordmark. Default "essence". */
  wordmark?: string;
  /** Light lead word. Default "brand". */
  lead?: string;
}

/**
 * Brand Essence logotype — rounded geometric wordmark with the circular mark.
 * Signature mark only; never used to set headlines.
 *
 * @startingPoint section="Brand" subtitle="Logotype with circular mark" viewport="700x120"
 */
export function Logo(props: LogoProps): JSX.Element;
