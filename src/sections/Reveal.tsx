import type { CSSProperties, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { fadeUp, REVEAL_VIEWPORT } from "../design-system/motion";

/**
 * Reveal — a soft upward fade on first scroll-into-view. The brand's only
 * entrance motion besides the Essence reveal. Reduced-motion → no animation.
 */
export function Reveal({
  children,
  delay = 0,
  as = "div",
  className,
  style,
  id,
}: {
  children: ReactNode;
  delay?: number;
  as?: "div" | "section" | "header" | "footer";
  className?: string;
  style?: CSSProperties;
  id?: string;
}) {
  const reduce = useReducedMotion() ?? false;
  const MotionTag = motion[as];
  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      variants={fadeUp(reduce, delay)}
      initial="hidden"
      whileInView="show"
      viewport={REVEAL_VIEWPORT}
    >
      {children}
    </MotionTag>
  );
}
