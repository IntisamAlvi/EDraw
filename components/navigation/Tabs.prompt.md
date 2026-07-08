Pill segmented control for switching views (My Tickets / Results / History). Works controlled or uncontrolled.

```jsx
<Tabs defaultValue="active" tabs={[
  { value: "active", label: "Active", count: 3 },
  { value: "results", label: "Results" },
  { value: "history", label: "History" },
]} onChange={setView} />
```
