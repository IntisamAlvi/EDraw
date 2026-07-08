A purchased or pending lottery ticket, with perforated edges, status badge, the player's numbers, and a prize footer. Composes NumberBall + Badge (load all three).

```jsx
<TicketCard game="Mega 6/49" drawLabel="Draw Fri 20 Jun · 8:00pm"
  numbers={[7,14,23,31,42,49]} status="active" ticketId="JP-8F3K-2240" prize="—" />

<TicketCard game="Lucky 5" drawLabel="Drawn 18 Jun"
  numbers={[3,9,21,28,34]} winningNumbers={[3,9,11,21,40]}
  status="won" ticketId="JP-7A1C-9981" prize="$50.00" />
```

When `winningNumbers` is supplied, matched balls show green checks and the rest grey out. `status="won"` adds the green glow + winner styling.
