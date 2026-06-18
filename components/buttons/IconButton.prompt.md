A rounded control carrying a single icon/glyph — toolbar actions, close, navigation. Always pass `aria-label`.

```jsx
<IconButton aria-label="Search"><i data-lucide="search"></i></IconButton>
<IconButton variant="primary" aria-label="Next">→</IconButton>
```

Variants: `ghost` (default), `outline`, `primary`. Min hit target 44px at `md`.
