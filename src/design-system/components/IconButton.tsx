import { useState } from "react";
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

/**
 * IconButton — a rounded control carrying a single glyph/icon.
 * Quiet by default; primary fills orange. Always pass an aria-label.
 */
export type IconButtonVariant = "primary" | "outline" | "ghost";
export type IconButtonSize = "sm" | "md" | "lg";

export interface IconButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: IconButtonVariant;
  size?: IconButtonSize;
  onInk?: boolean;
  "aria-label": string;
  children?: ReactNode;
}

export function IconButton({
  children,
  variant = "ghost",
  size = "md",
  onInk = false,
  disabled = false,
  style,
  ...rest
}: IconButtonProps) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);
  const dims = { sm: 36, md: 44, lg: 52 }[size] || 44;

  const palettes: Record<
    IconButtonVariant,
    { base: CSSProperties; hover: CSSProperties }
  > = {
    primary: {
      base: { background: "var(--essence-orange)", color: "var(--paper)" },
      hover: { background: "var(--signal-orange)" },
    },
    outline: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)",
        border: `1px solid ${onInk ? "rgba(255,255,255,0.4)" : "var(--hairline)"}`,
      },
      hover: { borderColor: "var(--essence-orange)", color: "var(--essence-orange)" },
    },
    ghost: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)",
      },
      hover: { color: "var(--essence-orange)" },
    },
  };
  const p = palettes[variant] || palettes.ghost;

  return (
    <button
      type="button"
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: dims,
        height: dims,
        borderRadius: "var(--radius-pill)",
        border: "1px solid transparent",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        fontSize: dims * 0.42,
        boxShadow: focus ? "var(--focus-shadow)" : "none",
        transition:
          "background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard)",
        ...p.base,
        ...(hover && !disabled ? p.hover : null),
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
