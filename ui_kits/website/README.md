# Website UI kit — Brand Essence Global

A high-fidelity recreation of the Brand Essence landing site: a single scrolling
page that builds credibility, then invites contact. Built entirely from the
design-system primitives (`Button`, `Eyebrow`, `SpotImage`, `Logo`, `Tag`,
`IconButton`, `FloatingButton`).

## Screens / sections
- **SiteNav.jsx** — minimal nav; logo left, single CTA right. Transparent over the hero, gains a white background on scroll.
- **Hero.jsx** — full-viewport statement with one word in orange + an editorial B&W image.
- **Collaborations.jsx** — three peer associations (Sreedharan / Chittilappilly / Synthite), alternating image-left/right. Includes the `CollaborationBlock` composite.
- **Founder.jsx** — Prasad Yogi, set on Ink, with the large orange "25" figure.
- **CtaFooter.jsx** — closing line + primary CTA, then the footer.
- **ContactDialog.jsx** — the "Start a project" modal (quiet editorial form).
- **index.html** — wires it together with scroll behaviour, the back-to-top FloatingButton, and the contact dialog.

## Interaction
- "Start a project" (nav, hero, CTA) opens the contact dialog → submit shows a thank-you state.
- "See our work" / footer links scroll to sections (smooth, offset for the fixed nav).
- The FloatingButton appears after scrolling and returns to top.
- SpotImage runs the Essence reveal on scroll-into-view (reduced-motion safe).

## Notes & placeholders
- All photography is **placeholder** (`SpotImage` with no `src`). Drop real B&W
  photos — each already carrying one element in `#D74D28` — via the `src` prop.
- Company marks (Kochi Metro / V-Guard / Synthite) are named in text only,
  pending permission (see brand doc §10).
