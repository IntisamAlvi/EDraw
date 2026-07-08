import React from "react";
import { NumberBall } from "./NumberBall";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-picker{ font-family:var(--font-sans); }
.jp-picker__head{ display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px; }
.jp-picker__count{ font-size:var(--fs-sm); color:var(--text-muted); }
.jp-picker__count b{ color:var(--brand); font-weight:800; font-variant-numeric:tabular-nums; }
.jp-picker__qp{ appearance:none; cursor:pointer; border:1.5px solid var(--border-strong); background:var(--surface);
  color:var(--text-strong); font-family:inherit; font-weight:700; font-size:var(--fs-sm); padding:7px 14px;
  border-radius:var(--radius-pill); display:inline-flex; align-items:center; gap:7px; transition:all var(--dur-base) var(--ease-out); }
.jp-picker__qp:hover{ border-color:var(--brand); color:var(--brand); }
.jp-picker__grid{ display:grid; grid-template-columns:repeat(var(--cols,10), 1fr); gap:10px; }
.jp-picker--full .jp-picker__empty{ opacity:.4; pointer-events:none; }
`;

export function NumberPicker({
  min = 1, max = 49, pick = 6, cols = 10,
  value, defaultValue = [], onChange, className = "", ...rest
}) {
  useCSS("jp-picker-css", CSS);
  const isControlled = value !== undefined;
  const [internal, setInternal] = React.useState(defaultValue);
  const selected = isControlled ? value : internal;
  const set = (next) => { if (!isControlled) setInternal(next); onChange && onChange(next); };

  const toggle = (n) => {
    if (selected.includes(n)) set(selected.filter((x) => x !== n));
    else if (selected.length < pick) set([...selected, n].sort((a, b) => a - b));
  };
  const quickPick = () => {
    const pool = []; for (let i = min; i <= max; i++) pool.push(i);
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }
    set(pool.slice(0, pick).sort((a, b) => a - b));
  };

  const full = selected.length >= pick;
  const nums = []; for (let i = min; i <= max; i++) nums.push(i);

  return (
    <div className={"jp-picker " + (full ? "jp-picker--full " : "") + className} {...rest}>
      <div className="jp-picker__head">
        <span className="jp-picker__count">Pick <b>{pick}</b> · {selected.length}/{pick} selected</span>
        <button className="jp-picker__qp" type="button" onClick={quickPick}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="18" x="3" y="3" rx="3"/><path d="M8 8h.01"/><path d="M16 8h.01"/><path d="M8 16h.01"/><path d="M16 16h.01"/><path d="M12 12h.01"/></svg>
          Quick Pick
        </button>
      </div>
      <div className="jp-picker__grid" style={{ "--cols": cols }}>
        {nums.map((n) => {
          const on = selected.includes(n);
          return (
            <NumberBall
              key={n}
              n={n}
              size="md"
              asButton
              state={on ? "selected" : "empty"}
              className={!on ? "jp-picker__empty" : ""}
              aria-pressed={on}
              onClick={() => toggle(n)}
            />
          );
        })}
      </div>
    </div>
  );
}
