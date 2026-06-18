import * as React from "react";

export interface TagProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Visual style. Default "outline". Use "accent" sparingly. */
  variant?: "outline" | "solid" | "accent" | "ghost";
}

/**
 * Small rounded mono pill — company tags, categories, fine labels.
 *
 * @startingPoint section="Core" subtitle="Rounded pill label" viewport="700x80"
 */
export function Tag(props: TagProps): JSX.Element;
