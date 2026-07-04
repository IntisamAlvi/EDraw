# E-Draw Design System

A playful, trustworthy design language for an online lottery gaming product where players
build number tickets across several games and win real money. Built mobile-friendly for a
**web app / dashboard**, with first-class **light and dark** modes.

> **Brand in one line:** the thrill of the draw, made friendly. Big gold jackpots and glossy
> rainbow balls bring the fun; clean type, generous spacing, and honest copy keep it trustworthy.

---

## 1. How this system is organized

```
styles.css              ← the single entry point. Link THIS in every page.
tokens/                 ← design tokens (fonts, colors, type, spacing, effects, base)
assets/                 ← logo, mark (SVG)
guidelines/             ← visual specimen cards (color, type, spacing, brand)
components/             ← React components, grouped. Each has .jsx + .d.ts + .prompt.md + a *.card.html demo
  icon/  buttons/  forms/  display/  navigation/  feedback/  lottery/
cardkit.js              ← runtime loader used only by the component demo cards
E-Draw App.dc.html     ← the UI kit: a full working app showing the system in use
```

**Always start from `styles.css`.** It `@import`s every token layer and the base element
styles. With it linked, every CSS variable below is available and light/dark works automatically.

```html
<link rel="stylesheet" href="styles.css">
```

---

## 2. Brand voice & tone

Friendly, conversational, a little witty — never sleazy or high-pressure. We celebrate wins,
we never imply you're sure to win.

- **Do:** "Pick your numbers and chase tonight's draw." · "You won $50! 🎉" · "Pick 3 more"
- **Don't:** "GUARANTEED RICHES" · "You can't lose!" · fear-of-missing-out pressure
- Always show odds honestly and include a light responsible-play note near purchase
  ("Play responsibly. 18+.").
- Numbers and money are the heroes of the copy — keep sentences short so figures stand out.

---

## 3. Visual foundations

### Type — Plus Jakarta Sans
One typeface does display, body, and UI. **JetBrains Mono** is used *only* for figures that
benefit from tabular alignment: money, ticket IDs, countdowns. Headings are extrabold (800)
with tight tracking; body is regular (400). See `guidelines/type-scale.html`.

### Color — playful, lottery-driven
- **Violet** (`--brand`, hue 295) is the primary "fortune" color — used for primary actions,
  selection, focus.
- **Gold** (`--jackpot`) is reserved for prize amounts and jackpot moments.
- **Green** (`--win`) means a win/match. **Pink** (`--hot`) flags hot/trending.
- A festive **rainbow** (`--red/orange/amber/green/blue/violet/pink-500`) is the lottery-ball
  palette — balls are auto-colored by their number (banded by tens).
- Two gradients, used **sparingly** for hero/jackpot moments only: `--grad-jackpot` (pink→
  violet→blue) and `--grad-gold`.
- Everything is defined as **semantic tokens** that flip between light and dark. Never hardcode
  a hex — use the role token (`--surface`, `--text`, `--border`, `--brand`, …).

**Light/dark:** set `data-theme="light"` or `data-theme="dark"` on `<html>`. With neither set,
the OS preference is honored. `color-scheme` is set for you so form controls match.

### Spacing, radius, elevation
4px base grid. Friendly, rounded corners (controls 12px, cards 16px, balls fully round).
Soft, slightly violet-tinted shadows; colored "glow" shadows (`--shadow-brand`, `--shadow-win`,
`--shadow-gold`) for emphasis moments. See `guidelines/spacing-*.html`.

### Iconography
Inline SVG from the `Icon` component (`components/icon`) — a curated Lucide subset, 2px round
stroke, colored via `currentColor`. No emoji in UI chrome (a single celebratory 🎉/🍀 in
marketing copy is on-brand, used rarely).

---

## 4. Using the components

Components are plain React (`.jsx`), self-contained (each injects its own CSS that references
the tokens), and documented by a sibling **`.prompt.md`** (when to use + examples) and
**`.d.ts`** (full prop types). Read the `.prompt.md` first.

Inventory:

| Group | Components |
|---|---|
| `icon` | `Icon` |
| `buttons` | `Button`, `IconButton` |
| `forms` | `Input`, `Select`, `Checkbox`, `Radio`, `Switch` |
| `display` | `Card`, `Badge`, `Avatar` |
| `navigation` | `Tabs` |
| `feedback` | `ProgressBar`, `Tooltip`, `Toast`, `Dialog` |
| `lottery` | `NumberBall`, `NumberPicker`, `JackpotMeter`, `CountdownTimer`, `TicketCard` |

The **lottery** group is what makes this product itself — `NumberBall` is the atomic element
and composes up into `NumberPicker`, `TicketCard`, and the draw/results UIs.

### Composition rules of thumb
- One gradient hero per screen — the `jackpot` Button or a `feature` Card or the `JackpotMeter`,
  not several competing for attention.
- Number balls carry color meaning: colored = active, green = matched/win, grey = drawn-not-matched,
  hollow = pickable-unselected. Don't recolor them arbitrarily.
- Money and ticket IDs use the mono face with `tabular-nums`.
- Hit targets ≥ 44px (balls are 44px in pickers for exactly this reason).

---

## 5. The UI kit — `E-Draw App.dc.html`

A complete, working reference app (Lobby → Play → My Tickets) demonstrating the tokens and the
intended look in real screens, in both themes. Open it to see the system composed correctly, or
use it as the starting point for product work.

---

## 6. Accessibility

- Color roles meet contrast in both themes; never use ball hue alone to convey match state —
  the matched state also adds a check and the muted state greys out.
- Every interactive element has a visible focus ring (`--focus-ring`).
- Honor `prefers-reduced-motion` (handled in `tokens/base.css`); the spring/pop animations are
  decorative.
- Always label icon-only buttons (`aria-label`).
