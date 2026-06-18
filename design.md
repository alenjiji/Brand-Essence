# Brand Essence — Build Brief (design.md)

> **Use this file to prompt an agent to build the Brand Essence website end to end.**
> `readme.md` describes *what the system is*. This file is the *build order*: what to
> construct, which tokens/components to pull, the exact copy, and what "done" means.
> Pair it with `SKILL.md` (load the system) and `ui_kits/website/` (the reference build).

---

## 0. How to consume the system

Link **one** stylesheet and load the bundle. Everything else (colour, type, spacing,
shadows, fonts) comes through CSS custom properties — never hard-code a hex.

```html
<link rel="stylesheet" href="styles.css">          <!-- tokens + @font-face, the only CSS entry -->
<script src="_ds_bundle.js"></script>               <!-- React component library -->
<script>const { Button, Eyebrow, SpotImage, Logo, Tag, IconButton, FloatingButton, Card }
        = window.BrandEssenceDesignSystem_bfb85d;</script>
```

- **Namespace:** `BrandEssenceDesignSystem_bfb85d`.
- **Reference implementation already exists** at `ui_kits/website/` — read those `.jsx`
  files first. Building the production site = porting that kit into the target stack
  (Next/Astro/plain Vite), not reinventing it.
- The **law:** ~70% Paper · ~22% Ink · ~8% Orange. One accent per image. If orange
  passes ~10% of any screen, pull it back.

---

## 1. The one rule (do not break)

**The world is black & white. Brand Essence makes one element orange.**
Every photograph is true monochrome with exactly one element colour-matched to
`var(--essence-orange)` (`#D74D28`). Orange is never decoration — it is "the essence."
It appears on: the brand mark, the spot-colour in photos, one highlighted word per
headline, primary buttons, and the focus ring. Nothing else.

---

## 2. Pages & routes

Scope is **one scrolling page** (confirm §10.5 of the brand doc before adding sub-pages).

| Order | Section | Component | Surface |
|---|---|---|---|
| — | Nav | `SiteNav.jsx` | transparent → Paper on scroll |
| 01 | Hero | `Hero.jsx` | Paper |
| 02 | Collaborations | `Collaborations.jsx` | Paper, blocks alternate L/R |
| 03 | Founder | `Founder.jsx` | **Ink** (the one dark section) |
| 04 | CTA + Footer | `CtaFooter.jsx` | Ink |
| — | Contact modal | `ContactDialog.jsx` | ink scrim + blur(3px) |
| — | Back-to-top | `FloatingButton` | circular, appears after scroll |

---

## 3. Section build spec

### Nav
Logo left (`<Logo />`), single primary CTA right (`<Button>Start a project</Button>`).
Transparent over the hero; on scroll past hero, flip to solid Paper with a 1px
`var(--hairline)` bottom border. CTA opens the contact dialog.

### 01 — Hero
Full viewport. Large `Display XL` statement with **exactly one word in orange**, one
supporting line, one B&W editorial image with an orange accent.
> We serve clients who value their customers — because **trust** is everything.
> — Brand Essence Global

CTAs: `Start a project` (primary) + `See our work` (secondary, scrolls to §02).

### 02 — Collaborations
Three peer blocks via the `CollaborationBlock` composite in `Collaborations.jsx`,
alternating image-left / image-right. **Never number them 01/02/03** — label with an
`<Eyebrow>`. Each: eyebrow `COLLABORATION — [COMPANY]`, `Display L` name, one-line note
(highlight word in orange where it earns it), B&W `SpotImage` running the Essence reveal.

| Eyebrow | Name | Line |
|---|---|---|
| COLLABORATION — KOCHI METRO RAIL | E. Sreedharan | "The Metro Man of India." A visionary we've been privileged to work with. |
| COLLABORATION — V-GUARD | Kochouseph Chittilappilly | Founder, V-Guard Industries — who built a **trusted** name in electrical & home solutions. |
| COLLABORATION — SYNTHITE | Synthite Industries | We added aesthetics to the world of aromas and colours. |

### 03 — The Founder (Ink section)
On `var(--ink)`. **Prasad Yogi**, CEO. "Leading with vision, creating with impact."
The figure **25** rendered large in orange (`var(--essence-orange)`) = 25 years across
photography, hospitality, branding. Optional small B&W photo strip, one frame revealed.

### 04 — CTA + Footer
Big closing line with one orange word:
> Let's begin the journey of success, **together.**

Primary CTA pill → contact dialog. Footer: logo, tagline, contact details, socials (TBC).

### Contact dialog
Quiet editorial form (name, email, message). Scrim = ink wash via `color-mix` + `blur(3px)`.
Submit → thank-you state. Esc / scrim-click closes. Trap focus; restore on close.

---

## 4. Motion — the "Essence reveal"

The **only** signature animation. Each B&W image floods orange into its single accent
over ~600ms on first scroll-into-view (`IntersectionObserver`), **once per image**.
Easing `var(--ease-essence)` = `cubic-bezier(0.22, 1, 0.36, 1)`. `SpotImage` already
implements this. Everything else: soft fades, −1px pill-hover lift. No parallax, no bounce.
`prefers-reduced-motion` → show the already-revealed (orange) state, no animation.

---

## 5. Asset slots (must be filled before launch)

All currently **placeholders** — flag to client, do not ship as-is:

1. **Logotype** — real logo file. Resolve the `esense` vs `essence` spelling (doc §10.1).
2. **Photography** — licensed true-B&W photos of Sreedharan, Chittilappilly, Synthite
   work, and Prasad Yogi, each with one element colour-matched to `#D74D28`. Drop into
   `SpotImage src`.
3. **Company marks** — Kochi Metro / V-Guard / Synthite: confirm permission (doc §10.3);
   named in text only until then.
4. **Fonts** — self-host the `.woff2` (Clash Display, Hanken Grotesk, Space Mono) in
   `assets/fonts/` and swap the CDN `@import` for local `@font-face` for production/offline.
5. **CTA destination** — form / email / scheduling? (doc §10.4)
6. **Footer** — real contact + social details.

---

## 6. Acceptance criteria ("done")

- [ ] Only `styles.css` is linked for CSS; **zero hard-coded hex** — all colour/type via tokens.
- [ ] Orange ≤ ~10% on every screen; one accent per image; no orange used as decoration.
- [ ] All four sections present, in order; Founder is the only Ink section.
- [ ] Essence reveal fires once per image on scroll-in; reduced-motion shows revealed state.
- [ ] Every interactive element has a visible **orange focus ring** (`var(--focus-shadow)`).
- [ ] Nav transparent over hero, solid Paper after; back-to-top appears after scroll.
- [ ] Contact dialog: focus-trapped, Esc/scrim closes, submit → thank-you.
- [ ] Collaborations alternate L/R and are **not** numbered.
- [ ] Mobile: blocks stack (image above text); hero display wraps cleanly; type steps down ~25–30%.
- [ ] AA contrast: ink-on-paper and white-on-orange pass; body copy is Ink (orange only for large/bold).
- [ ] No gradients, textures, halftone, or emoji anywhere.

---

## 7. Open decisions (confirm with client before build)

Spelling of the wordmark · photo rights · company-mark permissions · CTA destination ·
single-page vs sub-pages · footer details · Clash Display sign-off. See brand doc §10.
