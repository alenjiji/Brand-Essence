// SiteNav — minimal: logo left, single CTA right.
// Transparent over the hero; gains a white background on scroll.
function SiteNav({ onStart }) {
  const { Logo, Button } = window.BrandEssenceDesignSystem_bfb85d;
  const [scrolled, setScrolled] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 40,
        background: scrolled ? "var(--paper)" : "transparent",
        borderBottom: scrolled ? "var(--border-hairline-rule)" : "1px solid transparent",
        transition: "background var(--duration-base) var(--ease-standard), border-color var(--duration-base) var(--ease-standard)",
      }}
    >
      <div
        className="container"
        style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 76 }}
      >
        <Logo variant="ink" size={24} />
        <Button size="sm" onClick={onStart} iconAfter={<span aria-hidden="true">→</span>}>
          Start a project
        </Button>
      </div>
    </header>
  );
}
window.SiteNav = SiteNav;
