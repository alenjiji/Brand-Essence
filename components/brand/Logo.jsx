import React from "react";

/**
 * Brand Essence logotype.
 * A rounded geometric wordmark — "brand essence" — with a circular mark
 * echoing the logo's circle. This is the signature logotype; never set
 * headlines in this font.
 */
export function Logo({
  variant = "ink",
  size = 24,
  showMark = true,
  wordmark = "essence",
  lead = "brand",
  style,
  ...rest
}) {
  const tones = {
    ink: { text: "var(--ink)", mark: "var(--essence-orange)" },
    paper: { text: "var(--paper)", mark: "var(--essence-orange)" },
    mono: { text: "currentColor", mark: "currentColor" },
  };
  const tone = tones[variant] || tones.ink;
  const markSize = Math.round(size * 0.62);

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: `${Math.round(size * 0.34)}px`,
        fontFamily: "var(--font-logo)",
        fontWeight: 700,
        fontSize: `${size}px`,
        lineHeight: 1,
        letterSpacing: "-0.01em",
        color: tone.text,
        userSelect: "none",
        ...style,
      }}
      {...rest}
    >
      {showMark && (
        <span
          aria-hidden="true"
          style={{
            width: `${markSize}px`,
            height: `${markSize}px`,
            borderRadius: "50%",
            background: tone.mark,
            flex: "none",
          }}
        />
      )}
      <span>
        <span style={{ fontWeight: 500, opacity: 0.85 }}>{lead}</span>
        <span style={{ fontWeight: 700 }}> {wordmark}</span>
      </span>
    </span>
  );
}
