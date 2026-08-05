import type { CSSProperties, HTMLAttributes } from "react";

/**
 * Tag — a small rounded pill label (company tag, category).
 * Quiet by default; `accent` fills it orange for the rare emphasis.
 */
export type TagVariant = "outline" | "solid" | "accent" | "ghost";

export interface TagProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: TagVariant;
}

export function Tag({ children, variant = "outline", style, ...rest }: TagProps) {
  const variants: Record<TagVariant, CSSProperties> = {
    outline: {
      background: "transparent",
      color: "var(--ink)",
      border: "1px solid var(--hairline)",
    },
    solid: {
      background: "var(--ink)",
      color: "var(--paper)",
      border: "1px solid var(--ink)",
    },
    accent: {
      background: "var(--essence-orange)",
      color: "var(--paper)",
      border: "1px solid var(--essence-orange)",
    },
    ghost: {
      background: "var(--grey-100)",
      color: "var(--text-muted)",
      border: "1px solid transparent",
    },
  };
  const v = variants[variant] || variants.outline;
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "var(--space-2)",
        padding: "4px 12px",
        borderRadius: "var(--radius-pill)",
        fontFamily: "var(--font-mono)",
        fontSize: "var(--text-caption)",
        letterSpacing: "0.04em",
        lineHeight: 1.4,
        ...v,
        ...style,
      }}
      {...rest}
    >
      {children}
    </span>
  );
}
