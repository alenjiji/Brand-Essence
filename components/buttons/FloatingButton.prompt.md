A circular white button with a soft shadow — echoes the logo's circle. Use as the back-to-top / back control.

```jsx
<FloatingButton onClick={() => scrollTo({ top: 0, behavior: 'smooth' })} />
<FloatingButton fixed={false} aria-label="Back">←</FloatingButton>
```

Floats fixed bottom-right by default; set `fixed={false}` to place it inline.
