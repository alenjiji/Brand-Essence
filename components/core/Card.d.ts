import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Apply default internal padding (--space-6). Default true. */
  padded?: boolean;
  /** Lift with shadow on hover. Default false. */
  hover?: boolean;
}

/**
 * Editorial surface — hairline edge, soft neutral shadow, --radius-md corners.
 *
 * @startingPoint section="Core" subtitle="Hairline card surface" viewport="700x200"
 */
export function Card(props: CardProps): JSX.Element;
