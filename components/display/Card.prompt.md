Surface container for grouping content (game tiles, ticket summaries, panels).

```jsx
<Card>Standard content</Card>
<Card interactive onClick={play}>Clickable game tile</Card>
<Card variant="feature">Tonight's jackpot — $4.2M</Card>
```

`variant="raised"` floats it with a shadow and no border; `variant="feature"` is the gradient hero card (use once per view). Set `padded={false}` when the card holds a full-bleed image or its own padded sections.
