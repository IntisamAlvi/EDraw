Centered modal for confirmations and focused tasks (confirm purchase, age check, claim prize).

```jsx
<Dialog open={open} title="Confirm your ticket" onClose={close}
  footer={<>
    <Button variant="ghost" onClick={close}>Cancel</Button>
    <Button variant="jackpot" onClick={buy}>Pay $4.00</Button>
  </>}>
  Mega 6/49 — 1 line, draw Friday 8pm. Numbers: 7 · 14 · 23 · 31 · 42 · 49.
</Dialog>
```
Overlay click and the X both call `onClose`.
