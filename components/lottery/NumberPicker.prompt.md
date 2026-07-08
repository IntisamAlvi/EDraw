The core game interaction — a grid where players tap to build a line. Caps at `pick`, includes a Quick Pick randomizer.

```jsx
<NumberPicker min={1} max={49} pick={6} onChange={setLine} />
<NumberPicker min={1} max={42} pick={5} cols={7} defaultValue={[3,9,21]} />
```

Composes NumberBall (load both together). Selection is returned sorted ascending. Use `value`/`onChange` for controlled state, or `defaultValue` uncontrolled.
