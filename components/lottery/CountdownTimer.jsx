import React from "react";

function useCSS(id, css) {
  if (typeof document !== "undefined" && !document.getElementById(id)) {
    const el = document.createElement("style");
    el.id = id; el.textContent = css; document.head.appendChild(el);
  }
}

const CSS = `
.jp-count{ display:inline-flex; align-items:flex-start; gap:8px; font-family:var(--font-sans); }
.jp-count__unit{ display:flex; flex-direction:column; align-items:center; gap:6px; }
.jp-count__num{
  font-family:var(--font-mono); font-weight:700; font-variant-numeric:tabular-nums;
  background:var(--surface-inverse); color:var(--text-inverse);
  border-radius:var(--radius-md); padding:8px 10px; min-width:1.9em; text-align:center; line-height:1;
  box-shadow:var(--shadow-sm);
}
.jp-count__label{ font-size:var(--fs-2xs); font-weight:700; letter-spacing:.1em; text-transform:uppercase; color:var(--text-muted); }
.jp-count__sep{ font-weight:700; color:var(--text-faint); padding-top:6px; }
.jp-count--sm .jp-count__num{ font-size:var(--fs-md); padding:5px 7px; }
.jp-count--md .jp-count__num{ font-size:var(--fs-2xl); }
.jp-count--lg .jp-count__num{ font-size:var(--fs-4xl); padding:12px 14px; }
.jp-count--urgent .jp-count__num{ background:var(--danger); color:#fff; }
`;

function parts(ms) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return { d: Math.floor(s / 86400), h: Math.floor((s % 86400) / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 };
}
const pad = (n) => String(n).padStart(2, "0");

export function CountdownTimer({ to, size = "md", showDays = true, onComplete, className = "", ...rest }) {
  useCSS("jp-count-css", CSS);
  const target = React.useMemo(() => new Date(to).getTime(), [to]);
  const [now, setNow] = React.useState(() => Date.now());
  React.useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  const remaining = target - now;
  React.useEffect(() => { if (remaining <= 0 && onComplete) onComplete(); }, [remaining <= 0]);
  const p = parts(remaining);
  const urgent = remaining > 0 && remaining < 3600 * 1000;
  const units = showDays
    ? [["Days", p.d], ["Hrs", p.h], ["Min", p.m], ["Sec", p.s]]
    : [["Hrs", p.h + p.d * 24], ["Min", p.m], ["Sec", p.s]];
  return (
    <div className={["jp-count", `jp-count--${size}`, urgent ? "jp-count--urgent" : "", className].filter(Boolean).join(" ")} role="timer" {...rest}>
      {units.map(([label, val], i) => (
        <React.Fragment key={label}>
          {i > 0 && <span className="jp-count__sep">:</span>}
          <span className="jp-count__unit">
            <span className="jp-count__num">{pad(val)}</span>
            <span className="jp-count__label">{label}</span>
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}
