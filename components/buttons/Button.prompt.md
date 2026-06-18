The brand's primary control — a fully rounded pill. Primary is the orange call-to-action; use one per screen so it reads as "the thing that stands out."

```jsx
<Button>Start a project</Button>
<Button variant="secondary">Learn more</Button>
<Button variant="ghost" onInk>Back</Button>
<Button iconAfter={<span>→</span>}>Let's begin</Button>
```

Variants: `primary` (orange fill), `secondary` (ink outline), `ghost` (text). Sizes `sm | md | lg`. Pass `onInk` on dark sections. Hover lifts subtly; focus shows an orange ring.
