import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-progress{ width:100%; }
.jp-progress__head{ display:flex; justify-content:space-between; align-items:baseline; margin-bottom:6px; font-family:var(--font-sans); }
.jp-progress__label{ font-size:var(--fs-sm); font-weight:600; color:var(--text-strong); }
.jp-progress__val{ font-size:var(--fs-sm); font-weight:700; color:var(--text-muted); font-variant-numeric:tabular-nums; }
.jp-progress__track{ height:10px; border-radius:var(--radius-pill); background:var(--surface-sunken); overflow:hidden; box-shadow:var(--shadow-inset); }
.jp-progress__fill{ height:100%; border-radius:var(--radius-pill); background:var(--brand); transition:width var(--dur-slow) var(--ease-out); }
.jp-progress--win .jp-progress__fill{ background:var(--win); }
.jp-progress--jackpot .jp-progress__fill{ background:var(--grad-gold); }
.jp-progress--lg .jp-progress__track{ height:16px; }
`;

export function ProgressBar({ value = 0, max = 100, label, showValue = false, tone = "brand", size = "md", className = "", ...rest }) {
  useCSS("jp-progress-css", CSS);
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div className={["jp-progress", tone !== "brand" ? `jp-progress--${tone}` : "", size === "lg" ? "jp-progress--lg" : "", className].filter(Boolean).join(" ")} {...rest}>
      {(label || showValue) && (
        <div className="jp-progress__head">
          {label && <span className="jp-progress__label">{label}</span>}
          {showValue && <span className="jp-progress__val">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className="jp-progress__track" role="progressbar" aria-valuenow={value} aria-valuemax={max}>
        <div className="jp-progress__fill" style={{ width: pct + "%" }} />
      </div>
    </div>
  );
}
