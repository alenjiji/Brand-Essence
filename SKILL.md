---
name: brand-essence-design
description: Use this skill to generate well-branded interfaces and assets for Brand Essence Global, either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.
If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.
If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

## The one rule
Black & white world → Brand Essence makes one element orange. ~70% Paper · ~22% Ink · ~8% Orange. One accent per image; orange never past ~10% of a screen.

## Quick reference
- **Colour:** Essence Orange `#D74D28`, Ink `#15110F`, Paper `#FFFFFF`; Signal Orange `#F25C2A` (interactive on dark only). Grey only in photos/hairlines.
- **Type:** Clash Display (headlines) · Hanken Grotesk (body) · Space Mono (eyebrows/credits). Rounded logotype font is logotype-only.
- **Components** (`window.BrandEssenceDesignSystem_bfb85d`): Logo, SpotImage, Eyebrow, Tag, Card, Button, IconButton, FloatingButton.
- **Signature motion:** the Essence reveal — orange floods the accent ~600ms on scroll-in, once per image, reduced-motion safe.
- **Voice:** confident, editorial, no emoji, no hype. One word per line in orange.

Link `styles.css` for tokens; load `_ds_bundle.js` for components. See `readme.md` for the full guide and `ui_kits/website/` for a complete page example.
