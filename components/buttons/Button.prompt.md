The main call-to-action button; use for any primary or secondary action. One `jackpot` (gradient) button per view, max — it's the hero CTA.

```jsx
<Button variant="primary" size="lg" leftIcon={<Icon name="ticket" />}>Buy ticket</Button>
<Button variant="secondary">Maybe later</Button>
<Button variant="jackpot" rightIcon={<Icon name="arrow-right" />}>Play now</Button>
```

Variants: `primary` (violet, default), `secondary` (outlined surface), `ghost` (text-only), `danger`, `jackpot` (gradient hero). Sizes `sm | md | lg`. Use `loading` for async actions and `block` for full-width mobile buttons.
