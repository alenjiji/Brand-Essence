import { useState } from "react";
import type { ButtonHTMLAttributes, CSSProperties, ReactNode } from "react";

/**
 * Button — fully rounded pill control.
 * Primary = orange fill / white text. Secondary = ink outline. Ghost = quiet
 * text. Hover lifts −1px (calm, no shrink on press); focus shows an orange ring.
 */
export type ButtonVariant = "primary" | "secondary" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  onInk?: boolean;
  iconBefore?: ReactNode;
  iconAfter?: ReactNode;
}

export function Button({
  children,
  variant = "primary",
  size = "md",
  onInk = false,
  iconBefore,
  iconAfter,
  disabled = false,
  type = "button",
  style,
  ...rest
}: ButtonProps) {
  const [hover, setHover] = useState(false);
  const [focus, setFocus] = useState(false);

  const sizes: Record<ButtonSize, CSSProperties> = {
    sm: { padding: "8px 18px", fontSize: "0.875rem" },
    md: { padding: "12px 26px", fontSize: "1rem" },
    lg: { padding: "16px 34px", fontSize: "1.0625rem" },
  };

  const palettes: Record<
    ButtonVariant,
    { base: CSSProperties; hover: CSSProperties }
  > = {
    primary: {
      base: {
        background: "var(--essence-orange)",
        color: "var(--paper)",
        border: "1px solid var(--essence-orange)",
      },
      hover: {
        background: "var(--signal-orange)",
        borderColor: "var(--signal-orange)",
      },
    },
    secondary: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)",
        border: `1px solid ${onInk ? "rgba(255,255,255,0.4)" : "var(--ink)"}`,
      },
      hover: onInk
        ? { background: "rgba(255,255,255,0.08)" }
        : { background: "var(--ink)", color: "var(--paper)" },
    },
    ghost: {
      base: {
        background: "transparent",
        color: onInk ? "var(--paper)" : "var(--ink)",
        border: "1px solid transparent",
      },
      hover: { color: "var(--essence-orange)" },
    },
  };

  const p = palettes[variant] || palettes.primary;

  return (
    <button
      type={type}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-2)",
        fontFamily: "var(--font-body)",
        fontWeight: 600,
        lineHeight: 1,
        borderRadius: "var(--radius-pill)",
        cursor: disabled ? "not-allowed" : "pointer",
        opacity: disabled ? 0.45 : 1,
        transform: hover && !disabled ? "translateY(-1px)" : "none",
        boxShadow: focus ? "var(--focus-shadow)" : "none",
        transition:
          "background var(--duration-fast) var(--ease-standard), color var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard), box-shadow var(--duration-fast) var(--ease-standard), border-color var(--duration-fast) var(--ease-standard)",
        ...sizes[size],
        ...p.base,
        ...(hover && !disabled ? p.hover : null),
        ...style,
      }}
      {...rest}
    >
      {iconBefore}
      {children}
      {iconAfter}
    </button>
  );
}
