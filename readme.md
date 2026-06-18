# Brand Essence — Design System

> **We craft brands that stand out.**
> The world is black and white. Brand Essence makes you orange.

This is the design system for **Brand Essence Global**, a photographer-led
branding studio (Kochi, India; CEO **Prasad Yogi**). It encodes the brand's one
governing idea — *a black-&-white world with a single element in brand orange* —
into tokens, components, foundation cards, and a full website UI kit.

---

## Sources

This system was built from a single handoff document:

- `uploads/Brand-Essence-Design-Documentation.md` — the website design plan
  (creative idea, IA, colour, type, photography rules, components, section spec).

No codebase, Figma file, logo file, or photography was supplied. Where real
assets are required (the logotype, all photography, company marks) the system
uses **clean placeholders** and flags them — see *Caveats* below and the
per-kit READMEs. If/when real assets arrive, they slot directly into the
existing components (`SpotImage src`, a logo SVG, etc.).

---

## Content fundamentals

**Voice — confident, warm, editorial; never salesy.** Copy reads like an
exhibition wall text or a photographer's monograph, not a pitch deck.

- **Person:** "we" for the studio, "you / your customers" for the reader.
  *"We serve clients who value their customers."* *"Brand Essence makes you orange."*
- **Casing:** Sentence case for headlines and body. **UPPERCASE + mono** only for
  eyebrows and credits (`COLLABORATION — KOCHI METRO RAIL`).
- **Emphasis:** exactly one word per line lifted into orange — the verbal echo of
  the spot-colour rule (*trust*, *stand out*, *together*). Never two.
- **Punctuation:** em dashes for asides; the period stays *inside* the orange where
  a line closes on it (*"…together**.**"*).
- **Length:** short. A headline, one supporting line, a CTA. Generous white space
  is part of the message.
- **No emoji.** No exclamation-mark hype. Numbers are used sparingly and earn their
  place (the founder's *25 years* rendered as a large orange figure is the one
  deliberate "stat").
- **Collaborators are peers, not a ranked list** — label them with eyebrows
  (`COLLABORATION — …`), never `01 / 02 / 03`.

Examples worth matching:
> "The Metro Man of India. A visionary we've been privileged to work with."
> "We added aesthetics to the world of aromas and colours."
> "Let's begin the journey of success, together."

---

## Visual foundations

**The rule above all:** ~70% Paper, ~22% Ink, ~8% Orange. If orange passes ~10% of
any screen, pull it back. One accent per image.

- **Colour:** a strict trio — Essence Orange `#D74D28`, Ink `#15110F` (warm
  near-black), Paper `#FFFFFF`. Signal Orange `#F25C2A` is an *optional* brighter
  tint for interactive states on dark only. Grey exists **only** inside photography
  or as hairlines/captions — never as a fourth brand colour.
- **Type:** Clash Display (wide grotesk) for headlines that physically stand out;
  Hanken Grotesk for body/UI; Space Mono for eyebrows and credits. The rounded
  logotype font (Quicksand stand-in) is **logotype-only**. Display tracking −0.02em;
  eyebrows tracked +8%, uppercase.
- **Backgrounds:** overwhelmingly flat Paper or flat Ink. **No gradients** as
  decoration, no textures, no halftone/newspaper collage (that reference was a
  *vibe*, not an instruction). Full-bleed imagery is editorial and surrounded by
  generous margin.
- **Imagery:** true black & white, full tonal range (no muddy grey filter), with
  exactly one element colour-matched to `#D74D28`. Warm-neutral, clean, gallery-grade.
- **Animation:** quiet. The one signature is the **Essence reveal** — orange floods
  the accent over ~600ms on first scroll-into-view, once per image. Otherwise soft
  fades and subtle pill-hover lifts. Easing `cubic-bezier(0.22, 1, 0.36, 1)`
  (gentle ease-out). **No parallax, no bounce.** Everything respects
  `prefers-reduced-motion` (reveal shows already-revealed).
