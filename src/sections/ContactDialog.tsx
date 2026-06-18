import { useEffect, useId, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Button, IconButton, Eyebrow } from "../design-system/components";
import { DURATION, EASE_ESSENCE } from "../design-system/motion";

/**
 * ContactDialog — the "Start a project" action. A quiet editorial modal.
 * Focus-trapped; Esc and scrim-click close; focus is restored to the trigger
 * on close. Submit → thank-you state. Scrim = ink wash + blur(3px).
 */
export function ContactDialog({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const reduce = useReducedMotion() ?? false;
  const [sent, setSent] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const restoreRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  // Reset the thank-you state each time the dialog opens.
  useEffect(() => {
    if (open) setSent(false);
  }, [open]);

  // Open lifecycle: remember the trigger, lock scroll, focus first control,
  // trap Tab, close on Esc. Restore focus + scroll on close.
  useEffect(() => {
    if (!open) return;

    restoreRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Focus the panel itself (tabIndex=-1). The aria-labelledby title is then
    // announced, and Tab moves into the form. Synchronous — the DOM is already
    // committed in useEffect, so this never depends on rAF timing.
    panelRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const panel = panelRef.current;
      if (!panel) return;
      const items = Array.from(
        panel.querySelectorAll<HTMLElement>(
          'input, textarea, button, [href], [tabindex]:not([tabindex="-1"])'
        )
      ).filter((el) => !el.hasAttribute("disabled"));
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement as HTMLElement | null;
      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
      restoreRef.current?.focus?.();
    };
  }, [open, onClose]);

  const fade = reduce ? { duration: 0 } : { duration: DURATION.base, ease: EASE_ESSENCE };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={fade}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "var(--scrim-ink)",
            backdropFilter: "blur(3px)",
            WebkitBackdropFilter: "blur(3px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "var(--gutter)",
          }}
        >
          <motion.div
            ref={panelRef}
            tabIndex={-1}
            onClick={(e) => e.stopPropagation()}
            initial={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 1 } : { opacity: 0, y: 12 }}
            transition={fade}
            style={{
              background: "var(--paper)",
              borderRadius: "var(--radius-lg)",
              boxShadow: "var(--shadow-lift)",
              width: "min(520px, 100%)",
              padding: "var(--space-8)",
              position: "relative",
              outline: "none",
            }}
          >
            <div
              style={{
                position: "absolute",
                top: "var(--space-4)",
                right: "var(--space-4)",
              }}
            >
              <IconButton aria-label="Close" onClick={onClose}>
                ✕
              </IconButton>
            </div>

            {sent ? (
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-4)",
                  paddingBlock: "var(--space-6)",
                  textAlign: "center",
                }}
              >
                <Eyebrow tick={false} style={{ justifyContent: "center" }}>
                  Message received
                </Eyebrow>
                <h3 id={titleId} className="display-l" style={{ fontSize: "2rem" }}>
                  Thank you.
                </h3>
                <p style={{ margin: 0, color: "var(--text-muted)" }}>
                  We'll be in touch within two working days.
                </p>
                <div style={{ marginTop: "var(--space-2)" }}>
                  <Button onClick={onClose}>Close</Button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  setSent(true);
                }}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--space-5)",
                }}
              >
                <Eyebrow>Start a project</Eyebrow>
                <h3 id={titleId} className="display-l" style={{ fontSize: "2rem" }}>
                  Let's make you <span className="accent">stand out</span>.
                </h3>
                <Field label="Name" placeholder="Your name" required />
                <Field
                  label="Email"
                  placeholder="you@company.com"
                  type="email"
                  required
                />
                <Field
                  label="About the project"
                  placeholder="A line or two…"
                  textarea
                />
                <Button
                  type="submit"
                  size="lg"
                  iconAfter={<span aria-hidden="true">→</span>}
                >
                  Send enquiry
                </Button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Field({
  label,
  placeholder,
  type = "text",
  textarea = false,
  required = false,
}: {
  label: string;
  placeholder: string;
  type?: string;
  textarea?: boolean;
  required?: boolean;
}) {
  const base: CSSProperties = {
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-body-sm)",
    color: "var(--ink)",
    background: "var(--paper)",
    border: "var(--border-hairline-rule)",
    borderRadius: "var(--radius-md)",
    padding: "12px 14px",
    width: "100%",
    outline: "none",
  };
  return (
    <label
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-2)",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-mono)",
          fontSize: "var(--text-caption)",
          letterSpacing: "0.06em",
          textTransform: "uppercase",
          color: "var(--caption-grey)",
        }}
      >
        {label}
      </span>
      {textarea ? (
        <textarea
          rows={3}
          placeholder={placeholder}
          required={required}
          style={{ ...base, resize: "vertical" }}
        />
      ) : (
        <input
          type={type}
          placeholder={placeholder}
          required={required}
          style={base}
        />
      )}
    </label>
  );
}
