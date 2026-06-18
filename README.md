# Brand Essence — Website (production build)

> **We craft brands that stand out.**
> The world is black and white. Brand Essence makes one element orange.

The production landing site for **Brand Essence Global**, built from the design
system in the parent directory. A single scrolling page that builds credibility,
then invites contact: **Hero · Collaborations · Founder · CTA + Footer**.

## Stack

| Concern | Choice | Why |
|---|---|---|
| Build / dev | **Vite 6** | Instant HMR, modern ESM, tiny config. |
| UI | **React 18 + TypeScript** | Ports the existing design-system kit 1:1, type-safe. |
| Motion | **Framer Motion 11** | The restrained, premium motion the brand asks for — soft entrance fades, the nav morph, the dialog — all `prefers-reduced-motion` aware. No parallax, no bounce. |
| Styling | **Design-system tokens (CSS custom properties)** | Single source of truth. **Zero hard-coded hex** — every colour/font/space/shadow/easing flows from tokens. |

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production bundle → dist/
npm run preview    # serve the built bundle
```

## Structure

```
src/
  main.tsx                     entry — imports tokens, then global scaffolding
  App.tsx                      composes the page; dialog + back-to-top state
  design-system/
    styles.css                 vendored token entry (@imports tokens/*)
    app.css                    layout + type utilities + responsive (no colour)
    motion.ts                  Framer Motion vocabulary (easings, fadeUp, stagger)
    tokens/                    colours · type · spacing · effects · fonts (vendored copy)
    components/                the 8 DS primitives, ported to TSX
      Logo · SpotImage · Button · IconButton · FloatingButton · Eyebrow · Tag · Card
  sections/
    SiteNav.tsx                logo · Home/About/Contact · Start a project (transparent → Paper)
    Hero.tsx                   statement (one orange word) + lead + Founder card + B&W figure
    Collaborations.tsx         3 peer blocks, alternating L/R, never numbered
    Founder.tsx                the one Ink section, large orange "25"
    CtaFooter.tsx              closing line + CTA, then the Ink footer
    ContactDialog.tsx          focus-trapped modal, Esc/scrim close, submit → thank-you
    Reveal.tsx                 soft scroll-into-view fade (reduced-motion safe)
```

The design tokens are **vendored** (a copy of `../styles.css` + `../tokens/`) so the
app is self-contained. The canonical source remains the parent design system; if
tokens change there, re-copy into `src/design-system/tokens/`.

## The one rule (enforced)

Black & white world → Brand Essence makes **one** element orange.
~70% Paper · ~22% Ink · ~8% Orange. One accent per image; orange never past ~10%.

## Asset status

Supplied & wired in (`public/`):

- ✅ **Logotype** — `public/logo/logo-brandessence-nbg.png`, rendered by `Logo.tsx`
  in the nav + footer. (Spelling reads "esense" — kept as supplied; confirm vs
  "essence" per brand doc §10.1.)
- ✅ **Hero image** — `public/hero/lady_umbrella_nbg.webp`: the B&W figure with the
  single orange leaf, running the Essence reveal in `Hero.tsx`.
- ✅ **Paper texture** — `public/bg-paper/white-paper-texture.webp`, applied as a
  fixed 5% grain behind the Paper surfaces (`app.css`).

Still flagged — **do not ship as-is** (parent `design.md` §5):

1. **Collaboration / founder photography** — Sreedharan, Chittilappilly, Synthite,
   and Prasad Yogi still render `SpotImage` placeholders. Drop licensed true-B&W
   photos (each carrying one element matched to `#D74D28`) into each `SpotImage src`.
2. **Company marks** — Kochi Metro / V-Guard / Synthite named in text only, pending
   permission (brand doc §10.3).
3. **Fonts** — Clash Display (Fontshare), Hanken Grotesk + Space Mono + Quicksand
   (Google) load via CDN `@import` in `tokens/fonts.css`. Self-host `.woff2` for
   production/offline.
4. **CTA destination** — the contact form is front-end only (submit → thank-you).
   Wire to a real endpoint / email / scheduler.
5. **Footer** — real contact + social URLs.

## Notes on verification

The motion was validated by DOM/computed-style inspection. Framer Motion's
entrance fades are driven by `requestAnimationFrame`; some headless preview
sandboxes throttle rAF, leaving those fades paused at their start state — this does
**not** happen in real browsers. The signature **Essence reveal** (`SpotImage`) is
driven by IntersectionObserver + CSS transitions, so it runs everywhere.
