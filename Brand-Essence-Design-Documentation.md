# Brand Essence — Website Design Documentation

**Project:** Brand Essence Global — Hero / landing site
**Tagline:** *We craft brands that stand out.*
**Status:** Design plan (pre-build). Intended to hand off to Claude Design.
**Prepared for:** Client review + build kickoff

---

## 1. The creative idea

The brand promise is *"We craft brands that stand out."* The highlight style the client referenced — a single subject in full colour against a black‑and‑white world — is the literal visual form of that promise. We make that the spine of the whole site:

> **The world is black and white. Brand Essence makes you orange.**

Every photograph arrives in monochrome. The one thing that matters — the person, the product, the detail — carries the brand orange. Orange is never decoration; it is "the essence" that's been crafted onto the subject. This single rule governs the palette, the photography treatment, the buttons, and the one signature motion.

This keeps us honest to the client's request for a strict **black / white / orange trio**, and it gives the site a reason for its look beyond "it's on trend."

**A note on execution discipline:** the spot‑colour-on-monochrome look is powerful but also common when done lazily (newspaper‑halftone collage, gritty textures, etc. — like the busy background in the reference image). We deliberately keep our version *clean and editorial* — generous space, real photography, one accent at a time. The CEO's 25 years in photography is the licence to make the imagery genuinely good rather than filtered.

---

## 2. Information architecture

The client's "sections" aren't navigation — they're an **intro to the people and companies Brand Essence has worked with**, ending on the CEO. So the real structure is a single scrolling page that builds credibility, then invites contact:

```
┌─────────────────────────────────────────┐
│  01  HERO          brand statement + trust │
│  02  COLLABORATIONS  3 marquee associations │
│        ├ E. Sreedharan / Kochi Metro Rail   │
│        ├ Kochouseph Chittilappilly / V-Guard│
│        └ Synthite Industries                │
│  03  THE FOUNDER   Prasad Yogi, CEO         │
│  04  CTA + FOOTER  "Let's begin the journey"│
└─────────────────────────────────────────┘
```

Naming for the user: we'll call section 2 **"Collaborations"** or **"Trusted by"** rather than "clients/sections," since these read as proof of credibility, not a service list.

---

## 3. Colour system

Sampled directly from the supplied logo. The trio is the law; everything else is a *structural neutral* (grey only ever appears inside photography or as hairlines, never as a fourth brand colour).

### The trio

