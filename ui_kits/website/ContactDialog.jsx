// ContactDialog — the "Start a project" action. A quiet editorial modal.
function ContactDialog({ open, onClose }) {
  const { Button, IconButton, Eyebrow } = window.BrandEssenceDesignSystem_bfb85d;
  const [sent, setSent] = React.useState(false);
  React.useEffect(() => { if (open) setSent(false); }, [open]);
  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Start a project"
      onClick={onClose}
      style={{
        position: "fixed", inset: 0, zIndex: 60,
        background: "var(--scrim-ink)",
        backdropFilter: "blur(3px)",
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: "var(--gutter)",
        animation: "be-fade var(--duration-base) var(--ease-standard)",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          background: "var(--paper)", borderRadius: "var(--radius-lg)",
          boxShadow: "var(--shadow-lift)", width: "min(520px, 100%)",
          padding: "var(--space-8)", position: "relative",
        }}
      >
        <div style={{ position: "absolute", top: "var(--space-4)", right: "var(--space-4)" }}>
          <IconButton aria-label="Close" onClick={onClose}>✕</IconButton>
        </div>
        {sent ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "var(--space-4)", paddingBlock: "var(--space-6)", textAlign: "center" }}>
            <Eyebrow tick={false} style={{ justifyContent: "center" }}>Message received</Eyebrow>
            <h3 className="display-l" style={{ fontSize: "2rem" }}>Thank you.</h3>
            <p style={{ margin: 0, color: "var(--text-muted)" }}>We'll be in touch within two working days.</p>
            <div style={{ marginTop: "var(--space-2)" }}><Button onClick={onClose}>Close</Button></div>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setSent(true); }}
            style={{ display: "flex", flexDirection: "column", gap: "var(--space-5)" }}
          >
            <Eyebrow>Start a project</Eyebrow>
            <h3 className="display-l" style={{ fontSize: "2rem" }}>Let's make you <span className="accent">stand out</span>.</h3>
            <Field label="Name" placeholder="Your name" />
            <Field label="Email" placeholder="you@company.com" type="email" />
            <Field label="About the project" placeholder="A line or two…" textarea />
            <Button type="submit" size="lg" iconAfter={<span aria-hidden="true">→</span>}>Send enquiry</Button>
          </form>
        )}
      </div>
    </div>
  );
}

function Field({ label, placeholder, type = "text", textarea }) {
  const base = {
    fontFamily: "var(--font-body)", fontSize: "var(--text-body-sm)",
    color: "var(--ink)", background: "var(--paper)",
    border: "var(--border-hairline-rule)", borderRadius: "var(--radius-md)",
    padding: "12px 14px", width: "100%", outline: "none",
  };
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: "var(--space-2)" }}>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: "var(--text-caption)", letterSpacing: "0.06em", textTransform: "uppercase", color: "var(--caption-grey)" }}>{label}</span>
      {textarea
        ? <textarea rows={3} placeholder={placeholder} style={{ ...base, resize: "vertical" }} />
        : <input type={type} placeholder={placeholder} style={base} />}
    </label>
  );
}
window.ContactDialog = ContactDialog;