- **Hover:** buttons lift `−1px` and (primary) shift to Signal Orange; ghost/links
  shift to orange text. **Press:** no aggressive shrink — keep it calm.
- **Borders & dividers:** 1px Hairline `#E4E2DF`. No coloured borders; **never** a
  card with a coloured left-border accent.
- **Corners:** controls are full pills (`999px`); cards & image frames `10px`; the
  floating control and logo mark are circles. Echoes the logo's circle.
- **Shadows:** soft, neutral, never coloured — `shadow-sm` for resting cards,
  `shadow-float` for the circular floating control, `shadow-lift` on hover.
- **Transparency / blur:** used sparingly — the contact dialog scrim is an ink wash
  (`color-mix`) + a light `blur(3px)`. The nav is fully transparent over the hero,
  flips to solid Paper on scroll.
- **Focus:** visible orange ring (`focus-shadow`) on every interactive element.
- **Layout:** editorial grid, `1200px` max container, fluid gutters; section rhythm
  `clamp(5rem, 12vw, 10rem)`. Collaboration blocks alternate image-left / image-right.

---

## Iconography

The brand has **no icon font or SVG set** in the supplied materials. Its only
icon-like elements are the circular back-arrow control and a "search image" pill
from the mockup — both expressible as the `FloatingButton` / `IconButton`
primitives with a single glyph.

- **Current state (placeholder):** the UI kit uses a few **Unicode glyphs**
  (`→ ← ↑ ✕ ⌕ ≡`) inside `IconButton` / `FloatingButton`. This keeps the system
  dependency-free and matches the minimal, editorial vibe.
- **⚠️ Substitution / recommendation (FLAGGED):** for production, adopt **Lucide**
  (`https://unpkg.com/lucide-static`) — clean, consistent ~1.75px stroke icons that
  suit the editorial tone. This is a *suggested* set, not one found in the brand
  materials. Confirm before standardising; if the client has an existing icon set,
  drop it into `assets/icons/` and swap the glyphs.
- **No emoji**, ever. Icons stay monochrome (Ink, or Paper on dark); orange only on
  a deliberate primary action.

---

## Index / manifest

**Root**
- `styles.css` — global entry point; `@import`s every token + font file. Consumers link this one file.
- `readme.md` — this guide.
- `SKILL.md` — Agent-Skill front matter for use in Claude Code.

**`tokens/`** — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`.

**`guidelines/`** — foundation specimen cards (Design System tab):
Colors (trio, neutrals, usage), Type (display, body, mono, scale),
Spacing (scale, radii, shadows), Brand (the rule, Essence reveal).

**`components/`** — reusable React primitives (namespace `BrandEssenceDesignSystem_bfb85d`):
- `brand/` — **Logo**, **SpotImage**
- `core/` — **Eyebrow**, **Tag**, **Card**
- `buttons/` — **Button**, **IconButton**, **FloatingButton**

**`ui_kits/website/`** — the Brand Essence landing site (Hero · Collaborations ·
Founder · CTA + Footer + contact dialog). See its `README.md`.

---

## Caveats (need real assets)

1. **Logotype** — rendered as a CSS wordmark + circular mark (Quicksand stand-in).
   Supply the real logo file; note the wordmark spelling question (`esense` vs
   `essence`) from the brand doc §10.
2. **Photography** — all images are `SpotImage` placeholders. Real, licensed B&W
   photos (each with one orange element) are required.
3. **Company marks** — Kochi Metro / V-Guard / Synthite named in text only, pending
   permission.
4. **Fonts** — Clash Display via Fontshare CDN, Hanken Grotesk + Space Mono +
   Quicksand via Google Fonts. Self-host `.woff2` in `assets/fonts/` for production.
5. **Icons** — Unicode placeholders; Lucide suggested (flagged above).