| Token | Hex | Role |
|---|---|---|
| **Essence Orange** | `#D74D28` | The one accent. Brand mark, the spot‑colour in photos, highlighted words, primary buttons, focus state. Use sparingly so it always reads as "the thing that stands out." |
| **Ink** | `#15110F` | Warm near‑black (the logo's dark is `#2B2627`; we deepen slightly for screen contrast). Body text, dark full‑bleed sections, footer. |
| **Paper** | `#FFFFFF` | Primary background. Most of the site is white space so the orange can do its job. |

### Optional functional tint (only if needed)

| Token | Hex | Role |
|---|---|---|
| Signal Orange | `#F25C2A` | A slightly brighter orange *only* for small interactive elements (link hover, focus ring) where `#D74D28` feels heavy on dark backgrounds. Optional — if the client wants the strictest trio, drop this and use opacity instead. |

### Structural neutrals (not brand colours)

| Token | Hex | Role |
|---|---|---|
| Hairline | `#E4E2DF` | 1px dividers, card edges. |
| Caption Grey | `#6E6A66` | Photo credits, eyebrows, fine print. |
| (photographic greys) | — | The full tonal range inside black‑and‑white images. |

**Usage ratio (rough guide):** ~70% Paper, ~22% Ink, ~8% Orange. If orange creeps past ~10% of any screen, pull it back.

---

## 4. Typography

The logo is a heavy, friendly **rounded geometric sans**. We do *not* simply repeat it for headlines (too soft for a roster that includes the Metro Man of India and the V‑Guard founder), and we deliberately avoid the "high‑contrast serif + terracotta" combination that's become a cliché and would clash with our orange.

Instead: a confident, wide grotesk for display, a clean neutral grotesk for body, and a monospace for credits — the mono reads like gallery/photo captions, which suits a photographer‑led studio and labels the collaborators like exhibition plates.

| Role | Recommendation | Alt | Notes |
|---|---|---|---|
| **Display / headlines** | Clash Display (Bold) | Archivo Expanded | Wide, modern, authoritative — headlines that physically "stand out." |
| **Body / UI** | Hanken Grotesk | Inter | Highly legible, neutral, lets the display + photos lead. |
| **Eyebrows / credits** | Space Mono | IBM Plex Mono | Small‑caps mono labels: `COLLABORATION — KOCHI METRO RAIL`. |

> The rounded logo stays as the **logotype only** — it's the signature mark, not a headline font. That contrast (rounded mark vs. wide grotesk headlines) is intentional.

### Type scale (desktop, rem @ 16px base)

| Step | Size | Use |
|---|---|---|
| Display XL | 4.5–6 rem | Hero statement |
| Display L | 3 rem | Section openers, names |
| Heading | 1.5 rem | Sub‑heads |
| Body | 1.125 rem | Paragraphs |
| Caption / eyebrow | 0.8125 rem, tracked +8% | Mono labels, credits |

---

## 5. Photography & the spot‑colour treatment

This is the heart of the brand, so the rules are explicit:

1. **Base image is true black‑and‑white** — full tonal range, no muddy grey filter.
2. **Exactly one element carries Essence Orange.** Choose the element that *is* the subject (a person's coat, a product, a single object). Never two competing orange areas.
3. **The orange must be the logo orange (`#D74D28`)** — colour‑match it, don't eyeball it.
4. **Composition leaves breathing room** — editorial, lots of white margin around full images; avoid busy collage/halftone backgrounds (the reference's newspaper clouds are a *vibe reference*, not a literal instruction).
5. **Source images must be real and licensed.** The spot‑colour trick only works on genuinely good photographs — see open questions about portrait rights.

The CEO's existing photography portfolio is the best source if available.

---

## 6. Signature element & motion

**The "Essence reveal."** Each portrait loads in black‑and‑white; as it scrolls into view, the brand orange floods into its single accent element over ~600ms. It is the brand promise performed: Brand Essence touches the subject and it stands out.

- Use it **once per image**, on first reveal only — not on every hover, or it becomes noise.
- **Respect `prefers-reduced-motion`:** users with reduced motion see the orange already revealed, no animation.
- Everything else stays quiet: subtle fades on text, a soft rounded‑pill button hover. No parallax zoo.

---

## 7. Components

Derived from the logo's circular mark and the rounded pill controls in the client mockup (the back‑arrow circle, the "Search image" pill):

- **Buttons:** fully rounded pills. Primary = orange fill / white text. Secondary = ink outline. Hover lifts subtly + (optional) Signal Orange.
- **Floating control:** a circular white button with soft shadow (the mockup's back arrow) — reused as a "back to top" control. Echoes the logo's circle.
- **Eyebrow label:** mono, caption grey, tracked, with a short orange tick/rule before it.
- **Collaboration block:** large B&W image (with reveal) + mono eyebrow + display name + role + one‑line note. Alternates image‑left / image‑right down the page for rhythm.
- **Nav:** minimal. Logo left, single CTA right (e.g. *Start a project*). Transparent over hero, gains a white background on scroll.

---

## 8. Section‑by‑section spec

### 01 — Hero
- Full viewport. Logo top‑left, CTA top‑right.
- Large display statement, with **one word in orange** (e.g. *trust* or *stand out*):
  > We serve clients who value their customers — because **trust** is everything.
  > — Brand Essence Global
- Supporting: one editorial B&W image with an orange accent (the lotus‑leaf‑umbrella image works well), placed to the side or as a quiet full‑bleed with the headline over an ink scrim.

```
┌───────────────────────────────────────┐
│ [logo]                    [Start a project]│
│                                         │
│  We serve clients who value             │
│  their customers — because              │
│  TRUST is everything.        [ B&W img ]│
│  — Brand Essence Global      [ + orange]│
│                                         │
└───────────────────────────────────────┘
```

### 02 — Collaborations (the three associations)
Three stacked blocks, alternating sides. Each:
- Eyebrow: `COLLABORATION — [COMPANY]`
- Name (Display L) + role/line, with the company or descriptor highlighted in orange where it adds punch.
- B&W image with Essence reveal.

| # | Name | Line | Tag |
|---|---|---|---|
| a | **E. Sreedharan** | "The Metro Man of India." A visionary we've been privileged to work with. | Kochi Metro Rail Limited |
| b | **Kochouseph Chittilappilly** | Founder, V‑Guard Industries — who built a trusted name in electrical & home solutions. | V‑Guard |
| c | **Synthite Industries** | We added aesthetics to the world of aromas and colours. South India's leader in spice extracts, oils & natural colours. | Synthite |

> Avoid numbering these `01 / 02 / 03` — they're peer collaborations, not a ranked sequence. Use the eyebrow label instead.

### 03 — The Founder
- Distinct from the collaboration rhythm to signal "the person behind the studio."
- **Prasad Yogi**, CEO, Brand Essence Global.
- "Leading with vision, creating with impact." + *25 years* of expertise in photography, hospitality, and branding (the "25 years" can be a large orange figure).
- Optional: a small B&W photo strip drawn from his work, one frame revealing orange.

### 04 — CTA + Footer
- Big closing line: **"Let's begin the journey of success, together."** — *success* or *together* in orange.
- Primary CTA pill → contact (form / email / scheduling — TBC).
- Footer: logo, tagline, contact details, socials (TBC).

---

## 9. Responsive & quality floor

- Mobile‑first: collaboration blocks stack vertically; image above text.
- Type scale steps down ~25–30% on mobile; hero display stays bold but wraps cleanly.
- Visible keyboard focus (orange ring), reduced‑motion fallback, alt text on every image, AA contrast (ink‑on‑white and white‑on‑orange both pass; check orange‑on‑white for small text — use ink for body, orange for large/bold only).

---

## 10. Decisions to confirm with the client before build

1. **Logo wordmark spelling.** The logo reads "brand **esense**" while copy says "Brand **Essence** Global." Intentional stylisation, or to be corrected? This affects the whole site.
2. **Photo rights.** Do we have real, licensed photographs of Sreedharan, Chittilappilly, the Synthite work, and Prasad Yogi — and permission to display them? The spot‑colour treatment depends on good source images.
3. **Company logos.** May we show the Kochi Metro / V‑Guard / Synthite marks, or only name them in text? (Permission matters.)
4. **CTA destination.** Contact form, email link, or scheduling tool? What's the primary action we want visitors to take?
5. **Scope.** Strictly one scrolling page, or sub‑pages later (Work, Services, About)? Affects nav.
6. **Contact + social details** for the footer.
7. **Display typeface sign‑off** — confirm Clash Display direction (or pick the wider Archivo Expanded alt).

---

## Quick reference (for handoff to Claude Design)

```
COLOUR
  Essence Orange  #D74D28   (the only accent; spot-colour + highlights + buttons)
  Ink             #15110F   (text, dark sections, footer)
  Paper           #FFFFFF   (primary background)
  Signal Orange   #F25C2A   (optional: interactive hover only)
  Hairline        #E4E2DF · Caption Grey #6E6A66

TYPE
  Display  Clash Display Bold      (alt: Archivo Expanded)
  Body     Hanken Grotesk          (alt: Inter)
  Mono     Space Mono              (eyebrows, credits)

RULE
  Black & white world → Brand Essence makes one element orange.
  Orange ≤ ~8–10% of any screen. One accent per image.

SIGNATURE
  "Essence reveal" — orange floods the accent on scroll-in (once per image,
  reduced-motion safe).

PAGE
  01 Hero · 02 Collaborations (Sreedharan / Chittilappilly / Synthite)
  03 Founder (Prasad Yogi) · 04 CTA + Footer
```
