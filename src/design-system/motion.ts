// Brand Essence — motion vocabulary.
// The brand is deliberately quiet: soft fades, a −1px pill-hover lift, and the
// single signature "Essence reveal". No parallax, no bounce. Everything here
// mirrors the token easings (effects.css) and respects prefers-reduced-motion.
import type { Variants, Transition } from "framer-motion";

// --ease-standard = cubic-bezier(0.22, 1, 0.36, 1) — gentle ease-out.
export const EASE_ESSENCE = [0.22, 1, 0.36, 1] as const;
// --ease-in-out = cubic-bezier(0.65, 0, 0.35, 1).
export const EASE_IN_OUT = [0.65, 0, 0.35, 1] as const;

// --duration-* (seconds for Framer Motion).
export const DURATION = {
  fast: 0.16,
  base: 0.24,
  reveal: 0.6,
  entrance: 0.7,
} as const;

// A soft upward fade — the only entrance motion the brand allows.
// `reduce` collapses it to an instant, no-transform appearance.
export function fadeUp(reduce: boolean, delay = 0): Variants {
  return {
    hidden: reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 },
    show: {
      opacity: 1,
      y: 0,
      transition: reduce
        ? { duration: 0 }
        : { duration: DURATION.entrance, ease: EASE_ESSENCE, delay },
    },
  };
}

// Container that staggers its children's entrance fades.
export function stagger(reduce: boolean, gap = 0.08): Variants {
  return {
    hidden: {},
    show: {
      transition: reduce ? { duration: 0 } : { staggerChildren: gap },
    },
  };
}

// Standard scroll-reveal viewport config: fire once, when comfortably in view.
export const REVEAL_VIEWPORT = { once: true, amount: 0.3 } as const;

export const SOFT_TRANSITION: Transition = {
  duration: DURATION.base,
  ease: EASE_ESSENCE,
};
