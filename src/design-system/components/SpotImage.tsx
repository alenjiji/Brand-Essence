import { useRef } from "react";
import type { CSSProperties, HTMLAttributes } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * SpotImage — the Brand Essence photography treatment.
 * The image arrives true black & white; on first scroll-into-view the orange
 * "essence" floods into its single accent element (grayscale → full colour over
 * ~600ms). Source photos must already carry exactly ONE element in #D74D28.
 * Respects prefers-reduced-motion (shows the revealed state immediately).
 *
 * With no `src` it renders an editorial placeholder block with a single orange
 * accent shape, so layouts read correctly before real photos land. Drop a real
 * licensed B&W photo via the `src` prop.
 */
export type SpotAccent = "corner" | "center" | "side";

export interface SpotImageProps
  extends Omit<HTMLAttributes<HTMLElement>, "style"> {
  src?: string;
  alt?: string;
  ratio?: string;
  radius?: string;
  credit?: string;
  reveal?: boolean;
  accent?: SpotAccent;
  /** Hint for the placeholder accent shape's label. */
  placeholderLabel?: string;
  style?: CSSProperties;
}

const ACCENT_POS: Record<SpotAccent, CSSProperties> = {
  corner: { right: "8%", bottom: "10%", width: "34%", height: "30%" },
  center: {
    left: "50%",
    top: "50%",
    width: "26%",
    height: "26%",
    transform: "translate(-50%,-50%)",
  },
  side: { left: "10%", top: "22%", width: "22%", height: "52%" },
};

export function SpotImage({
  src,
  alt = "",
  ratio = "4 / 5",
  radius = "var(--radius-md)",
  credit,
  reveal = true,
  accent = "corner",
  placeholderLabel,
  style,
  ...rest
}: SpotImageProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const shown = reduce || !reveal || inView;

  const accentPos = ACCENT_POS[accent] || {};

  return (
    <figure
      ref={ref}
      style={{
        margin: 0,
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-3)",
        ...style,
      }}
      {...rest}
    >
      <div
        style={{
          position: "relative",
          aspectRatio: ratio,
          borderRadius: radius,
          overflow: "hidden",
          background: "linear-gradient(135deg, var(--grey-700), var(--grey-300))",
        }}
      >
        {src ? (
          <img
            src={src}
            alt={alt}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
              filter: shown ? "grayscale(0)" : "grayscale(1)",
              transition: "filter var(--duration-reveal) var(--ease-standard)",
            }}
          />
        ) : (
          <>
            {/* placeholder: B&W field + one orange accent that floods in */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background:
                  "repeating-linear-gradient(135deg, rgba(255,255,255,0.04) 0 14px, rgba(0,0,0,0.05) 14px 28px)",
              }}
            />
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                ...accentPos,
                borderRadius:
                  accent === "corner" ? "var(--radius-sm)" : "var(--radius-pill)",
                background: shown ? "var(--essence-orange)" : "var(--grey-500)",
                transition: "background var(--duration-reveal) var(--ease-standard)",
              }}
            />
            <span
              style={{
                position: "absolute",
                left: "12px",
                top: "12px",
                fontFamily: "var(--font-mono)",
                fontSize: "11px",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.82)",
              }}
            >
              {placeholderLabel || alt || "B&W image"}
            </span>
          </>
        )}
      </div>
      {credit && (
        <figcaption
          style={{
            fontFamily: "var(--font-mono)",
            fontSize: "var(--text-caption)",
            color: "var(--caption-grey)",
            letterSpacing: "0.04em",
          }}
        >
          {credit}
        </figcaption>
      )}
    </figure>
  );
}
