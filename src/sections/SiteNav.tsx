import { useEffect, useState } from "react";
import { Logo, Button } from "../design-system/components";

const LINKS: { label: string; target: string }[] = [
  { label: "Home", target: "top" },
  { label: "About", target: "founder" },
  { label: "Contact", target: "cta" },
];

/**
 * SiteNav — logo left, Home / About / Contact centred, single CTA right
 * (matches the hero reference). Transparent over the hero with a hairline rule;
 * gains a solid Paper background on scroll.
 */
export function SiteNav({
  onStart,
  onNavigate,
}: {
  onStart: () => void;
  onNavigate: (target: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      id="site-nav"
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        background: scrolled ? "var(--paper)" : "transparent",
        borderBottom: "var(--border-hairline-rule)",
        transition:
          "background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: "var(--nav-h)",
          gap: "var(--space-6)",
          width: "100%",
          paddingInline: "var(--nav-pad-x)",
        }}
      >
        <a
          href="#top"
          aria-label="Brand Essence — home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("top");
          }}
          style={{ textDecoration: "none", display: "inline-flex" }}
        >
          <Logo height="var(--nav-logo-h)" />
        </a>

        <nav
          aria-label="Primary"
          className="be-nav-links"
          style={{
            display: "flex",
            alignItems: "center",
            gap: "var(--space-8)",
          }}
        >
          {LINKS.map((l, i) => (
            <a
              key={l.target}
              href={`#${l.target}`}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(l.target);
              }}
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-body-sm)",
                fontWeight: 500,
                textDecoration: "none",
                color: i === 0 ? "var(--ink)" : "var(--text-muted)",
                fontStyle: i === 0 ? "italic" : "normal",
                transition: "color var(--duration-fast) var(--ease-standard)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--essence-orange)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color =
                  i === 0 ? "var(--ink)" : "var(--text-muted)")
              }
            >
              {l.label}
            </a>
          ))}
        </nav>

        <Button
          variant="secondary"
          size="sm"
          onClick={onStart}
          style={{ borderRadius: "var(--radius-pill)" }}
        >
          Start a project
        </Button>
      </div>
    </header>
  );
}
