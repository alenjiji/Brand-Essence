import React from "react";

/**
 * Eyebrow — mono, tracked, caption-grey label with a short orange tick.
 * Used above section openers and to label collaborators like exhibition plates.
 */
export function Eyebrow({ children, tick = true, tone = "default", style, ...rest }) {
  const color = tone === "onInk" ? "var(--grey-300)" : "var(--caption-grey)";
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-3)",
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-caption)",
        letterSpacing: "var(--tracking-eyebrow)",
        textTransform: "uppercase",
        color,
        ...style,
      }}
      {...rest}
    >
      {tick && (
        <span
          aria-hidden="true"
          style={{
            width: "22px",
            height: "2px",
            background: "var(--essence-orange)",
            flex: "none",
          }}
        />
      )}
      {children}
    </span>
  );
}
