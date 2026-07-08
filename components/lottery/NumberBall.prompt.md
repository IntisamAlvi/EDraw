The signature E-Draw element — a glossy lottery ball. Use everywhere numbers appear: pickers, tickets, results, draws.

```jsx
<NumberBall n={7} />                          // colored by value
<NumberBall n={14} state="selected" size="lg" />
<NumberBall n={23} state="matched" />         // winning ball + check
<NumberBall n={31} state="empty" asButton onClick={pick} />  // pickable slot
<NumberBall n={42} state="muted" />           // drawn, not matched
<NumberBall n={9} pop style={{animationDelay:"120ms"}} />     // draw reveal
```

State guide: `default` colored sphere · `empty` hollow pickable slot · `selected` brand ring · `matched` green ring + check · `muted` greyed. Color auto-derives from the number by tens; pass `color` to override. Use `asButton` for interactive grids.
