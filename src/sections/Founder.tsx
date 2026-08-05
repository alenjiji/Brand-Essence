import { Eyebrow, SpotImage } from "../design-system/components";
import { Reveal } from "./Reveal";

/**
 * Founder — distinct from the collaboration rhythm. Set on Ink to signal
 * "the person behind the studio." The figure 25 rendered large in orange =
 * 25 years across photography, hospitality and branding. The only Ink section.
 */
export function Founder() {
  return (
    <section
      id="founder"
      className="section"
      style={{ background: "var(--ink)", color: "var(--text-on-ink)" }}
    >
      <Reveal
        className="container be-grid be-grid--image-first"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,0.8fr) minmax(0,1fr)",
          gap: "var(--space-12)",
          alignItems: "center",
        }}
      >
        <div className="be-grid__media">
          <SpotImage
            alt="Prasad Yogi, CEO"
            accent="side"
            ratio="4 / 5"
            credit="Prasad Yogi — Brand Essence Global"
            placeholderLabel="Prasad Yogi"
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "var(--space-5)",
          }}
        >
          <Eyebrow tone="onInk">The Founder</Eyebrow>

          <h2 className="display-l" style={{ color: "var(--paper)" }}>
            Leading with vision, creating with impact.
          </h2>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-1)",
            }}
          >
            <span
              style={{
                fontSize: "1.375rem",
                fontWeight: 600,
                color: "var(--paper)",
              }}
            >
              Prasad Yogi
            </span>
            <span
              style={{
                fontSize: "var(--text-body-md)",
                color: "var(--grey-300)",
              }}
            >
              CEO, Brand Essence Global
            </span>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "baseline",
              gap: "var(--space-4)",
              marginTop: "var(--space-2)",
            }}
          >
            <span
              style={{
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "clamp(4rem, 9vw, 7rem)",
                lineHeight: 0.9,
                color: "var(--signal-orange)",
                letterSpacing: "-0.03em",
              }}
            >
              25
            </span>
            <span
              style={{
                maxWidth: "24ch",
                color: "var(--grey-300)",
                fontSize: "var(--text-body-md)",
              }}
            >
              years of expertise in photography, hospitality, and branding.
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
