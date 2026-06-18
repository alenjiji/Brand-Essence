// Hero — full viewport. Large statement with one word in orange + editorial B&W image.
function Hero({ onStart }) {
  const { Eyebrow, SpotImage, Button } = window.BrandEssenceDesignSystem_bfb85d;
  return (
    <section
      style={{ minHeight: "100vh", display: "flex", alignItems: "center", paddingTop: 76 }}
    >
      <div
        className="container"
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(0, 1.25fr) minmax(0, 0.85fr)",
          gap: "var(--space-12)",
          alignItems: "center",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-6)" }}>
          <Eyebrow>We craft brands that stand out</Eyebrow>
          <h1 className="display-xl">
            We serve clients who value their customers — because{" "}
            <span className="accent">trust</span> is everything.
          </h1>
          <p className="lead" style={{ maxWidth: "46ch" }}>
            Brand Essence Global — a photographer-led studio crafting brands with
            vision, clarity and impact.
          </p>
          <div style={{ display: "flex", gap: "var(--space-3)", marginTop: "var(--space-2)" }}>
            <Button size="lg" onClick={onStart} iconAfter={<span aria-hidden="true">→</span>}>
              Start a project
            </Button>
            <Button size="lg" variant="secondary" onClick={() => window.scrollToId("collaborations")}>
              See our work
            </Button>
          </div>
        </div>
        <SpotImage alt="Editorial portrait" accent="center" ratio="4 / 5" credit="The Essence reveal — one element in orange" />
      </div>
    </section>
  );
}
window.Hero = Hero;
