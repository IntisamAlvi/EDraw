Single-line text field; use for any short text/number/email entry. Always pair with a `label`.

```jsx
<Input label="Email" type="email" placeholder="you@example.com" />
<Input label="Search" leftIcon={<Icon name="search" size={18} />} placeholder="Find a game" />
<Input label="Card number" error="That card was declined" />
```

Pass `hint` for help text, `error` for validation (red state, overrides hint), `leftIcon` for a leading glyph.
