import type { CSSProperties, HTMLAttributes } from "react";

/**
 * Brand Essence logotype — the real brand mark.
 * A single-colour (Essence Orange) lockup on a transparent background, so it
 * sits correctly on both Paper and Ink. `height` controls the rendered size.
 *
 * Note (brand doc §10.1): the wordmark reads "esense" — an intentional brand
 * stylisation to confirm with the client, kept as supplied.
 */
const LOGO_SRC = "/logo/logo-brandessence-nbg.png";

export interface LogoProps extends HTMLAttributes<HTMLSpanElement> {
  /** Rendered height of the lockup — a px number or any CSS length (e.g. a clamp). */
  height?: number | string;
  /** Kept for API parity with the design-system primitive; the mark is a
   *  fixed-colour asset, so this no longer recolours it. */
  variant?: "ink" | "paper" | "mono";
  alt?: string;
}

export function Logo({
  height = 34,
  variant: _variant,
  alt = "Brand Essence",
  style,
  ...rest
}: LogoProps) {
  void _variant;
  const root: CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    lineHeight: 0,
    userSelect: "none",
    ...style,
  };
  const h = typeof height === "number" ? `${height}px` : height;
  return (
    <span style={root} {...rest}>
      <img
        src={LOGO_SRC}
        alt={alt}
        style={{ height: h, width: "auto", display: "block" }}
      />
    </span>
  );
}
