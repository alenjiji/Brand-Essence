// CollaborationBlock — large B&W image (with reveal) + mono eyebrow + display name
// + role line + note. Alternates image-left / image-right down the page.
function CollaborationBlock({ company, name, line, tag, flip, accent }) {
  const { Eyebrow, SpotImage, Tag } = window.BrandEssenceDesignSystem_bfb85d;
  const image = (
    <SpotImage alt={name} accent={accent || "corner"} ratio="5 / 4" credit={`Collaboration — ${company}`} />
  );
  const text = (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", maxWidth: "44ch" }}>
      <Eyebrow>{`Collaboration — ${company}`}</Eyebrow>
      <h3 className="display-l">{name}</h3>
      <p style={{ margin: 0, fontSize: "var(--text-body-lg)", color: "var(--text-body)", textWrap: "pretty" }}>
        {line}
      </p>
      <div><Tag>{tag}</Tag></div>
    </div>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0,1fr) minmax(0,1fr)",
        gap: "var(--space-12)",
        alignItems: "center",
      }}
    >
      {flip ? <>{text}{image}</> : <>{image}{text}</>}
    </div>
  );
}

// Collaborations — three peer associations, alternating sides (no 01/02/03 ranking).
function Collaborations() {
  const { Eyebrow } = window.BrandEssenceDesignSystem_bfb85d;
  const blocks = [
    {
      company: "Kochi Metro Rail",
      name: "E. Sreedharan",
      line: "“The Metro Man of India.” A visionary we've been privileged to work with.",
      tag: "Kochi Metro Rail Limited",
      accent: "side",
    },
    {
      company: "V-Guard",
      name: "Kochouseph Chittilappilly",
      line: "Founder, V-Guard Industries — who built a trusted name in electrical & home solutions.",
      tag: "V-Guard Industries",
      accent: "corner",
    },
    {
      company: "Synthite",
      name: "Synthite Industries",
      line: "We added aesthetics to the world of aromas and colours. South India's leader in spice extracts, oils & natural colours.",
      tag: "Synthite Industries",
      accent: "center",
    },
  ];
  return (
    <section id="collaborations" className="section">
      <div className="container" style={{ display: "flex", flexDirection: "column", gap: "var(--space-16)" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", maxWidth: "40ch" }}>
          <Eyebrow>Trusted by</Eyebrow>
          <h2 className="display-l">The people and companies we've helped <span className="accent">stand out</span>.</h2>
        </div>
        {blocks.map((b, i) => (
          <CollaborationBlock key={b.name} {...b} flip={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
window.CollaborationBlock = CollaborationBlock;
window.Collaborations = Collaborations;
