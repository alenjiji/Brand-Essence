import * as React from "react";

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Default "ghost". */
  variant?: "primary" | "outline" | "ghost";
  /** Control size — sm 36 / md 44 / lg 52 px. Default "md". */
  size?: "sm" | "md" | "lg";
  /** Set true on dark/ink surfaces. */
  onInk?: boolean;
  /** Required for accessibility — describes the action. */
  "aria-label": string;
}

/**
 * Rounded single-glyph control. Always pass an aria-label.
 */
export function IconButton(props: IconButtonProps): JSX.Element;
