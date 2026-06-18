The Brand Essence logotype — a rounded geometric wordmark with a circular mark; use anywhere the brand signs itself (nav, footer, decks). Never use it as a headline font.

```jsx
<Logo variant="ink" size={28} />
<Logo variant="paper" size={24} />   {/* on dark/ink sections */}
```

Variants: `ink` (default, on light), `paper` (on dark), `mono` (inherits currentColor). Scale everything with `size`. Set `showMark={false}` for a wordmark-only lockup.
