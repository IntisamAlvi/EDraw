Checkbox and Radio share one file and API. Use Checkbox for independent on/off options; use Radio (with a shared `name`) for one-of-many.

```jsx
<Checkbox label="I'm 18 or older" defaultChecked />
<Radio name="qp" label="Quick Pick" defaultChecked />
<Radio name="qp" label="Pick my own" />
```
