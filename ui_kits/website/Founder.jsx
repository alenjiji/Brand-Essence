// Founder — distinct from the collaboration rhythm. Set on Ink to signal
// "the person behind the studio." Large orange "25" figure.
function Founder() {
  const { Eyebrow, SpotImage } = window.BrandEssenceDesignSystem_bfb85d;
  return (
    <section
      style={{ background: "var(--ink)", color: "var(--text-on-ink)" }}
      className="section"
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0,0.8fr) minmax(0,1fr)",
          gap: "var(--space-12)",
          alignItems: "center",
        }}
      >
        <SpotImage alt="Prasad Yogi, CEO" accent="side" ratio="4 / 5" credit="Prasad Yogi — Brand Essence Global" />
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}>
          <Eyebrow tone="onInk">The Founder</Eyebrow>
          <h2 className="display-l" style={{ color: "var(--paper)" }}>Prasad Yogi</h2>
          <p style={{ margin: 0, fontSize: "var(--text-body-lg)", color: "var(--grey-300)" }}>
            CEO, Brand Essence Global — leading with vision, creating with impact.
          </p>
          <div style={{ display: "flex", alignItems: "baseline", gap: "var(--space-4)", marginTop: "var(--space-2)" }}>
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
            <span style={{ maxWidth: "22ch", color: "var(--grey-300)", fontSize: "var(--text-body-md)" }}>
              years of expertise across photography, hospitality and branding.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
window.Founder = Founder;
