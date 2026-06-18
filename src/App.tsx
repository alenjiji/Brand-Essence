import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FloatingButton } from "./design-system/components";
import { SiteNav } from "./sections/SiteNav";
import { Hero } from "./sections/Hero";
import { Collaborations } from "./sections/Collaborations";
import { Founder } from "./sections/Founder";
import { CtaFooter } from "./sections/CtaFooter";
import { ContactDialog } from "./sections/ContactDialog";

export default function App() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);

  const openDialog = useCallback(() => setDialogOpen(true), []);
  const closeDialog = useCallback(() => setDialogOpen(false), []);

  // Smooth-scroll to a section id, offset for the fixed nav. "top" → page top.
  const navigate = useCallback((target: string) => {
    if (target === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(target);
    if (el) {
      const navH = document.getElementById("site-nav")?.offsetHeight ?? 96;
      const y = el.getBoundingClientRect().top + window.scrollY - navH;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 700);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <SiteNav onStart={openDialog} onNavigate={navigate} />
      <main>
        <Hero />
        <Collaborations />
        <Founder />
        <CtaFooter onStart={openDialog} />
      </main>

      <AnimatePresence>
        {showTop && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            style={{ position: "fixed", right: 0, bottom: 0, zIndex: 50 }}
          >
            <FloatingButton onClick={() => navigate("top")} />
          </motion.div>
        )}
      </AnimatePresence>

      <ContactDialog open={dialogOpen} onClose={closeDialog} />
    </>
  );
}
