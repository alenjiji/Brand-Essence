import * as React from "react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. primary = orange pill, secondary = ink outline, ghost = text. Default "primary". */
  variant?: "primary" | "secondary" | "ghost";
  /** Control size. Default "md". */
  size?: "sm" | "md" | "lg";
  /** Set true when placed on a dark/ink surface so outline/ghost stay legible. */
  onInk?: boolean;
  /** Optional node rendered before the label. */
  iconBefore?: React.ReactNode;
  /** Optional node rendered after the label. */
  iconAfter?: React.ReactNode;
}

/**
 * Fully rounded pill button — primary orange, secondary ink outline, ghost text.
 *
 * @startingPoint section="Buttons" subtitle="Pill button — primary / secondary / ghost" viewport="700x120"
 */
export function Button(props: ButtonProps): JSX.Element;
