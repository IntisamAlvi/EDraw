# E-Draw Design System

Design system for **E-Draw**, an online lottery gaming web app: players build number tickets
across several games and win real money. Playful and trustworthy, Plus Jakarta Sans, full
light + dark support.

## Always do first
1. Link `styles.css` in the page `<head>` — it pulls in every token (`tokens/*.css`) and base
   element styles. All CSS variables and light/dark depend on it.
2. Read `readme.md` for the brand voice, color meanings, and composition rules.
3. For any component, read its sibling `*.prompt.md` (usage + examples) and `*.d.ts` (props)
   before using it. Open the matching `*.card.html` to see it rendered.

## Token quick reference (semantic — never hardcode hex)
- Surfaces/text/border: `--bg-base`, `--surface`, `--surface-raised`, `--text-strong`, `--text`,
  `--text-muted`, `--border`, `--border-strong`.
- Brand & roles: `--brand` (violet), `--jackpot` (gold, prize amounts), `--win` (green, matches),
  `--hot` (pink), `--info`, `--danger`. Each has a `-subtle` background variant.
- Special: `--grad-jackpot`, `--grad-gold` (use sparingly), glow shadows `--shadow-brand/win/gold`.
- Type: `--font-sans` (Plus Jakarta Sans, everything), `--font-mono` (JetBrains Mono, money &
  ticket IDs only). Sizes `--fs-xs … --fs-6xl`. Headings 800 weight.
- Spacing `--space-1…24` (4px grid); radius `--radius-sm/md/lg/xl/pill`.

## Theme
Set `data-theme="light"` / `data-theme="dark"` on `<html>` (OS preference honored if unset).

## Components (in `components/<group>/`)
- icon: `Icon`
- buttons: `Button` (variants incl. `jackpot` gradient), `IconButton`
- forms: `Input`, `Select`, `Checkbox`, `Radio`, `Switch`
- display: `Card` (incl. `feature` gradient), `Badge`, `Avatar`
- navigation: `Tabs`
- feedback: `ProgressBar`, `Tooltip`, `Toast`, `Dialog`
- lottery (the product's signature): `NumberBall`, `NumberPicker`, `JackpotMeter`,
  `CountdownTimer`, `TicketCard`

Components are React `.jsx`, self-contained (inject their own token-based CSS). Compose lottery
pieces from `NumberBall` up. Ball color = state: colored active · green matched · grey drawn-miss ·
hollow pickable.

## Reference app
`E-Draw App.dc.html` — full working Lobby/Play/My-Tickets app showing the system in real use,
both themes. Best starting point for new product screens.

## Rules
- One gradient/hero moment per screen.
- Money & ticket IDs: mono + `tabular-nums`.
- Hit targets ≥ 44px. Label icon-only buttons. Keep copy friendly, witty, never high-pressure;
  show odds honestly + a responsible-play note near purchase.
