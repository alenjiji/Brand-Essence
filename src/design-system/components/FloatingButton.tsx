import { useState } from "react";
import type { ButtonHTMLAttributes, ReactNode } from "react";

/**
 * FloatingButton — the circular white control with a soft shadow, echoing the
 * logo's circle (the mockup's back-arrow / back-to-top). Floats fixed
 * bottom-right by default.
 */
export interface FloatingButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  fixed?: boolean;
  size?: number;
  children?: ReactNode;
}

export function FloatingButton({
  children = "↑",
  "aria-label": ariaLabel = "Back to top",
  fixed = true,
  size = 56,
  onClick,
  style,
  ...rest
}: FloatingButtonProps) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  return (
    <button
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{
        position: fixed ? "fixed" : "relative",
        right: fixed ? "var(--space-8)" : undefined,
        bottom: fixed ? "var(--space-8)" : undefined,
        width: size,
        height: size,
        borderRadius: "50%",
        border: "none",
        background: "var(--paper)",
        color: hover ? "var(--essence-orange)" : "var(--ink)",
        fontSize: size * 0.36,
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: focus
          ? "var(--shadow-float), var(--focus-shadow)"
          : "var(--shadow-float)",
        transform: hover ? "translateY(-2px)" : "none",
        transition:
          "transform var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)",
        zIndex: 50,
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
