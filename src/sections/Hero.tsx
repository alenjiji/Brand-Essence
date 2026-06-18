import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Eyebrow, Card } from "../design-system/components";
import { fadeUp, stagger } from "../design-system/motion";

const HERO_SRC = "/hero/lady_umbrella_nbg.webp";

/**
 * HeroFigure — the supplied transparent figure (B&W with one orange leaf).
 * Runs the Essence reveal on first view: grayscale → full colour (the leaf
 * floods orange) over ~600ms. Driven by IntersectionObserver + a CSS filter
 * transition, so it is robust (independent of rAF) and reduced-motion safe.
 */
function HeroFigure() {
  const ref = useRef<HTMLImageElement>(null);
  const reduce = useReducedMotion() ?? false;
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const shown = reduce || inView;
  return (
    <img
      ref={ref}
      src={HERO_SRC}
      alt="A figure in flowing monochrome holding a single orange leaf — the brand essence made visible."
      style={{
        display: "block",
        marginInline: "auto",
        height: "clamp(360px, 76vh, 760px)",
        width: "auto",
        maxWidth: "100%",
        objectFit: "contain",
        filter: shown ? "grayscale(0)" : "grayscale(1)",
        transition: reduce
          ? "none"
          : "filter var(--duration-reveal) var(--ease-standard)",
      }}
    />
  );
}

/**
 * Hero — full viewport, matching the supplied reference:
 * left = the brand statement (one word in orange) + lead + a Founder card;
 * right = the editorial B&W figure carrying the single orange element.
 * Headlines use Clash Display (--font-display) per the type system.
 */
export function Hero() {
  const reduce = useReducedMotion() ?? false;

  return (
    <section
      id="top"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        paddingTop: "calc(var(--nav-h) + var(--space-6))",
        paddingBottom: "var(--space-8)",
      }}
    >
      <div
        className="container be-grid be-grid--image-first"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.15fr) minmax(0, 0.85fr)",
          gap: "var(--space-10)",
          alignItems: "center",
        }}
      >
        <motion.div
          variants={stagger(reduce, 0.1)}
          initial="hidden"
          animate="show"
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-6)",
          }}
        >
          <motion.h1 variants={fadeUp(reduce)} className="display-xl">
            We serve clients who value their customers —{" "}
            because <span className="accent">trust</span> is everything.
          </motion.h1>

          <motion.p
            variants={fadeUp(reduce)}
            className="lead"
            style={{ maxWidth: "42ch" }}
          >
            Brand Essence — a photographer-led studio crafting brands with
            vision, clarity and impact.
          </motion.p>

          <motion.div variants={fadeUp(reduce)} style={{ marginTop: "var(--space-2)" }}>
            <Card padded style={{ maxWidth: 420, boxShadow: "var(--shadow-sm)" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-3)",
                }}
              >
                <Eyebrow>Founder</Eyebrow>
                <span
                  className="display-l"
                  style={{ fontSize: "1.875rem", lineHeight: 1.1 }}
                >
                  Prasad Yogi
                </span>
                <span
                  style={{
                    fontSize: "var(--text-body-sm)",
                    color: "var(--text-muted)",
                  }}
                >
                  Leading with vision, creating with impact.
                </span>
              </div>
            </Card>
          </motion.div>
        </motion.div>

        <motion.div
          className="be-grid__media"
          variants={fadeUp(reduce, 0.15)}
          initial="hidden"
          animate="show"
        >
          <HeroFigure />
        </motion.div>
      </div>
    </section>
  );
}
