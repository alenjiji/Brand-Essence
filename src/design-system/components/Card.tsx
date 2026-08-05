import { useState } from "react";
import type { HTMLAttributes } from "react";

/**
 * Card — an editorial surface with a hairline edge and soft shadow.
 * Clean and quiet; rounded with --radius-md, never a coloured border.
 */
export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
  hover?: boolean;
}

export function Card({
  children,
  padded = true,
  hover = false,
  style,
  ...rest
}: CardProps) {
  const [lift, setLift] = useState(false);
  return (
    <div
      onMouseEnter={() => hover && setLift(true)}
      onMouseLeave={() => hover && setLift(false)}
      style={{
        background: "var(--surface-card)",
        border: "var(--border-hairline-rule)",
        borderRadius: "var(--radius-md)",
        boxShadow: lift ? "var(--shadow-lift)" : "var(--shadow-sm)",
        padding: padded ? "var(--space-6)" : 0,
        transform: lift ? "translateY(-2px)" : "none",
        transition:
          "box-shadow var(--duration-base) var(--ease-standard), transform var(--duration-base) var(--ease-standard)",
        overflow: "hidden",
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
