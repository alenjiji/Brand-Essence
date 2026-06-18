// CtaFooter — big closing line + primary CTA, then the footer.
function CtaFooter({ onStart }) {
  const { Eyebrow, Button, Logo } = window.BrandEssenceDesignSystem_bfb85d;
  return (
    <>
      <section id="cta" className="section" style={{ textAlign: "center" }}>
        <div className="container" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--space-6)" }}>
          <Eyebrow>Start a project</Eyebrow>
          <h2 className="display-xl" style={{ maxWidth: "18ch" }}>
            Let's begin the journey of success, <span className="accent">together</span>.
          </h2>
          <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
            <Button size="lg" onClick={onStart} iconAfter={<span aria-hidden="true">→</span>}>
              Start a project
            </Button>
            <Button size="lg" variant="secondary" onClick={onStart}>
              hello@brandessence.global
            </Button>
          </div>
        </div>
      </section>

      <footer style={{ background: "var(--ink)", color: "var(--grey-300)" }}>
        <div
          className="container"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "var(--space-6)",
            justifyContent: "space-between",
            alignItems: "center",
            paddingBlock: "var(--space-10)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
            <Logo variant="paper" size={24} />
            <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-caption)", letterSpacing: "0.06em", color: "var(--grey-500)" }}>
              We craft brands that stand out.
            </span>
          </div>
          <div style={{ display: "flex", gap: "var(--space-8)", fontFamily: "var(--font-mono)", fontSize: "var(--text-caption)", letterSpacing: "0.04em" }}>
            <a href="#cta" style={{ color: "var(--grey-300)", textDecoration: "none" }}>Instagram</a>
            <a href="#cta" style={{ color: "var(--grey-300)", textDecoration: "none" }}>LinkedIn</a>
            <a href="#cta" style={{ color: "var(--grey-300)", textDecoration: "none" }}>Contact</a>
          </div>
        </div>
        <div className="container" style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingBlock: "var(--space-4)" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", color: "var(--grey-500)" }}>
            © 2026 Brand Essence Global · Kochi, India
          </span>
        </div>
      </footer>
    </>
  );
}
window.CtaFooter = CtaFooter;
