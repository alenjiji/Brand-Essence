import * as React from "react";

export interface FloatingButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Accessible label. Default "Back to top". */
  "aria-label"?: string;
  /** Fix to viewport bottom-right. Default true. */
  fixed?: boolean;
  /** Diameter in px. Default 56. */
  size?: number;
}

/**
 * Circular white floating control with a soft shadow — echoes the logo circle.
 *
 * @startingPoint section="Buttons" subtitle="Circular floating control" viewport="200x200"
 */
export function FloatingButton(props: FloatingButtonProps): JSX.Element;
