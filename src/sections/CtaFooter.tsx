import { Eyebrow, Button, Logo } from "../design-system/components";
import { Reveal } from "./Reveal";

const FOOTER_LINKS = [
  { label: "Instagram", href: "#cta" },
  { label: "LinkedIn", href: "#cta" },
  { label: "Contact", href: "#cta" },
];

/**
 * CtaFooter — big closing line with one orange word + primary CTA, then the
 * Ink footer (logo, tagline, socials, copyright).
 */
export function CtaFooter({ onStart }: { onStart: () => void }) {
  return (
    <>
      <section id="cta" className="section" style={{ textAlign: "center" }}>
        <Reveal
          className="container"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "var(--space-6)",
          }}
        >
          <Eyebrow>Start a project</Eyebrow>
          <h2 className="display-xl" style={{ maxWidth: "18ch" }}>
            Let's begin the journey of success,{" "}
            <span className="accent">together</span>.
          </h2>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "var(--space-3)",
              marginTop: "var(--space-2)",
            }}
          >
            <Button
              size="lg"
              onClick={onStart}
              iconAfter={<span aria-hidden="true">→</span>}
            >
              Start a project
            </Button>
            <Button size="lg" variant="secondary" onClick={onStart}>
              hello@brandessence.global
            </Button>
          </div>
        </Reveal>
      </section>

      <footer style={{ background: "var(--ink)", color: "var(--grey-300)" }}>
        <div
          className="container be-footer-row"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-6)",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBlock: "var(--space-10)",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "var(--space-2)",
            }}
          >
            <Logo height={64} />
            <span
              style={{
                fontFamily: "var(--font-mono)",
                fontSize: "var(--text-caption)",
                letterSpacing: "0.06em",
                color: "var(--grey-500)",
              }}
            >
              We craft brands that stand out.
            </span>
          </div>
          <nav
            aria-label="Footer"
            style={{
              display: "flex",
              gap: "var(--space-8)",
              fontFamily: "var(--font-mono)",
              fontSize: "var(--text-caption)",
              letterSpacing: "0.04em",
            }}
          >
            {FOOTER_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{ color: "var(--grey-300)", textDecoration: "none" }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.color = "var(--signal-orange)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.color = "var(--grey-300)")
                }
              >
                {l.label}
              </a>
            ))}
          </nav>
        </div>
        <div
          className="container"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingBlock: "var(--space-4)",
          }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--grey-500)",
            }}
          >
            © 2026 Brand Essence Global · Kochi, India
          </span>
        </div>
      </footer>
    </>
  );
}
